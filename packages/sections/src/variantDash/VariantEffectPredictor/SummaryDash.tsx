import type { TranscriptConsequence } from "@ot/constants";
import { Box, Typography } from "ui";
import {
  ConsequenceCell,
  GeneCell,
  formatDashConsequenceLabel,
  type TranscriptConsequenceRow,
} from "./ConsequenceCells";

type SummaryDashProps = {
  firstRow: TranscriptConsequenceRow & Pick<TranscriptConsequence, "transcriptIndex">;
  transcripts: readonly {
    transcriptIndex: number;
    variantConsequences: readonly { label: string }[];
  }[];
};

function SummaryDash({ firstRow, transcripts }: SummaryDashProps) {
  const counts = new Map<string, number>();
  for (const { transcriptIndex, variantConsequences } of transcripts) {
    if (transcriptIndex === firstRow.transcriptIndex) continue;

    const labels = new Set(
      variantConsequences.map(({ label }) => formatDashConsequenceLabel(label))
    );
    for (const label of labels) {
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
  }
  const otherAnnotations = [...counts].sort((a, b) => b[1] - a[1]);
  const separator = (
    <Box component="span" aria-hidden sx={{ fontSize: "1.2em", lineHeight: 1 }}>
      ·
    </Box>
  );

  return (
    <Box>
      <Typography variant="body2" sx={{ fontSize: "13px", fontWeight: 400 }}>
        Most severe consequence
      </Typography>
      <Typography
        component="div"
        variant="body2"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "baseline",
          gap: 0.5,
          fontWeight: 500,
        }}
      >
        <Box>
          <GeneCell {...firstRow} />
        </Box>
        <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5, minWidth: 0 }}>
          {separator}
          <ConsequenceCell {...firstRow} compact />
        </Box>
        {firstRow.impact && (
          <span>
            {separator}&nbsp;{firstRow.impact.toLowerCase()} impact
          </span>
        )}
      </Typography>
      {otherAnnotations.length > 0 && (
        <Box component="dl" sx={{ m: 0, mt: 0.75 }}>
          <Typography component="dt" variant="body2" sx={{ fontSize: "13px", fontWeight: 400 }}>
            Other annotations
          </Typography>
          {otherAnnotations.map(([label, count]) => (
            <Typography key={label} component="dd" variant="body2" sx={{ m: 0, fontWeight: 500 }}>
              {count.toLocaleString()} {label}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default SummaryDash;
