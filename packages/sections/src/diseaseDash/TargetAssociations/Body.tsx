import { SectionItem, Tooltip, Typography } from "ui";
import { definition } from ".";
import CoverageHeatmap, { type CoverageRow } from "../CoverageHeatmap";

const evidenceRows: CoverageRow[] = [
  { label: "Genetic associations", percentages: [66, 85.8, 25.82] },
  { label: "Clinical drug evidence", percentages: [60, 16, 3.06] },
  { label: "Somatic mutations", percentages: [8, 8.8, 0.91] },
  { label: "Affected pathways", percentages: [0, 0, 0] },
  { label: "RNA expression", percentages: [14, 8, 6.2] },
  { label: "Animal models", percentages: [28, 6.8, 2.78] },
  { label: "Literature", percentages: [100, 83.8, 85.88] },
  { label: "Literature only", percentages: [0, 0, 64.21], italic: true },
];

const prioritisationRows: CoverageRow[] = [
  {
    label: "Target in clinic",
    percentages: [74, 33.6, 17.6],
    tooltip: "Drug or candidate for the target in any indication.",
  },
  {
    label: "Chemical probes",
    percentages: [20, 8.6, 4.7],
    tooltip: "High-quality chemical probe recorded.",
  },
];

const coverageRows = [...evidenceRows, { heading: "Prioritisation" }, ...prioritisationRows];

function Body({ entity, viewName }: { entity: string; viewName?: string }) {
  return (
    <SectionItem
      definition={definition}
      entity={entity}
      request={{}}
      showEmptySection
      viewName={viewName}
      renderDescription={() => null}
      renderBody={() => <Typography variant="body2">Full Association data</Typography>}
      views={{
        dash: {
          expand: true,
          expandLabel: "8818 targets",
          bodyPadding: "8px 16px 16px",
          renderBody: () => (
            <CoverageHeatmap
              ariaLabel="Associated target evidence and prioritisation coverage"
              rowHeading={
                <Tooltip
                  title="For each evidence type, the percentage of targets with at least one supporting record."
                  showHelpIcon
                >
                  Evidence
                </Tooltip>
              }
              indentRowLabels
              minLabelWidth={110}
              maxLabelWidth={170}
              rows={coverageRows}
            />
          ),
        },
      }}
    />
  );
}

export default Body;
