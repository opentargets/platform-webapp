import { ReactElement } from "react";
import { AssociationsView, ENTITY, TARGET_ASSOCIATIONS_QUERY } from "@ot/associations";
import associationsSections from "../../../sections/associationsSections";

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
