import { useQuery } from "@apollo/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { faTimesCircle } from "@fortawesome/free-regular-svg-icons";
import { type Theme, useTheme } from "@mui/material/styles";
import {
  Link,
  SectionItem,
  ChipList,
  OtTableServer,
  type OtTableColumn,
  Tooltip,
  Box,
  Chip,
} from "ui";
import { v1 } from "uuid";

import { definition } from ".";
import Description from "./Description";
import {
  dataTypesMap,
  defaultRowsPerPageOptions,
  type EvidenceBodyProps,
  type EvidenceOtCrisprValidation,
  type EvidenceOtCrisprValidationSearch,
  EvidenceOtCrisprValidationSearchField,
  type EvidenceOtCrisprValidationSort,
  EvidenceOtCrisprValidationSortField,
  naLabel,
  SortDirection,
} from "@ot/constants";
import { typedDocument } from "../../utils/typedDocument";
import VALIDATION_QUERY_DOCUMENT from "./OTValidationQuery.gql";

type ValidationRow = Pick<
  EvidenceOtCrisprValidation,
  | "diseaseId"
  | "diseaseName"
  | "projectId"
  | "studyOverview"
  | "diseaseCellLines"
  | "resourceScore"
  | "biomarkerList"
  | "releaseVersion"
  | "primaryProjectId"
  | "primaryProjectHit"
  | "assessments"
  | "assays"
>;

type QueryData = {
  disease?: {
    id: string;
    evidenceViews: { otCrisprValidation: { count: number; rows: ValidationRow[] } };
  } | null;
};

type QueryVariables = {
  ensemblId: string;
  efoId: string;
  index: number;
  size: number;
  sort: EvidenceOtCrisprValidationSort[];
  search?: EvidenceOtCrisprValidationSearch;
};

const VALIDATION_QUERY = typedDocument<QueryData, QueryVariables>(VALIDATION_QUERY_DOCUMENT);
const PAGE_SIZE = 10;
// The API orders by score by default, but the table has no score column (and a server
// sort sends an explicit sort list), so it opens on the primary project hits
const DEFAULT_SORT = {
  id: "primaryProjectHit",
  field: EvidenceOtCrisprValidationSortField.PrimaryProjectHit,
  desc: true,
};

const ASSAYS_DISPLAY_NAME_MAPPING: Record<string, string> = {
  "CellTiter-Glo": "CellTiterGlo",
  Toxicity: "CellTox",
  Confluence: "Cell Confluence",
};

const getAssayDisplayName = (shortName?: string | null) =>
  (shortName && ASSAYS_DISPLAY_NAME_MAPPING[shortName]) ?? shortName ?? "";

const getColumns = (theme: Theme): OtTableColumn<ValidationRow>[] => [
  {
    id: "disease",
    label: "Reported disease",
    // Attach the OT validation search fields to the first column.
    searchFields: [
      EvidenceOtCrisprValidationSearchField.DiseaseName,
      EvidenceOtCrisprValidationSearchField.PrimaryProjectId,
      EvidenceOtCrisprValidationSearchField.CellLines,
      EvidenceOtCrisprValidationSearchField.Biomarkers,
      EvidenceOtCrisprValidationSearchField.Assays,
      EvidenceOtCrisprValidationSearchField.Assessments,
      EvidenceOtCrisprValidationSearchField.ReleaseVersion,
    ],
    renderCell: row => (
      <Link asyncTooltip to={`/disease/${row.diseaseId}`}>
        {row.diseaseName}
      </Link>
    ),
    sortField: EvidenceOtCrisprValidationSortField.Disease,
  },
  {
    id: "diseaseCellLines",
    label: "Cell line",
    renderCell: row => (
      <>
        {row.diseaseCellLines.map(line => (
          <Link
            to={`https://cellmodelpassports.sanger.ac.uk/passports/${line.id}`}
            external
            key={line.id ?? line.name}
          >
            {line.name}
          </Link>
        ))}
      </>
    ),
    width: "8%",
  },
  {
    id: "biomarkerList",
    label: "Cell line biomarkers",
    enableHiding: false,
    renderCell: row => (
      <ChipList
        small
        items={row.biomarkerList.map(bm => ({
          label: bm.name,
          tooltip: bm.description,
          sx: {
            backgroundColor: "#ffffff !important",
            color: `${theme.palette.grey[600]} !important`,
            border: `1px solid ${theme.palette.grey[600]} !important`,
          },
        }))}
      />
    ),
    width: "16%",
  },
  {
    id: "projectDescription",
    label: "OTAR primary project",
    renderCell: ({ primaryProjectId }) =>
      primaryProjectId ? (
        <Link to={`http://home.opentargets.org/${primaryProjectId}`} external>
          {primaryProjectId}
        </Link>
      ) : (
        naLabel
      ),
  },
  {
    id: "primaryProjectHit",
    label: "Primary project hit",
    tooltip: <>Binary assessment of gene perturbation effect in primary project screen</>,
    renderCell: ({ primaryProjectHit }) => (
      <FontAwesomeIcon
        icon={primaryProjectHit ? faCheckCircle : faTimesCircle}
        size="2x"
        color={primaryProjectHit ? theme.palette.primary.main : theme.palette.grey[300]}
      />
    ),
    sortField: DEFAULT_SORT.field,
    width: "8%",
  },
  {
    id: "assays",
    label: "OTVL hit",
    renderCell: ({ assays }) => {
      if (!assays.length) return null;
      const sortedAssays = assays.toSorted((a, b) =>
        getAssayDisplayName(a.shortName).localeCompare(getAssayDisplayName(b.shortName))
      );
      return (
        <>
          {sortedAssays.map(e => (
            <Box sx={{ my: theme => theme.spacing(0.3) }} key={v1()}>
              <Tooltip title={e.description}>
                <Chip
                  label={getAssayDisplayName(e.shortName)}
                  variant="filled"
                  size="small"
                  color={e.isHit ? "primary" : "default"}
                />
              </Tooltip>
            </Box>
          ))}
        </>
      );
    },
  },
  {
    id: "assessment",
    label: "OTVL assessment",
    renderCell: ({ assessments }) => {
      if (!assessments.length) return naLabel;
      return (
        <>
          {assessments.map(e => (
            <Box sx={{ my: theme => theme.spacing(1) }} key={e}>
              {e}
            </Box>
          ))}
        </>
      );
    },
  },
  {
    id: "releaseVersion",
    label: "Release version",
    renderCell: row => row.releaseVersion ?? naLabel,
    width: "8%",
  },
];

const exportColumns: OtTableColumn<ValidationRow>[] = [
  { id: "disease", label: "disease", exportValue: row => row.diseaseName },
  { id: "diseaseId", label: "disease id", exportValue: row => row.diseaseId },
  { id: "primaryProjectId", label: "project id", exportValue: row => row.primaryProjectId },
  { id: "studyOverview", label: "study overview", exportValue: row => row.studyOverview },
  {
    id: "diseaseCellLines",
    label: "disease cell line",
    exportValue: row => row.diseaseCellLines.map(line => `${line.name} (${line.id})`),
  },
  {
    id: "biomarkerList",
    label: "biomarkers",
    exportValue: row => row.biomarkerList.map(bm => bm.name),
  },
  { id: "assays", label: "VL hit", exportValue: row => row.assays },
  {
    id: "primaryProjectHit",
    label: "primaryProjectHit",
    exportValue: row => row.primaryProjectHit,
  },
  { id: "assessments", label: "assessment", exportValue: row => row.assessments },
  { id: "resourceScore", label: "effect size", exportValue: row => row.resourceScore },
];

type Props = EvidenceBodyProps;

function Body({ id, label, entity }: Props) {
  const { ensgId, efoId } = id;
  const variables = { ensemblId: ensgId, efoId };
  // first page only: drives the section loading/error state, the table fetches
  // the same page from the Apollo cache and then paginates on its own
  const request = useQuery(VALIDATION_QUERY, {
    variables: {
      ...variables,
      index: 0,
      size: PAGE_SIZE,
      sort: [
        {
          key: DEFAULT_SORT.field,
          direction: DEFAULT_SORT.desc ? SortDirection.Descending : SortDirection.Ascending,
        },
      ],
    },
  });
  const theme = useTheme();

  return (
    <SectionItem
      definition={definition}
      chipText={dataTypesMap.ot_validation_lab}
      request={request}
      entity={entity}
      renderDescription={() => <Description symbol={label.symbol} name={label.name} />}
      renderBody={() => (
        <OtTableServer<ValidationRow>
          query={VALIDATION_QUERY}
          columns={getColumns(theme)}
          dataDownloader
          dataDownloaderColumns={exportColumns}
          dataDownloaderFileStem={`${ensgId}-${efoId}-otvalidation`}
          dataPath="disease.evidenceViews.otCrisprValidation"
          pageSize={PAGE_SIZE}
          pageSizeOptions={defaultRowsPerPageOptions}
          sortBy={DEFAULT_SORT.id}
          order={DEFAULT_SORT.desc ? "desc" : "asc"}
          variables={variables}
        />
      )}
    />
  );
}

export default Body;
