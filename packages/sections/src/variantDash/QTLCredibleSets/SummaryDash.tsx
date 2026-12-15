import { Box, Link, ScientificNotation, Typography } from "ui";

const mockTypes = [
  { type: "sQTL", count: 50 },
  { type: "eQTL", count: 30 },
  { type: "pQTL", count: 10 },
  { type: "tuQTL", count: 9 },
  { type: "sceQTL", count: 1 },
];

export const MOCK_SET_COUNT = mockTypes.reduce((total, { count }) => total + count, 0);

function SummaryDash({ variantId }: { variantId: string }) {
  const apoeLink = (
    <Link asyncTooltip to="/target/ENSG00000130203">
      APOE
    </Link>
  );
  const separator = (
    <Box component="span" aria-hidden sx={{ fontSize: "1.2em", lineHeight: 1 }}>
      ·
    </Box>
  );
  const summaryRows = [
    { label: `Most frequent gene (93 of ${MOCK_SET_COUNT} sets)`, value: apoeLink },
    {
      label: "Smallest p-value",
      pValue: [1.29, -4352],
      value: (
        <>
          {apoeLink} {separator} pQTL {separator} blood plasma
        </>
      ),
    },
    {
      label: `Role of ${variantId}`,
      value: (
        <>
          Lead variant in 12 of {MOCK_SET_COUNT} sets
          <br />
          Median PIP: 0.31
        </>
      ),
    },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: 0.75,
      }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ position: "absolute", bottom: 0, right: 0 }}
      >
        Fake data
      </Typography>
      <Box
        component="dl"
        sx={{ display: "flex", flexWrap: "wrap", columnGap: "14px", rowGap: 0.5, m: 0 }}
      >
        {mockTypes.map(({ type, count }) => (
          <Box key={type} sx={{ textAlign: "left" }}>
            <Typography
              component="dt"
              variant="body2"
              sx={{ fontSize: "13px", fontWeight: 400 }}
            >
              {type}
            </Typography>
            <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 500 }}>
              {count}
            </Typography>
          </Box>
        ))}
      </Box>
      <Box component="dl" sx={{ display: "grid", gap: 0.75, m: 0, overflowWrap: "anywhere" }}>
        {summaryRows.map(({ label, pValue, value }) => (
          <div key={label}>
            <Typography component="dt" variant="body2" sx={{ fontSize: "13px", fontWeight: 400 }}>
              {label}
              {pValue && (
                <>
                  {" ("}
                  <ScientificNotation number={pValue} dp={2} />)
                </>
              )}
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
