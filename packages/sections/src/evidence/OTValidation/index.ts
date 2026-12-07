import { lazy } from "react";
import { isPrivateEvidenceSection } from "@ot/constants";
import { type EvidenceData, hasEvidence } from "../types";

const id = "ot_crispr_validation";
export const definition = {
  id,
  name: "Open Targets Validation CRISPR",
  shortName: "VL",
  hasData: (data: EvidenceData) => hasEvidence(data, "otCrisprValidation"),
  isPrivate: isPrivateEvidenceSection(id),
};

export { default as Summary } from "./Summary";
export const getBodyComponent = () => lazy(() => import("./Body")); 