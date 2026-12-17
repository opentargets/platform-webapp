import Popover from "@mui/material/Popover";
import { AnchorMdx } from "@storybook/addon-docs/blocks";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { type Block, EDGES, type Edge, LAYERS, usesOf, type Variant } from "./architectureLayers";

/*
 * Architecture map: a treemap-style figure of the Web Tools layers.
 * Layers → packages drawn with HTML so the text is real, plus an SVG overlay
 * of "uses" connectors measured from the DOM. Each block opens a details card.
 * Content lives in ./architectureLayers.tsx.
 */

// Brand blue #3489CA only reaches 3.8:1 with white text; this deeper shade of
// the same blue passes WCAG AA (5.25:1).
const BLUE = "#2E70A8";
const LIGHT_BLUE = "#AED0EA";
const NAVY = "#18405e";
const GREY = "#5A5F5F";
const BAND_BG = "#f4f8fc";
const BAND_BORDER = "#dbe7f2";
const NARROW = 640;

type Rect = { left: number; right: number; top: number; bottom: number; cx: number; cy: number };
type Drawn = Edge & { d: string; end: { x: number; y: number }; dir: "down" | "left" | "right" };

function roundedPath(points: { x: number; y: number }[], radius = 10): string {
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const p0 = points[i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const r = Math.min(
      radius,
      Math.hypot(p1.x - p0.x, p1.y - p0.y) / 2,
      Math.hypot(p2.x - p1.x, p2.y - p1.y) / 2
    );
    const a = { x: p1.x - Math.sign(p1.x - p0.x) * r, y: p1.y - Math.sign(p1.y - p0.y) * r };
    const b = { x: p1.x + Math.sign(p2.x - p1.x) * r, y: p1.y + Math.sign(p2.y - p1.y) * r };
    d += ` L${a.x},${a.y} Q${p1.x},${p1.y} ${b.x},${b.y}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last.x},${last.y}`;
}

function layout(rects: Map<string, Rect>, layerOf: Map<string, number>): Drawn[] {
  const down = EDGES.filter((e) => layerOf.get(e.from) !== layerOf.get(e.to));
  const side = EDGES.filter((e) => layerOf.get(e.from) === layerOf.get(e.to));

  // Spread ports along each block edge, ordered by where the other end sits,
  // so lines leaving or entering the same block don't cross each other.
  const port = (edges: Edge[], key: "from" | "to", other: "from" | "to") => {
    const xs = new Map<Edge, number>();
    const groups = new Map<string, Edge[]>();
    for (const e of edges) groups.set(e[key], [...(groups.get(e[key]) ?? []), e]);
    for (const [id, group] of groups) {
      const r = rects.get(id);
      if (!r) continue;
      const sorted = [...group].sort(
        (a, b) => (rects.get(a[other])?.cx ?? 0) - (rects.get(b[other])?.cx ?? 0)
      );
      const span = Math.min(r.right - r.left, 120 * sorted.length);
      sorted.forEach((e, i) => {
        xs.set(e, r.cx - span / 2 + (span * (i + 1)) / (sorted.length + 1));
      });
    }
    return xs;
  };
  const out = port(down, "from", "to");

  // Edges crossing the same gap get their own horizontal lane.
  const lanes = new Map<number, Edge[]>();
  for (const e of down) {
    const gap = layerOf.get(e.from) ?? 0;
    lanes.set(gap, [...(lanes.get(gap) ?? []), e]);
  }

  const drawn: Drawn[] = [];
  for (const [gap, group] of lanes) {
    group.sort((a, b) => (out.get(a) ?? 0) - (out.get(b) ?? 0));
    group.forEach((e, i) => {
      const s = rects.get(e.from);
      const t = rects.get(e.to);
      if (!s || !t) return;
      const sx = out.get(e) ?? s.cx;
      // Drop straight down when the target sits below the source; otherwise
      // land as close as possible, inside the target edge.
      const tx = Math.min(Math.max(sx, t.left + 28), t.right - 28);
      const bandBottom = rects.get(`band-${gap}`)?.bottom ?? s.bottom;
      const laneTop = bandBottom + 4;
      const laneBottom = t.top - 8;
      const y = laneTop + ((laneBottom - laneTop) * (i + 1)) / (group.length + 1);
      const points =
        Math.abs(sx - tx) < 2
          ? [
              { x: sx, y: s.bottom },
              { x: tx, y: t.top },
            ]
          : [
              { x: sx, y: s.bottom },
              { x: sx, y },
              { x: tx, y },
              { x: tx, y: t.top },
            ];
      drawn.push({ ...e, d: roundedPath(points), end: { x: tx, y: t.top }, dir: "down" });
    });
  }

  for (const e of side) {
    const s = rects.get(e.from);
    const t = rects.get(e.to);
    if (!s || !t) continue;
    const leftward = t.cx < s.cx;
    const sx = leftward ? s.left : s.right;
    const tx = leftward ? t.right : t.left;
    const y = (Math.max(s.top, t.top) + Math.min(s.bottom, t.bottom)) / 2;
    drawn.push({
      ...e,
      d: `M${sx},${y} L${tx},${y}`,
      end: { x: tx, y },
      dir: leftward ? "left" : "right",
    });
  }
  return drawn;
}

function arrowHead({ x, y }: { x: number; y: number }, dir: Drawn["dir"]): string {
  const s = 6;
  if (dir === "down") return `M${x - s},${y - s * 1.4} L${x},${y} L${x + s},${y - s * 1.4}`;
  if (dir === "left") return `M${x + s * 1.4},${y - s} L${x},${y} L${x + s * 1.4},${y + s}`;
  return `M${x - s * 1.4},${y - s} L${x},${y} L${x - s * 1.4},${y + s}`;
}

const CSS = `
.otam { position: relative; margin: 28px 0 8px; font-family: Inter, sans-serif; }
.otam-band { position: relative; background: ${BAND_BG}; border: 1px solid ${BAND_BORDER};
  border-radius: 14px; padding: 34px 16px 16px; }
.otam-layer + .otam-layer { margin-top: 16px; }
.otam-label { position: absolute; top: 10px; left: 16px; z-index: 3; font-size: 12px; font-weight: 600;
  letter-spacing: 0.08em; text-transform: uppercase; color: ${NAVY}; background: ${BAND_BG}; padding-right: 6px; }
.otam-row { display: grid; gap: 14px 36px; align-items: stretch; }
.otam-block { position: relative; z-index: 2; border-radius: 12px; padding: 10px 14px 12px; }
.otam-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.otam-name { font-size: 15px; font-weight: 600; line-height: 22px; }
.otam-summary { display: block; font-size: 13px; line-height: 18px; margin-top: 1px; }
.otam-more { flex: none; display: inline-flex; width: 26px; height: 26px; margin: -2px -6px 0 0; padding: 0;
  align-items: center; justify-content: center; border: none; border-radius: 999px; cursor: pointer;
  background: transparent; color: inherit; }
.otam-more:hover { background: rgba(255,255,255,0.2); }
.otam-more:focus-visible { outline: 2px solid ${NAVY}; outline-offset: 2px; }
.otam-name a { color: inherit !important; text-decoration: none; }
.otam-name a:hover { text-decoration: underline; }
.otam-note { font-weight: 400; font-size: 13px; margin-left: 6px; opacity: 0.85; }
.otam-svg { position: absolute; inset: 0; z-index: 1; pointer-events: none; overflow: visible; }
.otam-legend { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px 20px; margin-bottom: 10px;
  font-size: 13px; color: ${GREY}; }
.otam-legend span { display: inline-flex; align-items: center; gap: 6px; }
.otam-caption { margin-top: 12px; font-size: 14px; color: ${GREY}; text-align: center; }
.otam-spine { display: none; text-align: center; color: ${GREY}; font-size: 13px; line-height: 32px; }
.otam.is-narrow .otam-row { grid-template-columns: 1fr !important; }
.otam.is-narrow .otam-layer + .otam-layer { margin-top: 0; }
.otam.is-narrow .otam-spine { display: block; }
.otam.is-narrow .otam-svg { display: none; }
.otam-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
`;

const blockStyle = (variant: Variant = "package") => {
  if (variant === "consumer") return { background: LIGHT_BLUE, color: NAVY };
  if (variant === "planned")
    return { background: "#ffffff", color: NAVY, border: `2px dashed ${LIGHT_BLUE}` };
  return { background: BLUE, color: "#ffffff" };
};

const CARD_CSS = `
.otam-card { font-family: Inter, sans-serif; color: ${GREY}; font-size: 15px; line-height: 1.6; }
.otam-card h3 { margin: 0; font-size: 18px; line-height: 26px; color: ${NAVY}; }
.otam-card h4 { margin: 18px 0 6px; font-size: 12px; font-weight: 600; letter-spacing: 0.08em;
  text-transform: uppercase; color: ${NAVY}; }
.otam-card p { margin: 8px 0 0; }
.otam-card ul { margin: 8px 0 0; padding-left: 20px; }
.otam-card li { margin: 4px 0; }
.otam-card code { font-size: 13px; padding: 1px 5px; border-radius: 4px; background: #eef3f8; color: ${NAVY}; }
.otam-card dl { margin: 0; display: grid; grid-template-columns: max-content 1fr; gap: 4px 12px; }
.otam-card dt { font-weight: 600; color: ${NAVY}; }
.otam-card dd { margin: 0; }
.otam-card-close { position: absolute; top: 10px; right: 10px; width: 28px; height: 28px; border-radius: 999px;
  border: none; background: transparent; color: ${GREY}; font-size: 18px; line-height: 28px; cursor: pointer; }
.otam-card-close:hover { background: #eef3f8; }
.otam-card-link { display: inline-block; margin-top: 18px; font-weight: 600; }
`;

function InfoIcon({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="7.5" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M9 8V13" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9" cy="5.4" r="1" fill={color} />
    </svg>
  );
}

function DetailsCard({
  open,
  onClose,
}: {
  open: { block: Block; anchor: HTMLElement } | null;
  onClose: () => void;
}) {
  const block = open?.block;
  const layer = block && LAYERS.find((l) => l.blocks.includes(block));
  const used = block ? usesOf(block.id) : [];
  const titleId = useId();
  return (
    <Popover
      open={Boolean(open)}
      anchorEl={open?.anchor}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      slotProps={{
        paper: {
          role: "dialog",
          "aria-labelledby": titleId,
          sx: { width: 460, maxWidth: "calc(100vw - 32px)", p: 3, borderRadius: 3, mt: 1 },
        },
      }}
    >
      {block && (
        <div className="otam-card">
          <style>{CARD_CSS}</style>
          <button type="button" className="otam-card-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
          <h4 style={{ marginTop: 0 }}>{layer?.name}</h4>
          <h3 id={titleId}>
            {block.name}
            {block.note && <span style={{ fontWeight: 400, fontSize: 14 }}> · {block.note}</span>}
          </h3>
          <p>
            <strong>{block.summary}.</strong>
            {block.importName && (
              <>
                {" "}
                Import from <code>{block.importName}</code>.
              </>
            )}
          </p>
          {block.details}
          {block.parts.length > 0 && (
            <>
              <h4>What's inside</h4>
              <dl>
                {block.parts.map((part) => (
                  <div key={part.name} style={{ display: "contents" }}>
                    <dt>{part.name}</dt>
                    <dd>{part.text ?? ""}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {used.length > 0 && (
            <>
              <h4>Uses</h4>
              <p style={{ marginTop: 0 }}>{used.join(", ")}</p>
            </>
          )}
          {block.href && (
            <div className="otam-card-link">
              <AnchorMdx href={block.href} target="_self">
                Open overview →
              </AnchorMdx>
            </div>
          )}
        </div>
      )}
    </Popover>
  );
}

function ArchitectureMap() {
  const figure = useRef<HTMLElement>(null);
  const nodes = useRef(new Map<string, HTMLElement>());
  const [edges, setEdges] = useState<Drawn[]>([]);
  const [narrow, setNarrow] = useState(false);
  const descriptionId = useId();
  const [open, setOpen] = useState<{ block: Block; anchor: HTMLElement } | null>(null);

  useLayoutEffect(() => {
    const el = figure.current;
    if (!el) return;
    const layerOf = new Map<string, number>();
    LAYERS.forEach((layer, i) => {
      layerOf.set(layer.id, i);
      for (const b of layer.blocks) layerOf.set(b.id, i);
    });
    const measure = () => {
      const base = el.getBoundingClientRect();
      setNarrow(base.width < NARROW);
      const rects = new Map<string, Rect>();
      for (const [id, node] of nodes.current) {
        const r = node.getBoundingClientRect();
        const left = r.left - base.left;
        const top = r.top - base.top;
        rects.set(id, {
          left,
          top,
          right: left + r.width,
          bottom: top + r.height,
          cx: left + r.width / 2,
          cy: top + r.height / 2,
        });
      }
      setEdges(layout(rects, layerOf));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const register = (id: string) => (node: HTMLElement | null) => {
    if (node) nodes.current.set(id, node);
    else nodes.current.delete(id);
  };

  return (
    <figure
      ref={figure}
      className={`otam sb-unstyled${narrow ? " is-narrow" : ""}`}
      aria-describedby={descriptionId}
    >
      <style>{CSS}</style>

      <div className="otam-legend" aria-hidden="true">
        <span>
          <InfoIcon color={NAVY} /> details
        </span>
        <span>
          <svg width="28" height="10" viewBox="0 0 28 10" aria-hidden="true">
            <path d="M0 5H26M21 1L26 5L21 9" fill="none" stroke={GREY} strokeWidth="1.5" />
          </svg>
          uses
        </span>
        <span>
          <svg width="28" height="10" viewBox="0 0 28 10" aria-hidden="true">
            <path d="M0 5H26" fill="none" stroke={GREY} strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
          in progress
        </span>
      </div>

      {LAYERS.map((layer, i) => (
        <div key={layer.id} className="otam-layer">
          {i > 0 && (
            <div className="otam-spine" aria-hidden="true">
              uses ↓
            </div>
          )}
          <section
            className="otam-band"
            ref={(node) => {
              register(layer.id)(node);
              register(`band-${i}`)(node);
            }}
            aria-label={layer.name}
          >
            <span className="otam-label">{layer.name}</span>
            <div
              className="otam-row"
              style={{
                gridTemplateColumns: layer.columns,
                justifyContent: layer.centered ? "center" : undefined,
              }}
            >
              {layer.blocks.map((block) => (
                <div
                  key={block.id}
                  ref={register(block.id)}
                  className="otam-block"
                  style={blockStyle(block.variant)}
                >
                  <div className="otam-head">
                    <span className="otam-name">
                      {block.href ? (
                        <AnchorMdx href={block.href} target="_self">
                          {block.name}
                        </AnchorMdx>
                      ) : (
                        block.name
                      )}
                      {block.note && <span className="otam-note">· {block.note}</span>}
                    </span>
                    <button
                      type="button"
                      className="otam-more"
                      aria-haspopup="dialog"
                      aria-expanded={open?.block.id === block.id}
                      aria-label={`Details about ${block.name}`}
                      title="Details"
                      onClick={(event) => setOpen({ block, anchor: event.currentTarget })}
                    >
                      <InfoIcon />
                    </button>
                  </div>
                  <span className="otam-summary">{block.summary}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      ))}

      <svg className="otam-svg" aria-hidden="true">
        {edges.map((e) => {
          return (
            <g key={`${e.from}-${e.to}`}>
              <path
                d={e.d}
                fill="none"
                stroke={GREY}
                strokeWidth={1.5}
                strokeDasharray={e.dashed ? "5 5" : undefined}
              />
              <path d={arrowHead(e.end, e.dir)} fill="none" stroke={GREY} strokeWidth={1.5} />
            </g>
          );
        })}
      </svg>

      <figcaption className="otam-caption">
        Arrows point to what a package uses. Read bottom-up: each layer builds on the layers below
        it.
      </figcaption>

      <DetailsCard open={open} onClose={() => setOpen(null)} />

      <div id={descriptionId} className="otam-sr">
        {LAYERS.map((layer) => (
          <p key={layer.id}>
            {layer.name}:{" "}
            {layer.blocks
              .map((b) => {
                const used = usesOf(b.id);
                return `${b.name}${b.note ? ` (${b.note})` : ""}: ${b.summary}${
                  used.length ? `; uses ${used.join(", ")}` : ""
                }`;
              })
              .join(". ")}
            .
          </p>
        ))}
      </div>
    </figure>
  );
}

export default ArchitectureMap;
