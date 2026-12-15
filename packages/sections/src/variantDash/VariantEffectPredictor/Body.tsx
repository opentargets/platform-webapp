import { useQuery } from "@apollo/client";
import { SectionItem, OtTableServer } from "ui";
import { definition } from "../VariantEffectPredictor";
import Description from "../VariantEffectPredictor/Description";
import {
  naLabel,
  VariantTranscriptConsequencesSearchField,
  VariantTranscriptConsequencesSortField,
} from "@ot/constants";
import { ConsequenceCell, GeneCell, formatVariantConsequenceLabel } from "./ConsequenceCells";
import SummaryDash from "./SummaryDash";
import TRANSCRIPT_CONSEQUENCES_DASH_QUERY from "./TranscriptConsequencesQueryDash.gql";
import VARIANT_EFFECT_PREDICTOR_QUERY from "./VariantEffectPredictorQuery.gql";

function isNumber(value: any): boolean {
  return typeof value === "number" && isFinite(value);
}

const PAGE_SIZE = 10;

const columns = [
  {
    id: "target.approvedSymbol",
    label: "Gene",
    enableHiding: false,
    sortField: VariantTranscriptConsequencesSortField.TargetApprovedSymbol,
    // For now add all search fields to first column - if move to column-based
    // search, move these fields to their corresponding columns
    searchFields: Object.values(VariantTranscriptConsequencesSearchField),
    renderCell: (row) => <GeneCell {...row} />,
    exportValue: ({ target, transcriptId, uniprotAccessions, aminoAcidChange }) => {
      const geneInfo = `Gene: ${target?.id};`;
      const canonicalTranscript = transcriptId ? `Canonical transcript: ${transcriptId};` : "";
      const biotype = `Biotype: ${target?.biotype};`;
      const protein = uniprotAccessions?.length
        ? `Protein(s): ${uniprotAccessions.join(", ")}`
        : "";
      const aaChange = aminoAcidChange ? `AA: ${aminoAcidChange};` : "";
      return [geneInfo, canonicalTranscript, biotype, protein, aaChange].join("");
    },
  },
  {
    id: "variantConsequences.label",
    label: "Predicted consequence",
    enableHiding: false,
    renderCell: (row) => <ConsequenceCell {...row} />,
    exportValue: ({ variantConsequences }) => {
      return variantConsequences
        .map(({ label }) => {
          return formatVariantConsequenceLabel(label);
        })
        .join(", ");
    },
  },
  {
    id: "impact",
    label: "Impact",
    renderCell: ({ impact }) => impact?.toLowerCase?.() ?? naLabel,
  },
  {
    id: "distanceFromFootprint",
    label: "Distance from footprint (bp)",
    numeric: true,
    sortField: VariantTranscriptConsequencesSortField.DistanceFromFootprint,
    renderCell: ({ distanceFromFootprint }) =>
      isNumber(distanceFromFootprint)
        ? parseInt(distanceFromFootprint, 10).toLocaleString()
        : naLabel,
  },
  {
    id: "distanceFromTss",
    label: "Distance from start site (bp)",
    numeric: true,
    sortField: VariantTranscriptConsequencesSortField.DistanceFromTss,
    renderCell: ({ distanceFromTss }) =>
      isNumber(distanceFromTss) ? parseInt(distanceFromTss, 10).toLocaleString() : naLabel,
  },
];

type BodyProps = {
  id: string;
  entity: string;
  viewName?: string;
};

export function Body({ id, entity, viewName }: BodyProps) {
  const variables = {
    variantId: id,
  };

  const dash = viewName === "dash";
  const request = useQuery(
    dash ? TRANSCRIPT_CONSEQUENCES_DASH_QUERY : VARIANT_EFFECT_PREDICTOR_QUERY,
    {
      variables: dash ? variables : { ...variables, index: 0, size: PAGE_SIZE },
    }
  );
  const variant = request.data?.variant;
  const { count, rows } = variant?.transcriptConsequencesView ?? {};
  const firstRow = rows?.[0];

  return (
    <SectionItem
      definition={definition}
      request={request}
      entity={entity}
      viewName={viewName}
      views={{
        dash: {
          expand: true,
          expandLabel: count > 0 ? `${count.toLocaleString()} annotations` : undefined,
          bodyPadding: "8px 16px 16px",
          renderDescription: () => null,
          renderBody: () =>
            firstRow && (
              <SummaryDash firstRow={firstRow} transcripts={variant.transcriptConsequences} />
            ),
        },
      }}
      renderDescription={() => (
        <Description
          variantId={id}
          referenceAllele={variant?.referenceAllele}
          alternateAllele={variant?.alternateAllele}
        />
      )}
      renderBody={() => {
        return (
          <OtTableServer
            dataPath="variant.transcriptConsequencesView"
            pageSize={PAGE_SIZE}
            columns={columns}
            dataDownloader
            dataDownloaderFileStem={`${id}-variant-effect-predictor`}
            query={VARIANT_EFFECT_PREDICTOR_QUERY}
            variables={variables}
          />
        );
      }}
    />
  );
}

export default Body;
