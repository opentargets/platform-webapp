import { DiseaseDash } from "sections";
import type { DashboardLayoutGroup } from "ui";

export const widgetAliases = {
  associations: DiseaseDash.TargetAssociations.definition.id,
  ontology: DiseaseDash.Ontology.definition.id,
  phenotypes: DiseaseDash.Phenotypes.definition.id,
  drugs: DiseaseDash.Drugs.definition.id,
  bibliography: DiseaseDash.Bibliography.definition.id,
};

export const widgetLayout = [
  {
    columns: ["ontology"],
    widths: { xs: [1] },
  },
  {
    columns: [{ stack: ["phenotypes", "drugs", "bibliography"] }, { stack: ["associations"] }],
    widths: {
      xs: "stack",
      lg: [7, 5],
    },
  },
] satisfies DashboardLayoutGroup[];
