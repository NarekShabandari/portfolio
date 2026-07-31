/**
 * User story: Visitor toggles the theme
 *
 * As a visitor who prefers a light or dark interface,
 * I want to switch between themes using the header button
 * so the site is comfortable to read.
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useTheme } from "next-themes";
import { Header } from "@/components/Header";

const mockUseTheme = useTheme as jest.Mock;

describe("Visitor toggles the theme", () => {
  describe("when the visitor is in light mode", () => {
    it("sees a button that hints at switching to dark mode", () => {
      mockUseTheme.mockReturnValue({ theme: "light", setTheme: jest.fn() });
      render(<Header />);
      // In light mode the moon icon is rendered — findable via the button role
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("switches to dark mode when the button is clicked", async () => {
      const setTheme = jest.fn();
      mockUseTheme.mockReturnValue({ theme: "light", setTheme });
      render(<Header />);

      await userEvent.click(screen.getByRole("button"));

      expect(setTheme).toHaveBeenCalledTimes(1);
      // The component passes a callback — verify it resolves to "dark"
      const callArg = setTheme.mock.calls[0][0];
      const resolvedTheme = typeof callArg === "function" ? callArg("light") : callArg;
      expect(resolvedTheme).toBe("dark");
    });
  });

  describe("when the visitor is in dark mode", () => {
    it("sees a button that hints at switching to light mode", () => {
      mockUseTheme.mockReturnValue({ theme: "dark", setTheme: jest.fn() });
      render(<Header />);
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("switches to light mode when the button is clicked", async () => {
      const setTheme = jest.fn();
      mockUseTheme.mockReturnValue({ theme: "dark", setTheme });
      render(<Header />);

      await userEvent.click(screen.getByRole("button"));

      expect(setTheme).toHaveBeenCalledTimes(1);
      const callArg = setTheme.mock.calls[0][0];
      const resolvedTheme = typeof callArg === "function" ? callArg("dark") : callArg;
      expect(resolvedTheme).toBe("light");
    });
  });

  describe("navigation", () => {
    it("always shows the brand name regardless of theme", () => {
      mockUseTheme.mockReturnValue({ theme: "dark", setTheme: jest.fn() });
      render(<Header />);
      expect(screen.getByText("Narek")).toBeInTheDocument();
    });

    it("always shows nav links regardless of theme", () => {
      mockUseTheme.mockReturnValue({ theme: "dark", setTheme: jest.fn() });
      render(<Header />);
      expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Experience" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
    });
  });
});
