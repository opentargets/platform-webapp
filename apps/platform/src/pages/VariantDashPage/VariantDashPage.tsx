import { ReactElement } from "react";
import { LoaderFunctionArgs, useLoaderData, useLocation, useParams } from "react-router";
import { PageMeta, ScrollToTop } from "ui";
import Header from "./Header";
import NotFoundPage from "../NotFoundPage";
import VARIANT_PAGE_QUERY from "./VariantDashPage.gql";
import Profile from "./Profile";
import { apolloClient } from "../../apolloClient";

export async function loader({ params }: LoaderFunctionArgs) {
  const { data } = await apolloClient.query({
    query: VARIANT_PAGE_QUERY,
    variables: { variantId: params.varId },
  });
  return data;
}

function VariantDashPage(): ReactElement {
  const location = useLocation();
  const { varId } = useParams() as { varId: string };
  const data = useLoaderData<typeof loader>();
  if (data && !data.variant) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageMeta
        title={`${varId} profile page`}
        description={`Annotation information for ${varId}`}
        location={location}
      />
      <Header key={varId} variantId={varId} variantPageData={data.variant} />
      <ScrollToTop />

      <Profile varId={varId} />
    </>
  );
}

export default VariantDashPage;
