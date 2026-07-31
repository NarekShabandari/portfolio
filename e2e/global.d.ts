// Extends the browser Window type for the window.open interceptor used in E2E tests
interface Window {
  __capturedOpenUrl: string;
}
