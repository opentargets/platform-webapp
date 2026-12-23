# Open Targets — Table filtering and column summaries

## 1. Scope and compatibility

Help users inspect distributions and assess missing data without downloading data for simple analyses. Support shareable views and deep links from external tools and AI agents.

Extend the existing React, MUI and TanStack components. Keep `OtTable` for complete local datasets and `OtTableServer` for paginated GraphQL results. Both use the same controls and filtering rules. Server tables require API support for filtering and aggregation across the full dataset.

Initial work covers the shared tables, supporting code and Storybook stories. Leave production widgets, their GraphQL operations and separate charts unchanged.

### Column opt-in

| Column configuration | Behaviour |
|---|---|
| Neither | Existing column behaviour |
| `filter` only | Filter controls without a summary |
| `summary` only | Read-only summary that responds to other filters |
| Both | Filter through controls or the interactive summary |

The column's `filter` configuration is the sole way to enable column filtering. Configuring either feature anywhere disables global search for the whole table, even when users clear filters or hide columns. The widget developer chooses the mode. Users cannot switch modes.

> Note: Global search is now intended primarily for 'non-table-like' tables - i.e. widgets that are implemented as tables but that do not have a standard column appearance so column-based filtering will not be intuitive.

With neither feature configured anywhere, preserve layout, search, sorting, pagination, visibility, downloads and request variables. Skip all new calculations, requests and URL updates.

## 2. Filtering and distributions

Combine columns with **AND** and selected categories within a column with **OR**. Empty selections impose no restriction. Order is irrelevant. Removing a filter preserves the others.

Each change updates the rows and summaries independently of pagination. For three active filters A, B and C, column A shows the following distributions.

| Distribution | Rows included | Example | Bars |
|---|---|---|---|
| Original | Underlying table context before interactive filters | All rows in context | Light neutral |
| Available | All filters except the column's own | B AND C | Mid-tone coloured |
| Matching | All active filters, as in the table | A AND B AND C | Dark coloured |

Self-exclusion keeps alternative values visible. For a summary-only column, available and matching distributions coincide.

### Table controls

- Show removable chips with the column and selection above the table alongside **Clear all**. Hiding a column preserves its filter and chip. Each filterable column also has a clear control.
- When filtering returns zero rows, preserve the headers, controls, selections and available distributions. Disable pagination. Show “No rows match the selected filters” and **Clear all filters** in the body. Preserve the existing empty state for an originally empty dataset.
- With active filters, show both options and their row counts, e.g. **Download filtered data (250 rows)** by default and **Download all data (10,000 rows)**. Both cover all pages and preserve the filtered view. Otherwise keep existing downloads.

### Missing values

Treat `null`, `undefined`, empty strings and empty arrays as missing. Zero, `false` and labels such as `"Unknown"` are present unless a column explicitly classifies a label as missing.

Offer **All** (default), **Missing only** and **Present only** on filterable columns. Ranges and category selections exclude missing rows unless explicitly included.

Report missing rows separately and offer **Missing** as a separate categorical filter option. Exclude missing values from histograms, unique counts, control thresholds and leading-category rankings. Use all rows in each distribution, including missing rows, as the denominator for category percentages and the minimum share for leading categories.

## 3. Summary presentation and accessibility

Always show a compact summary row below the headings when at least one column has a configured summary. Omit the row otherwise.

By default, show an expanded summary in the filter popover or in a read-only popover for summary-only columns. Only the summary type can omit expansion when it adds no detail.

- Prototype all three distributions together at actual column widths. Distinguish layered distributions using OT theme colour and lightness alone. Verify greyscale legibility.
- Indicate selection separately with range outlines or handles, checkboxes or category markers, and chips. Show exact values, counts and denominators in tooltips. Use consistent units and formatting. Scientific accuracy takes priority over visual simplicity.
- Make every action keyboard accessible, including removing chips and reproducing graphical selections. Escape closes the popover and returns focus to its trigger. Expose counts to screen readers with distribution names and category labels or bin ranges.

## 4. Filter and summary types

### Numerical

Show a histogram and min/max. Enlarge the histogram and label its axes in the expanded view. Default to **10 equal-width bins** over the original minimum and maximum. Allow a configured bin count and domain (e.g. `[0, 1]`), or explicit boundaries. Support logarithmic scales for measures such as p-values. Keep scales stable during filtering and use identical boundaries across distributions, compact and expanded views, and both processing modes.

| Interaction | Applied bounds |
|---|---|
| Enter a minimum, maximum or both | Inclusive, with no operator selectors |
| Drag a continuous range | Inclusive, without snapping to bins |
| Click a bin or navigate with arrow keys and select with Enter | `from ≤ value < to`. The final bin includes its upper bound. |

Respect field precision. A user can enter `0.437 ≤ score ≤ 0.762` with bins of width 0.1. Show exact bounds in the tooltip and filter chip. Calculate matching counts from rows satisfying the exact bounds. Never estimate from the fraction of a bar selected.

### Categorical filter variants

Use the **original** unique count to choose the filter control and summary views independently. Overriding `filter.variant` leaves both summary views unchanged. Cross-filtering never switches these choices. All three controls support multiple selections with the same OR semantics.

| Unique values | Compact summary | Expanded summary | Filter control |
|---|---|---|---|
| 1–5 | All labels and frequency bars | All labels and counts | Checkbox list |
| 6–50 | Unique counts and leading categories | Searchable list of all categories and counts | Searchable, scrollable checkbox list |
| 51+ | Unique counts and leading categories | Searchable categories and counts | Searchable multi-select autocomplete |

When both features are enabled, show frequencies within the filter controls. Searching a read-only list leaves table rows unchanged.

Load all checkbox options up front and search them locally. For server-backed autocomplete, request matching options on demand. Show labels and available counts. Keep selections visible even when absent from search results or reduced to zero matches. Retain other zero-count options where useful.

For arrays, ignore missing elements and deduplicate values within each row. A row is missing only if no present value remains. Match any selected value and display the row once. Each distinct category counts the row once, so percentages can total more than 100%.

| Array | Contribution |
|---|---|
| `[]` or `[null, null]` | One missing row |
| `["A", null]` | One present row counted under A |
| `["A", "A", "B"]` | One present row counted once each under A and B |

### Unique counts and leading categories

Give **Original**, **Available** and **Matching** separate labelled blocks. Always show all three distinct counts, even when equal. Count across the full distribution, independent of pagination and visible options. A study matching one selected cohort contributes all its cohorts to the matching unique count.

Rank categories independently in each block by descending row count. Default to **two rows** and a **10% minimum share** of that distribution's rows. Both settings are configurable. Show the label, frequency bar and percentage. If none qualify, show only the heading and unique count.

Determine ties before rounding. List tied categories alphabetically if the entire group fits. Otherwise use one row for the group, e.g. “3 categories tied at 15% each”. Expose the individual categories in the expanded popover.

### Other data types

| Type | Summary | Filter |
|---|---|---|
| Ordinal | Frequencies in defined order | Category or range selection |
| Boolean | Counts or proportions | Explicit state selection |
| Free text | No dedicated summary | Column text search |

**Text matching.** Trim surrounding whitespace and clear the text filter if the result is empty. Match the whole search term as a case-insensitive, literal substring in any configured field of the column. Confirm these semantics with the backend team for server-side filters.

**Deferred temporal support.** Year-only fields can use numerical ranges and histograms where appropriate. Dedicated date and time filters and timeline histograms are outside the initial scope.

## 5. Shared implementation

Share column configuration, controlled state, summary components, formatting, validation and accessibility helpers. Keep selection separate from distribution data.

### Column mapping

Use stable IDs. `filter.type` defines semantics and operators. Optional `filter.variant` selects only the filter control. `summary.type` selects the summary. Choose defaults from semantics and metadata. GraphQL scalar types alone are insufficient.

- **Client** — read the raw column ID path or call `getValue(row)` for a typed value shared by filtering and summarisation. Preserve existing `filterValue` behaviour for search and sorting. Use TanStack’s `getFilteredRowModel` and `getFacetedRowModel` over the complete dataset.
- **Server** — use manual filtering. Require explicit mappings to supported GraphQL fields and operators. Verify aggregation support independently. Use generated types where available. Derived values require equivalent backend calculations.
- Never infer mappings from `renderCell`, `sortField` or `searchFields`. Reject unsupported filters from the UI and URL. Never filter a server page in isolation or automatically download all rows for an unsupported filter. Preserve existing sort and search fallbacks.

Illustrative column definitions

```tsx
const localColumn = {
  id: "origin", label: "Probe origin", getValue: row => row.origin,
  filter: { type: "categorical" }, summary: { type: "categorical" },
};

const serverColumn = {
  id: "associationScore", label: "Association score", sortField: "score",
  filter: { field: "score", type: "numerical", variant: "range" },
  summary: { type: "histogram", domain: [0, 1], bins: 10 },
};

const textColumn = {
  id: "target", label: "Target",
  filter: { type: "text", fields: ["approvedSymbol", "approvedName"] },
};
```

### Summary contract

Local calculations and the GraphQL adapter produce the same three distributions. Each includes total rows (including missing values), missing count and explicit percentage denominators.

| Structure | Additional data |
|---|---|
| Histogram | Shared ordered boundaries and aligned bin counts |
| Categorical | Values, labels and frequencies, also used for ordinal and boolean data |
| High cardinality | Distinct counts, leading categories and tie counts |

Represent dataset scope, completeness, truncated or paginated categories, loading, errors and stale results. Document approximations. Derive matches locally only where exact, especially for partial bins and multi-valued fields.

## 6. State and shareable URLs

Both tables manage filters and sorting internally or accept controlled TanStack props.

```ts
columnFilters?: ColumnFiltersState;
onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>;
sorting?: SortingState;
onSortingChange?: OnChangeFn<SortingState>;
```

For shareable tables, the section calls `useTableUrlState(namespace, columns)` and passes the resulting props to the table. The hook uses React Router's `useLocation`, `useNavigate` and `URLSearchParams`. Keep routing outside the tables.

Give each table a stable namespace unique within the page. Use the widget ID for a single table. For multiple tables in one widget, append a stable table ID, e.g. `interactions-intact` and `interactions-string`.

The URL is the source of truth for committed column filters and sorting. Keep pagination, page size, column visibility, popovers and uncommitted inputs local.

### Public URL format

Use `namespace.columnId` with an optional operator suffix. Repeat keys for multi-select. Preserve exact numerical bounds independently of binning with `gt` (>), `gte` (≥), `lt` (<) and `lte` (≤). Sorting uses `namespace.sort=columnId:direction` with `asc` or `desc`.

Use each column's full `id`, including dots, unless the developer supplies a `urlId` override for filtering and sorting. Match complete parameter keys against configured IDs and supported operators. In development, report duplicate or ambiguous mappings, including collisions with `namespace.sort`, naming the conflicting key and affected columns.

| Setting | Example |
|---|---|
| Dotted column ID | `eva.disease.name=diabetes` for column `disease.name` |
| Optional `urlId: "diseaseName"` | `eva.diseaseName=diabetes` for the same column |
| Categories | `drugs.phase=2&drugs.phase=3` |
| Manual range | `drugs.score.gte=0.5&drugs.score.lte=0.9` |
| Non-final bin | `drugs.score.gte=0.4&drugs.score.lt=0.6` |
| Text or boolean | `drugs.name=aspirin`, `drugs.approved=true` |
| Missing only or present only | `drugs.score.missing=only`, `drugs.score.missing=exclude` |
| Include missing with a range | `drugs.score.gte=0.5&drugs.score.missing=include` |
| Sorting | `drugs.sort=score:desc` |

- Validate fields, operators, values and sort directions against column configuration.
- Omit defaults. Resetting sort removes its parameter. Links without sorting inherit the current default. Clearing filters preserves sorting.
- Batch related changes in one navigation with `replace: true`. Preserve other tables' settings, unrelated parameters and the section fragment. Back and Forward navigate pages. Refresh restores the latest committed view. Check this history behaviour in usability testing.
- Keep published links backwards compatible. Avoid serialising opaque TanStack state. Document IDs, accepted values, operators, combinations and example links for each production widget.

## 7. Server requests

On initial load and committed filter changes, run two independent GraphQL queries in parallel when needed. Use the same dataset context and complete committed filters, including exact numerical bounds.

| Query | Returns | Cache dependencies within a fixed dataset, release and configuration |
|---|---|---|
| Rows | Sorted page and total matching count | Filters, sorting and pagination |
| Summaries | All configured summaries together | Filters only. Skip when no summaries are configured. |

Extend the existing widget query variables for filtering. Reset to page one on filter changes. Fetch only rows when paging or sorting. Original summaries are reusable across filter changes. A column's available distribution depends only on other filters. Matching distributions depend on all filters.

| Interaction | Request timing |
|---|---|
| Select category or histogram bin | Immediately. Batch or debounce rapid selections. |
| Drag range | Preview locally and commit on release |
| Type text or numbers | Debounce |
| Clear filters | One coordinated update |
| Hover or inspect tooltip | No request |
| Open popover | Only if required data is unavailable |

Show selections immediately. Keep previous results visible and marked as updating, preserve layout and ignore or cancel superseded requests. Display rows as soon as they arrive. If summaries fail, keep rows usable and retry summaries independently.

## 8. Development and validation

Start with client processing. Develop the actual table components iteratively in Storybook with shared synthetic data, mock GraphQL responses, delays and errors. Retain representative stories, including unchanged tables.

### Manual acceptance checks

| Scenario | Verify |
|---|---|
| Column configuration | Exercise all four combinations on both tables. Check unchanged defaults and absence of new requests without opt-in. |
| Cross-filtering | Change filter order, remove one filter, hide a filtered column and recover from zero matches. Check self-exclusion and removable chips. |
| Numerical boundaries | Compare the same endpoints entered manually and selected as a bin, including the final maximum and partial bins. Check keyboard and pointer results agree. |
| Categories | Check 5, 6, 50 and 51 values, equal distinct counts, different leaders, ties, duplicate array entries and overlapping categories. |
| Missing data | Check mixed arrays, zero and false. With 40 A, 30 B, 10 C and 20 missing, expect three unique values, a checkbox list, 40% A and 20% missing. |
| Presentation | Check that the summary row appears only on tables with configured summaries. Check expanded views, stable scales and all three distributions in greyscale at actual widths. Verify keyboard focus, chip removal and labelled screen reader counts. |
| Text | Check mixed case, surrounding whitespace, literal punctuation and independent searches on two columns. |
| Requests | Check rapid edits, no queries during dragging, independent retries, out-of-order responses and no summary requests on sort or page changes. |
| Downloads | Compare advertised counts with both files across multiple pages. Confirm filters persist. |
| URL and navigation | Check independent tables within one widget, invalid links, defaults, renamed labels, changed bins, section anchors, refresh and Back/Forward. |
| URL identifiers | Round-trip filters and sorting with dotted IDs and overrides. Check that development errors identify collisions between column IDs and operator suffixes. |

### Test timing and rollout

- Use manual Storybook checks during development. Run relevant existing Playwright widget specs once both tables are integrated. Run a focused spec earlier only for a specific suspected regression.
- Defer new tests. Keep calculations and URL conversion pure for later browser-free Playwright coverage of filtering, faceting, bins, missing values, arrays and URL round trips. Add end-to-end tests at widget adoption.
- Select production widgets after Storybook validation. Target Chemical Probes is a client candidate. Choose a server widget with live API support. Verify real layouts, multiple widgets, routing, queries and performance in Platform.
- After live API integration, compare client and server results for each supported data type and operator using identical complete data and filters. Check matching rows across pages, totals, category frequencies, histogram boundaries and counts, missing values and self-excluding distributions. Align behaviour wherever possible and document remaining differences and their effects on results.

## 9. Outstanding decisions and tasks

### Behaviour to clarify

- Empty or constant numerical columns and non-positive values on logarithmic scales.
- Handling invalid or conflicting values in incoming URLs.
- Explicitly unsorted states and multi-column sorting in URLs.
- Row-query failures, retries and stale results.
- Downloads with zero matches and unfiltered counts when no summaries are requested.

### Implementation and integration

- Track implementation and verification in the [phased checklist](./implementation-plan.md).
- Confirm both query contracts with the backend team, including self-exclusion, autocomplete, tied categories and available counts.
- Review compact summaries at real column widths. Benchmark representative tables against the goal of updates within a few hundred milliseconds.
- Before integrating separate charts, establish whether to filter or highlight matches, how to indicate active filters and whether selections persist across views.
