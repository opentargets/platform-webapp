import { ReactElement } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { SearchProvider, PrivateRoute, OTConfigurationProvider, LoadingBackdrop } from "ui";
import { getConfig } from "@ot/config";
import { GeneEnrichmentProvider } from "./components/GeneEnrichmentAnalysis";

import SEARCH_QUERY from "./components/Search/SearchQuery.gql";

import RootLayout from "./layouts/RootLayout";
import StandardLayout from "./layouts/StandardLayout";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import { apolloClient } from "./apolloClient";

const config = getConfig();

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    hydrateFallbackElement: <LoadingBackdrop height={400} />,
    children: [
      {
        index: true,
        lazy: () =>
          import("./pages/HomePage/HomePage").then(m => ({ Component: m.default })),
      },
      {
        element: <StandardLayout />,
        children: [
          {
            path: "/api",
            lazy: () => import("./pages/APIPage/APIPage").then(m => ({ Component: m.default })),
          },
          {
            path: "/metrics",
            lazy: () =>
              import("./pages/MetricsPage/MetricsPageWrapper").then(m => ({
                Component: m.default,
              })),
          },
          {
            path: "/search",
            lazy: () =>
              import("./pages/SearchPage/SearchPage").then(m => ({ Component: m.default })),
          },
          {
            path: "/downloads/*",
            lazy: () =>
              import("./pages/DownloadsPage/DownloadsWrapper").then(m => ({
                Component: m.default,
              })),
          },
          {
            path: "/target/:ensgId/*",
            lazy: () =>
              import("./pages/TargetPage/TargetPage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/disease/:efoId/dash",
            lazy: () =>
              import("./pages/DiseaseDashPage/DiseaseDashPage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/disease/:efoId/*",
            lazy: () =>
              import("./pages/DiseasePage/DiseasePage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/evidence/:ensgId/:efoId/*",
            lazy: () =>
              import("./pages/EvidencePage/EvidencePage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/drug/:chemblId/*",
            lazy: () =>
              import("./pages/DrugPage/DrugPage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/variant/:varId/dash",
            lazy: () =>
              import("./pages/VariantDashPage/VariantDashPage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/variant/:varId/*",
            lazy: () =>
              import("./pages/VariantPage/VariantPage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/study/:studyId/*",
            lazy: () =>
              import("./pages/StudyPage/StudyPage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/credible-set/:credibleSetId/*",
            lazy: () =>
              import("./pages/CredibleSetPage/CredibleSetPage").then(m => ({
                Component: m.default,
                loader: m.loader,
              })),
            errorElement: <RouteErrorBoundary />,
          },
          {
            path: "/analysis",
            lazy: () =>
              import("./pages/AnalysisPage/AnalysisPage").then(m => ({
                Component: m.default,
              })),
          },
          {
            element: <PrivateRoute />,
            children: [
              {
                path: "/projects",
                lazy: () =>
                  import("./pages/ProjectsPage/ProjectsPage").then(m => ({
                    Component: m.default,
                  })),
              },
            ],
          },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

function App(): ReactElement {
  return (
    <OTConfigurationProvider config={config} client={apolloClient}>
      <SearchProvider
        searchQuery={SEARCH_QUERY}
        searchPlaceholder="Search for a target, drug, disease, or phenotype..."
      >
        <GeneEnrichmentProvider>
          {/*
            Router updates must not run inside React transitions. Entity pages
            re-render with a new id in place (drug → drug, variant → variant, …),
            and Apollo's useQuery changes its variables during render. A
            transition renders the next page in the background while the
            current page stays mounted, so both renders keep switching the same
            queries between the old and the new id, and every switch sends a
            request: hundreds of requests and seconds of flicker per navigation
            (opentargets/issues#4753). Without transitions the router behaves
            as it did with react-router v6: the current page stays on screen
            while the loader runs, then the next page renders once.
          */}
          <RouterProvider router={router} useTransitions={false} />
        </GeneEnrichmentProvider>
      </SearchProvider>
    </OTConfigurationProvider>
  );
}

export default App;
