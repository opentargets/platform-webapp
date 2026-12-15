import { ReactElement } from "react";
import { useQuery } from "@apollo/client";
import { SectionItem, ViewerProvider, ViewerInteractionProvider } from "ui";
import { definition } from ".";
import Description from "./Description";
import DescriptionDash from "./DescriptionDash";
import MOLECULAR_STRUCTURE_QUERY from "./MolecularStructureQuery.gql";
import StructureViewer from "./StructureViewer";
import { initialState, reducer } from "./context";

type BodyProps = {
  id: string;
  entity: string;
  viewName?: string;
};

export function Body({ id, entity, viewName }: BodyProps): ReactElement {
  const variables = {
    variantId: id,
  };
  const request = useQuery(MOLECULAR_STRUCTURE_QUERY, {
    variables,
  });

  const variant = request.data?.variant;
  const proteinCodingCoordinatesRow = variant?.proteinCodingCoordinates?.rows?.[0];

  if (!proteinCodingCoordinatesRow) return null;

  const renderViewer = (dash = false) => (
    <ViewerProvider
      initialState={{
        ...initialState,
        variantSummary: `${proteinCodingCoordinatesRow.referenceAminoAcid}${
          proteinCodingCoordinatesRow.aminoAcidPosition
        }${proteinCodingCoordinatesRow.alternateAminoAcid}`,
      }}
      reducer={reducer}
    >
      <ViewerInteractionProvider>
        <StructureViewer row={proteinCodingCoordinatesRow} dash={dash} />
      </ViewerInteractionProvider>
    </ViewerProvider>
  );

  return (
    <SectionItem
      definition={definition}
      request={request}
      entity={entity}
      viewName={viewName}
      views={{
        dash: {
          expand: true,
          renderBody: () => renderViewer(true),
          renderDescription: () => (
            <DescriptionDash
              targetId={proteinCodingCoordinatesRow?.target?.id}
              targetApprovedSymbol={proteinCodingCoordinatesRow?.target?.approvedSymbol}
            />
          ),
        },
      }}
      renderDescription={() => (
        <Description
          variantId={id}
          referenceAllele={variant?.referenceAllele}
          alternateAllele={variant?.alternateAllele}
          targetId={proteinCodingCoordinatesRow?.target?.id}
          targetApprovedSymbol={proteinCodingCoordinatesRow?.target?.approvedSymbol}
          uniprotAccession={proteinCodingCoordinatesRow?.uniprotAccessions?.[0]}
        />
      )}
      renderBody={renderViewer}
    />
  );
}

export default Body;
