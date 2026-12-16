import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";

/**
 * Where the associations view keeps its state (page, sort, filters, pinned rows,
 * expanded cell, ...).
 * - `url`: in the browser URL, so the view can be shared and restored with
 *   back/forward. Used by the platform pages.
 * - `memory`: in React state, private to one view. Used where the URL is not the
 *   view's own (Storybook, MCP apps, several views on one page).
 */
export type AssociationsStateStore = "url" | "memory";

/** Values to set; `null` or `""` removes the key. */
export type StoreUpdates = Record<string, string | null>;

export interface AssociationsStore {
  /** The key's value for this render, or null when it is not set. */
  get: (key: string) => string | null;
  /** The key's value right now, for callbacks that run after the render. */
  getLatest: (key: string) => string | null;
  /** Applies all the updates in one step. */
  update: (updates: StoreUpdates) => void;
}

const AssociationsStoreContext = createContext<AssociationsStore | null>(null);

// Pinned and uploaded ids live in the URL fragment: the browser never sends it to
// the server, so lists of hundreds of ids cannot hit the web host's URI length limit
// (nginx returns 414 above ~8 KB). Older `?pinned=` links are moved there on load.
const HASH_KEYS = new Set(["pinned", "uploaded"]);

const parseHash = (hash: string) => new URLSearchParams(hash.replace(/^#/, ""));

// URLSearchParams.toString() percent-encodes "," which bloats comma-separated lists;
// commas are safe in both the query string and the fragment.
const serializeParams = (params: URLSearchParams) => params.toString().replace(/%2C/gi, ",");

const applyUpdates = (params: URLSearchParams, updates: StoreUpdates) => {
  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === "") params.delete(key);
    else params.set(key, value);
  }
};

function UrlStoreProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Always-current location: callbacks that run after a navigation in the same
  // handler must start from the new URL, not the one this render saw.
  const locationRef = useRef(location);
  locationRef.current = location;

  const search = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const hash = useMemo(() => parseHash(location.hash), [location.hash]);

  const readFrom = useCallback(
    (searchParams: URLSearchParams, hashParams: URLSearchParams, key: string) =>
      HASH_KEYS.has(key)
        ? (hashParams.get(key) ?? searchParams.get(key))
        : searchParams.get(key),
    []
  );

  const get = useCallback((key: string) => readFrom(search, hash, key), [readFrom, search, hash]);

  const getLatest = useCallback(
    (key: string) =>
      readFrom(
        new URLSearchParams(locationRef.current.search),
        parseHash(locationRef.current.hash),
        key
      ),
    [readFrom]
  );

  const write = useCallback(
    (updates: StoreUpdates, replace = false) => {
      const nextSearch = new URLSearchParams(locationRef.current.search);
      const nextHash = parseHash(locationRef.current.hash);
      const searchUpdates: StoreUpdates = {};
      const hashUpdates: StoreUpdates = {};
      for (const [key, value] of Object.entries(updates)) {
        if (HASH_KEYS.has(key)) {
          hashUpdates[key] = value;
          // a key moving to the fragment must not linger in the query string
          searchUpdates[key] = null;
        } else {
          searchUpdates[key] = value;
        }
      }
      applyUpdates(nextSearch, searchUpdates);
      applyUpdates(nextHash, hashUpdates);
      const search = serializeParams(nextSearch);
      const hash = serializeParams(nextHash);
      // update the ref now, so a second write in the same tick builds on this one
      locationRef.current = {
        ...locationRef.current,
        search: search ? `?${search}` : "",
        hash: hash ? `#${hash}` : "",
      };
      navigate({ pathname: locationRef.current.pathname, search, hash }, { replace });
    },
    [navigate]
  );

  const update = useCallback((updates: StoreUpdates) => write(updates), [write]);

  // Move fragment keys out of the query string of an older link.
  const legacy = [...HASH_KEYS].filter(key => search.has(key));
  const legacyKey = legacy.join(",");
  useEffect(() => {
    if (!legacy.length) return;
    write(Object.fromEntries(legacy.map(key => [key, hash.get(key) ?? search.get(key)])), true);
  }, [legacyKey]);

  const store = useMemo<AssociationsStore>(
    () => ({ get, getLatest, update }),
    [get, getLatest, update]
  );

  return <AssociationsStoreContext.Provider value={store}>{children}</AssociationsStoreContext.Provider>;
}

function MemoryStoreProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<Record<string, string>>({});

  const valuesRef = useRef(values);
  valuesRef.current = values;

  const get = useCallback((key: string) => values[key] ?? null, [values]);
  const getLatest = useCallback((key: string) => valuesRef.current[key] ?? null, []);

  const update = useCallback((updates: StoreUpdates) => {
    const next = { ...valuesRef.current };
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "") delete next[key];
      else next[key] = value;
    }
    // update the ref now, so a second update in the same handler builds on this one
    valuesRef.current = next;
    setValues(next);
  }, []);

  const store = useMemo<AssociationsStore>(
    () => ({ get, getLatest, update }),
    [get, getLatest, update]
  );

  return <AssociationsStoreContext.Provider value={store}>{children}</AssociationsStoreContext.Provider>;
}

export function AssociationsStoreProvider({
  store,
  children,
}: {
  store: AssociationsStateStore;
  children: ReactNode;
}) {
  return store === "memory" ? (
    <MemoryStoreProvider>{children}</MemoryStoreProvider>
  ) : (
    <UrlStoreProvider>{children}</UrlStoreProvider>
  );
}

export function useAotfStore(): AssociationsStore {
  const ctx = useContext(AssociationsStoreContext);
  if (!ctx) throw new Error("useAotfStore must be used within AssociationsStoreProvider");
  return ctx;
}
