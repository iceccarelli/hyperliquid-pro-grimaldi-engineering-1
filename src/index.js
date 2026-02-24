// index.js with optimizations
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

import App from "./App";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

// Add performance measurement for initial load
if (process.env.NODE_ENV !== "production") {
  const startTime = performance.now();
  window.addEventListener("load", () => {
    const loadTime = performance.now() - startTime;
    console.log(`Initial page load time: ${loadTime.toFixed(2)}ms`);
  });
}

root.render(
  // Remove StrictMode in production to avoid double-rendering
  process.env.NODE_ENV === "production" ? (
    <App />
  ) : (
    <StrictMode>
      <App />
    </StrictMode>
  )
);

// Register service worker for caching and offline support
serviceWorkerRegistration.register();
