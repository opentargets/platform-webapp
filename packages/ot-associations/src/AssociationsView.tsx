import type { ReactNode } from "react";
import { Box } from "ui";
import type { DocumentNode } from "graphql";
import ActiveFiltersPanel from "./components/controls/ActiveFiltersPanel";
import DataUploader from "./components/data/DataUploader";
import ExportMenu from "./components/controls/ExportMenu";
import FacetsSearch from "./components/controls/FacetsSearch";
import { AssociationsQueryProvider } from "./context/AssociationsQueryContext";
import { AssociationsURLProvider } from "./context/AssociationsURLContext";
import {
  type AssociationsStateStore,
  AssociationsStoreProvider,
} from "./context/AssociationsStoreContext";
import {
  type AssociationsNavigation,
  AssociationsNavigationProvider,
} from "./context/AssociationsNavigationContext";
import { AssociationsDataProvider } from "./context/AssociationsDataContext";
import {
  type AssociationsSections,
  AssociationsSectionsProvider,
} from "./context/AssociationsSectionsContext";
import {
  AssociationsFocusProvider,
  ColumnOptionsMenu,
  DisplayModeSwitch,
  TableAssociations,
} from "./index";
import { ENTITY } from "./types";
import AnalysisMenu from "./components/AnalysisMenu";
import { DISPLAY_MODE } from "./associationsUtils";

/** Toolbar controls that `controls` can show. */
export type AssociationsControl =
  | "advancedFilters"
  | "columnOptions"
  | "upload"
  | "export"
  | "displayMode";

export type AssociationsTable = (typeof DISPLAY_MODE)[keyof typeof DISPLAY_MODE];

const ALL_CONTROLS: AssociationsControl[] = [
  "advancedFilters",
  "columnOptions",
  "upload",
  "export",
  "displayMode",
];

interface AssociationsViewProps {
  id: string;
  entity: ENTITY;
  query: DocumentNode;
  /**
   * Ids of the only rows to show: targets on a disease view, diseases on a target
   * view (the query's `Bs` filter). Unknown ids are dropped; empty shows every row.
   */
  rowsFilter?: string[];
  /** Section components rendered when a table cell is expanded. */
  sections?: AssociationsSections;
  /** Items for the "Analysis" menu; the menu is hidden when omitted. */
  analysisMenuItems?: ReactNode;
  /**
   * Where the view keeps its state: `url` (default) for shareable links on a page,
   * `memory` when the URL is not the view's own (Storybook, MCP apps, several views).
   */
  stateStore?: AssociationsStateStore;
  /**
   * How row menus and docs links open pages: `openPage(path)` for platform paths
   * (default: the host's React Router), `openExternal(url)` for external links
   * (default: a new tab).
   */
  navigation?: Partial<AssociationsNavigation>;
  /**
   * Table shown first: `associations` (default) or `prioritisations` (target
   * prioritisation factors, disease views only). The user can still switch when
   * the `displayMode` control is shown.
   */
  defaultTable?: AssociationsTable;
  /**
   * Toolbar controls to show, in their usual order whatever the order given here.
   * Default: all of them. The Analysis menu follows `analysisMenuItems` instead.
   */
  controls?: AssociationsControl[];
}

const AssociationsView = ({
  id,
  entity,
  query,
  rowsFilter,
  sections,
  analysisMenuItems,
  stateStore = "url",
  navigation,
  defaultTable = DISPLAY_MODE.ASSOCIATIONS,
  controls = ALL_CONTROLS,
}: AssociationsViewProps) => {
  const shows = (control: AssociationsControl) => controls.includes(control);
  // Target views have no prioritisation table.
  const initialTable = entity === ENTITY.DISEASE ? defaultTable : DISPLAY_MODE.ASSOCIATIONS;

  return (
    <AssociationsNavigationProvider navigation={navigation}>
      <AssociationsStoreProvider store={stateStore}>
        <AssociationsQueryProvider id={id} entity={entity} query={query} rowsFilter={rowsFilter}>
          <AssociationsURLProvider defaultTable={initialTable}>
            <AssociationsDataProvider>
              <AssociationsSectionsProvider sections={sections}>
                <AssociationsFocusProvider>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: { xs: 2, lg: 2 },
                      mt: 4,
                      mb: 1,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        flexDirection: { xs: "column", lg: "row" },
                      }}
                    >
                      <Box display="flex" sx={{ ml: -2 }}>
                        {shows("advancedFilters") && <FacetsSearch />}
                        {shows("columnOptions") && <ColumnOptionsMenu />}
                        {shows("upload") && <DataUploader />}
                        {shows("export") && <ExportMenu />}
                        <AnalysisMenu>{analysisMenuItems}</AnalysisMenu>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "end" }}>
                      {shows("displayMode") && <DisplayModeSwitch />}
                    </Box>
                  </Box>
                  <ActiveFiltersPanel />
                  <TableAssociations />
                </AssociationsFocusProvider>
              </AssociationsSectionsProvider>
            </AssociationsDataProvider>
          </AssociationsURLProvider>
        </AssociationsQueryProvider>
      </AssociationsStoreProvider>
    </AssociationsNavigationProvider>
  );
};

export default AssociationsView;
