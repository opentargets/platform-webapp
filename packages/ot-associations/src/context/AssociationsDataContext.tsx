import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useApolloClient } from "ui";
import useAssociationsData from "../hooks/useAssociationsData";
import { useNoveltySparklines } from "../hooks/noveltySparklines/useNoveltySparklines";
import { isPartnerPreview } from "../associationsUtils";
import { NoveltySeriesContext } from "./NoveltySeriesContext";
import { useAotfQueryState } from "./AssociationsQueryContext";
import { useAotfURLState } from "./AssociationsURLContext";

export interface DataContextState {
  data: any[];
  loading: boolean;
  initialLoading: boolean;
  error: any;
  count: number;
  pinnedData: any[];
  pinnedLoading: boolean;
  pinnedError: any;
  pinnedCount: number;
  uploadedData: any[];
  uploadedLoading: boolean;
  uploadedError: any;
  uploadedCount: number;
}

const AssociationsDataContext = createContext<DataContextState | null>(null);

export function AssociationsDataProvider({ children }: { children: ReactNode }) {
  const {
    id,
    entity,
    query,
    rowsFilter,
    pagination,
    sorting,
    dataSourceControls,
    facetFiltersIds,
    entitySearch,
    includeMeasurements,
    enableIndirect,
  } = useAotfQueryState();

  const { pinnedEntries, uploadedEntries } = useAotfURLState();
  const client = useApolloClient();

  const sortedPinnedEntries = useMemo(() => pinnedEntries.toSorted(), [pinnedEntries]);
  const sortedUploadedEntries = useMemo(() => uploadedEntries.toSorted(), [uploadedEntries]);

  const sharedOptions = {
    id,
    entity,
    sortBy: sorting[0].id,
    datasources: dataSourceControls,
    facetFilters: facetFiltersIds,
    entitySearch,
    includeMeasurements,
  };

  const { data, initialLoading, loading, error, count } = useAssociationsData({
    client,
    query,
    options: {
      ...sharedOptions,
      index: pagination.pageIndex,
      size: pagination.pageSize,
      rowsFilter,
      // as many loading placeholders as rows to come, when the rows are known
      laodingCount: rowsFilter.length ? Math.min(rowsFilter.length, pagination.pageSize) : undefined,
    },
  });

  const {
    data: pinnedData,
    loading: pinnedLoading,
    error: pinnedError,
    count: pinnedCount,
  } = useAssociationsData({
    client,
    query,
    options: {
      ...sharedOptions,
      size: sortedPinnedEntries.length,
      rowsFilter: sortedPinnedEntries,
      laodingCount: sortedPinnedEntries.length,
    },
  });

  const {
    data: uploadedData,
    loading: uploadedLoading,
    error: uploadedError,
    count: uploadedCount,
  } = useAssociationsData({
    client,
    query,
    options: {
      ...sharedOptions,
      size: sortedUploadedEntries.length,
      rowsFilter: sortedUploadedEntries,
      laodingCount: sortedUploadedEntries.length,
    },
  });

  const value = useMemo<DataContextState>(
    () => ({
      data,
      loading,
      initialLoading,
      error,
      count,
      pinnedData,
      pinnedLoading,
      pinnedError,
      pinnedCount,
      uploadedData,
      uploadedLoading,
      uploadedError,
      uploadedCount,
    }),
    [
      data, loading, initialLoading, error, count,
      pinnedData, pinnedLoading, pinnedError, pinnedCount,
      uploadedData, uploadedLoading, uploadedError, uploadedCount,
    ]
  );

  // the Novelty Trend column is partner-only (PPP), and so is its data
  const noveltySeries = useNoveltySparklines({
    entity,
    id,
    rowIds: [...data, ...pinnedData, ...uploadedData].map(row => row.id),
    isDirect: !enableIndirect,
    // while loading, the rows are placeholders with random ids
    skip: !isPartnerPreview || loading || pinnedLoading || uploadedLoading,
  });

  return (
    <AssociationsDataContext.Provider value={value}>
      <NoveltySeriesContext.Provider value={noveltySeries}>{children}</NoveltySeriesContext.Provider>
    </AssociationsDataContext.Provider>
  );
}

export function useAotfData(): DataContextState {
  const ctx = useContext(AssociationsDataContext);
  if (!ctx) throw new Error("useAotfData must be used within AssociationsDataProvider");
  return ctx;
}
