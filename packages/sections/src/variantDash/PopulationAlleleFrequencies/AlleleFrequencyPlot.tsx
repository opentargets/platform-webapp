import { Box, Typography } from "ui";

const populationLabels = {
  afr_adj: "African/African-American",
  amr_adj: "American Admixed/Latino",
  asj_adj: "Ashkenazi Jewish",
  eas_adj: "East Asian",
  fin_adj: "Finnish",
  nfe_adj: "Non-Finnish European",
  ami_adj: "Amish", // from https://www.pharmgkb.org/variant/PA166175994
  mid_adj: "Middle Eastern", // guessed from: https://gnomad.broadinstitute.org/variant/1-154453788-C-T?dataset=gnomad_r4
  sas_adj: "South Asian", // from https://www.pharmgkb.org/variant/PA166175994
  remaining_adj: "Other",
};

function AlleleFrequencyPlot({ data, dash = false }) {
  let orderOfMag = -2;
  for (const { alleleFrequency } of data) {
    if (alleleFrequency > 0 && alleleFrequency < 1) {
      orderOfMag = Math.min(orderOfMag, Math.floor(Math.log10(alleleFrequency)));
    }
  }
  const dps = Math.min(6, -orderOfMag + 1);

  // sort rows alphabetically on population label - but put "other" last
  const rows = data
    .map(({ populationName, alleleFrequency }) => ({
      label: populationLabels[populationName] ?? populationName,
      alleleFrequency,
    }))
    .sort((a, b) => (a.label < b.label ? -1 : 1));
  const otherIndex = rows.findIndex((row) => row.label === "Other");
  if (otherIndex !== -1) {
    rows.push(rows.splice(otherIndex, 1)[0]);
  }

  return (
    <Box display="flex" flexDirection="column" gap={dash ? 0.125 : 0.25}>
      {rows.map((row) => (
        <BarGroup dataRow={row} key={row.label} dps={dps} dash={dash} />
      ))}
    </Box>
  );
}

function BarGroup({ dataRow: { label, alleleFrequency }, dps, dash }) {
  return (
    <Box display="flex" gap={1} alignItems="center" width="100%" data-testid="allele-frequency-bar">
      <Typography
        width={170}
        fontSize={dash ? "13px" : "13.5px"}
        variant="body2"
        textAlign="right"
        sx={dash ? { lineHeight: 1.4 } : undefined}
      >
        {label}
      </Typography>
      <Box
        sx={{
          flexGrow: 2,
          background: (theme) => theme.palette.grey[300],
          height: "9px",
        }}
      >
        <Box
          sx={{
            width: `${+alleleFrequency * 100}%`,
            height: "100%",
            backgroundColor: "primary.main",
          }}
        />
      </Box>
      <Typography
        width="60px"
        fontSize={dash ? "12.5px" : "12px"}
        variant="body2"
        lineHeight={dash ? 1.4 : 0.8}
      >
        {alleleFrequency === 0 ? 0 : alleleFrequency.toFixed(dps)}
      </Typography>
    </Box>
  );
}

export default AlleleFrequencyPlot;
