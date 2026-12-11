import { useApolloClient } from "@apollo/client";
import { useEffect, useState } from "react";
import { ENTITY } from "../../types";
import NOVELTY_SPARKLINES_DISEASE_QUERY from "./NoveltySparklinesDiseaseQuery.gql";
import NOVELTY_SPARKLINES_TARGET_QUERY from "./NoveltySparklinesTargetQuery.gql";

export type NoveltyPoint = { year: number; novelty: number };

/** novelty time series of each row, by row id (the associated target or disease id) */
export type NoveltySeriesByRow = Map<string, NoveltyPoint[]>;

/** years the sparkline shows, up to the current one */
export const SPARKLINE_YEARS = 25;

// The API rejects a request whose rows × series points are too many ("Query is too
// complex."): 200 rows of 50 points pass, 500 do not. 50 points covers the sparkline's
// 25 years (plus the series' trailing row without a year) until the 2050s.
const ROWS_PER_REQUEST = 200;
const SERIES_SIZE = 50;

type SeriesRow = {
  id: string;
  associationTimeSeries: { rows: { year: number | null; novelty: number | null }[] };
};

type QueryData = {
  disease?: { associatedTargets: { rows: { target: SeriesRow | null }[] } } | null;
  target?: { associatedDiseases: { rows: { disease: SeriesRow | null }[] } } | null;
};

const getSeriesRows = (data: QueryData | undefined): SeriesRow[] => {
  const rows = data?.disease
    ? data.disease.associatedTargets.rows.map(row => row.target)
    : (data?.target?.associatedDiseases.rows.map(row => row.disease) ?? []);
  return rows.filter((row): row is SeriesRow => row != null);
};

const toChunks = <T>(items: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, (i + 1) * size)
  );

type UseNoveltySparklinesOptions = {
  /** entity of the page: the rows are its associated targets (disease) or diseases (target) */
  entity: ENTITY;
  /** id of the page's disease or target */
  id: string;
  rowIds: string[];
  isDirect: boolean;
  /** keeps the current series without fetching (rows still loading, or not on PPP) */
  skip?: boolean;
};

/**
 * Fetches the novelty time series the Novelty Trend sparklines draw, for the given rows only.
 *
 * Kept out of the associations query on purpose: that query also fetches pinned and uploaded
 * rows (all at once), interactors and the 300-row download chunks, which would all pay for
 * the series and go over the API's complexity limit. A failure here only leaves the
 * sparklines empty, never the table.
 */
export function useNoveltySparklines({
  entity,
  id,
  rowIds,
  isDirect,
  skip = false,
}: UseNoveltySparklinesOptions): NoveltySeriesByRow {
  const client = useApolloClient();
  const [series, setSeries] = useState<NoveltySeriesByRow>(() => new Map());
  // content key: callers rebuild the id list on every render
  const rowIdsKey = [...new Set(rowIds)].sort().join(",");

  useEffect(() => {
    // skipped while the rows load: the previous sparklines stay until the new ones arrive
    if (skip) return;
    if (!rowIdsKey) {
      setSeries(new Map());
      return;
    }
    let cancelled = false;
    const query =
      entity === ENTITY.DISEASE ? NOVELTY_SPARKLINES_DISEASE_QUERY : NOVELTY_SPARKLINES_TARGET_QUERY;
    const startYear = new Date().getFullYear() - SPARKLINE_YEARS;

    Promise.all(
      toChunks(rowIdsKey.split(","), ROWS_PER_REQUEST).map(chunk =>
        client.query({
          query,
          variables: {
            id,
            rowIds: chunk,
            size: chunk.length,
            isDirect,
            startYear,
            seriesSize: SERIES_SIZE,
          },
        })
      )
    )
      .then(responses => {
        if (cancelled) return;
        const next: NoveltySeriesByRow = new Map();
        for (const { data } of responses) {
          for (const row of getSeriesRows(data as QueryData | undefined)) {
            next.set(
              row.id,
              row.associationTimeSeries.rows.filter(
                (point): point is NoveltyPoint => point.year != null && point.novelty != null
              )
            );
          }
        }
        setSeries(next);
      })
      .catch(error => {
        if (!cancelled) console.error("Novelty sparklines query failed", error);
      });

    return () => {
      cancelled = true;
    };
  }, [client, entity, id, rowIdsKey, isDirect, skip]);

  return series;
}
