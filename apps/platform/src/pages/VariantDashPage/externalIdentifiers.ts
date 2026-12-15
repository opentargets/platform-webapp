import type { VariantPageDataType } from "./types";

type ExternalSource = {
  label: string;
  url: (id: string, variant: VariantPageDataType) => string;
};

const sources: Record<string, ExternalSource> = {
  ensembl_variation: {
    label: "Ensembl",
    url: (id) => `https://www.ensembl.org/Homo_sapiens/Variation/Explore?v=${id}`,
  },
  gnomad: {
    label: "gnomAD",
    url: (id) => `https://gnomad.broadinstitute.org/variant/${id}?dataset=gnomad_r4`,
  },
  protvar: {
    label: "ProtVar",
    url: (_, variant) =>
      `https://www.ebi.ac.uk/ProtVar/query?chromosome=${variant.chromosome}&genomic_position=${variant.position}&reference_allele=${variant.referenceAllele}&alternative_allele=${variant.alternateAllele}`,
  },
  clinvar: {
    label: "ClinVar",
    url: (id) => `https://www.ncbi.nlm.nih.gov/clinvar/variation/${id}`,
  },
  omim: {
    label: "OMIM",
    url: (id) => `https://www.omim.org/entry/${id}`,
  },
};

export function getExternalIdentifiers(variant: VariantPageDataType) {
  const grouped = new Map<
    string,
    { source: string; label: string; ids: { id: string; url: string }[] }
  >();

  for (const { id, source } of variant.dbXrefs ?? []) {
    const config = sources[source];
    if (!config) continue;
    let group = grouped.get(source);
    if (!group) {
      group = { source, label: config.label, ids: [] };
      grouped.set(source, group);
    }
    if (!group.ids.some((item) => item.id === id)) {
      group.ids.push({ id, url: config.url(id, variant) });
    }
  }

  return [...grouped.values()];
}
