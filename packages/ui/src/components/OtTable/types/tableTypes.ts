import type { ApolloClient, DocumentNode, NormalizedCacheObject } from "@apollo/client";
import type {
  ColumnDef,
  ColumnFiltersState,
  OnChangeFn,
  RowData,
  SortingState,
  Table,
  Row as TableRow,
} from "@tanstack/table-core";
import type { ReactNode } from "react";

// presentation keys of an OtTable column that are spread onto the react-table
// column definition (see mapTableColumnToTanstackColumns)
declare module "@tanstack/table-core" {
  // biome-ignore lint/correctness/noUnusedVariables: the type parameters must match the augmented interface
  interface ColumnDefBase<TData extends RowData, TValue = unknown> {
    label?: string;
    tooltip?: ReactNode;
    numeric?: boolean;
    sticky?: boolean;
    verticalHeader?: boolean;
  }
}

export type Category = string | number | boolean;

/** Pass each controlled value together with its corresponding change handler. */
export type TableStateProps = {
  /** Categorical filters store an array of selected raw values per column. */
  columnFilters?: ColumnFiltersState;
  onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
};

/** A column of an OtTable, as written by the sections */
export type OtTableColumn<Row> = {
  id: string;
  /** header content; a plain string is also used as the export header unless `exportLabel` is set */
  label: ReactNode;
  /** adjacent columns with the same group share a second header row with this title (OtTableServer) */
  group?: string;
  renderCell?: (row: Row) => ReactNode;
  /** value used for searching/sorting; defaults to the value at `id` (dot path) */
  filterValue?: (row: Row) => unknown;
  /** Raw client value for filtering and summaries. Defaults to the dotted id path. */
  getValue?: (row: Row) => unknown;
  /** Stable public key for filters and sorting in shareable URLs. Defaults to id. */
  urlId?: string;
  /** Enable column filtering. Any filter or summary replaces global search on the table. */
  filter?: { type: "categorical"; variant?: "checkbox" };
  /** Request a column summary independently of whether the column is filterable. */
  summary?: { type: "categorical" };
  exportValue?: (row: Row) => unknown;
  exportLabel?: string;
  /** API sort field; enables server-side sorting in OtTableServer */
  sortField?: string;
  /** API search fields; their union enables server-side search in OtTableServer */
  searchFields?: string[];
  sortable?: boolean;
  comparator?: (a: Row, b: Row) => number;
  enableHiding?: boolean;
  tooltip?: ReactNode;
  numeric?: boolean;
  sticky?: boolean;
  verticalHeader?: boolean;
  width?: string;
};

export const INIT_PAGE_SIZE = 10;

/******************************
 * OT TABLE CLIENT SIDE TYPES *
 ******************************/

export type DefaultSortProp =
  | [
      {
        id: string;
        desc: boolean;
      },
    ]
  | undefined;

export type OtTableProps = TableStateProps & {
  showGlobalFilter?: boolean;
  globalFilterPlaceholderText?: string;
  tableDataLoading?: boolean;
  columns: Array<Record<string, unknown>>;
  rows: Array<Record<string, unknown>>;
  verticalHeaders?: boolean;
  order?: "asc" | "desc";
  sortBy?: string;
  defaultSortObj?: DefaultSortProp;
  dataDownloader?: boolean;
  dataDownloaderColumns?: Array<Record<string, unknown>>;
  dataDownloaderRows?: Array<Record<string, unknown>>;
  dataDownloaderFileStem?: string;
  query?: DocumentNode | string;
  variables?: Record<string, unknown>;
  showColumnVisibilityControl?: boolean;
  initialColumnVisibility?: Record<string, boolean>;
  showRowsPerPageControl?: boolean;
  showPaginationAlways?: boolean;
  loading?: boolean;
  enableMultipleRowSelection?: boolean;
  getSelectedRows?: (rows: TableRow<Record<string, unknown>>[]) => void;
  getFilteredRows?: (rows: TableRow<Record<string, unknown>>[]) => void;
  getEnteredRow?: (row: TableRow<Record<string, unknown>>) => void;
  getExitedRow?: (row: TableRow<Record<string, unknown>>) => void;
  wrapControls?: boolean | Record<string, unknown>;
};

export type loadingTableRows = {
  id: Record<string, unknown>;
};

/*************************
 * OT TABLE SEARCH TYPES *
 *************************/

export type OtTableSearchProps = {
  setGlobalSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  placeholderText?: string;
};

export type OtTableColumnVisibilityProps = {
  table: Table<any>;
};

/******************************
 * OT TABLE SERVER SIDE TYPES *
 ******************************/

export type OtTableSSPProps = {
  showGlobalFilter: boolean;
  entity: string;
  sectionName: string;
  verticalHeaders: boolean;
  columns: Array<ColumnDef<string, unknown>>;
  query: DocumentNode;
  variables: Record<string, unknown>;
  dataDownloaderFileStem: string;
  dataDownloader: boolean;
  dataDownloaderColumns?: Array<ColumnDef<string, unknown>>;
  showColumnVisibilityControl: boolean;
  setInitialRequestData: any;
  enableMultipleRowSelection: boolean;
  getSelectedRows: (r: TableRow<any>[]) => void;
};

export type OtTableSSPState = {
  count: number;
  loading: boolean;
  rows: Array<unknown>;
  cursor: null | string;
  freeTextQuery: null | string;
  initialLoading: boolean;
};

export type getTableRowsProps = {
  size: number;
  query: DocumentNode;
  cursor: string | null;
  freeTextQuery: string | null;
  variables: Record<string, unknown>;
  client: ApolloClient<NormalizedCacheObject>;
};

/*****************
 * ACTIONS TYPES *
 *****************/

export enum ActionType {
  PAGE_SIZE_CHANGE = "PAGE_SIZE_CHANGE",
  PAGE_CHANGE = "PAGE_CHANGE",
  TEXT_SEARCH = "TEXT_SEARCH",
  SET_LOADING = "SET_LOADING",
  SET_DATA = "SET_DATA",
  ADD_DATA = "ADD_DATA",
}

export type Action =
  | { type: ActionType.PAGE_SIZE_CHANGE; pageSize: number }
  | { type: ActionType.PAGE_CHANGE; payload: Record<string, unknown> }
  | { type: ActionType.TEXT_SEARCH; freeQueryText: string }
  | { type: ActionType.SET_DATA; payload: Record<string, unknown> }
  | { type: ActionType.ADD_DATA; payload: Record<string, unknown> }
  | { type: ActionType.SET_LOADING; loading: boolean };

/*************************************
 * OT TABLE SERVER PAGINATION TYPES  *
 *************************************/

/**
 * @typeParam Row the rows rendered by the table
 * @typeParam ServerRow the rows returned by the API when `transformRows` reshapes them
 */
export type OtTableServerProps<Row extends object, ServerRow extends object = Row> = {
  columns: OtTableColumn<Row>[];
  query: DocumentNode;
  /** base query variables; `index`, `size`, sort and search variables are added by the table */
  variables: Record<string, unknown>;
  /** path of the `{ count, rows }` object in the response, e.g. `disease.phenotypes` */
  dataPath: string;
  rowField?: string;
  countField?: string;
  /** reshapes the rows of a page (and of the downloaded dataset) */
  transformRows?: (rows: ServerRow[]) => Row[];
  pageSize?: number;
  pageSizeOptions?: number[];
  sortBy?: string;
  order?: "asc" | "desc";
  showGlobalFilter?: boolean;
  globalFilterPlaceholderText?: string;
  verticalHeaders?: boolean;
  showColumnVisibilityControl?: boolean;
  showRowsPerPageControl?: boolean;
  showPaginationAlways?: boolean;
  dataDownloader?: boolean;
  dataDownloaderColumns?: OtTableColumn<Row>[];
  dataDownloaderFileStem?: string;
  enableMultipleRowSelection?: boolean;
  getSelectedRows?: (rows: TableRow<Row>[]) => void;
  /** receives the raw response of every page request */
  onDataLoaded?: (data: unknown) => void;
  /** fetches the pages either side of the current one in the background, so paging is instant */
  prefetchAdjacentPages?: boolean;
  /** receives the rows of each page fetched in the background */
  onPagePrefetched?: (rows: Row[]) => void;
  /** keeps the table body from shrinking on a shorter page, so the pagination controls stay put */
  stableHeight?: boolean;
  wrapControls?: boolean | Record<string, unknown>;
};
