import {
  faAngleLeft,
  faAngleRight,
  faArrowDown,
  faArrowUp,
  faBackwardStep,
  faForwardStep,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Button, GridLegacy, IconButton, NativeSelect } from "@mui/material";
import { type RankingInfo, rankItem } from "@tanstack/match-sorter-utils";
import {
  type FilterFn,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type Row,
  useReactTable,
} from "@tanstack/react-table";
import { escapeRegExp } from "lodash";
import { type ReactElement, useEffect, useMemo, useState } from "react";
import DataDownloader from "../DataDownloader";
import Tooltip from "../Tooltip";
import { ActiveFilters, CategoricalFilter } from "./ColumnFilters";
import OtTableColumnVisibility from "./OtTableColumnVisibility";
// import { naLabel } from "@ot/constants";
import OtTableSearch from "./OtTableSearch";
import { getLoadingCells } from "./OtTableServer/utils/loadingCells";
import {
  FontAwesomeIconPadded,
  OtTableCellContainer,
  OtTableContainer,
  OtTableHeader,
  OtTableHeaderText,
  OtTD,
  OtTH,
  OtTR,
} from "./otTableLayout";
import type { OtTableProps } from "./types/tableTypes";
import useTableState from "./useTableState";
import {
  getCategoryOptions,
  getCurrentPagePosition,
  getDefaultSortObj,
  getFilterValueFromObject,
  getLoadingRows,
  mapClientColumns,
} from "./utils/tableUtils";

declare module "@tanstack/table-core" {
  interface FilterFns {
    searchFilterFn: FilterFn<unknown>;
  }

  interface FilterMeta {
    itemRank: RankingInfo;
  }
}

export const searchFilter: FilterFn<any> = (row, columnId, value, addMeta) => {
  // Rank the item
  const itemRank = rankItem(row.getValue(columnId), value);
  const allRowValuesInString = getFilterValueFromObject(row.original);
  const containsSubstr = new RegExp(escapeRegExp(value), "i").test(allRowValuesInString);

  // Store the itemRank info
  addMeta({
    itemRank,
  });

  // Return if the item should be filtered in/out
  return itemRank.passed || containsSubstr;
};

// missing keys from column data obj
/************
 *  WIDTH *
 * minWidth
 ************/

function OtTable({
  showGlobalFilter = true,
  globalFilterPlaceholderText,
  columns = [],
  rows = [],
  verticalHeaders = false,
  order = "asc",
  sortBy = "",
  columnFilters,
  onColumnFiltersChange,
  sorting,
  onSortingChange,
  dataDownloader,
  dataDownloaderColumns,
  dataDownloaderRows,
  dataDownloaderFileStem,
  query,
  variables,
  showColumnVisibilityControl = true,
  initialColumnVisibility = {},
  showRowsPerPageControl = true,
  showPaginationAlways = true,
  loading,
  enableMultipleRowSelection = false,
  getSelectedRows,
  getFilteredRows,
  getEnteredRow,
  getExitedRow,
  wrapControls,
}: OtTableProps): ReactElement {
  const [globalFilter, setGlobalFilter] = useState("");
  const state = useTableState(
    { columnFilters, onColumnFiltersChange, sorting, onSortingChange },
    getDefaultSortObj(sortBy, order)
  );
  const [rowSelection, setRowSelection] = useState({});

  const { mapped, features } = useMemo(() => mapClientColumns(columns), [columns]);
  const optedIn = features.size > 0;
  const enableRowSelection = !!getSelectedRows || enableMultipleRowSelection;
  const tableData = useMemo(() => (loading ? getLoadingRows(10) : rows), [loading, rows]);
  const tableColumns = useMemo(
    () => (loading ? getLoadingCells(mapped) : mapped),
    [loading, mapped]
  );

  const table = useReactTable({
    data: tableData,
    columns: tableColumns,
    filterFns: {
      searchFilterFn: searchFilter,
    },
    state: {
      columnFilters: state.columnFilters,
      sorting: state.sorting,
      globalFilter: optedIn ? "" : globalFilter,
      rowSelection,
    },
    initialState: {
      columnVisibility: initialColumnVisibility,
    },
    onColumnFiltersChange: state.onColumnFiltersChange,
    onSortingChange: state.onSortingChange,
    enableGlobalFilter: !optedIn,
    manualFiltering: optedIn && loading,
    manualSorting: optedIn && loading,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: searchFilter,
    getCoreRowModel: getCoreRowModel(),
    // TanStack resets the client page when the committed filter state changes.
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: enableRowSelection,
    enableMultiRowSelection: enableMultipleRowSelection,
    onRowSelectionChange: setRowSelection,
  });

  function onRowSelection(_e: unknown, row: Row<any>) {
    enableRowSelection && row.toggleSelected();
  }

  // TODO:
  // question: do we want to reset selected item to first if sorting is changed
  // issue: useEffect is getting called 3 times

  // useEffect(() => {
  //   const firstRowIdInSortedRow = table.getSortedRowModel().rows[0].id;
  //   enableRowSelection &&
  //     setRowSelection({
  //       [firstRowIdInSortedRow]: true,
  //     });
  // }, [table.getSortedRowModel()]);

  useEffect(() => {
    enableRowSelection && setRowSelection({ 0: true });
  }, []);

  useEffect(() => {
    enableRowSelection && getSelectedRows?.(table.getSelectedRowModel().rows);
  }, [table.getSelectedRowModel()]);

  useEffect(() => {
    getFilteredRows?.(table.getFilteredRowModel().rows);
  }, [table.getFilteredRowModel().rows]);

  const noMatches =
    optedIn &&
    !loading &&
    rows.length > 0 &&
    state.columnFilters.length > 0 &&
    table.getFilteredRowModel().rows.length === 0;

  return (
    <div>
      {/* Global Search */}
      {wrapControls ? (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            flexDirection: "row-reverse",
            justifyContent: "space-between",
            ...(typeof wrapControls === "object" ? wrapControls : {}), // ?? BETTER WAY ??
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "end", gap: 1 }}>
            {showColumnVisibilityControl && <OtTableColumnVisibility table={table} />}
            {dataDownloader && (
              <DataDownloader
                columns={dataDownloaderColumns || columns}
                rows={dataDownloaderRows ?? rows}
                fileStem={dataDownloaderFileStem}
                query={query}
                variables={variables}
              />
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "left",
              width: { xs: "100%", sm: "fit-content", md: "100%" },
            }}
          >
            <Box sx={{ width: "100%", maxWidth: "210px" }}>
              {!optedIn && showGlobalFilter && (
                <OtTableSearch
                  setGlobalSearchTerm={setGlobalFilter}
                  placeholderText={globalFilterPlaceholderText}
                />
              )}
            </Box>
          </Box>
        </Box>
      ) : (
        <GridLegacy
          container
          sx={{ display: "flex", justifyContent: "space-between", gap: { xs: 2, md: 0 } }}
        >
          <GridLegacy item sm={12} md={4}>
            {!optedIn && showGlobalFilter && (
              <OtTableSearch
                setGlobalSearchTerm={setGlobalFilter}
                placeholderText={globalFilterPlaceholderText}
              />
            )}
          </GridLegacy>

          <GridLegacy item sm={12} md={8} sx={{ display: "flex", justifyContent: "end", gap: 1 }}>
            {showColumnVisibilityControl && <OtTableColumnVisibility table={table} />}
            {dataDownloader && (
              <DataDownloader
                columns={dataDownloaderColumns || columns}
                rows={dataDownloaderRows ?? rows}
                fileStem={dataDownloaderFileStem}
                query={query}
                variables={variables}
              />
            )}
          </GridLegacy>
        </GridLegacy>
      )}

      {optedIn && <ActiveFilters table={table} />}

      {/* Table component container */}
      <Box sx={{ w: 1, overflowX: "auto", marginTop: (theme) => theme.spacing(3) }}>
        {/* Table component */}
        <OtTableContainer data-testid="ot-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const feature = features.get(header.column.id);
                  return (
                    <OtTH
                      key={header.id}
                      colSpan={header.colSpan}
                      stickyColumn={header.column.columnDef.sticky}
                      isGroupHeader={
                        !header.isPlaceholder &&
                        header.column.columns.length > 0 &&
                        !!(typeof header.column.columnDef.header === "string"
                          ? header.column.columnDef.header.trim()
                          : header.column.columnDef.header)
                      }
                    >
                      {header.isPlaceholder ? null : (
                        <OtTableHeader
                          canBeSorted={header.column.getCanSort()}
                          numeric={header.column.columnDef.numeric}
                        >
                          <OtTableHeaderText
                            verticalHeader={
                              header.column.columnDef.verticalHeader || verticalHeaders
                            }
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            <Tooltip
                              style={""}
                              title={header.column.columnDef.tooltip}
                              showHelpIcon={!!header.column.columnDef.tooltip}
                            >
                              {flexRender(header.column.columnDef.header, header.getContext())}
                            </Tooltip>
                            {!header.column.getIsSorted() && header.column.getCanSort() && (
                              <FontAwesomeIcon
                                size="sm"
                                icon={faArrowUp}
                                className="sortableColumn"
                              />
                            )}
                            {{
                              asc: <FontAwesomeIconPadded size="sm" icon={faArrowUp} />,
                              desc: <FontAwesomeIconPadded size="sm" icon={faArrowDown} />,
                            }[header.column.getIsSorted() as string] ?? null}
                          </OtTableHeaderText>

                          {feature?.filter && !loading && (
                            <CategoricalFilter
                              column={header.column}
                              getOptions={() => getCategoryOptions(rows, feature)}
                            />
                          )}
                        </OtTableHeader>
                      )}
                    </OtTH>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {noMatches && (
              <OtTR>
                <OtTD colSpan={table.getVisibleLeafColumns().length}>
                  <Box sx={{ textAlign: "center", py: 3 }} role="status">
                    No rows match the selected filters
                    <Button sx={{ ml: 2 }} onClick={() => table.resetColumnFilters(true)}>
                      Clear all filters
                    </Button>
                  </Box>
                </OtTD>
              </OtTR>
            )}
            {table.getRowModel().rows.map((row) => {
              return (
                <OtTR
                  key={row.id}
                  onClick={(e) => onRowSelection(e, row)}
                  enableRowSelection={enableRowSelection}
                  isSelected={row.getIsSelected()}
                  onMouseEnter={getEnteredRow ? () => getEnteredRow(row) : undefined}
                  onMouseLeave={getExitedRow ? () => getExitedRow(row) : undefined}
                >
                  {row.getVisibleCells().map((cell) => {
                    return (
                      <OtTD key={cell.id} stickyColumn={cell.column.columnDef.sticky}>
                        <OtTableCellContainer numeric={cell.column.columnDef.numeric}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </OtTableCellContainer>
                      </OtTD>
                    );
                  })}
                </OtTR>
              );
            })}
          </tbody>
        </OtTableContainer>
      </Box>

      {/*
       ************************
       * TABLE FOOTER ACTIONS *
       ************************
       */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "end",
          alignItems: "center",
          padding: (theme) => `${theme.spacing(2)} 0 `,
        }}
      >
        {showRowsPerPageControl && (
          <div>
            <label htmlFor="paginationSelect">Rows per page:</label>
            <NativeSelect
              id="paginationSelect"
              disableUnderline
              disabled={loading || noMatches}
              sx={{ pl: (theme) => theme.spacing(2) }}
              value={table.getState().pagination.pageSize}
              onChange={(e) => {
                table.setPageSize(Number(e.target.value));
              }}
            >
              {[5, 10, 25, 100].map(
                (
                  pageSize // !! CHANGE BACK TO NO 5 !!
                ) => (
                  <option key={pageSize} value={pageSize}>
                    {pageSize}
                  </option>
                )
              )}
            </NativeSelect>
          </div>
        )}

        {(showPaginationAlways || table.getPageCount() > 1) && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: (theme) => theme.spacing(3),
              marginLeft: (theme) => theme.spacing(3),
            }}
          >
            <div>
              <span>
                {noMatches
                  ? "0 - 0 of 0"
                  : getCurrentPagePosition(
                      table.getState().pagination.pageIndex,
                      table.getState().pagination.pageSize,
                      table.getGroupedRowModel().rows.length
                    )}
              </span>
            </div>

            <div className="paginationAction">
              <IconButton
                onClick={() => table.setPageIndex(0)}
                disabled={noMatches || !table.getCanPreviousPage()}
                aria-label="First Page"
                data-testid="pagination-first-button"
              >
                <FontAwesomeIcon size="2xs" icon={faBackwardStep} />
              </IconButton>
              <IconButton
                onClick={() => table.previousPage()}
                disabled={noMatches || !table.getCanPreviousPage()}
                aria-label="Previous Page"
                data-testid="pagination-previous-button"
              >
                <FontAwesomeIcon size="2xs" icon={faAngleLeft} />
              </IconButton>

              <IconButton
                onClick={() => table.nextPage()}
                data-testid="pagination-next-button"
                disabled={noMatches || !table.getCanNextPage()}
                aria-label="Next Page"
              >
                <FontAwesomeIcon size="2xs" icon={faAngleRight} />
              </IconButton>
              <IconButton
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={noMatches || !table.getCanNextPage()}
                data-testid="pagination-last-button"
                aria-label="last page"
              >
                <FontAwesomeIcon size="2xs" icon={faForwardStep} />
              </IconButton>
            </div>
          </Box>
        )}
      </Box>
    </div>
  );
}

export default OtTable;
