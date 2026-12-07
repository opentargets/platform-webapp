import { Link, SectionItem, OtTableServer, type OtTableColumn } from "ui";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { useTheme } from "@mui/material/styles";
import { useQuery } from "@apollo/client";

import Description from "./Description";
import { defaultRowsPerPageOptions, type DiseaseBodyProps, type OtarProject } from "@ot/constants";
import { definition } from ".";
import { typedDocument } from "../../utils/typedDocument";
import OT_PROJECTS_QUERY_DOCUMENT from "./OTProjectsQuery.gql";

type ProjectRow = Pick<
  OtarProject,
  "otarCode" | "status" | "projectName" | "reference" | "integratesInPPP"
>;

type QueryData = {
  disease?: { id: string; otarProjects: { count: number; rows: ProjectRow[] } } | null;
};

type QueryVariables = { efoId: string; index: number; size: number };

const OT_PROJECTS_QUERY = typedDocument<QueryData, QueryVariables>(OT_PROJECTS_QUERY_DOCUMENT);
const PAGE_SIZE = 10;

const getColumns = (primaryColor: string): OtTableColumn<ProjectRow>[] => [
  {
    id: "projectName",
    label: "Project name",
  },
  {
    id: "otarCode",
    label: "Project Code",
    enableHiding: false,
    renderCell: ({ otarCode }) => (
      <Link external to={`http://home.opentargets.org/${otarCode}`}>
        {otarCode}
      </Link>
    ),
  },
  {
    id: "integratesInPPP",
    label: "Integrates in PPP",
    renderCell: ({ integratesInPPP }) =>
      integratesInPPP ? (
        <FontAwesomeIcon icon={faCheckCircle} color={primaryColor} size="lg" />
      ) : null,
    exportValue: ({ integratesInPPP }) => (integratesInPPP ? "Yes" : "No"),
    filterValue: ({ integratesInPPP }) => (integratesInPPP ? "Yes" : "No"),
  },
];

type Props = DiseaseBodyProps;

function Body({ label, id: efoId, entity }: Props) {
  const theme = useTheme();
  const variables = { efoId };
  // first page only: drives the section loading/error state, the table fetches
  // the same page from the Apollo cache and then paginates on its own
  const request = useQuery(OT_PROJECTS_QUERY, {
    variables: { ...variables, index: 0, size: PAGE_SIZE },
  });

  return (
    <SectionItem
      definition={definition}
      request={request}
      entity={entity}
      renderDescription={() => <Description name={label} />}
      renderBody={() => (
        <OtTableServer<ProjectRow>
          query={OT_PROJECTS_QUERY}
          columns={getColumns(theme.palette.primary.main)}
          showGlobalFilter
          dataDownloader
          dataDownloaderFileStem={`${efoId}-otprojects`}
          dataPath="disease.otarProjects"
          pageSize={PAGE_SIZE}
          pageSizeOptions={defaultRowsPerPageOptions}
          variables={variables}
        />
      )}
    />
  );
}

export default Body;
