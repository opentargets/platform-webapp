import { resolve } from "node:path";
import {
  createPlatformStubsPlugin,
  createUiBarrelStub,
  createWidgetBuildConfig,
  ROOT,
} from "./widget.config.base";

// Associations on the fly (@ot/associations) with the evidence and target sections its
// expanded cells show: the section widgets' stubs plus the real 3D viewer (ui-aotf-index).
export default createWidgetBuildConfig({
  entry: resolve(ROOT, "widget-src/associations/main.tsx"),
  outputName: "OtAssociationsWidget",
  outputFile: "associations.js",
  extraDedupe: ["3dmol"],
  plugins: [
    createUiBarrelStub("widget-src/shared/stubs/ui-aotf-index.tsx"),
    createPlatformStubsPlugin(),
  ],
});
