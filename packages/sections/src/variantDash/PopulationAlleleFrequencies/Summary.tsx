import { SummaryItem, usePlatformApi } from "ui";
import { definition } from ".";
import POPULATION_ALLELE_FREQUENCIES_SUMMARY from "./PopulationAlleleFrequenciesSummaryFragment.gql";

function Summary() {
  const request = usePlatformApi(POPULATION_ALLELE_FREQUENCIES_SUMMARY);

  return <SummaryItem definition={definition} request={request} />;
}

Summary.fragments = {
  VariantDashPopulationAlleleFrequenciesSummaryFragment: POPULATION_ALLELE_FREQUENCIES_SUMMARY,
};

export default Summary;
