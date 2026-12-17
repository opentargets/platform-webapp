import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

/**
 * The platform profile the server runs with, the same mechanism the platform app uses:
 * apps/platform/index.html loads <script src="/profiles/{name}.js"> before its app bundle,
 * which declares `var configProfile`. OT_PROFILE picks the file — "platform" (public) or
 * "ppp" (partner preview).
 */
const PROFILES_ROOT = new URL("../../../apps/platform/public/profiles", import.meta.url).pathname;

const name = process.env.OT_PROFILE ?? "platform";
const script = readFileSync(`${PROFILES_ROOT}/${name}.js`, "utf-8");
const context: { configProfile?: { isPartnerPreview?: boolean } } = {};
runInNewContext(script, context);

export const profile = {
  name,
  /** Script inlined into every widget's HTML shell */
  script,
  /** Partner-only widgets are offered only when this is on, as on the platform */
  isPartnerPreview: context.configProfile?.isPartnerPreview === true,
};
