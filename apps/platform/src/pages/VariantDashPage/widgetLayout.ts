import { VariantDash } from "sections";
import type { DashboardLayoutGroup } from "ui";

export const widgetAliases = {
  alleles: VariantDash.PopulationAlleleFrequencies.definition.id,
  effect: VariantDash.VariantEffect.definition.id,
  consequences: VariantDash.VariantEffectPredictor.definition.id,
  structure: VariantDash.MolecularStructure.definition.id,
  region: VariantDash.VariantGenomicRegion.definition.id,
  gwas: VariantDash.GWASCredibleSets.definition.id,
  qtl: VariantDash.QTLCredibleSets.definition.id,
};

export const widgetLayout = [
  {
    columns: [
      { stack: ["alleles", "effect", "consequences"] },
      { stack: ["structure", "region"] },
      { stack: ["gwas", "qtl"] },
    ],
    widths: {
      xs: "stack",
      lg: [4, 5, 3],
    },
  },
] satisfies DashboardLayoutGroup[];
