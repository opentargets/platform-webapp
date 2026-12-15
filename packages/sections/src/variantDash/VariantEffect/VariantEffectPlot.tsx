import { useRef, useEffect } from "react";
import * as PlotLib from "@observablehq/plot";
import { rgb } from "d3";
import { useMeasure } from "@uidotdev/usehooks";
import { grey } from "@mui/material/colors";
import { DataDownloader, Box, Fade, Skeleton } from "ui";
import { VARIANT_EFFECT_METHODS } from "@ot/constants";
import { useTheme } from "@mui/material/styles";

const PRIORITISATION_COLORS = [
  rgb("#bc3a19"),
  rgb("#d65a1f"),
  rgb("#e08145"),
  rgb("#e3a772"),
  rgb("#e6ca9c"),
  rgb("#eceada"),
  rgb("#c5d2c1"),
  rgb("#9ebaa8"),
  rgb("#78a290"),
  rgb("#528b78"),
  rgb("#2f735f"),
];

function VariantEffectPlot({ data, query, variables, columns, loading, dash = false }) {
  const [ref, { width }] = useMeasure();
  if (loading) return <Skeleton sx={{ height: 325 }} variant="rectangular" />;
  return (
    <div>
      {!dash && (
        <Box>
          <ChartControls data={data} query={query} variables={variables} columns={columns} />
        </Box>
      )}
      <Box sx={{ width: dash ? "100%" : "90%", margin: "0 auto", mb: dash ? 0.5 : 6 }} ref={ref}>
        <Fade in>
          <div>
            <Plot data={data} width={width} dash={dash} />
          </div>
        </Fade>
      </Box>
    </div>
  );
}

function ChartControls({ data, query, variables, columns }) {
  return (
    <Box
      sx={{
        borderColor: grey[300],
        borderRadius: 1,
        display: "flex",
        justifyContent: "flex-end",
        gap: 1,
      }}
    >
      <DataDownloader
        btnLabel="Export"
        rows={data}
        query={query}
        variables={variables}
        columns={columns}
        fileStem={`variant-effect-plot`}
      />
    </Box>
  );
}

const colorScale = PRIORITISATION_COLORS.reverse();
const getXLabel = (tick: number) => {
  if (tick === -1) return "Likely benign";
  if (tick === 0) return "Uncertain";
  if (tick === 1) return "Likely deleterious";
  return "";
};

const getYLabel = (d: string) => {
  if (VARIANT_EFFECT_METHODS[d]) return VARIANT_EFFECT_METHODS[d].prettyName;
  return "Not defined";
};

const getLicense = (method: string) => {
  if (method === "CADD" || method === "PolyPhen") return "Non-commercial (Deprecated)";
};

function Plot({ data, width, dash }) {
  const headerRef = useRef();
  const theme = useTheme();

  useEffect(() => {
    if (data === undefined || width === null) return;
    const rowHeight = dash ? 28 : 40;
    const marginTop = dash ? 8 : 20;
    const marginBottom = dash ? 24 : 30;
    const insetBottom = dash ? 2 : 6;
    const chart = PlotLib.plot({
      width: width,
      height: data.length * rowHeight + marginTop + marginBottom + insetBottom,
      label: null,
      marginTop,
      marginBottom,
      marginLeft: 120,
      marginRight: dash ? 70 : 100,
      x: {
        axis: null,
        domain: [-1, 1],
      },
      y: {
        tickSize: 0,
        tickPadding: 18,
        tickFormat: (d) => getYLabel(d),
        domain: data.map((d) => d.method),
        padding: 0.5,
        insetBottom,
      },
      color: {
        legend: false,
        type: "linear",
        range: colorScale,
        domain: [-1, 1],
        interpolate: "hsl",
      },
      style: {
        fontSize: dash ? "13px" : "14px",
      },
      marks: [
        PlotLib.axisX({
          anchor: "bottom",
          ticks: 2,
          labelAnchor: "center",
          tickFormat: (d) => getXLabel(d),
          tickSize: 0,
          fontWeight: 500,
          fill: theme.palette.text.primary,
        }),
        PlotLib.text(data, {
          x: -1,
          y: "method",
          lineAnchor: "bottom",
          textAnchor: "end",
          text: (row) => "?",
          fontSize: 13,
          className: "y-label-tooltips",
          dx: -11,
          dy: -2,
        }),
        PlotLib.ruleY(data, {
          x1: -0.99,
          x2: 0.99,
          y: "method",
          stroke: dash ? grey[300] : grey[400],
          strokeWidth: 1,
          strokeDasharray: dash ? undefined : 6,
        }),
        PlotLib.dot(data, {
          x: "normalisedScore",
          y: "method",
          r: dash ? 7 : 12,
          fill: "normalisedScore",
          stroke: dash ? "none" : grey[100],
          strokeWidth: dash ? 0 : 4,
          strokeOpacity: 0.8,
          tip: {
            fontSize: dash ? 13 : 14,
            textPadding: 20,
            textOverflow: "clip",
            format: {
              x: false,
              y: false,
              fill: false,
              stroke: false,
              normalisedScore: false,
            },
          },
          channels: {
            method: {
              value: ({ method }) => {
                if (!method) return null;
                return VARIANT_EFFECT_METHODS[method]?.prettyName ?? method;
              },
              label: "Method:",
            },
            assessment: {
              value: "assessment",
              label: "Assessment:",
            },
            score: {
              value: "score",
              label: "Method score:",
            },
            assessmentFlag: {
              value: "assessmentFlag",
              label: "Assessment Flag:",
            },
            normalisedScore: {
              value: "normalisedScore",
              label: "Normalised Score:",
            },
            license: {
              value: (d) => getLicense(d.method),
              label: "License:",
            },
          },
        }),
      ],
    });

    headerRef.current.append(chart);

    for (const [index, tooltip] of chart.querySelectorAll(".y-label-tooltips text").entries()) {
      let popup = null;
      tooltip.style.cursor = "default";
      tooltip.addEventListener("mouseenter", (event) => {
        popup = document.createElement("div");
        popup.classList.add("popup");
        popup.textContent = VARIANT_EFFECT_METHODS[data[index].method]?.description ?? "";
        popup.style.background = `${theme.palette.background.paper}`;
        popup.style.border = `1px solid ${theme.palette.grey[300]}`;
        popup.style.color = `${theme.palette.text.primary}`;
        popup.style.fontSize = "12px";
        popup.style.padding = "0.3rem 0.5rem";
        popup.style.position = "absolute";
        popup.style.maxWidth = "300px";
        document.body.appendChild(popup); // append before use clientHeight
        const bbox = event.currentTarget.getBoundingClientRect();
        popup.style.left = bbox.left + window.scrollX - 110 + "px";
        popup.style.top = bbox.top + window.scrollY - 12 - popup.clientHeight + "px";
      });
      tooltip.addEventListener("mouseleave", () => {
        popup?.remove();
        popup = null;
      });
    }
    return () => chart.remove();
  }, [data, width, dash, theme]);

  return <Box ref={headerRef}></Box>;
}

export default VariantEffectPlot;
