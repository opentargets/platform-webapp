import type { ColumnDef, FilterFn } from "@tanstack/react-table";
import type {
  Category,
  DefaultSortProp,
  loadingTableRows,
  OtTableColumn,
} from "../types/tableTypes";

type DataRow = Record<string, unknown>;

function getCategories<Row>(row: Row, column: OtTableColumn<Row>): Category[] {
  const raw = column.getValue ? column.getValue(row) : getValueFromChainedId(column.id, row);
  const values = Array.isArray(raw) ? raw : [raw];
  return values.filter(
    (value): value is Category =>
      (typeof value === "string" && value !== "") ||
      typeof value === "number" ||
      typeof value === "boolean"
  );
}

export function getCategoryOptions<Row>(rows: Row[], column: OtTableColumn<Row>) {
  return [...new Set(rows.flatMap((row) => getCategories(row, column)))].sort();
}

// Only the client installs local predicates. Keep filterValue for sorting and search.
export function mapClientColumns(columns: DataRow[]) {
  const features = new Map<string, OtTableColumn<DataRow>>();
  const mapped = mapTableColumnToTanstackColumns(columns, (leaf) => {
    const definition = mapToTanstackColumnObject(leaf);
    if (leaf.filter || leaf.summary) features.set(leaf.id, leaf);
    if (leaf.filter?.type !== "categorical") return definition;

    const filterFn: FilterFn<DataRow> = (row, _id, selected: Category[]) =>
      !selected.length ||
      getCategories(row.original, leaf).some((value) => selected.includes(value));
    filterFn.autoRemove = (selected) => !selected?.length;
    return { ...definition, filterFn };
  });
  return { mapped: mapped as unknown as ColumnDef<DataRow>[], features };
}

/*********************************************************************
 * FN TO CONVERT CLASSIC MUI TABLE COLUMNS TO TANSTACK TABLE COLUMNS *
 * RECURSIVE FN TO CHECK IF COLUMNS ARE NESTED
 *********************************************************************/
export function mapTableColumnToTanstackColumns(
  allColumns: Record<string, unknown>[],
  mapLeaf = mapToTanstackColumnObject
): Record<string, unknown>[] {
  const arr: Record<string, unknown>[] = [];
  allColumns.forEach((e) => {
    if (isNestedColumns(e)) {
      const headerObj = {
        header: e.header || e.label,
        columns: mapTableColumnToTanstackColumns(e.columns, mapLeaf),
      };
      arr.push(headerObj);
    } else arr.push(mapLeaf(e as OtTableColumn<DataRow>));
  });
  return arr;
}

/******************************************************
 * FLATTENS THE OBJECT RETURNS THE VALUES AS A STRING *
 * @param: object 
 * const ob = {
    disease: {
        name: "cancer"
        id: "MONDO_0004992"
    }
  };
  @example: getFilterValueFromObject(ob)
  @return: 'cancer MONDO_0004992'
 ******************************************************/
export function getFilterValueFromObject(obj: Record<string, unknown>): string {
  const flatObj = flattenObj(obj);
  return Object.values(flatObj).join(" ");
}

/**********************************************************
 * FN TO RETURN SORT OBJECT REQUIRED BY TANSTACK TABLE STATE *
 * @param:
 *  sortBy: type string
 *  order: type string
 * @example: getDefaultSortObj("pValue", "asc")
 * @return: { id: "pValue", desc: false}: type DefaultSortProp
 **********************************************************/
export function getDefaultSortObj(sortBy: string, order: string): DefaultSortProp {
  if (!sortBy) return undefined;
  return [
    {
      id: sortBy,
      desc: order === "desc",
    },
  ];
}

/*****************************************************
 * CONVERT THE NESTED OBJECT TO FLAT OBJECT *
 * @param: object 
 *  const ob = {
      disease: {
          name: "cancer"
      }
    };
  @example: flattenObj(ob)
  @return: { 'disease.name': 'cancer' }
 *****************************************************/
export function flattenObj(ob: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const i in ob) {
    if (typeof ob[i] === "object") {
      const temp = flattenObj(ob[i]);
      for (const j in temp) result[i + "." + j] = temp[j];
    } else result[i] = ob[i];
  }
  return result;
}

/**********************************************************************
 * CALCULATE POSITION OF CURRENT PAGE AS PER PAGE SIZE AND TOTAL ROWS *
 * @param:
 *  pageIndex : number
 *  pageSize : number
 *  totalRows : number
 * @return: string
 *  EXAMPLE 1: 31-40 OF 45
 *  EXAMPLE 2: 41-45 OF 45
 **********************************************************************/

export function getCurrentPagePosition(
  pageIndex: number,
  pageSize: number,
  totalRows: number
): string {
  const currentPageStartRange = pageIndex * pageSize + 1;
  const currentPageEndRange = pageIndex * pageSize + pageSize;
  const pageEndResultSize = Math.min(currentPageEndRange, totalRows);

  return `${currentPageStartRange} - ${pageEndResultSize} of ${totalRows}`;
}

/*****************************************************************
 * CREATES EMPTY ROWS WITH COLUMN OBJECT TO IMITATE LOADING ROWS *
 *****************************************************************/
export function getLoadingRows(size = 10): loadingTableRows[] {
  const rows = new Array(size).fill({});
  return rows;
}

/***********************************
 * CHECK IF THE COLUMNS ARE NESTED *
 * @param:
 * column: object
 * @return: boolean
 ***********************************/
export function isNestedColumns(column: DataRow): column is DataRow & { columns: DataRow[] } {
  return Object.hasOwn(column, "columns");
}

/****************************************************************************
 * FN TO MAP EACH KEY FROM CLASSIC MUI COLUMN OBJECT TO NEW TANSTACK COLUMN *
 ****************************************************************************/
function mapToTanstackColumnObject(
  originalTableObject: OtTableColumn<DataRow>
): Record<string, unknown> {
  const { comparator } = originalTableObject;
  const newTanstackObject: Record<string, unknown> = {
    header: originalTableObject.label,
    enableSorting: originalTableObject.sortable || false,
    ...(comparator && {
      sortingFn: (rowA: { original: DataRow }, rowB: { original: DataRow }) =>
        comparator(rowA.original, rowB.original),
    }),
    accessorFn: (row: Record<string, unknown>) => {
      // ASSIGN EITHER CUSTOM FILTERVALUE OR ID
      if (originalTableObject.filterValue) return originalTableObject.filterValue(row);
      return getValueFromChainedId(originalTableObject.id, row);
    },
    cell: ({ row }: { row: { original: DataRow } }) => {
      // ASSIGN CELL EITHER CUSTOM RENDER CELL OR ID
      if (originalTableObject.renderCell) return originalTableObject.renderCell(row.original);
      return getValueFromChainedId(originalTableObject.id, row.original);
    },
    ...originalTableObject,
  };
  return { ...newTanstackObject };
}

/***********************************************
 * EXTRACT OBJECT VALUE FROM STRING IDENTIFIER *
 * @params :
 *  id: type string
 *  obj: type object
 * @example : getValueFromChainedId("disease.name", {disease: { "name": "cancer"}})*
 * @return: cancer
 ***********************************************/
function getValueFromChainedId(id: string, obj: unknown) {
  const accessorKeys = id.split(".");
  const filterValue = accessorKeys.reduce<unknown>(
    (accumulator, currentValue) => (accumulator as DataRow | undefined)?.[currentValue],
    obj
  );
  return filterValue;
}
