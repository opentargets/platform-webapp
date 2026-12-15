import { Box, GridLegacy, type Breakpoint } from "@mui/material";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

export type DashboardLayoutGroup = {
  columns: readonly (string | { stack: readonly string[] })[];
  widths: Partial<Record<Breakpoint, "stack" | readonly number[]>>;
};

type DashboardLayoutProps = {
  groups: readonly DashboardLayoutGroup[];
  widgets: ReadonlyMap<string, ReactNode>;
  aliases?: Readonly<Record<string, string>>;
};

function DashboardLayout({ groups, widgets, aliases = {} }: DashboardLayoutProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [hiddenIds, setHiddenIds] = useState<ReadonlySet<string>>(new Set());
  const resolveId = (name: string) => aliases[name] ?? name;
  const isVisible = (name: string) =>
    widgets.get(resolveId(name)) != null && !hiddenIds.has(resolveId(name));

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const updateVisibility = () => {
      const hidden = new Set<string>();
      for (const slot of root.querySelectorAll<HTMLElement>("[data-dashboard-widget]")) {
        if (!slot.querySelector("section")) hidden.add(slot.dataset.dashboardWidget!);
      }
      setHiddenIds((previous) =>
        previous.size === hidden.size && [...hidden].every((id) => previous.has(id))
          ? previous
          : hidden
      );
    };
    updateVisibility();
    const observer = new MutationObserver(updateVisibility);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [widgets]);
  const groupedIds = new Set(
    groups.flatMap((group) =>
      group.columns.flatMap((column) =>
        (typeof column === "string" ? [column] : column.stack).map(resolveId)
      )
    )
  );

  return (
    <GridLegacy item xs={12}>
      <Box ref={rootRef} sx={{ display: "grid", gap: 2, minWidth: 0 }}>
        {groups.map((group, index) => {
          const widths = { xs: "stack" as const, ...group.widths };
          for (const value of Object.values(widths)) {
            if (
              value !== "stack" &&
              (value.length !== group.columns.length ||
                value.some((ratio) => !Number.isFinite(ratio) || ratio <= 0))
            ) {
              throw new Error("Dashboard widths must provide one positive ratio per column.");
            }
          }
          const stacks = group.columns.map((column) =>
            typeof column === "string" ? [column] : column.stack
          );
          const visibleColumns = stacks.map((stack) => stack.some(isVisible));
          const columns = Object.fromEntries(
            Object.entries(widths).map(([breakpoint, value]) => [
              breakpoint,
              value === "stack"
                ? "minmax(0, 1fr)"
                : value
                    .filter((_, columnIndex) => visibleColumns[columnIndex])
                    .map((ratio) => `minmax(0, ${ratio}fr)`)
                    .join(" "),
            ])
          );
          return (
            <Box
              key={index}
              sx={{
                display: visibleColumns.some(Boolean) ? "grid" : "none",
                gridTemplateColumns: columns,
                alignItems: "start",
                gap: 2,
                minWidth: 0,
              }}
            >
              {stacks.map((stack, columnIndex) => (
                <Box
                  key={stack.join("-")}
                  sx={{
                    display: visibleColumns[columnIndex] ? "grid" : "none",
                    gridTemplateColumns: "minmax(0, 1fr)",
                    gap: 2,
                    minWidth: 0,
                  }}
                >
                  {stack.map((name) => (
                    <Box
                      key={name}
                      data-dashboard-widget={resolveId(name)}
                      sx={{ minWidth: 0, display: isVisible(name) ? "block" : "none" }}
                    >
                      {widgets.get(resolveId(name))}
                    </Box>
                  ))}
                </Box>
              ))}
            </Box>
          );
        })}
        {[...widgets]
          .filter(([id]) => !groupedIds.has(id))
          .map(([id, widget]) => (
            <Box key={id} sx={{ minWidth: 0, "&:empty": { display: "none" } }}>
              {widget}
            </Box>
          ))}
      </Box>
    </GridLegacy>
  );
}

export default DashboardLayout;
