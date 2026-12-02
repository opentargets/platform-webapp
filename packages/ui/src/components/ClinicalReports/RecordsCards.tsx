import { Box, CircularProgress, Typography } from "@mui/material";
import { clinicalReportsSourcesInfo, defaultRowsPerPageOptions } from "@ot/constants";
import { sentenceCase } from "@ot/utils";
import { sum } from "d3";
import { useEffect, useState } from "react";
import { Link, Tooltip } from "ui";
import useDelayedFlag from "../../hooks/useDelayedFlag";
import OtTable from "../OtTable/OtTable";
import ClinicalRecordDrawer from "./ClinicalRecordDrawer";
import CLINICAL_RECORDS_QUERY from "./ClinicalRecordsQuery.gql";
import RECORD_DETAIL_QUERY from "./RecordDetailQuery.gql";
import StageFilter from "./StageFilter";

function RecordsCards({ records: recordsProp, loading, maxClinicalStage, selectedEntity }) {
  const records = recordsProp || {};
  // reports of the previous selection: they stay on display, dimmed, while the
  // next ones load, so the panel does not collapse between two selections
  const showingPrevious = loading && !!recordsProp;
  const [selectedStage, setSelectedStage] = useState(null);

  useEffect(() => {
    if (!maxClinicalStage) return;
    let initStage = maxClinicalStage;
    if (maxClinicalStage === "APPROVAL" && !records.APPROVAL) {
      initStage = records.PHASE_4 ? "PHASE_4" : "WITHDRAWAL";
    }
    // maxClinicalStage is server-computed independently of the fetched clinicalReports
    // records, so it can name a stage with no matching records — fall back to any
    // stage actually present, or none at all if there are no records whatsoever.
    if (!records[initStage]) {
      const stages = Object.keys(records);
      initStage = stages.length > 0 ? stages[0] : null;
    }
    setSelectedStage(initStage);
  }, [maxClinicalStage, records]);

  const showLoading = useDelayedFlag(loading && !showingPrevious);

  const nRecords = sum(
    Object.keys(records).map((k) => (records as any)[k]),
    (row: any) => row.length
  );

  const columns = [
    {
      id: "trial",
      label: (!loading || showingPrevious) && (
        <StageFilter
          records={records}
          setSelectedStage={setSelectedStage}
          selectedStage={selectedStage}
          maxStage={maxClinicalStage}
        />
      ),
      renderCell: (record) => {
        const { source, trialStartDate, origin, trialOverallStatus, title, year } = record;
        const sourceInfo = clinicalReportsSourcesInfo[source];

        const displayTitle = (
          <Link to="#" onClick={(e) => e.preventDefault()}>
            <Typography
              variant={"body1"}
              noWrap
              sx={{
                minWidth: 0,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {title || `[${sentenceCase(origin)}]`}
            </Typography>
          </Link>
        );

        return (
          <Box data-testid="clinical-record" sx={{ mb: 0.5, overflow: "hidden" }}>
            <Box
              sx={{
                display: "inline-block",
                maxWidth: "100%",
                overflow: "hidden",
                verticalAlign: "top",
              }}
            >
              <ClinicalRecordDrawer recordId={record.id} recordDetailQuery={RECORD_DETAIL_QUERY}>
                {displayTitle}
              </ClinicalRecordDrawer>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    minWidth: "170px",
                    alignItems: "baseline",
                    gap: 0.5,
                  }}
                >
                  <Typography variant="caption">Source:</Typography>
                  <Typography variant="caption" sx={{ fontSize: 13 }}>
                    {source}
                    {sourceInfo?.name !== source && sourceInfo?.name && (
                      <Tooltip
                        showHelpIcon
                        title={
                          <Typography variant="caption" sx={{ fontSize: 12 }}>
                            {sourceInfo.name}
                          </Typography>
                        }
                      />
                    )}
                  </Typography>
                </Box>
                {trialOverallStatus && (
                  <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5 }}>
                    <Typography variant="caption">Status:</Typography>
                    <Typography variant="caption" sx={{ fontSize: 13 }}>
                      {trialOverallStatus?.toLowerCase()}
                    </Typography>
                  </Box>
                )}
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {trialStartDate && (
                  <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5 }}>
                    <Typography variant="caption">Start:</Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: 13,
                        fontVariant: "common-ligatures tabular-nums",
                        letterSpacing: "-0.05em",
                      }}
                    >
                      {trialStartDate.slice(0, 4)}
                    </Typography>
                  </Box>
                )}
                {year && (
                  <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5 }}>
                    <Typography variant="caption">Year:</Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: 13,
                        fontVariant: "common-ligatures tabular-nums",
                        letterSpacing: "-0.05em",
                      }}
                    >
                      {year}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        );
      },
      sortable: false,
    },
  ];

  const dataDownloaderColoumns = [
    { id: "id" },
    { id: "title" },
    { id: "clinicalStage" },
    { id: "source" },
    { id: "trialOverallStatus" },
    { id: "trialStartDate" },
    { id: "year" },
  ];

  if (showLoading) {
    return (
      <Box
        my={10}
        display="flex"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
      >
        <CircularProgress size={60} />
        <Typography mt={6}>Loading clinical reports</Typography>
      </Box>
    );
  }

  if (!selectedStage || (loading && !showingPrevious)) return null;

  const rows = records[selectedStage]?.toSorted((a: any, b: any) => {
    return new Date(b.trialStartDate).getTime() - new Date(a.trialStartDate).getTime();
  });
  if (!rows) return null;
  const allRows = ([] as any[]).concat(...Object.keys(records).map((k) => (records as any)[k]));

  return (
    <>
      <Box
        data-testid="clinical-records"
        aria-busy={showingPrevious}
        sx={{
          position: "relative",
          mr: { md: 0, lg: 4, xl: 6 },
          opacity: showingPrevious ? 0.5 : 1,
          pointerEvents: showingPrevious ? "none" : undefined,
          transition: "opacity 150ms",
          "& th": {
            position: "relative !important",
            padding: "0 !important",
            height: "140px",
          },
          "& tr": {
            padding: "0.15rem 0 !important",
            ":hover": { bgcolor: "transparent" },
          },
          "& td": {
            padding: "0.35rem 0 0.05rem !important",
            maxWidth: 0,
            ":hover": { bgcolor: "transparent" },
          },
        }}
      >
        <Typography
          variant="subtitle2"
          data-testid="clinical-records-summary"
          sx={{
            position: "absolute",
            top: 5,
            left: 0,
            width: "calc(100% - 240px)",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            textOverflow: "ellipsis",
          }}
        >
          {nRecords} {nRecords > 1 ? "reports" : "report"} for{" "}
          <Link asyncTooltip to={`/${selectedEntity.entityType}/${selectedEntity.id}`}>
            {selectedEntity.name}
          </Link>
        </Typography>
        <OtTable
          columns={columns}
          rows={rows}
          query={CLINICAL_RECORDS_QUERY.loc?.source?.body}
          variables={{ clinicalReportsIds: allRows.map(({ id }) => id) }}
          dataDownloader
          dataDownloaderFileStem="clinical-records"
          dataDownloaderColumns={dataDownloaderColoumns}
          dataDownloaderRows={allRows}
          rowsPerPageOptions={defaultRowsPerPageOptions}
          showGlobalFilter={false}
          showColumnVisibilityControl={false}
          showRowsPerPageControl={false}
          wrapControls={{ mr: { md: 0, lg: -4, xl: -6 } }}
        />
      </Box>
    </>
  );
}

export default RecordsCards;
