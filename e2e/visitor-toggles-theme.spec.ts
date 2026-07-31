import { expect, test } from "@playwright/test";

/**
 * E2E — Visitor toggles the theme
 *
 * Verifies that the theme toggle button switches the site between
 * light and dark mode by inspecting the class on the <html> element,
 * which is how next-themes applies the active theme.
 */

test.describe("Visitor toggles the theme", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("theme toggle button is visible in the header", async ({ page }) => {
    // The button has no accessible name (icon only), locate it inside the header
    const header = page.getByRole("banner");
    await expect(header.getByRole("button")).toBeVisible();
  });

  test("clicking the toggle switches from light to dark", async ({ page }) => {
    // Force a known starting state
    await page.emulateMedia({ colorScheme: "light" });
    await page.reload();

    const html = page.locator("html");

    // Click the toggle
    await page.getByRole("banner").getByRole("button").click();

    // next-themes adds class="dark" to <html> in dark mode
    await expect(html).toHaveClass(/dark/);
  });

  test("clicking the toggle again switches back to light", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.reload();

    const html = page.locator("html");
    const toggleBtn = page.getByRole("banner").getByRole("button");

    // Switch to dark
    await toggleBtn.click();
    await expect(html).toHaveClass(/dark/);

    // Switch back to light
    await toggleBtn.click();
    await expect(html).not.toHaveClass(/dark/);
  });

  test("nav links are visible regardless of active theme", async ({ page }) => {
    const toggleBtn = page.getByRole("banner").getByRole("button");

    // Light mode
    await expect(page.getByRole("link", { name: "About" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Experience" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contact" })).toBeVisible();

    // Dark mode
    await toggleBtn.click();
    await expect(page.getByRole("link", { name: "About" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Experience" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contact" })).toBeVisible();
  });

  test("brand name is visible regardless of active theme", async ({ page }) => {
    const toggleBtn = page.getByRole("banner").getByRole("button");

    await expect(page.getByRole("banner").getByText("Narek")).toBeVisible();

    await toggleBtn.click();
    await expect(page.getByRole("banner").getByText("Narek")).toBeVisible();
  });
});
