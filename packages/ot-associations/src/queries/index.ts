import { byProfile } from "@ot/constants";
import DISEASE_ASSOCIATIONS_QUERY_PUBLIC from "./DiseaseAssociationsQuery.gql";
import DISEASE_ASSOCIATIONS_QUERY_PPP from "./DiseaseAssociationsQuery.ppp.gql";
import TARGET_ASSOCIATIONS_QUERY_PUBLIC from "./TargetAssociationsQuery.gql";
import TARGET_ASSOCIATIONS_QUERY_PPP from "./TargetAssociationsQuery.ppp.gql";

// the partner (PPP) variants add each row's `novelty`, a field only the PPP API has
export const TARGET_ASSOCIATIONS_QUERY = byProfile({
  public: TARGET_ASSOCIATIONS_QUERY_PUBLIC,
  ppp: TARGET_ASSOCIATIONS_QUERY_PPP,
});

export const DISEASE_ASSOCIATIONS_QUERY = byProfile({
  public: DISEASE_ASSOCIATIONS_QUERY_PUBLIC,
  ppp: DISEASE_ASSOCIATIONS_QUERY_PPP,
});
