import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "./fixtures.ts";
import type { Page } from "@playwright/test";

// The fixtures in ./fixtures.ts pin Math.random so mockUpload always succeeds.
const fixturesDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixtures",
);
const threePagePdf = readFileSync(path.join(fixturesDir, "three-pages.pdf"));

async function uploadPdf(page: Page, name: string) {
  const fileChooserPromise = page.waitForEvent("filechooser");
  await page.locator('[data-part="dropzone"]').click();
  const fileChooser = await fileChooserPromise;
  await fileChooser.setFiles({
    name,
    mimeType: "application/pdf",
    buffer: threePagePdf,
  });
}

test.describe("PDF preview", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/examples/pdf");
    await page.locator('[data-part="root"]').waitFor();
  });

  test("uploads a PDF, renders it and navigates pages", async ({ page }) => {
    await uploadPdf(page, "report.pdf");

    const root = page.locator('[data-part="root"]');
    await expect(root.getByText("report.pdf")).toBeVisible();

    const viewer = page.getByTestId("pdf-viewer");
    const indicator = page.getByTestId("pdf-page-indicator");

    await expect(viewer.locator("canvas")).toBeVisible({ timeout: 15000 });
    await expect(indicator).toHaveText("1 / 3");
    await expect(viewer.getByText("Page 1")).toBeVisible();

    const prev = page.getByRole("button", { name: "Previous page" });
    const next = page.getByRole("button", { name: "Next page" });
    await expect(prev).toBeDisabled();

    await next.click();
    await expect(indicator).toHaveText("2 / 3");
    await expect(viewer.getByText("Page 2")).toBeVisible();

    await next.click();
    await expect(indicator).toHaveText("3 / 3");
    await expect(next).toBeDisabled();

    await prev.click();
    await expect(indicator).toHaveText("2 / 3");

    await expect(root.getByText("done")).toBeVisible({ timeout: 15000 });
  });

  test("switching files resets to page 1, removing falls back", async ({
    page,
  }) => {
    await uploadPdf(page, "first.pdf");
    const indicator = page.getByTestId("pdf-page-indicator");
    await expect(indicator).toHaveText("1 / 3", { timeout: 15000 });

    await page.getByRole("button", { name: "Next page" }).click();
    await expect(indicator).toHaveText("2 / 3");

    await uploadPdf(page, "second.pdf");
    const root = page.locator('[data-part="root"]');
    await root.getByRole("button", { name: /second\.pdf/ }).click();
    await expect(indicator).toHaveText("1 / 3", { timeout: 15000 });

    // Remove the selected file: the viewer falls back to the other one.
    await root
      .locator("li", { hasText: "second.pdf" })
      .locator('[data-part="remove"]')
      .click();
    await expect(root.getByText("second.pdf")).toHaveCount(0);
    await expect(
      root.getByRole("button", { name: /first\.pdf/ }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(indicator).toHaveText("1 / 3", { timeout: 15000 });

    // Remove the last file: the viewer is hidden.
    await root.locator('[data-part="remove"]').click();
    await expect(page.getByTestId("pdf-viewer")).toHaveCount(0);
  });
});
