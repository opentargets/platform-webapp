/**
 * How a mounted widget behaves inside the host, beyond rendering: the height it reports
 * as its content grows and shrinks, and how it follows the host's theme. Mounted the same
 * way as widgets.spec.ts (tools/call → resources/read → sandboxed iframe → AppBridge).
 */

import { readFile } from "node:fs/promises";
import type { McpUiHostContext } from "@modelcontextprotocol/ext-apps/app-bridge";
import { expect, type Page, test } from "@playwright/test";
import { HOST_BUNDLE } from "./global-setup";
import { buildCsp, connectMcp } from "./mcp-client";

const HOST_URL = "http://render-host.test/";

async function mountWidget(
  page: Page,
  toolName: string,
  args: Record<string, unknown>,
  hostContext?: McpUiHostContext
) {
  const mcp = await connectMcp();
  const toolResult = await mcp.callTool(toolName, args);
  const resourceUri = (toolResult._meta as { ui?: { resourceUri?: string } })?.ui?.resourceUri;
  const resource = await mcp.readWidget(resourceUri as string);
  await mcp.close();

  const hostJs = await readFile(HOST_BUNDLE, "utf-8");
  await page.route(HOST_URL, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html><body style="margin:0;background:#f0eee6"><script>${hostJs}</script></body></html>`,
    })
  );
  await page.goto(HOST_URL);
  await page.evaluate((options) => window.renderWidget(options), {
    html: resource.html,
    csp: buildCsp(resource),
    args,
    toolResult: toolResult as Record<string, unknown>,
    hostContext,
  });
  return page.frameLocator("#widget");
}

/** The iframe height the host set from the widget's size-changed notifications */
const iframeHeight = (page: Page) =>
  page.locator("#widget").evaluate((el) => el.getBoundingClientRect().height);

/** Waits until the reported height stops changing, and returns it */
async function settledHeight(page: Page): Promise<number> {
  let last = -1;
  await expect
    .poll(
      async () => {
        const height = await iframeHeight(page);
        const settled = height === last;
        last = height;
        return settled;
      },
      { intervals: [500], timeout: 20_000 }
    )
    .toBe(true);
  return last;
}

test("associations widget shrinks back when an expanded cell is collapsed", async ({ page }) => {
  const frame = await mountWidget(page, "get_target_associations_widget", {
    ensemblId: "ENSG00000157764", // BRAF
  });
  await expect(frame.locator('[data-testid^="table-row-"]').first()).toBeVisible({
    timeout: 60_000,
  });
  const collapsed = await settledHeight(page);

  const cell = frame
    .locator('[data-testid^="score-cell-"]:not([data-testid="score-cell-score"])')
    .first();
  await cell.click();
  await expect.poll(() => iframeHeight(page), { timeout: 30_000 }).toBeGreaterThan(collapsed + 100);
  await settledHeight(page);

  await cell.click();
  await expect
    .poll(() => iframeHeight(page), { timeout: 30_000 })
    .toBeLessThanOrEqual(collapsed + 2);
});

test("widget background follows the host theme", async ({ page }, testInfo) => {
  const frame = await mountWidget(
    page,
    "get_disease_associations_widget",
    {
      efoId: "MONDO_0005068",
      targetIds: ["ENSG00000169174", "ENSG00000198670", "ENSG00000130164"],
    },
    { theme: "light" }
  );
  await expect(frame.locator('[data-testid^="table-row-"]').first()).toBeVisible({
    timeout: 60_000,
  });
  const bodyBackground = () =>
    frame.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor);

  // Light host: no background of its own, the host's surface shows through
  await expect.poll(bodyBackground).toBe("rgba(0, 0, 0, 0)");
  await page.locator("#widget").screenshot({ path: testInfo.outputPath("light.png") });

  // Dark host: drawn on a light card, since the components are light-only
  await page.evaluate(() => {
    document.body.style.background = "#262624";
    window.setHostContext({ theme: "dark" });
  });
  await expect.poll(bodyBackground).toBe("rgb(255, 255, 255)");
  await page.locator("#widget").screenshot({ path: testInfo.outputPath("dark.png") });

  // And back
  await page.evaluate(() => window.setHostContext({ theme: "light" }));
  await expect.poll(bodyBackground).toBe("rgba(0, 0, 0, 0)");
});
