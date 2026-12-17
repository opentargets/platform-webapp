import type { ReactNode } from "react";

/*
 * Content of the Architecture map: layers, blocks and what each block uses.
 * Hand-written: update this file when packages change.
 */

export type Variant = "package" | "consumer" | "planned";

export type Part = { name: string; text?: string };

export type Block = {
  id: string;
  name: string;
  /** A few words, always visible on the map */
  summary: string;
  /** Package import name, shown in the details card */
  importName?: string;
  /** Longer explanation, shown in the details card */
  details: ReactNode;
  parts: Part[];
  href?: string;
  variant?: Variant;
  note?: string;
};

export type Layer = {
  id: string;
  name: string;
  columns: string;
  blocks: Block[];
  /** Centre a narrower row, e.g. a single block that should not span the band */
  centered?: boolean;
};

/** "from uses to". A target may be a block id or a layer id (the whole band). */
export type Edge = { from: string; to: string; dashed?: boolean };

const overview = (pkg: string) => `?path=/docs/packages-${pkg}-overview--docs`;

const C = ({ children }: { children: ReactNode }) => <code>{children}</code>;

export const LAYERS: Layer[] = [
  {
    id: "used-by",
    name: "Used by",
    columns: "2fr 1.3fr 1.3fr",
    blocks: [
      {
        id: "platform",
        name: "Platform web app",
        variant: "consumer",
        summary: "The Open Targets Platform",
        details: (
          <>
            <p>
              The deployable React single-page app in <C>apps/platform</C>, built from the packages
              below. It owns:
            </p>
            <ul>
              <li>
                <strong>Routing</strong>: React Router 7, one route per entity type (target,
                disease, drug, variant, study, credible set, evidence).
              </li>
              <li>
                <strong>Page layout</strong>: composes <C>ProfileHeader</C>, <C>RoutingTabs</C> and{" "}
                <C>Section</C> for each entity.
              </li>
              <li>
                <strong>Feature components</strong>: <C>GeneEnrichmentAnalysis</C> and other
                analysis widgets too specific to the Platform to live in <C>sections</C>.
              </li>
              <li>
                <strong>Config bootstrap</strong>: reads <C>window.configUrlApi</C>,{" "}
                <C>window.configProfile</C> and the other values set by the deployment environment.
              </li>
            </ul>
          </>
        ),
        parts: [
          { name: "pages", text: "one page per entity and route" },
          { name: "layouts", text: "the page shells" },
          { name: "components", text: "Platform-only features and analysis widgets" },
        ],
      },
      {
        id: "docs",
        name: "Docs",
        variant: "consumer",
        summary: "This documentation site",
        details: (
          <p>
            The Storybook site in <C>apps/docs</C>. MDX guides and one page per package, plus
            stories that render components and sections in isolation against the live API.
          </p>
        ),
        parts: [
          { name: "guides", text: "cross-cutting pages, like this one" },
          { name: "package pages", text: "one folder per package, Overview first" },
          { name: "stories", text: "components and sections rendered in isolation" },
        ],
      },
      {
        id: "mcp",
        name: "MCP widgets",
        variant: "planned",
        note: "in progress",
        summary: "Sections inside AI assistants",
        details: (
          <p>
            In progress. An MCP server serves sections as MCP Apps, so AI assistants can show a
            widget inside a conversation. It lives outside this repository and reuses{" "}
            <C>sections</C>.
          </p>
        ),
        parts: [],
      },
    ],
  },
  {
    id: "widgets",
    name: "Widgets & views",
    columns: "2fr 1fr",
    blocks: [
      {
        id: "sections",
        name: "sections",
        href: overview("sections"),
        summary: "Data widgets for entity pages",
        importName: "sections",
        details: (
          <>
            <p>
              Composed widgets that combine <C>ui</C> primitives with domain knowledge and GraphQL
              queries, organised by entity type.
            </p>
            <p>
              Each section typically exports a <C>Body</C> component (the data table or chart), a{" "}
              <C>Summary</C> component (the card in the section list) and a <C>definition</C>{" "}
              object.
            </p>
          </>
        ),
        parts: [
          { name: "target", text: "target page sections" },
          { name: "disease", text: "disease page sections" },
          { name: "drug", text: "drug page sections" },
          { name: "variant", text: "variant page sections" },
          { name: "study", text: "GWAS study sections" },
          { name: "credible set", text: "credible set sections" },
          { name: "evidence", text: "evidence page sections" },
          { name: "common", text: "shared pieces such as Bibliography and Literature" },
        ],
      },
      {
        id: "associations",
        name: "associations",
        importName: "@ot/associations",
        href: overview("associations"),
        summary: "The associations view",
        details: (
          <>
            <p>
              The associations toolkit (AOTF): the target and disease associations views, their
              table, facets, controls and data upload. It lives in <C>packages/ot-associations</C>{" "}
              and does not import from <C>apps/platform</C>; the Platform passes in the
              expanded-cell sections and the Analysis menu entries as props.
            </p>
            <p>Two entry points:</p>
            <ul>
              <li>
                <C>@ot/associations</C>: <C>AssociationsView</C> and the hooks
              </li>
              <li>
                <C>@ot/associations/core</C>: query variables, data sources and <C>ENTITY</C>, with
                no components, for code that is not lazily loaded
              </li>
            </ul>
          </>
        ),
        parts: [
          { name: "view", text: "AssociationsView, the entry point" },
          { name: "table", text: "the associations table" },
          { name: "controls", text: "facets and view controls" },
          { name: "data", text: "data upload" },
          { name: "queries", text: "target and disease associations queries" },
        ],
      },
    ],
  },
  {
    id: "components",
    name: "Components",
    columns: "minmax(0, 560px)",
    centered: true,
    blocks: [
      {
        id: "ui",
        name: "ui",
        href: overview("ui"),
        summary: "Shared React building blocks",
        importName: "ui",
        details: (
          <>
            <p>
              Shared, low-level React components with no data fetching: the design-system
              primitives. Components here are self-contained (no Apollo queries, no domain
              knowledge), documented with stories, and exported from <C>src/index.tsx</C>.
            </p>
            <p>
              Includes <C>Link</C>, <C>Chip</C>, <C>Table</C>, <C>DataDownloader</C>, <C>NavBar</C>,{" "}
              <C>Footer</C>, <C>ObsPlot</C>, <C>Section</C>, <C>Summary</C>, <C>Tooltip</C>,{" "}
              <C>Viewer</C> and many more.
            </p>
          </>
        ),
        parts: [
          { name: "components", text: "the shared React primitives" },
          { name: "hooks", text: "shared hooks such as usePlatformApi" },
          {
            name: "providers",
            text: "OTApolloProvider, ThemeProvider, PlatformApiProvider",
          },
          { name: "pages", text: "Page, EmptyPage, NotFoundPage" },
        ],
      },
    ],
  },
  {
    id: "foundations",
    name: "Foundations",
    columns: "1fr 1fr 1fr",
    blocks: [
      {
        id: "config",
        name: "config",
        importName: "@ot/config",
        href: overview("config"),
        summary: "Runtime config and theme",
        details: (
          <ul>
            <li>
              <strong>
                <C>getConfig()</C>
              </strong>
              : reads the runtime configuration injected by the deployment environment (
              <C>window.configUrlApi</C>, <C>window.configProfile</C> and others). Falls back to
              Vite env vars (<C>VITE_API_URL</C>) for local development.
            </li>
            <li>
              <strong>MUI theme</strong>: built from the profile's primary and secondary colours,
              with custom typography variants and component overrides.
            </li>
          </ul>
        ),
        parts: [
          { name: "environment", text: "getConfig() and runtime settings" },
          { name: "theme", text: "the MUI theme" },
        ],
      },
      {
        id: "constants",
        name: "constants",
        importName: "@ot/constants",
        href: overview("constants"),
        summary: "Constants and GraphQL types",
        details: (
          <ul>
            <li>
              <strong>App constants</strong>: UI labels, colour arrays, clinical stage maps, chunk
              sizes, data source metadata and more.
            </li>
            <li>
              <strong>Generated GraphQL types</strong>: <C>src/types/index.ts</C>, the output of{" "}
              <C>graphql-codegen</C> against the production schema, covering every query and
              fragment in the codebase.
            </li>
          </ul>
        ),
        parts: [
          { name: "app constants", text: "labels, colours, metadata" },
          { name: "GraphQL types", text: "generated by graphql-codegen" },
        ],
      },
      {
        id: "utils",
        name: "utils",
        importName: "@ot/utils",
        href: overview("utils"),
        summary: "Pure helper functions",
        details: (
          <p>
            Pure functions with no React or Apollo dependencies: formatters, URL builders,
            comparators, fetch helpers, literature utilities, search suggestions, study and variant
            helpers, and a <C>createScopedContext</C> factory.
          </p>
        ),
        parts: [
          { name: "formatters" },
          { name: "URLs" },
          { name: "comparators" },
          { name: "downloads" },
          { name: "fetch" },
        ],
      },
    ],
  },
];

export const EDGES: Edge[] = [
  // Platform uses both widget packages: one arrow to the whole band keeps it from
  // crossing the Docs arrow.
  { from: "platform", to: "widgets" },
  { from: "docs", to: "sections" },
  { from: "mcp", to: "sections", dashed: true },
  { from: "associations", to: "sections" },
  { from: "sections", to: "ui" },
  { from: "associations", to: "ui" },
  { from: "ui", to: "foundations" },
  { from: "utils", to: "constants" },
  { from: "constants", to: "config" },
];

/** Names of what a block uses directly; a layer target expands to its blocks. */
export function usesOf(id: string): string[] {
  return EDGES.filter((e) => e.from === id).flatMap((e) => {
    const layer = LAYERS.find((l) => l.id === e.to);
    if (layer) return layer.blocks.map((b) => b.name);
    const block = LAYERS.flatMap((l) => l.blocks).find((b) => b.id === e.to);
    return block ? [block.name] : [];
  });
}
