import { useTheme } from "@mui/material/styles";
import * as Plot from "@observablehq/plot";
import { useMeasure } from "@uidotdev/usehooks";
import { useEffect, useRef } from "react";
import { Box, Typography } from "ui";

const firstYear = 1970;
const yearlyCounts = [
  2, 1, 2, 4, 7, 25, 39, 54, 71, 67, 73, 70, 98, 109, 116, 142, 160, 145, 194, 230, 233, 225, 301,
  259, 295, 383, 411, 448, 551, 567, 654, 721, 828, 859, 936, 1056, 1247, 1397, 1668, 1904, 2335,
  2702, 3102, 3897, 4494, 5003, 5659, 6303, 7014, 8368, 11243, 14443, 15769, 15559, 16495, 19381,
  4330,
];
const lastYear = firstYear + yearlyCounts.length - 1;
const publications = yearlyCounts.map((count, index) => ({ year: firstYear + index, count }));
const inProgressYear = 2026;
const completeYears = publications.filter(({ year }) => year < inProgressYear);
const inProgressPublications = publications.filter(({ year }) => year === inProgressYear);
const chartHeight = 168;

export const publicationCount = yearlyCounts.reduce((total, count) => total + count, 0);

function PublicationTrendDash() {
  const [measureRef, { width }] = useMeasure();
  const chartRef = useRef<HTMLDivElement>(null);
  const { palette } = useTheme();

  useEffect(() => {
    const container = chartRef.current;
    if (!container || !width) return;

    const chart = Plot.plot({
      ariaLabel: `Publications per year, ${firstYear} to ${lastYear}`,
      width,
      height: chartHeight,
      marginTop: 8,
      marginRight: 18,
      marginBottom: 40,
      marginLeft: 34,
      x: {
        label: null,
        domain: [firstYear, lastYear],
        ticks:
          width < 400
            ? [firstYear, 2000, lastYear]
            : [firstYear, 1980, 1990, 2000, 2010, 2020, lastYear],
        tickFormat: "d",
      },
      y: { label: null, grid: true, zero: true, nice: true, ticks: 4, tickFormat: "~s" },
      style: { background: "none", color: palette.text.primary, fontSize: "12px" },
      marks: [
        Plot.areaY(completeYears, { x: "year", y: "count", fill: "#dbeaf6", fillOpacity: 0.65 }),
        Plot.lineY(completeYears, { x: "year", y: "count", stroke: palette.primary.main }),
        Plot.dot(inProgressPublications, {
          x: "year",
          y: "count",
          r: 3,
          fill: palette.primary.main,
        }),
      ],
    });

    container.append(chart);
    return () => chart.remove();
  }, [palette, width]);

  return (
    <Box ref={measureRef} sx={{ minHeight: chartHeight, minWidth: 0, position: "relative" }}>
      <Box ref={chartRef} sx={{ "& svg": { display: "block" } }} />
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ position: "absolute", bottom: 0, right: 0 }}
      >
        Fake data
      </Typography>
    </Box>
  );
}

export default PublicationTrendDash;
