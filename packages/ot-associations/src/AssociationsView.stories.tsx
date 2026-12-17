import type { Meta, StoryObj } from "@storybook/react-vite";
import { associationsSections } from "sections";
import { fn } from "storybook/test";
import AssociationsView from "./AssociationsView";
import { DISEASE_ASSOCIATIONS_QUERY, TARGET_ASSOCIATIONS_QUERY } from "./queries";
import { ENTITY } from "./types";

// The stories query the live API (see apps/docs/.storybook/preview-head.html) and
// keep their state in memory, so each story starts clean and the docs URL stays put.
// Page and link clicks show up in the Actions panel instead of navigating.
// Expanding a cell renders the same evidence and target sections as the platform
// (`associationsSections` from the sections package).
const meta = {
  title: "Packages/associations/AssociationsView",
  component: AssociationsView,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    query: { control: false },
    rowsFilter: { control: "object" },
    sections: { control: false },
    analysisMenuItems: { control: false },
    navigation: { control: false },
    defaultTable: { control: "inline-radio", options: ["associations", "prioritisations"] },
    controls: {
      control: "check",
      options: ["advancedFilters", "columnOptions", "upload", "export", "displayMode"],
    },
  },
  args: {
    sections: associationsSections,
    stateStore: "memory",
    navigation: { openPage: fn().mockName("openPage"), openExternal: fn().mockName("openExternal") },
  },
} satisfies Meta<typeof AssociationsView>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Diseases associated with a target (BRAF). */
export const TargetAssociations: Story = {
  args: {
    id: "ENSG00000157764",
    entity: ENTITY.TARGET,
    query: TARGET_ASSOCIATIONS_QUERY,
  },
};

// APOE, APP, PSEN1
const ALZHEIMER_TARGETS = ["ENSG00000130203", "ENSG00000142192", "ENSG00000080815"];

/**
 * A disease's associations filtered to a list of targets, as an assistant would
 * answer "what is the evidence linking Alzheimer disease to APOE, APP and PSEN1?".
 * Unlike pinning, which keeps every row and puts the pinned ones on top, the
 * table holds only the given targets.
 *
 * `rowsFilter` does not filter in the browser. The ids go to the API as the
 * query's `rowsFilter` variable (the `Bs` filter of `associatedTargets`), so the
 * response only holds those rows and the row count is how many of them matched.
 * Everything else works as on the full table:
 *
 * - each score is the same as in the full table, the filter only drops rows;
 * - sorting, paging, advanced filters and the name search apply within the given
 *   ids, so a filter that excludes one of them hides it;
 * - an id with no association to the disease (or an unknown id) is left out.
 *
 * Edit `rowsFilter` in the controls to change the ids. Click a cell to open that
 * data source's evidence for the pair.
 */
export const DiseaseFilteredByTargets: Story = {
  name: "Disease filtered by targets",
  args: {
    id: "MONDO_0004975",
    entity: ENTITY.DISEASE,
    query: DISEASE_ASSOCIATIONS_QUERY,
    rowsFilter: ALZHEIMER_TARGETS,
  },
};

/**
 * The same targets on the target prioritisation factors table (`defaultTable:
 * "prioritisations"`): target properties such as tractability, safety and
 * genetic constraint instead of the evidence by data source. The user can still
 * switch tables with the toggle on the right.
 */
export const DiseaseFilteredByTargetsPrioritisation: Story = {
  name: "Disease filtered by targets: prioritisation factors",
  args: {
    ...DiseaseFilteredByTargets.args,
    defaultTable: "prioritisations",
  },
};

/**
 * The view as an embed would show it (an MCP app, a report): the host already
 * chose the targets, so `controls` leaves out uploading another list and the
 * export menu. Only advanced filters, column options and the table switch stay.
 * Tick the controls in the panel to try other sets.
 */
export const DiseaseFilteredByTargetsEmbedded: Story = {
  name: "Disease filtered by targets: embedded",
  args: {
    ...DiseaseFilteredByTargets.args,
    controls: ["advancedFilters", "columnOptions", "displayMode"],
  },
};
