import { getContrastRatio } from "@mui/material/styles";
import { SEQUENTIAL_SCHEME_BLUE } from "@ot/constants";
import type { ReactNode } from "react";
import { Box, Tooltip, Typography } from "ui";

export type CoverageRow = {
  label: string;
  percentages: readonly [number, number, number];
  italic?: boolean;
  tooltip?: string;
};

type CoverageHeatmapProps = {
  ariaLabel: string;
  rowHeading?: ReactNode;
  indentRowLabels?: boolean;
  minLabelWidth?: number;
  maxLabelWidth?: number;
  rows: readonly (CoverageRow | { heading: string })[];
};

const columns = ["Top 50 targets*", "Top 500", "All 8,818"];
const minValueColumnsWidth = 160;

function CoverageRows({ rows }: { rows: CoverageHeatmapProps["rows"] }) {
  return rows.map((row) => {
    if ("heading" in row) {
      return (
        <tr key={row.heading}>
          <th colSpan={columns.length + 1}>{row.heading}</th>
        </tr>
      );
    }

    const { label, percentages, italic, tooltip } = row;
    const labelText = italic ? <em>{label}</em> : label;

    return (
      <tr key={label}>
        <th scope="row">
          {tooltip ? (
            <Box component="span" sx={{ display: "flex" }}>
              <Tooltip title={tooltip} showHelpIcon>
                <Box component="span" sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                  {labelText}
                </Box>
              </Tooltip>
            </Box>
          ) : (
            labelText
          )}
        </th>
        {percentages.map((percentage, index) => {
          const colorIndex = Math.round((percentage / 100) * (SEQUENTIAL_SCHEME_BLUE.length - 1));
          const backgroundColor = SEQUENTIAL_SCHEME_BLUE[colorIndex];
          const color =
            getContrastRatio(backgroundColor, "#fff") > getContrastRatio(backgroundColor, "#000")
              ? "#fff"
              : "#000";

          return (
            <td key={columns[index]} style={{ backgroundColor, color }}>
              {percentage.toFixed(1)}%
            </td>
          );
        })}
      </tr>
    );
  });
}

function CoverageHeatmap({
  ariaLabel,
  rowHeading,
  indentRowLabels,
  minLabelWidth = 90,
  maxLabelWidth = 162,
  rows,
}: CoverageHeatmapProps) {
  return (
    <Box sx={{ position: "relative" }}>
      <Box sx={{ containerType: "inline-size", overflowX: "auto", pl: 0 }}>
        <Box
          component="table"
          aria-label={ariaLabel}
          sx={{
            width: "100%",
            minWidth: minLabelWidth + minValueColumnsWidth,
            tableLayout: "fixed",
            borderCollapse: "separate",
            borderSpacing: "3px",
            typography: "body2",
            fontSize: "13px",
            "& th, & td": { p: 0.5, verticalAlign: "middle" },
            "& th": { fontWeight: 500 },
            "& th:first-child": { textAlign: "left" },
            "& thead th:first-child, & tbody th[colspan]": { fontWeight: 600, pl: 0 },
            '& thead th[scope="col"]': { whiteSpace: "normal" },
            '& th[scope="row"]': {
              fontWeight: 400,
              overflow: "hidden",
              pl: indentRowLabels ? 2 : 0.5,
              pr: 1,
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            },
            "& td": {
              borderRadius: "3px",
              textAlign: "center",
              fontSize: "12px",
              fontWeight: 500,
              fontVariantNumeric: "tabular-nums",
              px: "3px",
              whiteSpace: "nowrap",
            },
          }}
        >
          <colgroup>
            <col
              style={{
                width: `clamp(${minLabelWidth}px, 100cqw - ${minValueColumnsWidth}px, ${maxLabelWidth}px)`,
              }}
            />
            <col span={columns.length} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">{rowHeading}</th>
              {columns.map((label) => (
                <th key={label} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <CoverageRows rows={rows} />
          </tbody>
        </Box>
      </Box>
      <Typography variant="body2" sx={{ fontSize: "13px", fontStyle: "italic", mt: 2 }}>
        *By Open Targets association score
      </Typography>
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

export default CoverageHeatmap;
