import { Field, Link, Box, Typography, XRefLinks } from "ui";
import { identifiersOrgLink } from "@ot/utils";
import { getExternalIdentifiers } from "./externalIdentifiers";
import type { VariantPageDataType } from "./types";

function ProfileHeader({ variant }: { variant: VariantPageDataType }) {
  const consequence = variant.mostSevereConsequence;
  const externalIdentifiers = getExternalIdentifiers(variant);

  return (
    <Box>
      <Typography variant="subtitle2">Description</Typography>
      <Typography variant="body2" sx={{ whiteSpace: "pre-line", mb: 2 }}>
        {variant.variantDescription || "No description available"}
      </Typography>
      <Field loading={false} title="Location (GRCh38)" testId="field-grch38-location">
        {variant.chromosome}:{variant.position}
      </Field>
      <Box sx={{ mt: 1, overflowWrap: "anywhere" }}>
        <Field loading={false} title="Reference allele" testId="field-reference-allele">
          {variant.referenceAllele}
        </Field>
      </Box>
      <Box sx={{ mt: 1, overflowWrap: "anywhere" }}>
        <Field loading={false} title="Alternative allele (effect allele)" testId="field-alternative-allele">
          {variant.alternateAllele}
        </Field>
      </Box>
      {externalIdentifiers.length > 0 && (
        <Box sx={{ mt: 2 }} data-testid="external-links">
          <Typography variant="subtitle2">External identifiers</Typography>
          {externalIdentifiers.map((group) => (
            <Typography
              key={group.source}
              variant="body2"
              sx={{ mt: 0.5, overflowWrap: "anywhere" }}
            >
              <XRefLinks
                label={group.label}
                urlStem=""
                urlBuilder={(id) => group.ids.find((item) => item.id === id)!.url}
                ids={group.ids.map((item) => item.id)}
                limit={group.ids.length}
              />
            </Typography>
          ))}
        </Box>
      )}
      <Typography variant="subtitle2" mt={2}>
        Ensembl Variant Effect Predictor (Ensembl VEP)
      </Typography>
      <Field loading={false} title="Most severe consequence" testId="field-most-severe-consequence">
        {consequence ? (
          <Link external to={identifiersOrgLink("SO", consequence.id.slice(3))}>
            {consequence.label.replace(/_/g, " ")}
          </Link>
        ) : (
          "Not available"
        )}
      </Field>
    </Box>
  );
}

export default ProfileHeader;
