import { DisplayVariantId } from "ui";
import DashHeader from "../../components/DashHeader/DashHeader";
import ProfileHeader from "./ProfileHeader";
import type { VariantPageDataType } from "./types";

type HeaderProps = {
  variantId: string;
  variantPageData: VariantPageDataType;
};

function Header({ variantId, variantPageData }: HeaderProps) {
  return (
    <DashHeader
      entity="Variant"
      title={
        <DisplayVariantId
          variantId={variantId}
          referenceAllele={variantPageData.referenceAllele}
          alternateAllele={variantPageData.alternateAllele}
        />
      }
      description={variantPageData.variantDescription}
      details={<ProfileHeader variant={variantPageData} />}
      stickyTitleTestId="dash-sticky-variant-id"
    />
  );
}

export default Header;
