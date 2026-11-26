export {};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (command: "event", event: string, params?: Record<string, string>) => void;
  }
}
