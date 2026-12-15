import type { Disease } from "@ot/constants";
import { Box, ExternalLink, ProfileChipList, Typography, XRefLinks } from "ui";

export type DiseaseDashMetadata = Pick<Disease, "id" | "description" | "dbXRefs" | "synonyms">;

const externalSources: Record<string, { label: string; urlStem: string }> = {
  mondo: { label: "MONDO", urlStem: "http://purl.obolibrary.org/obo/MONDO_" },
  mesh: { label: "MeSH", urlStem: "https://identifiers.org/mesh:" },
  ncit: { label: "NCIt", urlStem: "https://identifiers.org/ncit:" },
  meddra: { label: "MedDRA", urlStem: "https://identifiers.org/meddra:" },
  umls: { label: "UMLS", urlStem: "https://identifiers.org/umls:" },
  orphanet: { label: "ORPHANET", urlStem: "https://identifiers.org/orphanet:" },
  icd10: { label: "ICD10", urlStem: "https://identifiers.org/icd:" },
  omim: { label: "OMIM", urlStem: "https://www.omim.org/entry/" },
};

function getExternalIdentifiers(dbXRefs: DiseaseDashMetadata["dbXRefs"]) {
  const groups = new Map<string, Set<string>>();
  for (const xref of dbXRefs) {
    const [prefix, id] = xref.split(":");
    const source = prefix.toLowerCase();
    if (!id || !externalSources[source]) continue;
    const ids = groups.get(source) ?? new Set<string>();
    ids.add(id);
    groups.set(source, ids);
  }
  return [...groups].map(([source, ids]) => ({
    source,
    ...externalSources[source],
    ids: [...ids],
  }));
}

function getSynonymChips(synonyms: DiseaseDashMetadata["synonyms"]) {
  const groups = new Map<string, Set<string>>();
  for (const { relation, terms } of synonyms) {
    for (const term of terms) {
      if (!term) continue;
      const relations = groups.get(term) ?? new Set<string>();
      relations.add(relation);
      groups.set(term, relations);
    }
  }
  return [...groups].map(([label, relations]) => ({ label, tooltip: [...relations].join(", ") }));
}

function ProfileHeader({ disease }: { disease: DiseaseDashMetadata }) {
  const synonyms = getSynonymChips(disease.synonyms ?? []);
  const externalIdentifiers = getExternalIdentifiers(disease.dbXRefs ?? []);

  return (
    <Box>
      <Typography variant="subtitle2">Description</Typography>
      <Typography variant="body2" sx={{ whiteSpace: "pre-line", mb: 2 }}>
        {disease.description || "No description available"}
      </Typography>
      <ProfileChipList title="Synonyms" loading={false}>
        {synonyms}
      </ProfileChipList>
      <Box sx={{ mt: 2 }} data-testid="external-links">
        <Typography variant="subtitle2">External identifiers</Typography>
        <Typography variant="body2" sx={{ mt: 0.5, overflowWrap: "anywhere" }}>
          {disease.id.startsWith("OTAR") ? (
            `EFO: ${disease.id}`
          ) : (
            <ExternalLink
              title="EFO"
              id={disease.id}
              url={`https://www.ebi.ac.uk/ols4/ontologies/efo/terms?short_form=${disease.id}`}
            />
          )}
        </Typography>
        {externalIdentifiers.map(({ source, label, urlStem, ids }) => (
          <Typography key={source} variant="body2" sx={{ mt: 0.5, overflowWrap: "anywhere" }}>
            <XRefLinks label={label} urlStem={urlStem} ids={ids} limit={ids.length} />
          </Typography>
        ))}
      </Box>
    </Box>
  );
}

export default ProfileHeader;
