import { Box, Link, Typography } from "ui";

export const MOCK_SET_COUNT = 24;

function SummaryDash({ variantId }: { variantId: string }) {
  const summaryRows = [
    {
      label: "Top trait groups",
      value: (
        <>
          <Link asyncTooltip to="/disease/OTAR_0000020">
            Nutritional or metabolic
          </Link>
          {", "}
          <Link asyncTooltip to="/disease/MONDO_0004995">
            Cardiovascular
          </Link>
        </>
      ),
    },
    {
      label: "Top association (p-value: 2 × 10⁻⁵⁰)",
      value: (
        <Link asyncTooltip to="/disease/EFO_0004611">
          LDL cholesterol
        </Link>
      ),
    },
    {
      label: `Top L2G (18 of ${MOCK_SET_COUNT} sets)`,
      value: (
        <Link asyncTooltip to="/target/ENSG00000130203">
          APOE
        </Link>
      ),
    },
    {
      label: `Role of ${variantId}`,
      value: (
        <>
          Lead variant in 11 of {MOCK_SET_COUNT} sets
          <br />
          Median PIP: 0.42
        </>
      ),
    },
  ];

  return (
    <Box sx={{ position: "relative" }}>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ position: "absolute", bottom: 0, right: 0 }}
      >
        Fake data
      </Typography>
      <Box component="dl" sx={{ display: "grid", gap: 0.75, m: 0, overflowWrap: "anywhere" }}>
        {summaryRows.map(({ label, value }) => (
          <div key={label}>
            <Typography component="dt" variant="body2" sx={{ fontSize: "13px", fontWeight: 400 }}>
              {label}
            </Typography>
            <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 500 }}>
              {value}
            </Typography>
          </div>
        ))}
      </Box>
    </Box>
  );
}

export default SummaryDash;
