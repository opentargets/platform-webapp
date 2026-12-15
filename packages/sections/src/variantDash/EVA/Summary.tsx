import { SummaryItem, usePlatformApi } from "ui";

import { definition } from ".";
import EVA_SUMMARY from "./EVASummaryFragment.gql";

function Summary() {
  const request = usePlatformApi(EVA_SUMMARY);

  return <SummaryItem definition={definition} request={request} />;
}

Summary.fragments = {
  VariantDashEVASummaryFragment: EVA_SUMMARY,
};

export default Summary;
