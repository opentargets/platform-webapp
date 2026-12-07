import { useQuery } from "@apollo/client";
import { Link, OtTableServer, type OtTableColumn, SectionItem, Tooltip, TooltipStyledLabel } from "ui";

import {
  dataTypesMap,
  defaultRowsPerPageOptions,
  type EvidenceBodyProps,
  type EvidenceOtCrispr,
  type EvidenceOtCrisprSearch,
  EvidenceOtCrisprSearchField,
  naLabel,
  sectionsBaseSizeQuery,
} from "@ot/constants";
import { definition } from ".";
import Description from "./Description";

import { typedDocument } from "../../utils/typedDocument";
import OT_CRISPR_PROJECTS_QUERY_DOCUMENT from "./OTCrisprProjectsQuery.gql";
import OT_CRISPR_QUERY_DOCUMENT from "./OTCrisprQuery.gql";

type OtCrisprRow = Pick<
  EvidenceOtCrispr,
  | "diseaseId"
  | "diseaseName"
  | "projectId"
  | "contrast"
  | "studyOverview"
  | "cellType"
  | "cellLineBackground"
  | "crisprScreenLibrary"
  | "statisticalTestTail"
  | "resourceScore"
  | "log2FoldChangeValue"
  | "releaseVersion"
>;

type QueryData = {
  disease?: {
    id: string;
    evidenceViews: { otCrispr: { count: number; rows: OtCrisprRow[] } };
  } | null;
};

type QueryVariables = {
  ensemblId: string;
  efoId: string;
  index: number;
  size: number;
  search?: EvidenceOtCrisprSearch;
};

type ProjectsQueryData = {
  disease?: {
    id: string;
    evidenceViews: { otCrispr: { rows: Pick<EvidenceOtCrispr, "projectId">[] } };
  } | null;
};

type ProjectsQueryVariables = { ensemblId: string; efoId: string; size: number };

const OT_CRISPR_QUERY = typedDocument<QueryData, QueryVariables>(OT_CRISPR_QUERY_DOCUMENT);
const OT_CRISPR_PROJECTS_QUERY = typedDocument<ProjectsQueryData, ProjectsQueryVariables>(
  OT_CRISPR_PROJECTS_QUERY_DOCUMENT
);
const PAGE_SIZE = 10;

// The API orders the rows by significance (ascending) and has no sortable columns
const columns: OtTableColumn<OtCrisprRow>[] = [
  {
    id: "disease",
    label: "Reported disease",
    // Attach the OT CRISPR search fields to the first column.
    searchFields: [
      EvidenceOtCrisprSearchField.DiseaseName,
      EvidenceOtCrisprSearchField.ProjectId,
      EvidenceOtCrisprSearchField.Contrast,
      EvidenceOtCrisprSearchField.StudyOverview,
      EvidenceOtCrisprSearchField.CellType,
      EvidenceOtCrisprSearchField.CellLineBackground,
      EvidenceOtCrisprSearchField.StatisticalTestTail,
      EvidenceOtCrisprSearchField.ReleaseVersion,
    ],
    renderCell: row => (
      <Link asyncTooltip to={`/disease/${row.diseaseId}`}>
        {row.diseaseName}
      </Link>
    ),
  },
  {
    id: "projectId",
    label: "OTAR project code",
    renderCell: row =>
      row.projectId ? (
        <Link external to={`http://home.opentargets.org/${row.projectId}`}>
          {row.projectId}
        </Link>
      ) : (
        naLabel
      ),
  },
  {
    id: "contrast",
    label: "Contrast / Study overview",
    enableHiding: false,
    renderCell: row => {
      if (row.contrast && row.studyOverview) {
        return (
          <Tooltip
            showHelpIcon
            title={<TooltipStyledLabel
                label="Study overview"
                description={row.studyOverview}
                newline={false}
              />}
          >
            <span>{row.contrast}</span>
          </Tooltip>
        );
      }
      if (row.contrast) return <span>{row.contrast}</span>;
      if (row.studyOverview) return <span>{row.studyOverview}</span>;
      return null;
    },
    width: "25%",
  },
  {
    id: "cellType",
    label: "Cell type",
    renderCell: row =>
      row.cellLineBackground ? (
        <Tooltip
          showHelpIcon
          title={
            <TooltipStyledLabel
              label="Cell line background"
              description={row.cellLineBackground}
              newline={false}
            />
          }
        >
          <span>{row.cellType}</span>
        </Tooltip>
      ) : (
        row.cellType
      ),
  },
  {
    id: "log2FoldChangeValue",
    label: "log2 fold change",
    renderCell: row => row.log2FoldChangeValue ?? naLabel,
  },
  {
    id: "resourceScore",
    label: "Significance",
    renderCell: row => (row.resourceScore ? parseFloat(row.resourceScore.toFixed(6)) : naLabel),
  },
  {
    id: "releaseVersion",
    label: "Release version",
    renderCell: row => row.releaseVersion ?? naLabel,
  },
];

const exportColumns: OtTableColumn<OtCrisprRow>[] = [
  { id: "disease", label: "disease", exportValue: row => row.diseaseName },
  { id: "diseaseId", label: "disease id", exportValue: row => row.diseaseId },
  { id: "projectId", label: "OTAR project code", exportValue: row => row.projectId },
  { id: "contrast", label: "contrast", exportValue: row => row.contrast },
  { id: "studyOverview", label: "study overview", exportValue: row => row.studyOverview },
  { id: "cellType", label: "cell type", exportValue: row => row.cellType },
  {
    id: "cellLineBackground",
    label: "cell line background",
    exportValue: row => row.cellLineBackground,
  },
  {
    id: "crisprScreenLibrary",
    label: "CRISPR screen library",
    exportValue: row => row.crisprScreenLibrary,
  },
  { id: "resourceScore", label: "resource score", exportValue: row => row.resourceScore },
  {
    id: "statisticalTestTail",
    label: "statistical test tail",
    exportValue: row => row.statisticalTestTail,
  },
];

function Body({ id, label, entity }: EvidenceBodyProps) {
  const { ensgId, efoId } = id;
  const variables = { ensemblId: ensgId, efoId };
  // first page only: drives the section loading/error state, the table fetches
  // the same page from the Apollo cache and then paginates on its own
  const request = useQuery(OT_CRISPR_QUERY, {
    variables: { ...variables, index: 0, size: PAGE_SIZE },
  });
  // every row's project, for the description's source links
  const projectsRequest = useQuery(OT_CRISPR_PROJECTS_QUERY, {
    variables: { ...variables, size: sectionsBaseSizeQuery },
  });
  const projectIds = projectsRequest.data?.disease
    ? [
        ...new Set(
          projectsRequest.data.disease.evidenceViews.otCrispr.rows.flatMap(({ projectId }) =>
            projectId ? [projectId] : []
          )
        ),
      ]
    : null;

  return (
    <SectionItem
      definition={definition}
      chipText={dataTypesMap.ot_partner}
      request={request}
      entity={entity}
      renderDescription={() => (
        <Description symbol={label.symbol} name={label.name} projectIds={projectIds} />
      )}
      renderBody={() => (
        <OtTableServer<OtCrisprRow>
          query={OT_CRISPR_QUERY}
          columns={columns}
          dataDownloader
          dataDownloaderColumns={exportColumns}
          dataDownloaderFileStem={`${ensgId}-${efoId}-otcrispr`}
          dataPath="disease.evidenceViews.otCrispr"
          pageSize={PAGE_SIZE}
          pageSizeOptions={defaultRowsPerPageOptions}
          variables={variables}
        />
      )}
    />
  );
}

export default Body;
