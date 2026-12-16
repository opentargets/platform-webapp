import evidenceSections from "./evidenceSections";
import targetSections from "./targetSections";

/**
 * Sections shown when an associations-on-the-fly cell is expanded, in the shape the
 * `sections` prop of `AssociationsView` (@ot/associations) takes: target sections
 * for the prioritisation view, evidence sections for the associations view.
 */
export const associationsSections = {
  prioritisations: targetSections,
  associations: evidenceSections,
};
