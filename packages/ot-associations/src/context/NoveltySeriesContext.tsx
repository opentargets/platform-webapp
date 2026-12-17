import { createContext, useContext } from "react";
import type { NoveltyPoint, NoveltySeriesByRow } from "../hooks/noveltySparklines/useNoveltySparklines";

const EMPTY: NoveltySeriesByRow = new Map();

/**
 * Novelty time series of the rows a table shows, for the Novelty Trend sparklines. The
 * associations data provider fills it for the main, pinned and uploaded tables; an
 * interactors table nests its own provider for its rows.
 */
export const NoveltySeriesContext = createContext<NoveltySeriesByRow>(EMPTY);

const NO_POINTS: NoveltyPoint[] = [];

export function useRowNoveltySeries(rowId: string): NoveltyPoint[] {
  return useContext(NoveltySeriesContext).get(rowId) ?? NO_POINTS;
}
