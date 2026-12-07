import { useQuery } from "@apollo/client";
import { type Theme, useTheme } from "@mui/material/styles";
import { faArrowAltCircleUp, faArrowAltCircleDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { v1 } from "uuid";
import {
  Link,
  SectionItem,
  Tooltip,
  TooltipStyledLabel,
  ChipList,
  OtTableServer,
  type OtTableColumn,
  Box,
  Chip,
} from "ui";

import { definition } from ".";
import Description from "./Description";
import {
  dataTypesMap,
  defaultRowsPerPageOptions,
  type EvidenceBodyProps,
  type EvidenceEncore,
  type EvidenceEncoreSearch,
  EvidenceEncoreSearchField,
  type EvidenceEncoreSort,
  EvidenceEncoreSortField,
  naLabel,
  SortDirection,
} from "@ot/constants";

import { typedDocument } from "../../utils/typedDocument";
import ENCORE_QUERY_DOCUMENT from "./OTEncoreQuery.gql";

type EncoreRow = Pick<
  EvidenceEncore,
  | "diseaseId"
  | "diseaseName"
  | "targetId"
  | "targetApprovedSymbol"
  | "diseaseCellLines"
  | "biomarkerList"
  | "targetRole"
  | "interactingTargetRole"
  | "interactingTargetFromSourceId"
  | "phenotypicConsequenceLogFoldChange"
  | "phenotypicConsequencePValue"
  | "geneticInteractionScore"
  | "geneticInteractionType"
  | "releaseVersion"
  | "validationReadouts"
>;

type QueryData = {
  disease?: {
    id: string;
    evidenceViews: { encore: { count: number; rows: EncoreRow[] } };
  } | null;
};

type QueryVariables = {
  ensemblId: string;
  efoId: string;
  index: number;
  size: number;
  sort: EvidenceEncoreSort[];
  search?: EvidenceEncoreSearch;
};

const ENCORE_QUERY = typedDocument<QueryData, QueryVariables>(ENCORE_QUERY_DOCUMENT);
const PAGE_SIZE = 10;
// the API's default order: validated readouts first
const DEFAULT_SORT = {
  id: "validationLabAssessment",
  field: EvidenceEncoreSortField.ValidationLabAssessment,
  desc: true,
};

export const methodDisplayNameMapping: Record<string, string> = {
  CTG: "CellTiterGlo",
  CellTox: "CellTox",
  Confluence: "Cell Confluence",
};

const getMethodDisplayName = (readoutMethodName?: string | null) =>
  (readoutMethodName && methodDisplayNameMapping[readoutMethodName]) ?? readoutMethodName ?? "";

const getColumns = (theme: Theme): OtTableColumn<EncoreRow>[] => [
  {
    id: "disease",
    label: "Reported disease",
    // Attach the ENCORE search fields to the first column.
    searchFields: [
      EvidenceEncoreSearchField.DiseaseName,
      EvidenceEncoreSearchField.TargetApprovedSymbol,
      EvidenceEncoreSearchField.InteractingTarget,
      EvidenceEncoreSearchField.CellLines,
      EvidenceEncoreSearchField.Biomarkers,
      EvidenceEncoreSearchField.GeneticInteractionType,
      EvidenceEncoreSearchField.ValidationReadouts,
      EvidenceEncoreSearchField.ReleaseVersion,
    ],
    renderCell: row => (
      <Link asyncTooltip to={`/disease/${row.diseaseId}`}>
        {row.diseaseName}
      </Link>
    ),
  },
  {
    id: "target",
    label: "Library gene",
    renderCell: row => <Link to={`/target/${row.targetId}`}>{row.targetApprovedSymbol}</Link>,
  },
  {
    id: "interactingTargetFromSourceId",
    label: "Anchor gene",
    enableHiding: false,
    sortField: EvidenceEncoreSortField.InteractingTarget,
    renderCell: row => row.interactingTargetFromSourceId ?? naLabel,
  },
  {
    id: "cellType",
    label: "Cell line",
    renderCell: row =>
      row.diseaseCellLines.map(diseaseCellLine => (
        <Link
          external
          to={`https://cellmodelpassports.sanger.ac.uk/passports/${diseaseCellLine.id}`}
          key={diseaseCellLine.id ?? diseaseCellLine.name}
        >
          {diseaseCellLine.name}
        </Link>
      )),
  },
  {
    id: "biomarkerList",
    label: "Cell line biomarkers",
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
  },
  {
    id: "releaseVersion",
    label: "Release version",
    renderCell: row => row.releaseVersion ?? naLabel,
  },
  {
    id: "phenotypicConsequenceLogFoldChange",
    label: "Cell count logFC",
    tooltip: (
      <>When a negative log fold change is measured, it means there is an excess of cell death.</>
    ),
    renderCell: row => (
      <Tooltip
        title={
          <>
            <TooltipStyledLabel
              label="Log-fold change"
              description={String(row.phenotypicConsequenceLogFoldChange ?? naLabel)}
              newline={false}
            />
            <TooltipStyledLabel
              label="P-value"
              description={String(row.phenotypicConsequencePValue ?? naLabel)}
              newline={false}
            />
          </>
        }
      >
        <span>
          <FontAwesomeIcon
            icon={faArrowAltCircleUp}
            size="lg"
            color={
              (row.phenotypicConsequenceLogFoldChange ?? 0) >= 0
                ? theme.palette.primary.main
                : theme.palette.grey[300]
            }
            style={{ marginRight: "10px", cursor: "pointer" }}
          />
          <FontAwesomeIcon
            icon={faArrowAltCircleDown}
            size="lg"
            color={
              (row.phenotypicConsequenceLogFoldChange ?? 0) < 0
                ? theme.palette.primary.main
                : theme.palette.grey[300]
            }
            style={{ cursor: "pointer" }}
          />
        </span>
      </Tooltip>
    ),
  },
  {
    id: "geneticInteractionType",
    label: "Type of effect",
    renderCell: row => row.geneticInteractionType ?? naLabel,
  },
  {
    id: "geneticInteractionScore",
    label: "HSA z-score",
    tooltip: <>We used z-normalised HSA to represent synergy between gene pairs.</>,
    renderCell: row => row.geneticInteractionScore?.toFixed(3) ?? naLabel,
    numeric: true,
  },
  {
    id: "validationLabAssessment",
    label: "Validation Lab Assessment",
    sortField: DEFAULT_SORT.field,
    renderCell: ({ validationReadouts }) => {
      if (!validationReadouts.length) return "not screened";
      const sortedReadouts = validationReadouts.toSorted((a, b) =>
        getMethodDisplayName(a.readoutMethodName).localeCompare(
          getMethodDisplayName(b.readoutMethodName)
        )
      );
      return (
        <>
          {sortedReadouts.map(({ readoutMethodName, screen, isValidated }) => (
            <Box sx={{ my: theme => theme.spacing(0.3) }} key={v1()}>
              <Tooltip title={`Screen: ${screen}`}>
                <Chip
                  label={getMethodDisplayName(readoutMethodName)}
                  variant="filled"
                  size="small"
                  color={isValidated ? "primary" : "default"}
                />
              </Tooltip>
            </Box>
          ))}
        </>
      );
    },
  },
];

const exportColumns: OtTableColumn<EncoreRow>[] = [
  { id: "disease", label: "disease", exportValue: row => row.diseaseName },
  { id: "diseaseId", label: "disease id", exportValue: row => row.diseaseId },
  // genes
  { id: "target", label: "library gene", exportValue: row => row.targetApprovedSymbol },
  { id: "targetId", label: "library gene id", exportValue: row => row.targetId },
  {
    id: "interactingTargetFromSourceId",
    label: "anchor gene",
    exportValue: row => row.interactingTargetFromSourceId,
  },
  // cell lines and biomarkers
  {
    id: "cellLine",
    label: "cell line",
    exportValue: row => row.diseaseCellLines.map(diseaseCellLine => diseaseCellLine.name).join(", "),
  },
  {
    id: "cellLineId",
    label: "cell line id",
    exportValue: row => row.diseaseCellLines.map(diseaseCellLine => diseaseCellLine.id).join(", "),
  },
  {
    id: "biomarkerList",
    label: "cell line biomarkers",
    exportValue: row => row.biomarkerList.map(bm => bm.name).join(","),
  },
  // cell count logFC and values in tooltip
  {
    id: "directionOfEffect",
    label: "direction of effect",
    exportValue: row => ((row.phenotypicConsequenceLogFoldChange ?? 0) >= 0 ? "up" : "down"),
  },
  {
    id: "phenotypicConsequenceLogFoldChange",
    label: "phenotypicConsequenceLogFoldChange",
    exportValue: row => row.phenotypicConsequenceLogFoldChange,
  },
  // type of effect
  {
    id: "geneticInteractionType",
    label: "type of effect",
    exportValue: row => row.geneticInteractionType,
  },
  {
    id: "geneticInteractionScore",
    label: "HSA z-score",
    exportValue: row => row.geneticInteractionScore?.toFixed(3),
  },
  { id: "releaseVersion", label: "release version", exportValue: row => row.releaseVersion },
  {
    id: "validationLabAssessment",
    label: "validation lab assessment",
    exportValue: row =>
      row.validationReadouts
        .map(
          readout => `${getMethodDisplayName(readout.readoutMethodName)}: ${readout.isValidated}`
        )
        .join(", "),
  },
];

type Props = EvidenceBodyProps;

function Body({ id, label, entity }: Props) {
  const { ensgId, efoId } = id;
  const variables = { ensemblId: ensgId, efoId };
  // first page only: drives the section loading/error state, the table fetches
  // the same page from the Apollo cache and then paginates on its own
  const request = useQuery(ENCORE_QUERY, {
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
      chipText={dataTypesMap.ot_partner}
      request={request}
      entity={entity}
      renderDescription={() => <Description symbol={label.symbol} name={label.name} />}
      renderBody={() => (
        <OtTableServer<EncoreRow>
          query={ENCORE_QUERY}
          columns={getColumns(theme)}
          dataDownloader
          dataDownloaderColumns={exportColumns}
          dataDownloaderFileStem={`${ensgId}-${efoId}-otencore`}
          dataPath="disease.evidenceViews.encore"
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
