import {
  Box,
  PlatformApiProvider,
  SectionContainer,
  SectionsRenderer,
  Typography,
  type ProfileWidget,
  resolveProfileWidgets,
  useScrollToHashOnMount,
} from "ui";
import { VariantDash } from "sections";
import VARIANT_PAGE_QUERY from "./VariantDashPage.gql";
import { widgetAliases, widgetLayout } from "./widgetLayout";

const variantProfileWidgets = new Map<string, ProfileWidget>([
  [
    VariantDash.PopulationAlleleFrequencies.definition.id,
    { widget: VariantDash.PopulationAlleleFrequencies, viewName: "dash" },
  ],
  [
    VariantDash.VariantEffect.definition.id,
    { widget: VariantDash.VariantEffect, viewName: "dash" },
  ],
  [
    VariantDash.MolecularStructure.definition.id,
    { widget: VariantDash.MolecularStructure, viewName: "dash" },
  ],
  [
    VariantDash.VariantGenomicRegion.definition.id,
    { widget: VariantDash.VariantGenomicRegion, viewName: "dash" },
  ],
  [
    VariantDash.VariantEffectPredictor.definition.id,
    { widget: VariantDash.VariantEffectPredictor, viewName: "dash" },
  ],
  [VariantDash.EVA.definition.id, VariantDash.EVA],
  [VariantDash.UniProtVariants.definition.id, VariantDash.UniProtVariants],
  [
    VariantDash.GWASCredibleSets.definition.id,
    { widget: VariantDash.GWASCredibleSets, viewName: "dash" },
  ],
  [
    VariantDash.QTLCredibleSets.definition.id,
    { widget: VariantDash.QTLCredibleSets, viewName: "dash" },
  ],
  [VariantDash.EnhancerToGenePredictions.definition.id, VariantDash.EnhancerToGenePredictions],
  [VariantDash.Pharmacogenomics.definition.id, VariantDash.Pharmacogenomics],
]);

const { widgets, viewByWidgetId } = resolveProfileWidgets(variantProfileWidgets.values());
const DASH_WIDGETS = widgets.filter(
  ({ definition }) => viewByWidgetId.get(definition.id) === "dash"
);
const HIDDEN_WIDGET_TITLES = widgets
  .filter((widget) => !DASH_WIDGETS.includes(widget))
  .map(({ definition }) => definition.name);
const WIDGET_IDS = DASH_WIDGETS.map((widget) => widget.definition.id);

function Profile({ varId }: { varId: string }) {
  useScrollToHashOnMount(WIDGET_IDS);

  return (
    <PlatformApiProvider
      entity="variant"
      query={VARIANT_PAGE_QUERY}
      variables={{ variantId: varId }}
    >
      <Box sx={{ "--widget-title-font-size": "17.4px", "--widget-body-padding": "16px", mt: "-4px" }}>
        <SectionContainer columnSpacing={0}>
          <SectionsRenderer
            widgets={DASH_WIDGETS}
            viewByWidgetId={viewByWidgetId}
            layout={widgetLayout}
            widgetAliases={widgetAliases}
            id={varId}
            entity="variant"
            label="variant"
          />
        </SectionContainer>
        <Box component="section" aria-labelledby="variant-dash-notes" sx={{ mt: "100px" }}>
          <Typography component="h2" variant="h6" id="variant-dash-notes">
            Notes
          </Typography>
          <Typography component="ul" variant="body2" sx={{ mt: 1, mb: 0, pl: 3 }}>
            {HIDDEN_WIDGET_TITLES.length > 0 && (
              <li>Widgets not shown: {HIDDEN_WIDGET_TITLES.join(", ")}</li>
            )}
            <li>Some widgets use fake data</li>
          </Typography>
        </Box>
      </Box>
    </PlatformApiProvider>
  );
}

export default Profile;
