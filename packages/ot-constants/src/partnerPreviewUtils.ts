import { getConfig } from "@ot/config";

const config = getConfig();

// page sections
export const isPrivateTargetSection = (id) => config.profile.partnerTargetSectionIds.includes(id);
export const isPrivateDiseaseSection = (id) => config.profile.partnerDiseaseSectionIds.includes(id);
export const isPrivateDrugSection = (id) => config.profile.partnerDrugSectionIds.includes(id);
export const isPrivateVariantSection = (id) => config.profile.partnerVariantSectionIds.includes(id);
export const isPrivateCredibleSetSection = (id) =>
  config.profile.partnerCredibleSetSectionIds.includes(id);
export const isPrivateEvidenceSection = (id) =>
  config.profile.partnerEvidenceSectionIds.includes(id);

// associations
export const isPrivateDataType = (id) => config.profile.partnerDataTypes.includes(id);
export const isPrivateDataSource = (id) => config.profile.partnerDataSources.includes(id);

// profile variants: a shared document or value that differs on the partner (PPP) platform.
// Pick between the two only through this helper, so every consumer gets the same variant.
export const byProfile = <T>(variants: { public: T; ppp: T }): T =>
  config.profile.isPartnerPreview ? variants.ppp : variants.public;
