import { mountWidget } from "../shared/createWidgetEntry";
import AssociationsWidget, { type AssociationsWidgetProps } from "./AssociationsWidget";

function stringList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const ids = value.filter((v): v is string => typeof v === "string" && v.length > 0);
  return ids.length ? ids : undefined;
}

// One bundle serves get_disease_associations_widget (efoId) and
// get_target_associations_widget (ensemblId): the id argument says which view to open.
mountWidget<AssociationsWidgetProps>({
  appName: "ot-associations-widget",
  cacheKey: "ot-aotf",
  extractArgs: (args) => {
    if (typeof args.efoId === "string") {
      const table = args.table === "prioritisations" ? "prioritisations" : "associations";
      return {
        entity: "disease",
        id: args.efoId,
        rowsFilter: stringList(args.targetIds),
        table,
      };
    }
    if (typeof args.ensemblId === "string") {
      return { entity: "target", id: args.ensemblId, rowsFilter: stringList(args.diseaseIds) };
    }
    return null;
  },
  component: AssociationsWidget,
});
