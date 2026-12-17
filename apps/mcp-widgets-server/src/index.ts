import { randomUUID } from "node:crypto";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { log, logError } from "./log.js";
import { createMcpServer } from "./mcp-server.js";
import { WIDGET_REGISTRY } from "./widgets/index.js";

const PORT = parseInt(process.env.PORT ?? "3001", 10);
/** Commit the image was built from, set by scripts/deploy.sh */
const GIT_SHA = process.env.GIT_SHA ?? "local";

const app = express();
app.use(express.json());
app.use(cors({ origin: "*", exposedHeaders: ["mcp-session-id"] }));

// ----- MCP transport (stateful sessions over HTTP) -----

const transports = new Map<string, StreamableHTTPServerTransport>();
/** When each session last made a request */
const lastSeen = new Map<string, number>();

/**
 * Sessions idle this long are closed. Each open session can hold an SSE stream, and every
 * stream takes one of the instance's request slots until Cloud Run's request timeout, so
 * clients that vanish without a DELETE would otherwise fill the single instance and turn
 * every new request into a 429. A client that comes back gets a 404 and starts a new session.
 */
const SESSION_IDLE_MS = 30 * 60 * 1000;

function touch(sessionId: string | undefined) {
  if (sessionId && transports.has(sessionId)) lastSeen.set(sessionId, Date.now());
}

setInterval(() => {
  const cutoff = Date.now() - SESSION_IDLE_MS;
  for (const [sessionId, seen] of lastSeen) {
    if (seen >= cutoff) continue;
    log("INFO", "closing idle session", { event: "session_idle" });
    transports.get(sessionId)?.close();
  }
}, 60 * 1000).unref();

app.post("/mcp", async (req, res) => {
  const sessionId = req.headers["mcp-session-id"] as string | undefined;
  let transport = sessionId ? transports.get(sessionId) : undefined;

  // Unknown session (e.g. the instance restarted or scaled to zero): 404 tells the
  // client to start a new session, as the MCP spec requires
  if (sessionId && !transport) {
    log("INFO", "unknown session", { event: "session_unknown" });
    res.status(404).json({ error: "Session not found" });
    return;
  }

  if (!transport) {
    transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: () => randomUUID(),
      onsessioninitialized: (sid) => {
        transports.set(sid, transport!);
        touch(sid);
        log("INFO", "session opened", { event: "session_open", sessions: transports.size });
      },
    });
    transport.onclose = () => {
      if (!transport?.sessionId) return;
      transports.delete(transport.sessionId);
      lastSeen.delete(transport.sessionId);
      log("INFO", "session closed", { event: "session_close", sessions: transports.size });
    };
    await createMcpServer().connect(transport);
  }

  touch(sessionId);
  await transport.handleRequest(req, res, req.body);
});

app.get("/mcp", async (req, res) => {
  const sessionId = req.headers["mcp-session-id"] as string | undefined;
  const transport = sessionId ? transports.get(sessionId) : undefined;
  if (!transport) {
    res.status(404).json({ error: "Session not found" });
    return;
  }
  touch(sessionId);
  await transport.handleRequest(req, res);
});

app.delete("/mcp", async (req, res) => {
  const sessionId = req.headers["mcp-session-id"] as string | undefined;
  const transport = sessionId ? transports.get(sessionId) : undefined;
  if (!transport) {
    res.status(404).json({ error: "Session not found" });
    return;
  }
  touch(sessionId);
  await transport.handleRequest(req, res);
});

// ----- Static assets -----

// Serve the sandbox proxy (only in local dev — the platform app must be present).
const sandboxProxyRoot = new URL("../../../apps/platform/public", import.meta.url).pathname;
app.get("/sandbox_proxy.html", (_req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.sendFile("sandbox_proxy.html", { root: sandboxProxyRoot }, (err) => {
    if (err) res.status(404).send("Not available in this deployment");
  });
});

// Serve the built widget IIFE bundles.
app.use(
  "/widgets",
  express.static(new URL("../dist/widgets", import.meta.url).pathname, {
    setHeaders: (res) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
    },
  })
);

// ----- Utility endpoints -----

app.get("/health", (_req, res) =>
  res.json({ status: "ok", server: "ot-widgets-server", sha: GIT_SHA, sessions: transports.size })
);

app.get("/status", (_req, res) =>
  res.json({
    server: "ot-widgets-server",
    widgets: WIDGET_REGISTRY.length,
  })
);

// Anything a route throws ends up here; logged with its stack so Error Reporting groups it.
const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  logError("request failed", err, { event: "request_error", path: req.path });
  if (!res.headersSent) res.status(500).json({ error: "Internal server error" });
};
app.use(errorHandler);

process.on("unhandledRejection", (err) => logError("unhandled rejection", err));

// ----- Start -----

app.listen(PORT, () => {
  log("INFO", "server started", {
    event: "startup",
    sha: GIT_SHA,
    apiUrl: process.env.OT_API_URL ?? "default",
    widgets: WIDGET_REGISTRY.length,
  });
  if (process.env.LOG_FORMAT === "json") return;
  console.log("\n Open Targets Widgets MCP Server");
  console.log(`   Running on    http://localhost:${PORT}`);
  console.log(`   MCP endpoint: http://localhost:${PORT}/mcp`);
  console.log(`   Widgets:      http://localhost:${PORT}/widgets/`);
  console.log(`   Status:       http://localhost:${PORT}/status\n`);
});
