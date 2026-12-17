/**
 * "ui" barrel for the associations widget: the section widgets' stub plus the real 3D
 * viewer. The `sections` barrels its expanded cells import reach the molecular structure
 * sections, which take Viewer and its providers from "ui" (see ui-ms-index.tsx).
 */

export { default as CompactAlphaFoldDomainLegend } from "@ot/ui/components/Viewer/CompactAlphaFoldDomainLegend";
export { default as CompactAlphaFoldHydrophobicityLegend } from "@ot/ui/components/Viewer/CompactAlphaFoldHydrophobicityLegend";
export { default as CompactAlphaFoldLegend } from "@ot/ui/components/Viewer/CompactAlphaFoldLegend";
export { default as CompactAlphaFoldPathogenicityLegend } from "@ot/ui/components/Viewer/CompactAlphaFoldPathogenicityLegend";
export { default as Viewer } from "@ot/ui/components/Viewer/Viewer";
export { default as ViewerDropdown } from "@ot/ui/components/Viewer/ViewerDropdown";
export { default as ViewerLegend } from "@ot/ui/components/Viewer/ViewerLegend";
export { default as ViewerRadios } from "@ot/ui/components/Viewer/ViewerRadios";
export { default as ViewerTrack } from "@ot/ui/components/Viewer/ViewerTrack";
export {
  useViewerInteractionDispatch,
  useViewerInteractionState,
  ViewerInteractionProvider,
} from "@ot/ui/providers/ViewerInteractionProvider";
export { useViewerDispatch, useViewerState, ViewerProvider } from "@ot/ui/providers/ViewerProvider";
export * from "./ui-index";
