/**
 * User story: Visitor contacts Narek
 *
 * As a visitor who wants to reach out,
 * I want multiple ways to contact Narek (email copy, Telegram, contact form)
 * so I can choose the method that suits me.
 */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactSection } from "@/components/ContactSection";

const EMAIL = "narekshabandari01@gmail.com";
const TELEGRAM_URL = "https://t.me/narek_shabandari";

beforeEach(() => {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: jest.fn().mockResolvedValue(undefined) },
    writable: true,
    configurable: true,
  });
  window.open = jest.fn();
});

describe("Visitor contacts Narek", () => {
  // ── Discover contact options ───────────────────────────────────────────────
  describe("when the visitor arrives at the contact section", () => {
    it("sees a clear heading inviting contact", () => {
      render(<ContactSection />);
      expect(
        screen.getByRole("heading", { name: /contact me/i }),
      ).toBeInTheDocument();
    });

    it("sees a short description explaining how to reach out", () => {
      render(<ContactSection />);
      // Smart apostrophe in the source: "Let's"
      expect(screen.getByText(/build something amazing/i)).toBeInTheDocument();
    });

    it("can see the email address without doing anything", () => {
      render(<ContactSection />);
      expect(screen.getByText(EMAIL)).toBeInTheDocument();
    });

    it("can see the Telegram handle", () => {
      render(<ContactSection />);
      expect(screen.getByText("@narek_shabandari")).toBeInTheDocument();
    });
  });

  // ── Copy email ────────────────────────────────────────────────────────────
  describe("when the visitor clicks the email address", () => {
    it("copies the email to their clipboard", async () => {
      render(<ContactSection />);
      await userEvent.click(screen.getByText(EMAIL));
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(EMAIL);
    });

    it("sees a confirmation toast so they know the copy worked", async () => {
      render(<ContactSection />);
      await userEvent.click(screen.getByText(EMAIL));
      const toast = screen.getByText(/copied to clipboard/i).closest("div") as HTMLElement;
      await waitFor(() => expect(toast.className).toMatch(/opacity-100/));
    });

    it("toast disappears after ~2 seconds", async () => {
      // We verify the component wires up a 2-second setTimeout to reset the
      // copied state. We do this by spying on setTimeout rather than running
      // real or fake timers (the real-time delay belongs in E2E tests).
      const timeoutSpy = jest.spyOn(global, "setTimeout");
      render(<ContactSection />);
      await userEvent.click(screen.getByText(EMAIL));

      // The component should have scheduled a 2000 ms timeout to reset state
      const toastTimeout = timeoutSpy.mock.calls.find(
        ([, delay]) => delay === 2000,
      );
      expect(toastTimeout).toBeDefined();
      timeoutSpy.mockRestore();
    });
  });

  // ── Telegram ──────────────────────────────────────────────────────────────
  describe("when the visitor clicks the Telegram handle", () => {
    it("opens the Telegram profile in a new tab", async () => {
      render(<ContactSection />);
      await userEvent.click(screen.getByText("@narek_shabandari"));
      expect(window.open).toHaveBeenCalledWith(TELEGRAM_URL, "_blank");
    });
  });

  // ── Contact form ──────────────────────────────────────────────────────────
  describe("when the visitor fills in and submits the contact form", () => {
    // Use delay:null so userEvent.type doesn't simulate real keystroke timing
    const user = userEvent.setup({ delay: null });

    it("can type their name, email, and message", async () => {
      render(<ContactSection />);
      await user.type(screen.getByLabelText("Name"), "Alice");
      await user.type(screen.getByLabelText("Email"), "alice@test.com");
      await user.type(screen.getByLabelText("Message"), "Hi!");

      expect(screen.getByLabelText("Name")).toHaveValue("Alice");
      expect(screen.getByLabelText("Email")).toHaveValue("alice@test.com");
      expect(screen.getByLabelText("Message")).toHaveValue("Hi!");
    });

    it("opens the visitor's email client pre-filled when they hit Send", async () => {
      render(<ContactSection />);
      await user.type(screen.getByLabelText("Name"), "Alice");
      await user.type(screen.getByLabelText("Email"), "alice@test.com");
      await user.type(screen.getByLabelText("Message"), "Hi!");
      await user.click(screen.getByRole("button", { name: /send message/i }));

      expect(window.open).toHaveBeenCalledWith(
        expect.stringContaining(`mailto:${EMAIL}`),
        "_blank",
      );
    });

    it("pre-fills the email client with the visitor's name and message", async () => {
      render(<ContactSection />);
      await user.type(screen.getByLabelText("Name"), "Alice");
      await user.type(screen.getByLabelText("Email"), "alice@test.com");
      await user.type(screen.getByLabelText("Message"), "Hi!");
      await user.click(screen.getByRole("button", { name: /send message/i }));

      const calledUrl = (window.open as jest.Mock).mock.calls[0][0] as string;
      const decoded = decodeURIComponent(calledUrl);
      expect(decoded).toContain("Alice");
      expect(decoded).toContain("Hi!");
    });
  });
});
