import { Box } from "@mui/material";
import {
  type AssociationsControl,
  type AssociationsNavigation,
  type AssociationsTable,
  AssociationsView,
  DISEASE_ASSOCIATIONS_QUERY,
  ENTITY,
  TARGET_ASSOCIATIONS_QUERY,
} from "@ot/associations";
import { getConfig } from "@ot/config";
import { PPP_WEB_URL } from "@ot/constants";
import { associationsSections } from "sections";
import { getApp } from "../shared/createWidgetEntry";

export type AssociationsWidgetProps =
  | { entity: "disease"; id: string; rowsFilter?: string[]; table?: AssociationsTable }
  | { entity: "target"; id: string; rowsFilter?: string[]; table?: undefined };

// The host already chose the rows (rowsFilter), so no upload; how export should work
// inside an MCP app is still open, so no export either.
const CONTROLS: AssociationsControl[] = ["advancedFilters", "columnOptions", "displayMode"];

const PUBLIC_WEB_URL = "https://platform.opentargets.org";
const webUrl = getConfig().profile?.isPartnerPreview ? PPP_WEB_URL : PUBLIC_WEB_URL;

function openLink(url: string) {
  getApp()
    ?.openLink({ url })
    .catch(() => {});
}

// A sandboxed iframe can't navigate or reliably open popups: platform paths become full
// platform URLs, and every link opens through the host.
const navigation: AssociationsNavigation = {
  openPage: (path) => openLink(`${webUrl}${path}`),
  openExternal: openLink,
};

export default function AssociationsWidget({
  entity,
  id,
  rowsFilter,
  table,
}: AssociationsWidgetProps) {
  const isDisease = entity === "disease";
  return (
    <Box sx={{ px: 2, pb: 2, overflowX: "auto" }}>
      <AssociationsView
        key={`${entity}:${id}`}
        id={id}
        entity={isDisease ? ENTITY.DISEASE : ENTITY.TARGET}
        query={isDisease ? DISEASE_ASSOCIATIONS_QUERY : TARGET_ASSOCIATIONS_QUERY}
        rowsFilter={rowsFilter}
        defaultTable={table}
        sections={associationsSections}
        controls={CONTROLS}
        stateStore="memory"
        navigation={navigation}
      />
    </Box>
  );
}
