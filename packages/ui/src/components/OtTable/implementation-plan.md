# Table filtering and column summaries — implementation plan

Use the [design specification](./column-summary-and-filter.md) for behaviour and this checklist for implementation. Work through one phase at a time. Discuss open decisions one by one before implementing the affected behaviour and record each answer in the specification.

Phases 1–8 cover the shared tables, helpers and Storybook. Leave production widgets, their queries, routes, separate charts and `OtTableSSP` unchanged. Paths below are relative to this directory unless they start with `apps/` or `packages/`. Names for new files and types are proposals.

## 1. Establish a baseline in Storybook

- [x] Add `OtTable.stories.tsx` and shared fixtures under `stories/`. Use the real tables and the existing theme and router from `apps/docs/.storybook/preview.ts`. Run `yarn dev:docs` from the repository root.
- [x] Generate a synthetic dataset of 15–20 identifiable rows spanning two pages for both the client and server stories. Include nested fields, a derived value, overlapping categories, mixed arrays, missing values, zero, false and exact bin boundaries. Write down expected row IDs and counts for two intersecting filters by hand.
- [x] Add unchanged client and server stories. For the latter, supply a story-local Apollo client through `OTApolloProvider` and log operations and variables. Start with the existing paginated rows query shape.
- [x] Include Storybook examples demonstrating the existing controls and behaviour, including wrapped controls, search, sorting, visibility, pagination, row selection and downloads. Show grouped and sticky headers and a loading state.

- [x] **Review in Storybook** under **Components → OtTable**. In **Client**, check global search, sorting and selection across pages. In **Server**, page, search, sort and export while inspecting the mock request log. Check horizontal scrolling in **Wrapped Controls** and the skeletons in **Loading**.

Retain these examples for comparison throughout development. Both tables should work without a live API. No new requests, URL writes or summary calculations should occur in these stories.

## 2. Build the first client filter

- [x] Extend `OtTableColumn<Row>` and the table props in `types/tableTypes.ts` using the [column mapping](./column-summary-and-filter.md#column-mapping) and [controlled props](./column-summary-and-filter.md#6-state-and-shareable-urls). Keep existing client column definitions valid. Document `getValue`, `urlId`, `filter` and `summary` at the point of use.
- [x] Introduce a shared `useTableState` hook for internal or controlled filters and sorting. Support TanStack updater functions. Keep draft input separate and reset the page when committed filters change.
- [x] Detect opt-in from all configured leaf columns before applying visibility. Suppress global search throughout an opted-in table. Remove the unused single-select filter and retain global search in unconfigured tables.
- [x] In `OtTable.tsx` and `utils/tableUtils.ts`, connect one categorical checkbox filter to TanStack. Read `row.original` via `getValue` or the column ID path. Keep predicates independent of `filterValue` and the shared column mapping.
- [x] Add a reusable filter trigger, popover, removable chips and clear actions. Keep filter clicks independent of sorting. Implement the filtered-empty state, including disabled pagination.

**Checked in rendered markup and TanStack state.** Biobank and Europe return S01, S06, S11 and S17 in either filter order, including with both columns hidden. Adding Registry to Source gives six matches. Biobank and Unknown show the recovery action and disabled pagination. Applying a filter resets page two to page one. Clearing all filters preserves descending ID order.

- [x] **Review in Storybook** under **Components → OtTable → Client Filters** and **Controlled Filters**. Start on page two, apply the filters in both orders, hide a filtered column and remove its chip. Try the zero-match combination, clear all filters and check that sorting is preserved.

## 3. Add client summaries and categorical variants

- [ ] Define the [summary contract](./column-summary-and-filter.md#summary-contract) in `types/summaryTypes.ts`. Keep the three distributions, selection and request status distinct. A starting shape for a completed result is

  ```ts
  type Distribution<T> = {
    totalRows: number
    missingRows: number
    denominator: number
    data: T
  }
  type ColumnSummary<T> = Record<"original" | "available" | "matching", Distribution<T>>
  ```

- [ ] Register `getFacetedRowModel()` in `OtTable.tsx`. Feed pure summary functions the pre-filter rows for original, each column's faceted rows for available and filtered rows for matching. Exclude loading placeholders and calculate before pagination. Reuse original results while the dataset and configuration are unchanged.
- [ ] Share value normalisation between predicates and summaries. Count a category once per row, classify mixed arrays correctly and retain all categories on matching rows. Implement missing and present controls across filter types.
- [ ] Add a shared compact summary row using `otTableLayout.tsx`. Render the row whenever at least one column has a configured summary. Align cells with visible leaf columns.
- [ ] Reuse each type's expanded view in read-only and filter popovers. Let the summary type omit expansion when it adds no detail.
- [ ] Implement all [categorical variants](./column-summary-and-filter.md#categorical-filter-variants), independent rankings and ties. Add deterministic fixtures for 5, 6, 50 and 51 values, different leaders and the specification's 100-row missing-data example.
- [ ] Set `filter.variant` to autocomplete in the five-value story. Verify that all five categories retain their labels and bars in the compact summary and their counts in the expanded view.

**Check** all four opt-in combinations at realistic widths. Inspect tied categories and search a read-only list without changing table rows. Compare the three distributions by hand, including equal counts. Confirm that changing pages, hiding columns and narrowing results leave the original control variant intact.

## 4. Complete the client interactions

**Decision** — Agree on empty and constant numerical columns, then on non-positive values for log scales.

- [ ] Add pure numerical helpers for domains, boundaries and bin membership. Start with 10 equal-width bins. Support explicit edges, configured domains and log scales. Share boundaries across views and distributions.
- [ ] Use a typed range value that preserves endpoint inclusion through filtering, chips, URLs and GraphQL. For example

  ```ts
  type NumericRange = {
    lower?: { value: number, inclusive: boolean }
    upper?: { value: number, inclusive: boolean }
  }
  ```

- [ ] Connect manual bounds, continuous dragging and keyboard or pointer bin selection to the same range predicate. Debounce typed input and commit drags on release. Keep selection indicators independent of distribution colours.
- [ ] Add ordinal, boolean and text filters with the [specified semantics](./column-summary-and-filter.md#other-data-types). Reuse categorical displays for ordinal and boolean data.

**Check** endpoint equality, the final maximum and an exact partial-bin range against known rows. Compare keyboard and pointer results. Inspect greyscale, focus return, screen reader labels and counts. Try two independent text filters with punctuation.

## 5. Connect controlled state to the URL

**Decisions** — Resolve invalid or conflicting values, explicit unsorted state and multi-column sorting individually.

- [ ] Implement pure parse, validate and serialise functions for the [public URL format](./column-summary-and-filter.md#public-url-format). Build a lookup of complete supported keys. Report ambiguous IDs, operator suffixes and reserved keys in development with the key and columns involved.
- [ ] Add `useTableUrlState(namespace, columns)` beside the tables. Use React Router and `URLSearchParams` to update filters and sorting together in one replacement navigation. Preserve other parameters and the fragment. Expose the hook through `../../index.tsx`.
- [ ] Add a two-table story with a location readout and example links using the existing `MemoryRouter`. Pass the hook's controlled props from the story. Keep the tables independent of routing.

**Check** round trips for dotted IDs, overrides, repeated values, missing modes, exact bounds and sorting. Reopen a link with renamed labels and changed bins. Check independent clearing and history in memory. Verify real browser refresh and section navigation at widget adoption.

## 6. Integrate the server table with mock GraphQL

**Decision** — Define what users see and can retry when a row request fails with or without previous results.

- [ ] Draft the rows and summaries contracts with the backend team. Track support for exact operators, text matching, self-exclusion, shared bin edges, distinct counts, ties, truncation and autocomplete with available counts. Keep the mock contract explicit until verified against a live API.
- [ ] In `OtTableServer/types.ts`, define a typed adapter for mapping committed filters to operation inputs and decoding summaries. Validate filtering and aggregation capabilities separately. Reject unsupported mappings in the UI and URL, including derived values without a backend equivalent.
- [ ] Extend the story client with independent responses, request logs, delays and failures for rows, summaries and option searches. Compute mock results over the entire fixture before paging. Compare with the handwritten examples.
- [ ] Wire shared state and manual filtering into `OtTableServer/OtTableServer.tsx`. Extend `OtTableServer/hooks/useRequestVariables.ts` to preserve fixed dataset constraints and stable variable identity. Request page one directly on filter changes. Preserve existing sort and search fallbacks. Never fetch the whole dataset to emulate an unsupported filter.
- [ ] Coordinate `useServerPage` and a new `useServerSummaries` in parallel. Follow the [request and cache rules](./column-summary-and-filter.md#7-server-requests). Guard against late responses, including prefetches. Keep prior results visibly marked while updating and allow independent retries.
- [ ] Reuse the controls and summary row in `OtTableServer/components/` and check grouped columns in `OtTableServer/hooks/useTableColumns.ts`. Fetch autocomplete options on demand and preserve selected values outside the returned options.

**Check** the same interactions and distributions as the client. Inspect the request log for rapid edits, dragging, clearing, page changes and sorting. Expect at most one combined summary query per committed change and none for filter-only tables. Force reversed response order and independent failures.

## 7. Verify downloads across both tables

**Decisions** — Resolve the zero-match download behaviour and the source of unfiltered totals for tables without summaries, including a filtered deep link on first load.

- [ ] Share the download choices across both client control layouts and `OtTableServerControls.tsx`. Reuse `../DataDownloader.tsx`. Preserve export labels, projections and custom row overrides. Verify how custom export rows correspond to filtered source rows.
- [ ] Use all matching client rows before pagination. In `OtTableServer/hooks/useWholeDataset.ts`, pass the appropriate variables to the batch downloader for each option. Remove only interactive filters for the full export. Preserve dataset scope and row transformations.

**Check** the IDs and counts in both files across multiple pages, including after clearing a filter. Confirm the visible table, URL and sorting stay unchanged during export.

## 8. Validate the shared implementation

- [ ] Run the [manual acceptance checks](./column-summary-and-filter.md#manual-acceptance-checks) in Storybook. Compare the unchanged stories with phase 1. Benchmark representative datasets and record row counts, column counts and update times against the goal of a few hundred milliseconds. Measure network delay separately.
- [ ] Check changed files with the repository's Biome configuration and run `yarn build:docs`. Review the shared mapping and layout for unintended changes to legacy callers.
- [ ] Once both tables are integrated, run the relevant existing widget specs from the repository root. Run an individual spec earlier only to investigate a suspected regression.

  ```sh
  yarn workspace platform-test dev-test chemicalProbesSection.spec.ts variantGWASCredibleSets.spec.ts
  ```

No new automated tests or dependencies are planned for these phases. Use the installed TanStack, MUI, React Router, Apollo and Storybook packages.

## Deferred automated testing

- [ ] **Unit tests first.** Use Playwright without a browser to test pure helpers for filter logic, missing values, arrays, self-exclusion, bin boundaries and precision, category rankings, ties, control thresholds, URL validation and round trips, and GraphQL mappings.
- [ ] **Component tests.** Use Playwright against Storybook with mocked GraphQL to check cross-filtering, pagination resets, zero matches, keyboard access, request timing and cancellation, error recovery, downloads and client/server consistency.
- [ ] **End-to-end tests at widget adoption.** Use the Platform Playwright suite to verify live API results, URL persistence, navigation, independent tables and existing widget behaviour.

## Later work — production adoption

- [ ] Choose widgets after Storybook review. Target Chemical Probes is a client candidate. Require confirmed API support for the server candidate. Colocate static GraphQL operations with the widget, run `yarn generateAPITypes` and use generated input types in its adapter.
- [ ] Connect the URL hook in the section. Document public IDs, operators and example links. Check multiple widgets, section anchors, refresh, Back and Forward, API playground variables and deep links with zero matches. Keep the section available when only interactive filters remove all rows.
- [ ] Compare live client and server results using the same complete data for every supported type and operator. Compare row IDs across pages, totals and all three distributions. Align behaviour and record any remaining differences.
