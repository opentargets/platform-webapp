import { lazy } from "react";
import { isPrivateEvidenceSection } from "@ot/constants";
import { type EvidenceData, hasEvidence } from "../types";

const id = "encore";
export const definition = {
  id,
  name: "Open Targets ENCORE",
  shortName: "OT",
  hasData: (data: EvidenceData) => hasEvidence(data, "encore"),
  isPrivate: isPrivateEvidenceSection(id),
};

export { default as Summary } from "./Summary";
export const getBodyComponent = () => lazy(() => import("./Body")); 