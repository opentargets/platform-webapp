import { useQuery } from "@apollo/client";
import { Box, SectionItem } from "ui";
import { definition } from ".";
import AlleleFrequencyPlot from "./AlleleFrequencyPlot";
import Description from "./Description";
import POPULATION_ALLELE_FREQUENCIES_QUERY from "./PopulationAlleleFrequenciesQuery.gql";

type BodyProps = {
  id: string;
  entity: string;
  viewName?: string;
};

function Body({ id, entity, viewName }: BodyProps) {
  const request = useQuery(POPULATION_ALLELE_FREQUENCIES_QUERY, {
    variables: { variantId: id },
  });

  const renderPlot = (dash = false) => (
    <Box sx={{ width: "100%" }}>
      <AlleleFrequencyPlot data={request.data?.variant?.alleleFrequencies ?? []} dash={dash} />
    </Box>
  );

  return (
    <SectionItem
      definition={definition}
      request={request}
      entity={entity}
      showContentLoading
      viewName={viewName}
      renderDescription={() => <Description />}
      renderBody={renderPlot}
      views={{
        dash: {
          title: "Population allele frequencies",
          singleLineHeader: true,
          expand: true,
          renderDescription: () => null,
          renderBody: () => renderPlot(true),
        },
      }}
    />
  );
}

export default Body;
