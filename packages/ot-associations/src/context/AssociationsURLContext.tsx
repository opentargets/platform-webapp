import { createContext, useCallback, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { DISPLAY_MODE } from "../associationsUtils";
import { useAotfStore } from "./AssociationsStoreContext";

export interface URLContextState {
  displayedTable: string;
  setDisplayedTable: (v: string) => void;
  pinnedEntries: string[];
  setPinnedEntries: (v: string[]) => void;
  uploadedEntries: string[];
  setUploadedEntries: (v: string[]) => void;
  activeHeadersControlls: boolean;
  setActiveHeadersControlls: (open: boolean) => void;
  focusParam: string;
  setFocusParam: (v: string) => void;
}

const AssociationsURLContext = createContext<URLContextState | null>(null);

const parseList = (raw: string | null): string[] => (raw ? raw.split(",") : []);

// View state that is not part of the query: displayed table, pinned and uploaded
// rows, weights panel and expanded cells. Stored like the query state (URL or
// memory, see AssociationsStoreContext).
export function AssociationsURLProvider({
  children,
  defaultTable = DISPLAY_MODE.ASSOCIATIONS,
}: {
  children: ReactNode;
  /** Table shown until the user switches; a stored choice (e.g. from the URL) wins. */
  defaultTable?: string;
}) {
  const { get, update } = useAotfStore();

  const displayedTable = get("table") ?? defaultTable;
  const setDisplayedTable = useCallback((v: string) => update({ table: v }), [update]);

  const pinnedRaw = get("pinned");
  const pinnedEntries = useMemo(() => parseList(pinnedRaw), [pinnedRaw]);
  const setPinnedEntries = useCallback(
    (v: string[]) => update({ pinned: v.join(",") }),
    [update]
  );

  const uploadedRaw = get("uploaded");
  const uploadedEntries = useMemo(() => parseList(uploadedRaw), [uploadedRaw]);
  const setUploadedEntries = useCallback(
    (v: string[]) => update({ uploaded: v.join(",") }),
    [update]
  );

  const activeHeadersControlls = get("weights") === "1";
  const setActiveHeadersControlls = useCallback(
    (open: boolean) => update({ weights: open ? "1" : null }),
    [update]
  );

  const focusParam = get("focus") ?? "";
  const setFocusParam = useCallback((v: string) => update({ focus: v }), [update]);

  const value = useMemo<URLContextState>(
    () => ({
      displayedTable,
      setDisplayedTable,
      pinnedEntries,
      setPinnedEntries,
      uploadedEntries,
      setUploadedEntries,
      activeHeadersControlls,
      setActiveHeadersControlls,
      focusParam,
      setFocusParam,
    }),
    [
      displayedTable,
      setDisplayedTable,
      pinnedEntries,
      setPinnedEntries,
      uploadedEntries,
      setUploadedEntries,
      activeHeadersControlls,
      setActiveHeadersControlls,
      focusParam,
      setFocusParam,
    ]
  );

  return <AssociationsURLContext.Provider value={value}>{children}</AssociationsURLContext.Provider>;
}

export function useAotfURLState(): URLContextState {
  const ctx = useContext(AssociationsURLContext);
  if (!ctx) throw new Error("useAotfURLState must be used within AssociationsURLProvider");
  return ctx;
}
