import { test } from "../../../fixtures";
import { AotfActions } from "../../../POM/objects/widgets/AOTF/aotfActions";

test.describe("Disease Page - AOTF Actions", () => {
  test.beforeEach(async ({ page, baseURL, testConfig }) => {
    //if no disease id, skip all tests
    if (!testConfig.disease.primary) {
      test.skip();
    }
    await page.goto(`${baseURL}/disease/${testConfig.disease.primary}/associations`);
  });

  test("Can search through targets in the disease associations page", async ({ page }) => {
    const aotfActions = new AotfActions(page);
    await aotfActions.searchByName("ADRB1");
    const filterValue = await aotfActions.getNameFilterValue();
    test.expect(filterValue).toBe("ADRB1");
  });

  test("Can toggle advance filters", async ({ page }) => {
    const aotfActions = new AotfActions(page);
    await aotfActions.openFacetsSearch();
    const isOpen = await aotfActions.isFacetsPopoverOpen();
    test.expect(isOpen).toBe(true);
  });

  test("Can toggle column options", async ({ page }) => {
    const aotfActions = new AotfActions(page);
    await aotfActions.openColumnOptions();
    const isActive = await aotfActions.isColumnOptionsActive();
    test.expect(isActive).toBe(true);
  });

  test("Can toggle export options", async ({ page }) => {
    const aotfActions = new AotfActions(page);
    await aotfActions.openExportMenu();
    const isActive = await aotfActions.isExportMenuOpen();
    test.expect(isActive).toBe(true);
  });

  // The export entries open a portal (drawer, dialog) from inside a MenuList. Keystrokes
  // typed in them must not reach the menu's type-ahead, which moves focus (issues#4309).
  test("Typing in the API playground keeps focus in the query editor", async ({ page }) => {
    const aotfActions = new AotfActions(page);
    await aotfActions.openExportMenu();
    await aotfActions.clickApiPlayground();

    const editor = page.locator(".query-editor .CodeMirror");
    await editor.click();
    await page.keyboard.press("Control+End");
    await page.keyboard.type("\n# typed", { delay: 50 });

    await test.expect(page.locator(".query-editor")).toContainText("# typed");
    await test.expect(page.locator(".query-editor textarea")).toBeFocused();
  });

  test("Typing in the download dialog keeps focus in the dialog", async ({ page }) => {
    const aotfActions = new AotfActions(page);
    await aotfActions.openExportMenu();
    await aotfActions.clickDownloadData();

    const dialog = page.getByRole("dialog");
    await dialog.locator("input, [role='combobox'], button").first().focus();
    await page.keyboard.type("ad", { delay: 50 });

    await test.expect(dialog.locator(":focus")).toHaveCount(1);
  });

  test("Can toggle between association and target prioritization options", async ({ page }) => {
    const aotfActions = new AotfActions(page);
    await aotfActions.switchToAssociationsView();
    const currentView = await aotfActions.getCurrentDisplayMode();
    test.expect(currentView).toBe("associations");

    await aotfActions.switchToPrioritisationView();
    const newView = await aotfActions.getCurrentDisplayMode();
    test.expect(newView).toBe("prioritisations");
  });
});
