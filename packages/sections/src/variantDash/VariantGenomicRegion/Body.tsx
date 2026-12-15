import { useQuery } from "@apollo/client";
import { Box, Typography } from "@mui/material";
import { chromosomeName } from "@ot/constants";
import { GeneVis, SectionItem, usePlatformApi } from "ui";
import { definition } from ".";
import Description from "./Description";
import REGION_TARGETS_QUERY from "./VariantGenomicRegionRegionTargetsQuery.gql";
import { getVariantGenomicRegion, toGeneVisModel } from "./helpers";

type BodyProps = {
  id: string;
  entity: string;
  viewName?: string;
};

function Body({ id, entity, viewName }: BodyProps) {
  const variantRequest = usePlatformApi();
  const apiVariant = variantRequest.data?.variant;
  // the API returns the chromosome as an enum value ("chr1"); the helpers and
  // GeneVis work with plain names ("1"), like target locations
  const variant = apiVariant && {
    ...apiVariant,
    chromosome: chromosomeName(apiVariant.chromosome),
  };
  const region = getVariantGenomicRegion(variant?.chromosome, variant?.position);
  const regionRequest = useQuery(REGION_TARGETS_QUERY, {
    variables: region?.regionVariables,
    skip: !region?.regionVariables,
  });

  function renderRegion(compact = false) {
    if (regionRequest.error) {
      return (
        <Box sx={{ py: 2, px: 1.5 }}>
          <Typography color="text.secondary">Could not download region data</Typography>
        </Box>
      );
    }
    if (variant && !region) {
      return (
        <Box sx={{ py: 2, px: 1.5 }}>
          <Typography color="text.secondary">Could not determine genomic region</Typography>
        </Box>
      );
    }
    const regionData = regionRequest.data?.region;
    if (!variant || !region || !regionData) {
      return <Typography component="h2">Loading region data...</Typography>;
    }

    const model = toGeneVisModel(variant, regionData);
    if (compact) {
      model.genes = model.genes.filter(gene => gene.biotype?.toLowerCase() === "protein_coding");
    }
    if (regionData.targets.count === 0 || (compact && model.genes.length === 0)) {
      return (
        <Box sx={{ py: 2, px: 1.5 }}>
          <Typography color="text.secondary">
            {compact
              ? "No protein coding genes in the region around this variant"
              : "No genes in the region around this variant"}
          </Typography>
        </Box>
      );
    }

    return (
      <Box sx={{ pt: compact ? 0 : 1 }}>
        <GeneVis
          model={model}
          chromosome={variant.chromosome}
          xMin={region.start}
          xMax={region.end}
          initialZoom={region.initialZoom}
          showPanZoomPanel={!compact}
          showGeneTrackTitles={!compact}
        />
      </Box>
    );
  }

  return (
    <SectionItem
      definition={definition}
      entity={entity}
      request={variantRequest}
      showContentLoading
      viewName={viewName}
      views={{
        dash: {
          expand: true,
          bodyPadding: "0 0 0 16px",
          renderDescription: () => "Protein coding genes in the region. Build: GRCh38.",
          renderBody: () => renderRegion(true),
        },
      }}
      renderDescription={() => (
        <Description
          variantId={id}
          referenceAllele={variant?.referenceAllele}
          alternateAllele={variant?.alternateAllele}
        />
      )}
      renderBody={renderRegion}
    />
  );
}

export default Body;
