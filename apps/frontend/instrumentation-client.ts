"use client";

if (typeof window !== "undefined") {
  let sentryPromise: Promise<typeof import("@sentry/browser")> | null = null;
  let initialized = false;
  const queuedErrors: Array<{ type: "error" | "rejection"; value: unknown }> = [];

  const loadAndInitSentry = () => {
    if (!sentryPromise) {
      sentryPromise = import("@sentry/browser").then((Sentry) => {
        if (!initialized) {
          initialized = true;
          Sentry.init({
            dsn: "https://f5c57bb78c3e83f04d987a143ab32543@o4511647082872832.ingest.de.sentry.io/4511647094210640",
            dataCollection: {},
          });
          while (queuedErrors.length > 0) {
            const item = queuedErrors.shift();
            if (item) Sentry.captureException(item.value);
          }
        }
        return Sentry;
      });
    }
    return sentryPromise;
  };

  window.addEventListener(
    "error",
    (event) => {
      if (!initialized) {
        queuedErrors.push({ type: "error", value: event.error || event.message });
        loadAndInitSentry().catch(() => {});
      }
    },
    true
  );

  window.addEventListener(
    "unhandledrejection",
    (event) => {
      if (!initialized) {
        queuedErrors.push({ type: "rejection", value: event.reason });
        loadAndInitSentry().catch(() => {});
      }
    },
    true
  );

  // Warm up Sentry after first real user interaction so normal page load has zero Sentry JS overhead
  const onFirstInteraction = () => {
    loadAndInitSentry().catch(() => {});
  };
  window.addEventListener("pointerdown", onFirstInteraction, { once: true, passive: true });
  window.addEventListener("keydown", onFirstInteraction, { once: true, passive: true });
}
