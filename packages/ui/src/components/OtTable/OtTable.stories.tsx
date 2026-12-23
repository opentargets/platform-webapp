import { Box, Typography } from "@mui/material";
import { getConfig } from "@ot/config";
import { useState } from "react";
import { OTApolloProvider } from "../../providers/OTApolloProvider/OTApolloProvider";
import OtTable from "./OtTable";
import OtTableServer from "./OtTableServer";
import { columns, studies } from "./stories/studies";
import { createStudyClient, studyQuery } from "./stories/studyClient";
import type { OtTableProps } from "./types/tableTypes";

export default {
  title: "Components/OtTable",
  parameters: { layout: "padded" },
};

function ClientExample({ wrapped = false, loading = false }) {
  const [selection, setSelection] = useState("");
  // The legacy prop type marks even defaulted and unused props as required.
  const props: Partial<OtTableProps> = {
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
      <OtTable {...(props as OtTableProps)} />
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
