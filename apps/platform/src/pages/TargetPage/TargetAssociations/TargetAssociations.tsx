import { ReactElement } from "react";
import { AssociationsView, ENTITY } from "../../../components/AssociationsToolkit";
import associationsSections from "../../../sections/associationsSections";
import { byProfile } from "@ot/constants";
import TARGET_ASSOCIATIONS_QUERY_PUBLIC from "./TargetAssociationsQuery.gql";
import TARGET_ASSOCIATIONS_QUERY_PPP from "./TargetAssociationsQuery.ppp.gql";

// the partner (PPP) variant adds each row's `novelty`, a field only the PPP API has
const TARGET_ASSOCIATIONS_QUERY = byProfile({ public: TARGET_ASSOCIATIONS_QUERY_PUBLIC, ppp: TARGET_ASSOCIATIONS_QUERY_PPP });

type TargetAssociationsProps = {
  ensgId: string;
};

function TargetAssociations({ ensgId }: TargetAssociationsProps): ReactElement {
  return (
    <AssociationsView
      key={ensgId}
      id={ensgId}
      entity={ENTITY.TARGET}
      query={TARGET_ASSOCIATIONS_QUERY}
      sections={associationsSections}
    />
  );
}

export default TargetAssociations;
