import type { ApolloClient } from "@apollo/client";
import type { Dispatch } from "react";
import { addRun, setActiveRun, updateRun } from "../actions";
import { getAssociationsQueryVariables } from "../../AssociationsToolkit/associationsUtils";
import DISEASE_ASSOCIATIONS_QUERY from "../api/DiaseaseAssociationsQuery.gql";
import { analyzeGsea } from "../api/gseaApi";
import type { Action, AnalysisInputs, AnalysisRun, AssociationsState, Gene, State } from "../types";

function generateRunId(): string {
  return `run_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

interface UseGseaAnalysisParams {
  client: ApolloClient<object> | null;
  state: State;
  dispatch: Dispatch<Action>;
}

export function useGseaAnalysis({ client, state, dispatch }: UseGseaAnalysisParams) {
  const { associationsState, analysisInputs, runs, activeRunId } = state;

  const activeRun = activeRunId ? runs.find((run) => run.id === activeRunId) : null;

  const runAnalysis = async (overrideGenes?: Gene[]) => {
    const runId = generateRunId();
    const isStandalone = overrideGenes !== undefined;

    const newRun: AnalysisRun = {
      id: runId,
      timestamp: Date.now(),
      status: "pending",
      inputs: { ...analysisInputs },
      efoId: isStandalone ? "standalone" : associationsState.efoId,
      efoName: isStandalone ? "Standalone" : associationsState.efoName,
      genes: [],
      results: [],
      inputOverlap: null,
      error: null,
    };

    dispatch(addRun(newRun));

    try {
      let genes: Gene[];

      if (isStandalone) {
        // Standalone path: genes provided directly, skip GQL fetch
        genes = overrideGenes!;
        if (genes.length === 0) {
          throw new Error("No genes provided for analysis");
        }
        dispatch(updateRun(runId, { genes, status: "running_gsea" }));
      } else {
        // AOTF modal path: fetch ranked genes from GraphQL
        if (!client) throw new Error("Apollo client required for AOTF analysis");
        dispatch(updateRun(runId, { status: "fetching_associations" }));

        // Restrict the query to the chosen source; "all" sends no filter.
        let rowsFilter: string[] = [];
        if (analysisInputs.geneSetSource === "pinned") {
          rowsFilter = associationsState.pinnedEntities;
        } else if (analysisInputs.geneSetSource === "uploaded") {
          rowsFilter = associationsState.uploadedEntities;
        }
        if (analysisInputs.geneSetSource !== "all" && rowsFilter.length === 0) {
          throw new Error("No genes found for the selected criteria");
        }

        // Page through all associated targets (the API returns at most 3000 per page).
        // Tied scores can be ordered differently between pages, so keep the first
        // (highest-ranked) row seen for each target.
        const pageSize = 3000;
        const rowsByTarget = new Map<string, any>();
        for (let index = 0; ; index += 1) {
          const { data } = await client.query({
            query: DISEASE_ASSOCIATIONS_QUERY,
            variables: {
              ...getAssociationsQueryVariables({
                id: associationsState.efoId,
                index,
                size: pageSize,
                sortBy: associationsState.sortBy,
                datasources: associationsState.datasources,
                rowsFilter,
                facetFilters: associationsState.facetFilters,
                entitySearch: associationsState.entitySearch,
              }),
              efoId: associationsState.efoId,
            },
          });

          const associatedTargets = data?.disease?.associatedTargets;
          const pageRows = associatedTargets?.rows || [];
          for (const row of pageRows) {
            if (!rowsByTarget.has(row.target.id)) rowsByTarget.set(row.target.id, row);
          }

          const count = associatedTargets?.count ?? 0;
          if (pageRows.length < pageSize || (index + 1) * pageSize >= count) break;
        }

        genes = Array.from(rowsByTarget.values()).map((row: any) => ({
          id: row.target.id,
          symbol: row.target.approvedSymbol,
          globalScore: row.score,
        }));

        if (genes.length === 0) {
          throw new Error("No genes found for the selected criteria");
        }

        dispatch(updateRun(runId, { genes, status: "running_gsea" }));
      }

      const { results, input_overlap: inputOverlap } = await analyzeGsea({
        genes,
        library: analysisInputs.selectedLibrary,
        analysisDirection: analysisInputs.analysisDirection,
      });

      // Find max NES and assign it to null NES values
      const validNesValues = results.map(r => r.NES).filter((nes): nes is number => typeof nes === "number");
      const maxNes = validNesValues.length > 0 ? Math.max(...validNesValues) : 0;
      
      const normalizedResults = results.map(r => ({
        ...r,
        NES: r.NES === null || r.NES === undefined ? maxNes : r.NES,
      }));

      dispatch(updateRun(runId, { results: normalizedResults, inputOverlap, status: "complete" }));
    } catch (error) {
      dispatch(
        updateRun(runId, {
          status: "error",
          error: error instanceof Error ? error.message : "Analysis failed",
        })
      );
    }
  };

  const reset = () => {
    dispatch(setActiveRun(null));
  };

  const isLoading =
    activeRun?.status === "fetching_associations" || activeRun?.status === "running_gsea";

  return {
    step: activeRun?.status ?? "idle",
    genes: activeRun?.genes ?? [],
    results: activeRun?.results ?? [],
    inputOverlap: activeRun?.inputOverlap ?? null,
    error: activeRun?.error ?? null,
    activeRun,
    runs,
    isLoading,
    runAnalysis,
    reset,
  };
}
