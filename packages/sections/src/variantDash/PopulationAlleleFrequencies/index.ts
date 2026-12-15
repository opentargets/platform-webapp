import { lazy } from "react";
import type { Variant } from "@ot/constants";

export const definition = {
  id: "population_allele_frequencies",
  name: "Population Allele Frequencies",
  shortName: "AF",
  hasData: (data: Variant) => (data.alleleFrequencies?.length || 0) > 0,
};

export { default as Summary } from "./Summary";

export const getBodyComponent = () => lazy(() => import("./Body"));
