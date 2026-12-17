import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import type { Dispatch, ReactNode } from "react";
import type { DocumentNode } from "graphql";
import type { Facet } from "ui";
import {
  DEFAULT_TABLE_SORTING_STATE,
  DEFAULT_TABLE_PAGE_INDEX,
  DEFAULT_TABLE_PAGE_SIZE,
  serializeSorting,
  deserializeSorting,
} from "../associationsUtils";
import { aotfReducer, createInitialState } from "./aotfReducer";
import { useAotfStore } from "./AssociationsStoreContext";
import {
  aggregationClick,
  resetDataSourceControl,
  resetToInitialState,
  setDataSourceControl,
  setEnableIndirect,
  setIncludeMeasurements,
} from "./aotfActions";
import type { Action, QueryState, Pagination, Sorting } from "../types";
import { ENTITY } from "../types";

const rowEntityMap: Partial<Record<ENTITY, ENTITY>> = {
  [ENTITY.TARGET]: ENTITY.DISEASE,
  [ENTITY.DISEASE]: ENTITY.TARGET,
};

// Compact facet serialization: "id~label~category" per facet, "|" between facets.
// ~ is safe — it doesn't appear in EFO IDs, Ensembl IDs, or typical bio entity names.
function serializeFacets(facets: Facet[]): string {
  return facets.map(f => [f.id, f.label, f.category].join("~")).join("|");
}

function deserializeFacets(s: string): Facet[] {
  if (!s) return [];
  return s
    .split("|")
    .map(part => {
      const segs = part.split("~");
      if (!segs[0]) return null;
      const id = segs[0];
      const category = segs.length > 2 ? segs[segs.length - 1] : "";
      const label =
        segs.length > 1 ? segs.slice(1, segs.length > 2 ? -1 : undefined).join("~") : id;
      return { id, label, category, highlights: [], score: 0 } as Facet;
    })
    .filter((f): f is Facet => f !== null);
}

// Full shape exposed to consumers — reducer state + stored fields
export interface QueryContextState extends QueryState {
  id: string;
  entity: ENTITY;
  entityToGet: ENTITY;
  query: DocumentNode;
  /** Ids of the only rows the main table shows; empty shows every row. */
  rowsFilter: string[];
  pagination: Pagination;
  sorting: Sorting;
  entitySearch: string;
  facetFilters: Facet[];
  facetFiltersIds: string[];
}

export interface QueryContextDispatch {
  dispatch: Dispatch<Action>;
  handlePaginationChange: (updater: (prev: Pagination) => Pagination) => void;
  handleSortingChange: (fn: () => Sorting) => void;
  resetSorting: () => void;
  handleAggregationClick: (aggregation: string) => void;
  resetDatasourceControls: () => void;
  resetToInitialPagination: () => void;
  updateDataSourceControls: (
    id: string,
    weight: number,
    required: boolean,
    aggregation: string
  ) => void;
  facetFilterSelect: (facets: Facet[]) => void;
  setEnableIndirect: (value: boolean) => void;
  handleEntitySearch: (value: string) => void;
  resetAllFilters: () => void;
}

const AssociationsQueryStateContext = createContext<QueryContextState | null>(null);
const AssociationsQueryDispatchContext = createContext<QueryContextDispatch | null>(null);

interface AssociationsQueryProviderProps {
  children: ReactNode;
  id: string;
  entity: ENTITY;
  query: DocumentNode;
  rowsFilter?: string[];
}

const NO_ROWS_FILTER: string[] = [];

export function AssociationsQueryProvider({
  children,
  id,
  entity,
  query,
  rowsFilter: rowsFilterProp = NO_ROWS_FILTER,
}: AssociationsQueryProviderProps) {
  const [state, dispatch] = useReducer(aotfReducer, { entity }, createInitialState);
  const hasRendered = useRef(false);

  const { get, getLatest, update: updateStore } = useAotfStore();

  // --- Stored state (URL or memory, see AssociationsStoreContext) ---

  // Raw primitive strings as memo deps mean memos that return arrays/objects only
  // recompute when *their* key changed, not when an unrelated one (e.g. `focus`) did.
  const pageRaw = get("page") ?? "";
  const pageSizeRaw = get("pageSize") ?? "";
  const sortRaw = get("sort") ?? "";
  const entitySearch = get("q") ?? "";
  const facetsRaw = get("facets") ?? "";

  const pageIndex = useMemo(() => {
    const n = parseInt(pageRaw, 10);
    return isNaN(n) || n < 0 ? DEFAULT_TABLE_PAGE_INDEX : n;
  }, [pageRaw]);

  const pageSize = useMemo(() => {
    const n = parseInt(pageSizeRaw, 10);
    return isNaN(n) || n <= 0 ? DEFAULT_TABLE_PAGE_SIZE : n;
  }, [pageSizeRaw]);

  // sortRaw / facetsRaw are primitive strings → React compares by value → stable references
  const sorting: Sorting = useMemo(
    () => (sortRaw ? deserializeSorting(sortRaw) : DEFAULT_TABLE_SORTING_STATE),
    [sortRaw]
  );

  const facetFilters: Facet[] = useMemo(
    () => (facetsRaw ? deserializeFacets(facetsRaw) : []),
    [facetsRaw]
  );

  const facetFiltersIds = useMemo(() => facetFilters.map(f => f.id), [facetFilters]);
  // keyed by content, so a host passing a new array with the same ids doesn't refetch
  const rowsFilterKey = rowsFilterProp.join(",");
  const rowsFilter = useMemo(() => rowsFilterProp, [rowsFilterKey]);

  const pagination: Pagination = useMemo(() => ({ pageIndex, pageSize }), [pageIndex, pageSize]);

  // Reset all stored state + reducer when entity ID changes
  useEffect(() => {
    if (hasRendered.current) {
      dispatch(resetToInitialState());
      updateStore({
        page: null,
        sort: null,
        q: null,
        facets: null,
      });
    }
    hasRendered.current = true;
  }, [id]);

  // --- Dispatch callbacks ---

  const handlePaginationChange = useCallback(
    (updater: (prev: Pagination) => Pagination) => {
      const currentPag: Pagination = {
        pageIndex: parseInt(getLatest("page") ?? "", 10) || DEFAULT_TABLE_PAGE_INDEX,
        pageSize: parseInt(getLatest("pageSize") ?? "", 10) || DEFAULT_TABLE_PAGE_SIZE,
      };
      const newPag = updater(currentPag);
      updateStore({
        page: newPag.pageIndex === DEFAULT_TABLE_PAGE_INDEX ? null : String(newPag.pageIndex),
        pageSize:
          newPag.pageSize === DEFAULT_TABLE_PAGE_SIZE ? null : String(newPag.pageSize),
      });
    },
    [getLatest, updateStore]
  );

  const handleSortingChange = useCallback(
    (fn: () => Sorting) => {
      const newSorting = fn();
      const currentSort = deserializeSorting(
        getLatest("sort") ?? serializeSorting(DEFAULT_TABLE_SORTING_STATE)
      );
      const resolved =
        newSorting[0].id === currentSort[0].id ? DEFAULT_TABLE_SORTING_STATE : newSorting;
      updateStore({
        sort:
          resolved === DEFAULT_TABLE_SORTING_STATE
            ? null
            : serializeSorting(resolved),
        page: null,
      });
    },
    [getLatest, updateStore]
  );

  const resetSorting = useCallback(() => {
    updateStore({ sort: null });
  }, [updateStore]);

  const handleAggregationClick = useCallback(
    (aggregation: string) => {
      dispatch(aggregationClick(aggregation));
      updateStore({ page: null });
    },
    [updateStore]
  );

  const resetDatasourceControls = useCallback(() => {
    dispatch(resetDataSourceControl());
    updateStore({ page: null });
  }, [updateStore]);

  const resetToInitialPagination = useCallback(() => {
    updateStore({ page: null });
  }, [updateStore]);

  const updateDataSourceControls = useCallback(
    (colId: string, weight: number, required: boolean, aggregation: string) => {
      dispatch(setDataSourceControl(colId, weight, required, aggregation));
      updateStore({ page: null });
    },
    [updateStore]
  );

  const facetFilterSelect = useCallback(
    (facets: Facet[]) => {
      updateStore({
        facets: facets.length ? serializeFacets(facets) : null,
        page: null,
      });
    },
    [updateStore]
  );

  const handleSetEnableIndirect = useCallback((value: boolean) => {
    dispatch(setEnableIndirect(value));
  }, []);

  const handleEntitySearch = useCallback(
    (value: string) => {
      updateStore({ q: value || null, page: null });
    },
    [updateStore]
  );

  // Clears every filter with a single store update. Separate URL updates in one
  // handler each start from the same stale location, so the last one would win
  // and restore the params the others removed.
  const resetAllFilters = useCallback(() => {
    dispatch(resetDataSourceControl());
    dispatch(setIncludeMeasurements(true));
    updateStore({
      facets: null,
      sort: null,
      q: null,
      pinned: null,
      uploaded: null,
      page: null,
    });
  }, [updateStore]);

  // --- Context values ---

  const queryState = useMemo<QueryContextState>(
    () => ({
      ...state,
      id,
      entity,
      entityToGet: rowEntityMap[entity] ?? ENTITY.TARGET,
      query,
      rowsFilter,
      pagination,
      sorting,
      entitySearch,
      facetFilters,
      facetFiltersIds,
    }),
    [
      state,
      id,
      entity,
      query,
      rowsFilter,
      pagination,
      sorting,
      entitySearch,
      facetFilters,
      facetFiltersIds,
    ]
  );

  const queryDispatch = useMemo<QueryContextDispatch>(
    () => ({
      dispatch,
      handlePaginationChange,
      handleSortingChange,
      resetSorting,
      handleAggregationClick,
      resetDatasourceControls,
      resetToInitialPagination,
      updateDataSourceControls,
      facetFilterSelect,
      setEnableIndirect: handleSetEnableIndirect,
      handleEntitySearch,
      resetAllFilters,
    }),
    [
      handlePaginationChange,
      handleSortingChange,
      resetSorting,
      handleAggregationClick,
      resetDatasourceControls,
      resetToInitialPagination,
      updateDataSourceControls,
      facetFilterSelect,
      handleSetEnableIndirect,
      handleEntitySearch,
      resetAllFilters,
    ]
  );

  return (
    <AssociationsQueryStateContext.Provider value={queryState}>
      <AssociationsQueryDispatchContext.Provider value={queryDispatch}>
        {children}
      </AssociationsQueryDispatchContext.Provider>
    </AssociationsQueryStateContext.Provider>
  );
}

export function useAotfQueryState(): QueryContextState {
  const ctx = useContext(AssociationsQueryStateContext);
  if (!ctx) throw new Error("useAotfQueryState must be used within AssociationsQueryProvider");
  return ctx;
}

export function useAotfQueryDispatch(): QueryContextDispatch {
  const ctx = useContext(AssociationsQueryDispatchContext);
  if (!ctx) throw new Error("useAotfQueryDispatch must be used within AssociationsQueryProvider");
  return ctx;
}
