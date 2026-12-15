import { DiseaseDash } from "sections";
import {
  Box,
  resolveProfileWidgets,
  SectionContainer,
  SectionsRenderer,
  Typography,
  useScrollToHashOnMount,
} from "ui";
import { widgetAliases, widgetLayout } from "./widgetLayout";

const { widgets: DISEASE_WIDGETS, viewByWidgetId } = resolveProfileWidgets([
  { widget: DiseaseDash.Ontology, viewName: "dash" },
  { widget: DiseaseDash.TargetAssociations, viewName: "dash" },
  { widget: DiseaseDash.Phenotypes, viewName: "dash" },
  { widget: DiseaseDash.Drugs, viewName: "dash" },
  { widget: DiseaseDash.Bibliography, viewName: "dash" },
]);
const WIDGET_IDS = DISEASE_WIDGETS.map(({ definition }) => definition.id);

type ProfileProps = {
  efoId: string;
  name: string;
};

function Profile({ efoId, name }: ProfileProps) {
  useScrollToHashOnMount(WIDGET_IDS);

  return (
    <>
      <SectionContainer columnSpacing={0}>
        <SectionsRenderer
          id={efoId}
          label={name}
          entity="disease"
          widgets={DISEASE_WIDGETS}
          viewByWidgetId={viewByWidgetId}
          layout={widgetLayout}
          widgetAliases={widgetAliases}
        />
      </SectionContainer>
      <Box component="section" aria-labelledby="disease-dash-notes" sx={{ mt: "100px" }}>
        <Typography component="h2" variant="h6" id="disease-dash-notes">
          Notes
        </Typography>
        <Typography component="ul" variant="body2" sx={{ mt: 1, mb: 0, pl: 3 }}>
          <li>Widgets not shown: GWAS studies</li>
          <li>Some widgets use fake data</li>
        </Typography>
      </Box>
    </>
  );
}

export default Profile;
