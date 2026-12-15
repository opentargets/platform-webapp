import { Outlet, useMatch } from "react-router";
import { Page, NavBar, Footer, GlobalSearch } from "ui";
import { externalLinks, mainMenuItems } from "@ot/constants";

function StandardLayout() {
  const isVariantDash = useMatch("/variant/:varId/dash");
  const isDiseaseDash = useMatch("/disease/:efoId/dash");

  return (
    <Page
      compactGutters={Boolean(isVariantDash)}
      backgroundColor={isVariantDash || isDiseaseDash ? "#f6f9fc" : undefined}
      header={
        <NavBar
          name="Platform"
          search={<GlobalSearch />}
          items={mainMenuItems}
        />
      }
      footer={<Footer externalLinks={externalLinks} />}
    >
      <Outlet />
    </Page>
  );
}

export default StandardLayout;
