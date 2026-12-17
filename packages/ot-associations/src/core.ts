/**
 * Lightweight entry point: data helpers and static datasets with no React
 * components. Import from here, not from the main index, in code that is not
 * lazily loaded with the associations view, so the view stays in its own chunk.
 */
export { getAssociationsQueryVariables } from "./associationsUtils/queryVariables";
export { default as dataSourcesAssoc } from "./static_datasets/dataSourcesAssoc";
export type { DataSourceDef } from "./static_datasets/dataSourcesAssoc";
export { ENTITY } from "./types";
