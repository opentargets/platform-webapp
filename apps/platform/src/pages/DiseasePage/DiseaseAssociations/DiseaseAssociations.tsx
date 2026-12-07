import type { ReactElement } from "react";
import { AssociationsView } from "../../../components/AssociationsToolkit";
import { ENTITY } from "../../../components/AssociationsToolkit/types";
import { GeneEnrichmentAnalysisModal } from "../../../components/GeneEnrichmentAnalysis";
import { byProfile } from "@ot/constants";
import DISEASE_ASSOCIATIONS_QUERY_PUBLIC from "./DiseaseAssociationsQuery.gql";
import DISEASE_ASSOCIATIONS_QUERY_PPP from "./DiseaseAssociationsQuery.ppp.gql";

// the partner (PPP) variant adds each row's `novelty`, a field only the PPP API has
const DISEASE_ASSOCIATIONS_QUERY = byProfile({ public: DISEASE_ASSOCIATIONS_QUERY_PUBLIC, ppp: DISEASE_ASSOCIATIONS_QUERY_PPP });

type DiseaseAssociationsProps = {
  efoId: string;
};

function DiseaseAssociations(pros: DiseaseAssociationsProps): ReactElement {
  return (
    <>
      <GeneEnrichmentAnalysisModal />
      <AssociationsView
        key={pros.efoId}
        id={pros.efoId}
        entity={ENTITY.DISEASE}
        query={DISEASE_ASSOCIATIONS_QUERY}
      />
    </>
  );
}

export default DiseaseAssociations;
