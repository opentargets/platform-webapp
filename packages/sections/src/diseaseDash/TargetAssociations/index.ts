import { lazy } from "react";

export const definition = {
  id: "target_associations",
  name: "Associated Targets",
  shortName: "TA",
  hasData: () => true,
};

export const Summary = () => null;

export const getBodyComponent = () => lazy(() => import("./Body"));
