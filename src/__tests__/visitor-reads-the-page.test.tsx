/**
 * User story: Visitor reads the page
 *
 * As a visitor landing on the portfolio for the first time,
 * I want to see who Narek is, what he has built, and what he knows,
 * so I can decide whether to get in touch.
 *
 * This test renders the full page (all sections together, the way a browser
 * would) and asserts on the content the visitor actually sees — not on
 * component internals.
 */
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

// next/image has no jsdom implementation — replace with a plain <img>
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img {...props} />
  ),
}));

describe("Visitor reads the page", () => {
  beforeEach(() => render(<Home />));

  // ── Hero ──────────────────────────────────────────────────────────────────
  describe("Hero section", () => {
    it("shows the professional headline", () => {
      expect(
        screen.getByRole("heading", { name: /crafting digital experiences/i }),
      ).toBeInTheDocument();
    });

    it("introduces Narek by name", () => {
      expect(screen.getByText(/Narek Shabandari/)).toBeInTheDocument();
    });

    it("invites the visitor to get in touch", () => {
      expect(
        screen.getByRole("link", { name: /get in touch/i }),
      ).toHaveAttribute("href", "#contact");
    });
  });

  // ── Skills ticker ─────────────────────────────────────────────────────────
  describe("Skills section", () => {
    const coreSkills = [
      "React", "Nextjs", "Typescript", "Nodejs", "Tailwind",
    ];

    it.each(coreSkills)("lists %s as a skill", (skill) => {
      expect(screen.getAllByText(skill).length).toBeGreaterThanOrEqual(1);
    });
  });

  // ── About ─────────────────────────────────────────────────────────────────
  describe("About section", () => {
    it("has an About Me heading", () => {
      expect(
        screen.getByRole("heading", { name: /about me/i }),
      ).toBeInTheDocument();
    });

    it("describes Narek as a full-stack developer", () => {
      // The about section's bio paragraph is scoped by the #about anchor
      const section = document.querySelector("#about") as HTMLElement;
      expect(section.textContent).toMatch(/full-stack developer/i);
    });

    it("mentions the technologies Narek works with", () => {
      const section = document.querySelector("#about") as HTMLElement;
      expect(section.textContent).toMatch(/Next\.js/i);
      expect(section.textContent).toMatch(/Docker/i);
      expect(section.textContent).toMatch(/Node\.js/i);
    });
  });

  // ── Experience ────────────────────────────────────────────────────────────
  describe("Experience section", () => {
    it("has an Experience heading", () => {
      expect(
        screen.getByRole("heading", { name: /^experience$/i }),
      ).toBeInTheDocument();
    });

    it("shows career progression from Junior to Team Lead", () => {
      // Rendered in reverse-chronological order; all four must be present
      expect(screen.getByText(/Frontend Team Lead/i)).toBeInTheDocument();
      expect(screen.getByText(/Full-Stack Engineer/i)).toBeInTheDocument();
      expect(screen.getByText(/Mid Level Frontend Engineer/i)).toBeInTheDocument();
      expect(screen.getByText(/Junior Frontend Developer/i)).toBeInTheDocument();
    });

    it("shows when Narek started his career (2022)", () => {
      expect(screen.getByText("2022-2024")).toBeInTheDocument();
    });

    it("shows the most recent role dates", () => {
      expect(screen.getByText("2025-2026")).toBeInTheDocument();
    });
  });
});
