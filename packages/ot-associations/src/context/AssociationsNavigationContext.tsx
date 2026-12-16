import { createContext, useContext, useMemo } from "react";
import type { MouseEvent, ReactNode } from "react";
import { useNavigate } from "react-router";

/**
 * How the associations view opens pages and links. The host decides: the
 * platform uses its router, an MCP app maps platform paths to full URLs and opens
 * them through the host (`app.openLink`), since a sandboxed iframe can't navigate
 * or reliably open popups itself.
 */
export interface AssociationsNavigation {
  /** Opens a platform page by path, e.g. `/target/ENSG00000157764/associations`. */
  openPage: (path: string) => void;
  /**
   * Opens an external URL, e.g. a column's docs. When omitted, links open in a new
   * tab as plain anchors.
   */
  openExternal?: (url: string) => void;
}

const AssociationsNavigationContext = createContext<AssociationsNavigation | null>(null);

function RouterNavigationProvider({
  openExternal,
  children,
}: {
  openExternal?: (url: string) => void;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const value = useMemo<AssociationsNavigation>(
    () => ({ openPage: path => navigate(path), openExternal }),
    [navigate, openExternal]
  );
  return (
    <AssociationsNavigationContext.Provider value={value}>
      {children}
    </AssociationsNavigationContext.Provider>
  );
}

/**
 * Provides the navigation handlers. Without `openPage`, pages open through the
 * React Router of the host app.
 */
export function AssociationsNavigationProvider({
  navigation,
  children,
}: {
  navigation?: Partial<AssociationsNavigation>;
  children: ReactNode;
}) {
  const { openPage, openExternal } = navigation ?? {};
  const value = useMemo<AssociationsNavigation | null>(
    () => (openPage ? { openPage, openExternal } : null),
    [openPage, openExternal]
  );

  if (!value) {
    return <RouterNavigationProvider openExternal={openExternal}>{children}</RouterNavigationProvider>;
  }
  return (
    <AssociationsNavigationContext.Provider value={value}>
      {children}
    </AssociationsNavigationContext.Provider>
  );
}

export function useAotfNavigation(): AssociationsNavigation {
  const ctx = useContext(AssociationsNavigationContext);
  if (!ctx) throw new Error("useAotfNavigation must be used within AssociationsNavigationProvider");
  return ctx;
}

/**
 * Click handler for an external anchor: hands the URL to `openExternal` when the
 * host set one, otherwise lets the anchor open it.
 */
export function useExternalLinkClick(url: string) {
  const { openExternal } = useAotfNavigation();
  if (!openExternal) return undefined;
  return (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    openExternal(url);
  };
}
