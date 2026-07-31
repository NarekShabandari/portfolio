import { expect, test } from "@playwright/test";

/**
 * E2E — Visitor reads the page
 *
 * A real Chromium browser loads the live Next.js app and asserts that every
 * section a visitor would care about is visible and correctly rendered.
 */

test.describe("Visitor reads the page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  // ── Hero ──────────────────────────────────────────────────────────────────
  test.describe("Hero section", () => {
    test("shows the professional headline", async ({ page }) => {
      await expect(
        page.getByRole("heading", { name: /crafting digital experiences/i }),
      ).toBeVisible();
    });

    test("introduces Narek by name", async ({ page }) => {
      await expect(page.getByText(/Narek Shabandari/).first()).toBeVisible();
    });

    test("has a Get in touch link that anchors to the contact section", async ({
      page,
    }) => {
      const link = page.getByRole("link", { name: /get in touch/i });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", "#contact");
    });

    test("shows Narek's photo", async ({ page }) => {
      const img = page.getByAltText("Narek Shabandari");
      await expect(img).toBeVisible();
    });
  });

  // ── Skills ticker ─────────────────────────────────────────────────────────
  test.describe("Skills section", () => {
    const coreSkills = ["React", "Nextjs", "Typescript", "Nodejs", "Tailwind"];

    for (const skill of coreSkills) {
      test(`lists "${skill}" as a skill`, async ({ page }) => {
        await expect(page.getByText(skill).first()).toBeVisible();
      });
    }
  });

  // ── About ─────────────────────────────────────────────────────────────────
  test.describe("About section", () => {
    test("scrolls into view when the visitor navigates to #about", async ({
      page,
    }) => {
      await page.goto("/#about");
      await expect(
        page.getByRole("heading", { name: /about me/i }),
      ).toBeInViewport();
    });

    test("describes Narek as a full-stack developer", async ({ page }) => {
      // Scope to #about to avoid matching the hero intro paragraph
      const aboutSection = page.locator("#about");
      await expect(aboutSection.getByText(/full-stack developer/i).first()).toBeVisible();
    });
  });

  // ── Experience ────────────────────────────────────────────────────────────
  test.describe("Experience section", () => {
    test("scrolls into view when the visitor navigates to #experience", async ({
      page,
    }) => {
      await page.goto("/#experience");
      await expect(
        page.getByRole("heading", { name: /^experience$/i }),
      ).toBeInViewport();
    });

    test("shows all four career entries", async ({ page }) => {
      await expect(page.getByText(/Frontend Team Lead/i)).toBeVisible();
      await expect(page.getByText(/Full-Stack Engineer/i)).toBeVisible();
      await expect(page.getByText(/Mid Level Frontend Engineer/i)).toBeVisible();
      await expect(page.getByText(/Junior Frontend Developer/i)).toBeVisible();
    });

    test("shows career timeline dates", async ({ page }) => {
      await expect(page.getByText("2022-2024")).toBeVisible();
      await expect(page.getByText("2025-2026")).toBeVisible();
    });
  });

  // ── Header navigation ─────────────────────────────────────────────────────
  test.describe("Header navigation", () => {
    test("clicking About in the nav scrolls to the about section", async ({
      page,
    }) => {
      await page.getByRole("link", { name: "About" }).click();
      await expect(
        page.getByRole("heading", { name: /about me/i }),
      ).toBeInViewport();
    });

    test("clicking Experience in the nav scrolls to the experience section", async ({
      page,
    }) => {
      await page.getByRole("link", { name: "Experience" }).click();
      await expect(
        page.getByRole("heading", { name: /^experience$/i }),
      ).toBeInViewport();
    });

    test("clicking Contact in the nav scrolls to the contact section", async ({
      page,
    }) => {
      await page.getByRole("link", { name: "Contact" }).click();
      await expect(
        page.getByRole("heading", { name: /contact me/i }),
      ).toBeInViewport();
    });
  });
});
