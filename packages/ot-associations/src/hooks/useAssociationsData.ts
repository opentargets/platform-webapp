import { useEffect, useState } from "react";
import { ApolloClient, DocumentNode } from "@apollo/client";
import {
  getInitialLoadingData,
  getAssociationsData,
  getAllDataCount,
  getAssociationsQueryVariables,
} from "../associationsUtils";
import { columnAdvanceControl } from "../types";

const INITIAL_ROW_COUNT = 25;

interface UseAssociationsDataOptions {
  id?: string;
  index?: number;
  size?: number;
  sortBy?: string;
  datasources?: columnAdvanceControl[];
  rowsFilter?: string[];
  entity?: string;
  facetFilters?: string[];
  entitySearch?: string;
  laodingCount?: number;
  includeMeasurements?: boolean;
}

interface AssociationsDataState {
  loading: boolean;
  error: boolean;
  data: any[];
  initialLoading: boolean;
  count: number;
}

const getInitialState = (rowCount: number): AssociationsDataState => ({
  loading: true,
  error: false,
  data: getInitialLoadingData(rowCount),
  initialLoading: true,
  count: 0,
});

function useAssociationsData({
  client,
  query,
  options: {
    id = "",
    index = 0,
    size = 50,
    sortBy = "score",
    datasources = [],
    rowsFilter = [],
    entity,
    facetFilters = [],
    entitySearch = "",
    laodingCount = INITIAL_ROW_COUNT,
    includeMeasurements = false,
  },
}: {
  client: ApolloClient<any>;
  query: DocumentNode;
  options: UseAssociationsDataOptions;
}): AssociationsDataState {
  const [state, setState] = useState<AssociationsDataState>(getInitialState(laodingCount));
  const rowsFilterKey = rowsFilter.join(",");

  useEffect(() => {
    if (size === 0) {
      setState({ loading: false, error: false, data: [], initialLoading: false, count: 0 });
      return;
    }
    let isCurrent = true;
    const fetchData = async () => {
      setState(prev => ({ ...prev, loading: true }));
      try {
        const resData = await client.query({
          query,
          variables: getAssociationsQueryVariables({
            id,
            index,
            size,
            sortBy,
            datasources,
            rowsFilter,
            facetFilters,
            entitySearch,
            includeMeasurements,
          }),
        });
        if (!isCurrent) return;
        setState({
          count: getAllDataCount(entity!, resData.data),
          data: getAssociationsData(entity!, resData.data),
          loading: false,
          initialLoading: false,
          error: false,
        });
      } catch (err) {
        // Without this a failed request left the rows in a permanent loading state.
        console.error("Associations query failed", err);
        if (!isCurrent) return;
        setState({ count: 0, data: [], loading: false, initialLoading: false, error: true });
      }
    };
    fetchData();
    return () => {
      isCurrent = false;
    };
  }, [
    id,
    index,
    size,
    sortBy,
    datasources,
    query,
    entity,
    facetFilters,
    entitySearch,
    includeMeasurements,
    // Keyed by value: callers pass a fresh array, and the list can change without
    // its length changing (swap one pinned id for another).
    rowsFilterKey,
  ]);

  return state;
}

export default useAssociationsData;
