export type VariantPageDataType = {
  dbXrefs?: { id: string; source: string }[];
  chromosome: string;
  position: number;
  referenceAllele: string;
  alternateAllele: string;
  variantDescription?: string | null;
  mostSevereConsequence?: {
    id: string;
    label: string;
  } | null;
};
