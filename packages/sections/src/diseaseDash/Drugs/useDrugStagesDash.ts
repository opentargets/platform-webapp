import { useApolloClient } from "@apollo/client";
import {
  clinicalStageCategories,
  type DiseaseDashDrugStagesQuery,
  type DiseaseDashDrugStagesQueryVariables,
} from "@ot/constants";
import { useEffect, useState } from "react";
import { typedDocument } from "../../utils/typedDocument";
import DRUG_STAGES_QUERY_DOCUMENT from "./DrugStagesQueryDash.gql";

const DRUG_STAGES_QUERY = typedDocument<
  DiseaseDashDrugStagesQuery,
  DiseaseDashDrugStagesQueryVariables
>(DRUG_STAGES_QUERY_DOCUMENT);
const pageSize = 100;

type DrugStages = { count: number; counts: ReadonlyMap<string, number> };
type DrugStagesState = { efoId: string; data?: DrugStages; error?: Error };

export function useDrugStagesDash(efoId: string, enabled: boolean) {
  const client = useApolloClient();
  const [state, setState] = useState<DrugStagesState>();

  useEffect(() => {
    if (!enabled) return;
    let active = true;

    async function loadDrugStages() {
      let count = 0;
      let index = 0;
      const stagesById = new Map<string, string>();

      do {
        const { data } = await client.query({
          query: DRUG_STAGES_QUERY,
          variables: { efoId, index, size: pageSize },
          fetchPolicy: "no-cache",
        });
        if (!active) return;

        const page = data.disease?.drugAndClinicalCandidates;
        const pageCount = page?.count ?? 0;
        if (index > 0 && count !== pageCount) {
          throw new Error("The number of drugs and candidates changed while loading the chart.");
        }

        count = pageCount;
        for (const row of page?.rows ?? []) stagesById.set(row.id, row.maxClinicalStage);
        index += 1;
      } while (index * pageSize < count);

      if (stagesById.size !== count) {
        throw new Error("Could not load all drugs and candidates for the chart.");
      }

      const counts = new Map<string, number>();
      for (const value of stagesById.values()) {
        const stage = Object.prototype.hasOwnProperty.call(clinicalStageCategories, value)
          ? value
          : "UNKNOWN";
        counts.set(stage, (counts.get(stage) ?? 0) + 1);
      }
      setState({ efoId, data: { count, counts } });
    }

    loadDrugStages().catch((error: Error) => {
      if (active) setState({ efoId, error });
    });
    return () => {
      active = false;
    };
  }, [client, efoId, enabled]);

  const current = enabled && state?.efoId === efoId ? state : undefined;
  return { data: current?.data, error: current?.error, loading: enabled && !current };
}
