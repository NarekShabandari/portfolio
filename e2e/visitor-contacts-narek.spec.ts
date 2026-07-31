import { expect, test } from "@playwright/test";

/**
 * E2E — Visitor contacts Narek
 *
 * Tests the real contact section in a live browser:
 * clipboard copy, Telegram link, and contact form submission.
 */

const EMAIL = "narekshabandari01@gmail.com";
const TELEGRAM_URL = "https://t.me/narek_shabandari";

test.describe("Visitor contacts Narek", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#contact");
  });

  // ── Arrive at the contact section ─────────────────────────────────────────
  test("sees the Contact Me heading", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /contact me/i }),
    ).toBeVisible();
  });

  test("can see the email address", async ({ page }) => {
    await expect(page.getByText(EMAIL)).toBeVisible();
  });

  test("can see the Telegram handle", async ({ page }) => {
    await expect(page.getByText("@narek_shabandari")).toBeVisible();
  });

  // ── Copy email ────────────────────────────────────────────────────────────
  test.describe("Copy email to clipboard", () => {
    test("copies the email and shows a confirmation toast", async ({
      page,
      context,
    }) => {
      // Grant clipboard permissions so navigator.clipboard.writeText works
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);

      await page.getByText(EMAIL).click();

      // Toast appears
      await expect(page.getByText(/copied to clipboard/i)).toBeVisible();

      // Clipboard actually contains the email
      const copied = await page.evaluate(() =>
        navigator.clipboard.readText(),
      );
      expect(copied).toBe(EMAIL);
    });

    test("toast disappears after ~2 seconds", async ({ page, context }) => {
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.getByText(EMAIL).click();
      await expect(page.getByText(/copied to clipboard/i)).toBeVisible();

      // Wait for the component's 2-second timeout to fire
      await page.waitForTimeout(2200);
      await expect(page.getByText(/copied to clipboard/i)).not.toBeVisible();
    });
  });

  // ── Telegram ──────────────────────────────────────────────────────────────
  test.describe("Telegram link", () => {
    test("opens Telegram in a new tab", async ({ page, context }) => {
      // Intercept the new tab that window.open would create
      const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.getByText("@narek_shabandari").click(),
      ]);
      await expect(newPage).toHaveURL(TELEGRAM_URL);
    });
  });

  // ── Contact form ──────────────────────────────────────────────────────────
  test.describe("Contact form", () => {
    test("renders Name, Email, and Message fields", async ({ page }) => {
      await expect(page.getByLabel("Name")).toBeVisible();
      await expect(page.getByLabel("Email")).toBeVisible();
      await expect(page.getByLabel("Message")).toBeVisible();
    });

    test("visitor can fill in all fields", async ({ page }) => {
      await page.getByLabel("Name").fill("Alice");
      await page.getByLabel("Email").fill("alice@example.com");
      await page.getByLabel("Message").fill("Hello Narek!");

      await expect(page.getByLabel("Name")).toHaveValue("Alice");
      await expect(page.getByLabel("Email")).toHaveValue("alice@example.com");
      await expect(page.getByLabel("Message")).toHaveValue("Hello Narek!");
    });

    test("Send Message button opens a mailto link in a new tab", async ({
      page,
      context,
    }) => {
      await page.getByLabel("Name").fill("Alice");
      await page.getByLabel("Email").fill("alice@example.com");
      await page.getByLabel("Message").fill("Hello Narek!");

      const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.getByRole("button", { name: /send message/i }).click(),
      ]);

      await expect(newPage).toHaveURL(
        new RegExp(`^mailto:${EMAIL}`),
      );
    });
  });
});
