import { Suspense, useMemo } from "react";
import type { Widget } from "sections";
import usePermissions from "../../hooks/usePermissions";
import SectionLoader from "./SectionLoader";
import DashboardLayout, { type DashboardLayoutGroup } from "./DashboardLayout";

type SectionsRendererProps = {
  id: string | { ensgId: string; efoId: string };
  label: string | { symbol: string; name: string };
  entity: string;
  widgets: Widget[];
  viewByWidgetId?: ReadonlyMap<string, string>;
  layout?: readonly DashboardLayoutGroup[];
  widgetAliases?: Readonly<Record<string, string>>;
};

function SectionsRenderer({
  id,
  label,
  entity,
  widgets,
  viewByWidgetId,
  layout,
  widgetAliases,
}: SectionsRendererProps) {
  const { isPartnerPreview } = usePermissions();

  // widget.getBodyComponent() creates a brand-new React.lazy() wrapper on every
  // call, so it must only be invoked once per widget. Calling it inline during
  // render (as before) gave every Body a new component identity on every render of
  // this component, forcing React to unmount/remount every section body - and
  // re-fire its data-fetching effects from scratch - on every re-render, not just
  // on real navigation between entities.
  const bodyComponents = useMemo(
    () => widgets.map((widget) => ({ widget, Body: widget.getBodyComponent() })),
    [widgets]
  );

  const sections = bodyComponents.map(({ widget, Body }) => {
    const isPrivate = widget.definition.isPrivate;
    if (isPrivate && !isPartnerPreview) {
      return null;
    }
    return (
      <Suspense key={widget.definition.id} fallback={<SectionLoader />}>
        <Body
          id={id}
          label={label}
          entity={entity}
          viewName={viewByWidgetId?.get(widget.definition.id)}
        />
      </Suspense>
    );
  });

  if (layout?.length) {
    const sectionsById = new Map(
      bodyComponents.map(({ widget }, index) => [widget.definition.id, sections[index]])
    );
    return <DashboardLayout groups={layout} widgets={sectionsById} aliases={widgetAliases} />;
  }

  return <>{sections}</>;
}

export default SectionsRenderer;
