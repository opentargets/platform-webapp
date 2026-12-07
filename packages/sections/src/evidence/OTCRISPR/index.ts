import { lazy } from "react";
import { isPrivateEvidenceSection } from "@ot/constants";
import { type EvidenceData, hasEvidence } from "../types";

const id = "ot_crispr";
export const definition = {
  id,
  name: "Open Targets CRISPR",
  shortName: "OT",
  hasData: (data: EvidenceData) => hasEvidence(data, "otCrispr"),
  isPrivate: isPrivateEvidenceSection(id),
};

export { default as Summary } from "./Summary";
export const getBodyComponent = () => lazy(() => import("./Body")); 