import { z } from "zod";
import type { WidgetDef } from "./types.js";

/**
 * Associations on the fly (@ot/associations): one bundle serves both tools; the widget
 * tells disease from target views by which id argument it gets (efoId or ensemblId).
 *
 * Expanded cells render the platform's evidence and target sections, and some of those
 * fetch outside the GraphQL API: Europe PMC (Bibliography, literature evidence),
 * AlphaFold and UniProt (MolecularStructure), SwissBioPics (SubcellularLocation).
 */
const SECTION_CONNECT_DOMAINS = [
  "https://www.ebi.ac.uk",
  "https://alphafold.ebi.ac.uk",
  "https://rest.uniprot.org",
  "https://www.swissbiopics.org",
];

/** Upper bound on a row list, so one call can't turn into an unbounded API filter. */
const MAX_ROW_IDS = 500;

const ROWS_NOTE =
  "Only the listed rows come back, scored and ranked as in the full table; ids with no " +
  "association are left out. Leave it out to show every row. Resolve names to ids first " +
  "(for example with the Open Targets search tool).";

export const diseaseAssociationsWidget: WidgetDef = {
  toolName: "get_disease_associations_widget",
  description:
    "Get an interactive associations-on-the-fly table for a disease: the targets associated " +
    "with it, with the overall association score and one score per data type and data " +
    "source. The user can filter, reweight data sources, sort, page and expand a cell to " +
    "see its evidence. Pass targetIds to look at specific targets only, and " +
    'table: "prioritisations" to open the target prioritisation factors (tractability, ' +
    "safety, …) instead of the evidence scores.",
  inputParam: {
    name: "efoId",
    description: "Disease ID (EFO, MONDO, …), e.g. MONDO_0004975 for Alzheimer disease",
  },
  inputSchema: {
    efoId: z
      .string()
      .describe("Disease ID (EFO, MONDO, …), e.g. MONDO_0004975 for Alzheimer disease"),
    targetIds: z
      .array(z.string())
      .max(MAX_ROW_IDS)
      .optional()
      .describe(`Ensembl gene IDs of the targets to show, e.g. ["ENSG00000130203"]. ${ROWS_NOTE}`),
    table: z
      .enum(["associations", "prioritisations"])
      .optional()
      .describe(
        'Table shown first: "associations" (evidence scores, default) or "prioritisations" ' +
          "(target prioritisation factors). The user can switch between them."
      ),
  },
  uriPrefix: "ui://ot-mcp/disease-associations",
  bundleFile: "associations.js",
  title: "Disease Associations Widget",
  successMessage: "Disease associations widget rendered successfully in the chat interface.",
  extraConnectDomains: SECTION_CONNECT_DOMAINS,
};

export const targetAssociationsWidget: WidgetDef = {
  toolName: "get_target_associations_widget",
  description:
    "Get an interactive associations-on-the-fly table for a target: the diseases associated " +
    "with it, with the overall association score and one score per data type and data " +
    "source. The user can filter, reweight data sources, sort, page and expand a cell to " +
    "see its evidence. Pass diseaseIds to look at specific diseases only.",
  inputParam: {
    name: "ensemblId",
    description: "Ensembl gene ID, e.g. ENSG00000157764 for BRAF",
  },
  inputSchema: {
    ensemblId: z.string().describe("Ensembl gene ID, e.g. ENSG00000157764 for BRAF"),
    diseaseIds: z
      .array(z.string())
      .max(MAX_ROW_IDS)
      .optional()
      .describe(`Disease IDs (EFO, MONDO, …) of the diseases to show. ${ROWS_NOTE}`),
  },
  uriPrefix: "ui://ot-mcp/target-associations",
  bundleFile: "associations.js",
  title: "Target Associations Widget",
  successMessage: "Target associations widget rendered successfully in the chat interface.",
  extraConnectDomains: SECTION_CONNECT_DOMAINS,
};
