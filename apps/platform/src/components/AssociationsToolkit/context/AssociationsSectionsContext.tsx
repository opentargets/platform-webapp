import { createContext, useContext } from "react";
import type { ComponentType, ReactNode } from "react";

/** Section body components keyed by section id (e.g. "drugs", "eva"). */
export type SectionMap = ReadonlyMap<string, ComponentType<any>>;

/**
 * Sections rendered when a cell is expanded, one map per displayed table:
 * `prioritisations` holds target sections, `associations` holds evidence sections.
 * Supplied by the host app so the toolkit does not depend on any section set.
 */
export type AssociationsSections = {
  prioritisations?: SectionMap;
  associations?: SectionMap;
};

const AssociationsSectionsContext = createContext<AssociationsSections>({});

type AssociationsSectionsProviderProps = {
  sections?: AssociationsSections;
  children: ReactNode;
};

export function AssociationsSectionsProvider({
  sections = {},
  children,
}: AssociationsSectionsProviderProps) {
  return (
    <AssociationsSectionsContext.Provider value={sections}>
      {children}
    </AssociationsSectionsContext.Provider>
  );
}

export function useAotfSections(): AssociationsSections {
  return useContext(AssociationsSectionsContext);
}
