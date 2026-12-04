/**
 * Category color palette shared between the card view (category chips,
 * filter checkboxes) and the graph view (node fill/stroke), so a category
 * means the same thing in both places instead of two disconnected color
 * languages.
 *
 * Keyed by category name (not index) so a category's color stays stable as
 * the live API's category list grows or shrinks over time - unlike an
 * index-based scheme, where inserting a category upstream would silently
 * reassign every hue after it.
 */

/**
 * Category label for the Open Targets projects (OTAR) datasets. Their
 * RecordSet descriptions carry no "[Category]" tag, so they are assigned
 * here instead of parsed; coloured with the platform's primary blue.
 */
export const OT_PROJECTS_CATEGORY = 'Open Targets Projects';

/** Dataset ids that belong to the Open Targets projects category. */
const OT_PROJECTS_DATASET_IDS = new Set(['otar']);

/**
 * The categories a dataset belongs to: those in its description's trailing
 * "[A, B]" tag, or the Open Targets projects category for the OTAR datasets,
 * which ship untagged. Shared by the card view and the network graph so a
 * dataset is labelled and coloured the same in both.
 */
export const resolveCategories = (id: string, description = ''): string[] => {
  const match = description.match(/\[(.*?)\]/);
  if (match && match[0] !== '[]') {
    return match[1].split(',').map(c => c.trim()).filter(Boolean);
  }
  return OT_PROJECTS_DATASET_IDS.has(id) ? [OT_PROJECTS_CATEGORY] : [];
};

const CATEGORY_COLORS: Record<string, string> = {
  'Target-Disease': '#F0BA70',
  Target: '#F55D73',
  Disease: '#92ACC4',
  Drug: '#C77F92',
  Genetics: '#078F91',
  Ontology: '#447899',
  Literature: '#B18FC5',
  [OT_PROJECTS_CATEGORY]: '#3489ca',
};

const OVERFLOW_COLOR = '#757575';

/** Look up a category's color; categories outside the fixed set fold into a shared neutral. */
export const getCategoryColor = (category: string): string =>
  CATEGORY_COLORS[category] ?? OVERFLOW_COLOR;

export default CATEGORY_COLORS;
