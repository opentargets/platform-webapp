import { Box, Button, Typography } from "@mui/material";
import { getConfig } from "@ot/config";
import type { ColumnFiltersState, SortingState } from "@tanstack/react-table";
import { useState } from "react";
import { OTApolloProvider } from "../../providers/OTApolloProvider/OTApolloProvider";
import OtTable from "./OtTable";
import OtTableServer from "./OtTableServer";
import { columns, type Study, studies } from "./stories/studies";
import { createStudyClient, studyQuery } from "./stories/studyClient";
import type { OtTableColumn, OtTableProps } from "./types/tableTypes";

export default {
  title: "Components/OtTable",
  parameters: { layout: "padded" },
};

function ClientExample({ wrapped = false, loading = false }) {
  const [selection, setSelection] = useState("");
  const props: OtTableProps = {
    rows: studies,
    columns: loading ? columns.map(({ id, label }) => ({ id, label })) : columns,
    loading,
    showGlobalFilter: !loading,
    wrapControls: wrapped,
    dataDownloader: !loading,
    dataDownloaderFileStem: "client-studies",
    enableMultipleRowSelection: !loading,
    getSelectedRows: loading
      ? undefined
      : (rows) => setSelection(rows.map((row) => row.original.id).join(", ")),
  };

  return (
    <Box sx={{ maxWidth: wrapped ? 600 : "100%" }}>
      <OtTable {...props} />
      {!loading && <Typography variant="body2">Selected studies: {selection || "None"}</Typography>}
    </Box>
  );
}

function ServerExample() {
  const [requests, setRequests] = useState<string[]>([]);
  const [client] = useState(() =>
    createStudyClient((request) => setRequests((previous) => [request, ...previous]))
  );

  return (
    <OTApolloProvider config={getConfig()} client={client}>
      <OtTableServer
        columns={columns}
        query={studyQuery}
        variables={{}}
        dataPath="studies"
        globalFilterPlaceholderText="Search ID, trait, source or region"
        dataDownloader
        dataDownloaderFileStem="server-studies"
      />
      <Typography variant="subtitle2">Mock GraphQL requests · newest first</Typography>
      <Box
        component="pre"
        sx={{ typography: "body2", fontFamily: "monospace", overflow: "auto", maxHeight: 160 }}
      >
        {requests.join("\n")}
      </Box>
    </OTApolloProvider>
  );
}

export const Client = { render: () => <ClientExample /> };
export const Server = { render: () => <ServerExample /> };
export const WrappedControls = { render: () => <ClientExample wrapped /> };
export const Loading = { render: () => <ClientExample loading /> };

const filterColumns: OtTableColumn<Study>[] = columns.map((column) => {
  if (column.id === "source" || column.id === "region") {
    return { ...column, filter: { type: "categorical" } };
  }
  return column;
});

export const ClientFilters = {
  render: () => <OtTable columns={filterColumns} rows={studies} />,
};

function ControlledExample() {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([{ id: "id", desc: true }]);

  return (
    <>
      <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
        <Button
          onClick={() =>
            setColumnFilters([
              { id: "source", value: ["Biobank"] },
              { id: "region", value: ["Europe"] },
            ])
          }
        >
          Biobank in Europe (4)
        </Button>
        <Button
          onClick={() =>
            setColumnFilters([
              { id: "source", value: ["Biobank"] },
              { id: "region", value: ["Unknown"] },
            ])
          }
        >
          Biobank with unknown region (0)
        </Button>
      </Box>
      <OtTable
        columns={filterColumns}
        rows={studies}
        columnFilters={columnFilters}
        onColumnFiltersChange={setColumnFilters}
        sorting={sorting}
        onSortingChange={setSorting}
        wrapControls
      />
      <Box component="pre" sx={{ overflow: "auto" }}>
        {JSON.stringify({ columnFilters, sorting }, null, 2)}
      </Box>
    </>
  );
}

export const ControlledFilters = { render: () => <ControlledExample /> };
