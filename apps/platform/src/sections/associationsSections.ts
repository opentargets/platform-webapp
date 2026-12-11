import type { AssociationsSections } from "@ot/associations";
import evidenceSections from "./evidenceSections";
import targetSections from "./targetSections";

/** Sections shown when an associations-on-the-fly cell is expanded. */
const associationsSections: AssociationsSections = {
  prioritisations: targetSections,
  associations: evidenceSections,
};

export default associationsSections;
