import DashHeader from "../../components/DashHeader/DashHeader";
import ProfileHeader, { type DiseaseDashMetadata } from "./ProfileHeader";

function Header({ disease }: { disease: DiseaseDashMetadata & { name: string } }) {
  return (
    <DashHeader
      entity="Disease"
      title={disease.name || "Missing name"}
      description={disease.description}
      details={<ProfileHeader disease={disease} />}
      stickyTitleTestId="dash-sticky-disease-name"
      wrapTitle
    />
  );
}

export default Header;
