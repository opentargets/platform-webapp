import { Box, Typography, useTheme } from "@mui/material";
import { clinicalStageCategories } from "@ot/constants";
import { useLayoutEffect, useRef, useState } from "react";

const stages = Object.entries(clinicalStageCategories)
  .map(([value, { label, index }]) => ({ value, label, index }))
  .sort((a, b) => a.index - b.index);
const preclinicalIndex = clinicalStageCategories.PRECLINICAL.index;
const phaseFourIndex = clinicalStageCategories.PHASE_4.index;
const externalCountHeight = 16;
const externalCountGap = 3;

function DrugsByStageBubblesDash({ counts }: { counts: ReadonlyMap<string, number> }) {
  const theme = useTheme();
  const chartRef = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(0);

  useLayoutEffect(() => {
    const container = chartRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver(([entry]) => {
      setAvailableWidth(Math.floor(entry.contentRect.width));
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);

  const firstStageInset = 4;
  const diagonalLabelGutter = 44;
  const minimumStageWidth = 32;
  const horizontalInsets = firstStageInset + diagonalLabelGutter;
  const minimumChartWidth = horizontalInsets + stages.length * minimumStageWidth;
  const chartWidth = Math.max(availableWidth, minimumChartWidth);
  const stageColumnWidth = (chartWidth - horizontalInsets) / stages.length;
  const maxBubbleDiameter = Math.min(88, stageColumnWidth - 8);
  const maxCount = Math.max(1, ...counts.values());
  const bubbles = stages.map((stage) => {
    const count = counts.get(stage.value) ?? 0;
    const countLabel = count.toLocaleString();
    const diameter = Math.sqrt(count / maxCount) * maxBubbleDiameter;
    const isWithdrawal = stage.value === "WITHDRAWAL";
    const size = isWithdrawal ? (diameter * Math.sqrt(Math.PI)) / 2 : diameter;
    const countOutside = count > 0 && size < countLabel.length * 7 + 12;

    return { ...stage, count, countLabel, isWithdrawal, size, countOutside };
  });
  const bubbleCenterY =
    4 +
    Math.max(
      ...bubbles.map(
        ({ size, countOutside }) =>
          size / 2 + (countOutside ? externalCountHeight + externalCountGap : 0)
      )
    );
  const bubbleRowHeight = bubbleCenterY + maxBubbleDiameter / 2 + 4;
  const gridTemplateColumns = `repeat(${stages.length}, minmax(0, 1fr))`;
  const stageGrid = {
    display: "grid",
    gridTemplateColumns,
    ml: `${firstStageInset}px`,
    mr: `${diagonalLabelGutter}px`,
  };

  return (
    <Box ref={chartRef} sx={{ minWidth: 0, overflowX: "auto" }}>
      <Box sx={{ minWidth: `${minimumChartWidth}px` }}>
        <Box sx={stageGrid}>
          {stages.map(({ value, label }) => (
            <Box key={value} sx={{ height: "68px", position: "relative" }}>
              <Typography
                variant="caption"
                sx={{
                  bottom: 2,
                  fontSize: "13px",
                  left: "50%",
                  lineHeight: 1.2,
                  position: "absolute",
                  transform: "rotate(-40deg)",
                  transformOrigin: "left bottom",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ ...stageGrid, height: `${bubbleRowHeight}px`, position: "relative" }}>
          <Box
            sx={{
              bgcolor: "grey.300",
              height: "1px",
              left: `${((preclinicalIndex + 0.5) / stages.length) * 100}%`,
              position: "absolute",
              top: `${bubbleCenterY - 0.5}px`,
              width: `${((phaseFourIndex - preclinicalIndex) / stages.length) * 100}%`,
            }}
          />
          {bubbles.map(({ value, label, count, countLabel, isWithdrawal, size, countOutside }) => {
            if (count === 0) return <Box key={value} />;

            return (
              <Box key={value} sx={{ position: "relative" }}>
                {countOutside && (
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: "12.5px",
                      position: "absolute",
                      insetInline: 0,
                      textAlign: "center",
                      lineHeight: `${externalCountHeight}px`,
                      top: `${bubbleCenterY - size / 2 - externalCountHeight - externalCountGap}px`,
                    }}
                  >
                    {countLabel}
                  </Typography>
                )}
                <Box
                  aria-label={`${label}: ${countLabel} drugs/candidates`}
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    position: "absolute",
                    insetInline: 0,
                    top: `${bubbleCenterY}px`,
                    transform: "translateY(-50%)",
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      placeItems: "center",
                      bgcolor: value === "UNKNOWN" ? "#e3e3e3" : "#8abade",
                      borderRadius: isWithdrawal ? 0 : "50%",
                      boxShadow: theme.boxShadow.md,
                      width: `${size}px`,
                      height: `${size}px`,
                    }}
                  >
                    {!countOutside && (
                      <Typography variant="caption" sx={{ color: "#000", fontSize: "12.5px" }}>
                        {countLabel}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

export default DrugsByStageBubblesDash;
