import type { Widget } from "sections";

export type ProfileWidget = Widget | { widget: Widget; viewName: string };

export function resolveProfileWidgets(entries: Iterable<ProfileWidget>) {
  const widgets: Widget[] = [];
  const viewByWidgetId = new Map<string, string>();

  for (const entry of entries) {
    if ("widget" in entry) {
      widgets.push(entry.widget);
      viewByWidgetId.set(entry.widget.definition.id, entry.viewName);
    } else {
      widgets.push(entry);
    }
  }

  return { widgets, viewByWidgetId };
}
