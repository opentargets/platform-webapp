import type { ColumnFiltersState, SortingState } from "@tanstack/react-table";
import { useState } from "react";
import type { TableStateProps } from "./types/tableTypes";

// Forward TanStack updaters unchanged so consecutive edits use the latest committed state.
export default function useTableState(
  { columnFilters, onColumnFiltersChange, sorting, onSortingChange }: TableStateProps,
  initialSorting: SortingState = []
) {
  const [localFilters, setLocalFilters] = useState<ColumnFiltersState>([]);
  const [localSorting, setLocalSorting] = useState(initialSorting);

  return {
    columnFilters: columnFilters ?? localFilters,
    onColumnFiltersChange: onColumnFiltersChange ?? setLocalFilters,
    sorting: sorting ?? localSorting,
    onSortingChange: onSortingChange ?? setLocalSorting,
  };
}
