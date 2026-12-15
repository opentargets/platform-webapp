import { GenTrackProvider, GenTrackTooltipProvider } from "ui";
import GeneVisInner from "./GeneVisInner";
import type { GeneVisModel, GeneVisTooltipOptions } from "./model";

function GeneVis({
  model,
  chromosome,
  xMin,
  xMax,
  initialZoom,
  tooltip,
  showPanZoomPanel,
  showGeneTrackTitles,
}: {
  model: GeneVisModel;
  chromosome: any;
  xMin: any;
  xMax: any;
  initialZoom?: [number, number];
  tooltip?: GeneVisTooltipOptions;
  showPanZoomPanel?: boolean;
  showGeneTrackTitles?: boolean;
}) {
  return (
    <GenTrackProvider initialState={{ data: model, xMin, xMax, chromosome }} >
      <GenTrackTooltipProvider >
        <GeneVisInner
          initialZoom={initialZoom}
          tooltip={tooltip}
          showPanZoomPanel={showPanZoomPanel}
          showGeneTrackTitles={showGeneTrackTitles}
        />
      </GenTrackTooltipProvider>
    </GenTrackProvider>
  );

}

export default GeneVis;
