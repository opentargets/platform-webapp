import type { ReactElement } from "react";
import { AssociationsView, ENTITY } from "../../../components/AssociationsToolkit";
import associationsSections from "../../../sections/associationsSections";
import { GeneEnrichmentAnalysisModal } from "../../../components/GeneEnrichmentAnalysis";
// imported directly, not through the GSEA index: it pulls in the associations
// view, which must stay out of the eagerly loaded GSEA provider's chunk
import GeneEnrichmentMenuItem from "../../../components/GeneEnrichmentAnalysis/components/GeneEnrichmentMenuItem";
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
        sections={associationsSections}
        analysisMenuItems={<GeneEnrichmentMenuItem />}
      />
    </>
  );
}

export default DiseaseAssociations;
