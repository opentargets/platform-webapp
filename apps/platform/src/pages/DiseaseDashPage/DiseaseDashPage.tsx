import { lazy, type ReactElement, Suspense } from "react";
import { type LoaderFunctionArgs, useLoaderData, useLocation, useParams } from "react-router";
import { LoadingBackdrop, PageMeta, ScrollToTop } from "ui";
import { apolloClient } from "../../apolloClient";
import NotFoundPage from "../NotFoundPage";
import DISEASE_DASH_PAGE_QUERY from "./DiseaseDashPage.gql";
import Header from "./Header";

const Profile = lazy(() => import("./Profile"));

export async function loader({ params }: LoaderFunctionArgs) {
  const { data } = await apolloClient.query({
    query: DISEASE_DASH_PAGE_QUERY,
    variables: { efoId: params.efoId },
  });
  return data;
}

function DiseaseDashPage(): ReactElement {
  const location = useLocation();
  const { efoId } = useParams<{ efoId: string }>();
  const data = useLoaderData<typeof loader>();

  if (!efoId || !data?.disease) return <NotFoundPage />;

  const disease = data.disease;
  const { name } = disease;

  return (
    <>
      <PageMeta
        title={`${name} profile page`}
        description={`Annotation information for ${name}`}
        location={location}
      />
      <Header disease={disease} />
      <ScrollToTop />
      <Suspense fallback={<LoadingBackdrop height={800} />}>
        <Profile efoId={efoId} name={name} />
      </Suspense>
    </>
  );
}

export default DiseaseDashPage;
