/**
 * Shared Trait Studies needs the study's disease IDs as well as its ID. On the platform the
 * study page's profile query supplies them; here the widget only receives the study ID, so
 * fetch the diseases first and then render the section.
 */

import { gql, useQuery } from "@apollo/client";
import Body from "@ot/sections/study/SharedTraitStudies/Body";
import type { ReactElement } from "react";

const STUDY_DISEASES_QUERY = gql`
  query WidgetStudyDiseasesQuery($studyId: String!) {
    study(studyId: $studyId) {
      id
      diseases {
        id
      }
    }
  }
`;

type StudyDiseasesData = { study: { id: string; diseases: { id: string }[] } | null };

export default function SharedTraitStudiesBody({ id }: { id: string }): ReactElement | null {
  const { data } = useQuery<StudyDiseasesData>(STUDY_DISEASES_QUERY, {
    variables: { studyId: id },
  });
  const diseaseIds = data?.study?.diseases.map((disease) => disease.id);
  if (!diseaseIds) return null;
  return <Body studyId={id} diseaseIds={diseaseIds} />;
}
