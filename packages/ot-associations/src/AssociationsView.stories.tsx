import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import AssociationsView from "./AssociationsView";
import { DISEASE_ASSOCIATIONS_QUERY, TARGET_ASSOCIATIONS_QUERY } from "./queries";
import { ENTITY } from "./types";

// The stories query the live API (see apps/docs/.storybook/preview-head.html) and
// keep their state in memory, so each story starts clean and the docs URL stays put.
// Page and link clicks show up in the Actions panel instead of navigating.
// Expanded cells render nothing: the evidence and target sections are platform
// code, passed in through the `sections` prop.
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
  },
  args: {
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

/** Targets associated with a disease (Alzheimer disease). */
export const DiseaseAssociations: Story = {
  args: {
    id: "MONDO_0004975",
    entity: ENTITY.DISEASE,
    query: DISEASE_ASSOCIATIONS_QUERY,
  },
};

/**
 * Only the given targets for a disease, as an assistant would answer "what is the
 * evidence linking Alzheimer disease to APOE, APP and PSEN1?". The ids go to the
 * query's `Bs` filter; edit `rowsFilter` in the controls to change them.
 */
export const DiseaseWithTargets: Story = {
  name: "Disease × targets",
  args: {
    id: "MONDO_0004975",
    entity: ENTITY.DISEASE,
    query: DISEASE_ASSOCIATIONS_QUERY,
    // APOE, APP, PSEN1
    rowsFilter: ["ENSG00000130203", "ENSG00000142192", "ENSG00000080815"],
  },
};
