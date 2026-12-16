import type { ReactElement } from "react";
import { AssociationsView, DISEASE_ASSOCIATIONS_QUERY, ENTITY } from "@ot/associations";
import associationsSections from "../../../sections/associationsSections";
import { GeneEnrichmentAnalysisModal } from "../../../components/GeneEnrichmentAnalysis";
// imported directly, not through the GSEA index: it pulls in the associations
// view, which must stay out of the eagerly loaded GSEA provider's chunk
import GeneEnrichmentMenuItem from "../../../components/GeneEnrichmentAnalysis/components/GeneEnrichmentMenuItem";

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
