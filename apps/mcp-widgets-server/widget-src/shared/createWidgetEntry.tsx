/**
 * Factory that wires up the App class, ResizeObserver height reporting,
 * Emotion cache, and MUI theme for a widget IIFE bundle.
 *
 * The widget's Apollo client fetches GraphQL data directly from the iframe —
 * the MCP server allowlists the API origin (and any extra origins the widget
 * needs) via CSP connectDomains on the resource. No server-side prefetch.
 *
 * autoResize: false — we report only HEIGHT manually so AppFrame never sets a
 * pixel width on the proxy iframe (which would collapse the layout to the
 * document's current pixel width and trigger a feedback loop).
 */

import { ApolloClient, ApolloProvider, InMemoryCache } from "@apollo/client";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { App } from "@modelcontextprotocol/ext-apps";
import { CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";
import { theme } from "@ot/config";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router";

// __OT_API_URL__ is injected at build time by Vite's define (from OT_API_URL in .env).
// window.__OT_API_URL__ can override it at runtime (set by the HTML shell script).
declare const __OT_API_URL__: string;

const apolloClient = new ApolloClient({
  uri: (window as { __OT_API_URL__?: string }).__OT_API_URL__ ?? __OT_API_URL__,
  cache: new InMemoryCache(),
});

// ── Shared App instance accessor ──────────────────────────────────────────────
// Each widget bundle mounts exactly one widget (one mountWidget() call), so a
// single module-scope reference is enough. Used by the Link stub (ui-index.tsx)
// to route external navigation through app.openLink() — raw <a target="_blank">
// clicks are unreliable inside the sandboxed MCP App iframe.
let currentApp: App | null = null;
export function getApp(): App | null {
  return currentApp;
}

// ── Height reporting ──────────────────────────────────────────────────────────
// The host sizes the iframe from the height we report, so the report must follow the
// content both ways. documentElement.scrollHeight can't: it is never smaller than the
// iframe itself, so once the content grew (an expanded cell) the iframe never shrank
// back and left a blank area. Instead, measure where the content ends: the lowest
// bottom edge among <body>'s children, which covers #root and the MUI portals (menus,
// popovers, tooltips) mounted next to it.

const MIN_HEIGHT = 50;

function contentHeight(): number {
  let bottom = 0;
  for (const child of Array.from(document.body.children)) {
    if (child.tagName === "SCRIPT" || child.tagName === "STYLE") continue;
    const rect = child.getBoundingClientRect();
    if (rect.height === 0 && rect.width === 0) continue;
    bottom = Math.max(bottom, rect.bottom + window.scrollY);
  }
  return Math.max(Math.ceil(bottom), MIN_HEIGHT);
}

/** Reports the content height to the host whenever it changes; returns a cleanup. */
function reportHeight(app: App): () => void {
  let lastHeight = 0;
  let frame = 0;
  const send = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const height = contentHeight();
      if (height === lastHeight) return;
      lastHeight = height;
      app.sendSizeChanged({ height }).catch(() => {});
    });
  };

  // Content resizes (#root, portals) and portals mounting or unmounting
  const resizes = new ResizeObserver(send);
  const observeChildren = () => {
    for (const child of Array.from(document.body.children)) resizes.observe(child);
  };
  observeChildren();
  const mutations = new MutationObserver(() => {
    observeChildren();
    send();
  });
  mutations.observe(document.body, { childList: true });
  send();

  return () => {
    cancelAnimationFrame(frame);
    resizes.disconnect();
    mutations.disconnect();
  };
}

// ── Host theme ────────────────────────────────────────────────────────────────
// The widget has no page of its own: its background is transparent, so it sits on the
// host's chat surface. The Open Targets components are designed for light backgrounds
// only, so on a dark host the widget is drawn on a light card instead of turning its
// dark text onto a dark surface.

function applyHostTheme(theme: string | undefined) {
  document.documentElement.dataset.hostTheme = theme === "dark" ? "dark" : "light";
}

const pageStyles = (
  <GlobalStyles
    styles={{
      "html, body": { background: "transparent", colorScheme: "light" },
      'html[data-host-theme="dark"] body': {
        background: "#fff",
        borderRadius: "var(--border-radius-lg, 12px)",
      },
    }}
  />
);

// ── Widget entry factory ──────────────────────────────────────────────────────

export interface WidgetEntryConfig<TArgs extends Record<string, unknown>> {
  /** MCP app name reported to the host, e.g. "ot-l2g-widget" */
  appName: string;
  /** Emotion cache key — must be unique per widget to avoid style conflicts */
  cacheKey: string;
  /** Extract typed args from the raw ontoolinput arguments object, or null if incomplete */
  extractArgs: (args: Record<string, unknown>) => TArgs | null;
  /** The widget React component to render once args are received */
  component: React.ComponentType<TArgs>;
}

export function mountWidget<TArgs extends Record<string, unknown>>(
  config: WidgetEntryConfig<TArgs>
): void {
  const emotionCache = createCache({
    key: config.cacheKey,
    container: document.head,
    speedy: false,
  });

  const app = new App({ name: config.appName, version: "0.1.0" }, {}, { autoResize: false });
  currentApp = app;

  function Root() {
    const [args, setArgs] = useState<TArgs | null>(null);

    React.useEffect(() => {
      let stopReporting: (() => void) | null = null;

      async function connect() {
        try {
          // ontoolinput: set BEFORE connect() so we never miss the initial event.
          app.ontoolinput = ({ arguments: rawArgs }) => {
            const extracted = config.extractArgs((rawArgs ?? {}) as Record<string, unknown>);
            if (extracted) setArgs(extracted);
          };

          app.addEventListener("hostcontextchanged", (context) => {
            if (context.theme) applyHostTheme(context.theme);
          });

          await app.connect();

          applyHostTheme(app.getHostContext()?.theme);
          stopReporting = reportHeight(app);
        } catch (err) {
          console.error(`[${config.appName}] AppBridge connect failed:`, err);
        }
      }

      connect();
      return () => {
        stopReporting?.();
      };
    }, []);

    if (!args) {
      return (
        <div style={{ padding: "24px", color: "#718096", fontFamily: "sans-serif" }}>
          Connecting…
        </div>
      );
    }

    const Widget = config.component;
    return (
      <ApolloProvider client={apolloClient}>
        <MemoryRouter>
          <Widget {...args} />
        </MemoryRouter>
      </ApolloProvider>
    );
  }

  const rootEl = document.getElementById("root");
  if (rootEl) {
    createRoot(rootEl).render(
      <CacheProvider value={emotionCache}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {pageStyles}
          <Root />
        </ThemeProvider>
      </CacheProvider>
    );
  }
}
