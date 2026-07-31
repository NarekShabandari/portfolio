import "@testing-library/jest-dom";

// Silence React DOM warnings caused by framer-motion and next/image props
// being forwarded to plain HTML elements in the test environment.
const originalError = console.error.bind(console);
beforeAll(() => {
  console.error = (...args: unknown[]) => {
    const msg = typeof args[0] === "string" ? args[0] : "";
    if (
      msg.includes("React does not recognize the") ||
      msg.includes("non-boolean attribute")
    ) {
      return;
    }
    originalError(...args);
  };
});
afterAll(() => {
  console.error = originalError;
});
