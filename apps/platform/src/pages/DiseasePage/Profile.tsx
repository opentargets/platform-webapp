import { gql } from "@apollo/client";
import { getConfig } from "@ot/config";
import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import type { ReactNode } from "react";
import { Disease, type Widget } from "sections";
import {
  PlatformApiProvider,
  SectionContainer,
  SectionsRenderer,
  StickyProfileHeader,
  SummaryContainer,
  SummaryRenderer,
  summaryUtils,
} from "ui";

import ProfileHeader from "./ProfileHeader";

const { isPartnerPreview } = getConfig().profile as { isPartnerPreview?: boolean };

const diseaseProfileWidgets = new Map<string, Widget>([
  [Disease.Ontology.definition.id, Disease.Ontology],
  [Disease.Drugs.definition.id, Disease.Drugs],
  [Disease.Phenotypes.definition.id, Disease.Phenotypes],
  [Disease.OTProjects.definition.id, Disease.OTProjects],
  [Disease.GWASStudies.definition.id, Disease.GWASStudies],
  [Disease.Bibliography.definition.id, Disease.Bibliography],
]);

// Private widgets query fields only the partner (PPP) API has (`otarProjects`): their
// summary fragments would fail the whole profile query on the public API
const DISEASE_WIDGETS = Array.from(diseaseProfileWidgets.values()).filter(
  (widget) => !widget.definition.isPrivate || isPartnerPreview
);

const diseaseProfileWidgetsSummaries = DISEASE_WIDGETS.map(
  (widget) => widget.Summary
);

const DISEASE = "disease";
const DISEASE_PROFILE_SUMMARY_FRAGMENT = summaryUtils.createSummaryFragment(
  diseaseProfileWidgetsSummaries,
  "Disease"
);

const DISEASE_PROFILE_QUERY = gql`
  query DiseaseProfileQuery($efoId: String!) {
    disease(efoId: $efoId) {
      id
      ...DiseaseProfileHeaderFragment
      ...DiseaseProfileSummaryFragment
    }
    studies: diseases(efoIds: [$efoId]) {
      studiesView(page: { size: 1, index: 0 }) {
        count
      }
    }
  }
  ${ProfileHeader.fragments.profileHeader}
  ${DISEASE_PROFILE_SUMMARY_FRAGMENT}
`;

type ProfileProps = {
  efoId: string;
  name: string;
  Icon?: IconProp;
  externalLinks?: ReactNode;
};

function Profile({ efoId, name, Icon, externalLinks }: ProfileProps) {
  return (
    <PlatformApiProvider
      entity={DISEASE}
      query={DISEASE_PROFILE_QUERY}
      variables={{
        efoId,
      }}
    >
      <ProfileHeader />
      <StickyProfileHeader
        title={name}
        Icon={Icon}
        externalLinks={externalLinks}
        widgets={DISEASE_WIDGETS}
      />
      <SummaryContainer>
        <SummaryRenderer widgets={DISEASE_WIDGETS} />
      </SummaryContainer>

      <SectionContainer>
        <SectionsRenderer id={efoId} label={name} entity={DISEASE} widgets={DISEASE_WIDGETS} />
      </SectionContainer>
    </PlatformApiProvider>
  );
}

export default Profile;
