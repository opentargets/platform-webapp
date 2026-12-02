import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

export type StateParamsLocation = "search" | "hash";

export type UseStateParamsOptions = {
  /**
   * Where the param lives in the URL. `search` (default) is the query string.
   * `hash` stores it in the fragment, which the browser never sends to the server,
   * so long values (e.g. hundreds of pinned ids) cannot trip the web host's URI
   * length limit. A param in `hash` that is found in the query string (older links)
   * is moved to the fragment on mount.
   */
  location?: StateParamsLocation;
};

const parseHash = (hash: string) => new URLSearchParams(hash.replace(/^#/, ""));

// URLSearchParams.toString() percent-encodes "," which bloats comma-separated lists;
// commas are safe in both the query string and the fragment.
const serializeParams = (params: URLSearchParams) => params.toString().replace(/%2C/gi, ",");

function useStateParams<T>(
  initialState: T,
  paramsName: string,
  serialize: (state: T) => string,
  deserialize: (state: string) => T,
  { location: paramLocation = "search" }: UseStateParamsOptions = {}
): [T, (state: T) => void] {
  const navigate = useNavigate();
  const location = useLocation();
  const inHash = paramLocation === "hash";

  const search = new URLSearchParams(location.search);
  const hash = parseHash(location.hash);
  const legacyValue = inHash ? search.get(paramsName) : null;
  const existingValue = (inHash ? hash.get(paramsName) : search.get(paramsName)) ?? legacyValue;

  const [state, setState] = useState<T>(existingValue ? deserialize(existingValue) : initialState);

  useEffect(() => {
    // Updates state when user navigates backwards or forwards in browser history
    if (existingValue && existingValue !== serialize(state)) {
      setState(deserialize(existingValue));
    } else if (!existingValue) setState(initialState);
  }, [existingValue]);

  // Move a hash-located param out of the query string of an older link.
  useEffect(() => {
    if (legacyValue === null) return;
    const nextSearch = new URLSearchParams(location.search);
    nextSearch.delete(paramsName);
    const nextHash = parseHash(location.hash);
    if (!nextHash.has(paramsName)) nextHash.set(paramsName, legacyValue);
    navigate(
      {
        pathname: location.pathname,
        search: serializeParams(nextSearch),
        hash: serializeParams(nextHash),
      },
      { replace: true }
    );
  }, [legacyValue]);

  const onChange = (s: T) => {
    setState(s);
    const nextSearch = new URLSearchParams(location.search);
    const nextHash = parseHash(location.hash);
    (inHash ? nextHash : nextSearch).set(paramsName, serialize(s));
    navigate({
      pathname: location.pathname,
      search: serializeParams(nextSearch),
      hash: serializeParams(nextHash),
    });
  };

  return [state, onChange];
}

export default useStateParams;
