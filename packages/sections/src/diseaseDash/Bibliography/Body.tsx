import type {
  DiseaseBibliographyQuery,
  DiseaseBibliographyQueryVariables,
  DiseaseBodyProps,
} from "@ot/constants";
import { Body as Bibliography } from "../../common/Literature";
import { typedDocument } from "../../utils/typedDocument";
import { definition } from ".";
import DISEASE_LITERATURE_OCURRENCES_DOCUMENT from "./BibliographyQuery.gql";
import PublicationTrendDash, { publicationCount } from "./PublicationTrendDash";

const DISEASE_LITERATURE_OCURRENCES = typedDocument<
  DiseaseBibliographyQuery,
  DiseaseBibliographyQueryVariables
>(DISEASE_LITERATURE_OCURRENCES_DOCUMENT);

type Props = DiseaseBodyProps & { viewName?: string };

function Body({ id, label: name, entity, viewName }: Props) {
  return (
    <Bibliography
      definition={definition}
      entity={entity}
      id={id}
      name={name}
      BODY_QUERY={DISEASE_LITERATURE_OCURRENCES}
      viewName={viewName}
      views={{
        dash: {
          title: "Publications",
          bodyPadding: "16px",
          expand: true,
          expandLabel: `${publicationCount.toLocaleString()} publications`,
          renderDescription: () => null,
          request: { data: { disease: { literatureOcurrences: { count: publicationCount } } } },
          renderBody: () => <PublicationTrendDash />,
        },
      }}
    />
  );
}

export default Body;
