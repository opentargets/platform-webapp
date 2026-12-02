import { useEffect, useState } from "react";
import { ApolloClient, DocumentNode } from "@apollo/client";
import {
  getAssociationsData,
  getInteractorIds,
  getInitialLoadingData,
  INTERACTORS_SOURCES,
  getAssociationsQueryVariables,
} from "../../../associationsUtils";
import { columnAdvanceControl } from "../../../types";

import InteractionsQuery from "./InteractorsQuery.gql";
import DiseaseAssociationsQuery from "../../../../../pages/DiseasePage/DiseaseAssociations/DiseaseAssociationsQuery.gql";

const INITIAL_ROW_COUNT = 8;

interface RowInteractorsState {
  loading: boolean;
  error: boolean;
  data: any[];
  initialLoading: boolean;
  count: number;
  interactorsMetadata: any;
}

const INITIAL_USE_ASSOCIATION_STATE: RowInteractorsState = {
  loading: true,
  error: false,
  data: getInitialLoadingData(INITIAL_ROW_COUNT),
  initialLoading: true,
  count: 0,
  interactorsMetadata: [],
};

interface UseRowInteractorsOptions {
  id?: string;
  index?: number;
  size?: number;
  source?: string;
  datasources?: columnAdvanceControl[];
  rowsFilter?: string[];
  entityInteractors?: string | null;
  scoreThreshold?: number | null;
  entity?: string;
  diseaseId?: string;
  sortBy?: string;
  entitySearch?: string;
}

function useRowInteractors({
  client,
  query = InteractionsQuery,
  associationsQuery = DiseaseAssociationsQuery,
  options: {
    id = "",
    index = 0,
    size = 50,
    source = INTERACTORS_SOURCES.INTACT,
    datasources = [],
    rowsFilter = [],
    entityInteractors = null,
    scoreThreshold = null,
    entity,
    diseaseId,
    sortBy,
    entitySearch = "",
  },
}: {
  client: ApolloClient<any>;
  query?: DocumentNode;
  associationsQuery?: DocumentNode;
  options: UseRowInteractorsOptions;
}): RowInteractorsState {
  const [state, setState] = useState<RowInteractorsState>(INITIAL_USE_ASSOCIATION_STATE);

  useEffect(() => {
    let isCurrent = true;
    async function getInteractors() {
      setState(prev => ({ ...prev, loading: true }));
      const rowInteractorsId = id;
      const rowInteractorsSource = source;

      const setEmpty = (error: boolean) => {
        if (isCurrent) {
          setState({
            interactorsMetadata: { count: 0 },
            loading: false,
            initialLoading: false,
            count: 0,
            data: [],
            error,
          });
        }
      };

      try {
        const targetRowInteractorsRequest = await client.query({
          query,
          variables: {
            scoreThreshold,
            sourceDatabase: rowInteractorsSource,
            ensgId: rowInteractorsId,
            index: 0,
            // The query selects only the partner ids and scores: the API rejects a 3000-row
            // page that also selects the evidences with "Query is too complex.".
            size: 3000,
          },
        });

        const interactorsIds = getInteractorIds(targetRowInteractorsRequest);

        // No interactors means nothing to look up. The associations query can't be asked for
        // them anyway: the API rejects a page size of 0, and an empty `Bs` means no filter.
        if (interactorsIds.length === 0) {
          setEmpty(false);
          return;
        }

        const interactorsAssociationsRequest = await client.query({
          query: associationsQuery,
          variables: getAssociationsQueryVariables({
            id: diseaseId!,
            index,
            size: interactorsIds.length,
            sortBy,
            rowsFilter: interactorsIds as string[],
            entitySearch,
            datasources,
          }),
        });

        const interactorsAssociations = getAssociationsData(
          entity!,
          interactorsAssociationsRequest.data
        );

        const interactorsAssociationsWithScore = addInteractorScore(
          interactorsAssociations,
          targetRowInteractorsRequest.data.target.interactions.rows
        );

        if (isCurrent) {
          setState({
            interactorsMetadata: targetRowInteractorsRequest.data.target.interactions,
            loading: false,
            initialLoading: false,
            count: interactorsAssociationsWithScore.length,
            data: interactorsAssociationsWithScore,
            error: false,
          });
        }
      } catch {
        // A failed request would otherwise leave the panel loading forever.
        setEmpty(true);
      }
    }
    if (isCurrent) getInteractors();
    return () => {
      isCurrent = false;
    };
  }, [source, sortBy, scoreThreshold]);

  return state;
}

function addInteractorScore(associationsData: any[], interactorsMetaData: any[]): any[] {
  return associationsData.map(element => {
    const foundInteractor = interactorsMetaData.find((x: any) => x.targetB?.id === element.id);
    if (!foundInteractor) return { ...element, interactorScore: 0 };
    return { ...element, interactorScore: foundInteractor.score };
  });
}

export default useRowInteractors;
