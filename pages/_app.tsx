/**
 * Bug Demo: Turbopack + Pages Router hydration delay when tab opened in background
 *
 * Issue: When opening a Pages Router page in a background tab (middle-click),
 * the hydration is delayed until the tab becomes visible.
 *
 * This does NOT happen with:
 * - App Router + Turbopack (works correctly)
 * - Pages Router + Webpack (works correctly)
 */
import type { AppProps } from "next/app";
import Link from "next/link";
import { useEffect } from "react";

const isClient = typeof window !== "undefined";
const moduleLoadTime = isClient ? performance.now() : 0;

if (isClient) {
  console.log(
    `[Pages Router] Module loaded at: ${moduleLoadTime.toFixed(2)}ms, ` +
    `visibilityState: ${document.visibilityState}`
  );
}

export default function App({ Component, pageProps }: AppProps) {
  if (isClient) {
    const delay = performance.now() - moduleLoadTime;
    console.log(
      `[Pages Router] App render at: ${performance.now().toFixed(2)}ms, ` +
      `visibilityState: ${document.visibilityState}, ` +
      `delay from module load: ${delay.toFixed(2)}ms`
    );
  }

  useEffect(() => {
    const delay = performance.now() - moduleLoadTime;
    console.log(
      `[Pages Router] useEffect at: ${performance.now().toFixed(2)}ms, ` +
      `visibilityState: ${document.visibilityState}, ` +
      `delay from module load: ${delay.toFixed(2)}ms`
    );
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Pages Router - Hydration Test</h1>
      <p style={{ color: "#666" }}>Check browser console for timing logs (prefix: [Pages Router])</p>

      <div style={{ marginTop: 20, padding: 15, background: "#f5f5f5", borderRadius: 8 }}>
        <p><strong>How to reproduce:</strong></p>
        <ol>
          <li>Middle-click (or Ctrl+click) the link below to open in a background tab</li>
          <li>Wait 3-5 seconds</li>
          <li>Switch to the new tab</li>
          <li>Check the console - you will see a large delay (several seconds) between module load and App render</li>
        </ol>
      </div>

      <div style={{ marginTop: 20 }}>
        <p>Middle-click to open in background tab:</p>
        <Link
          href={`/?t=${Date.now()}`}
          style={{ color: "blue", textDecoration: "underline", fontSize: 18 }}
        >
          Open Pages Router Test Page
        </Link>
      </div>

      <div style={{ marginTop: 30 }}>
        <p>Compare with App Router (no delay):</p>
        <Link
          href="/app-router-test"
          style={{ color: "green", textDecoration: "underline", fontSize: 18 }}
        >
          Open App Router Test Page
        </Link>
      </div>

      <Component {...pageProps} />
    </div>
  );
}
