/// <reference types="astro/client" />

interface Window {
  /** Umami analytics; missing when blocked or offline. */
  umami?: { track: (event: string, data?: Record<string, unknown>) => void };
}
