import { naLabel, type Target, type VariantTranscriptConsequence } from "@ot/constants";
import { identifiersOrgLink } from "@ot/utils";
import { Fragment } from "react";
import { Box, Chip, Link, Tooltip } from "ui";

export type TranscriptConsequenceRow = Pick<
  VariantTranscriptConsequence,
  | "aminoAcidChange"
  | "codons"
  | "impact"
  | "transcriptId"
  | "uniprotAccessions"
  | "variantConsequences"
> & {
  target?: Pick<Target, "id" | "approvedSymbol" | "biotype"> | null;
};

export function formatVariantConsequenceLabel(label: string) {
  return label.replace(/_/g, " ");
}

export function formatDashConsequenceLabel(label: string) {
  return formatVariantConsequenceLabel(label.replace(/_(?:gene_)?variant$/, ""));
}

export function GeneCell({
  target,
  transcriptId,
  uniprotAccessions,
}: Pick<TranscriptConsequenceRow, "target" | "transcriptId" | "uniprotAccessions">) {
  if (!target) return naLabel;

  return (
    <>
      <Tooltip
        showHelpIcon
        title={
          <>
            {transcriptId && (
              <Box>
                <b>Ensembl canonical transcript: </b>
                <br />
                <Link external to={identifiersOrgLink("ensembl", transcriptId)}>
                  {transcriptId}
                </Link>
              </Box>
            )}
            {uniprotAccessions?.length > 0 && (
              <>
                <b>Protein:</b>
                <br />
                {uniprotAccessions.map((id, i) => (
                  <Fragment key={id}>
                    <Link external to={`https://identifiers.org/uniprot:${id}`} footer={false}>
                      {id}
                    </Link>
                    {i < uniprotAccessions.length - 1 && ", "}
                  </Fragment>
                ))}
              </>
            )}
          </>
        }
      >
        <Link asyncTooltip to={`../target/${target.id}`}>
          {target.approvedSymbol}
        </Link>
      </Tooltip>
      {target.biotype === "protein_coding" && (
        <>
          {" "}
          <Chip sx={{ typography: "caption" }} label="protein coding" />{" "}
        </>
      )}
    </>
  );
}

export function ConsequenceCell({
  variantConsequences,
  aminoAcidChange,
  codons,
  compact = false,
}: Pick<TranscriptConsequenceRow, "variantConsequences" | "aminoAcidChange" | "codons"> & {
  compact?: boolean;
}) {
  if (!variantConsequences?.length) return naLabel;

  const consequenceLinks = variantConsequences.map(({ id, label }, i) => {
    const shortLabel = formatDashConsequenceLabel(label);
    return (
      <Fragment key={id}>
        <Link external to={identifiersOrgLink("SO", id.slice(3))}>
          {compact
            ? shortLabel.charAt(0).toUpperCase() + shortLabel.slice(1)
            : formatVariantConsequenceLabel(label)}
        </Link>
        {i < variantConsequences.length - 1 && ", "}
      </Fragment>
    );
  });
  const content = aminoAcidChange ? (
    <Box
      component={compact ? "span" : "div"}
      sx={compact ? undefined : { display: "flex", alignItems: "center" }}
    >
      {consequenceLinks}&nbsp;{" "}
      <Chip
        component={compact ? "span" : undefined}
        sx={{ typography: "caption" }}
        label={aminoAcidChange}
      />
    </Box>
  ) : (
    consequenceLinks
  );

  return codons ? (
    <Tooltip
      title={
        <>
          <b>Trancript consequence:</b>
          <br />
          {codons}
          <br />
        </>
      }
      style=""
    >
      {content}
    </Tooltip>
  ) : (
    content
  );
}
