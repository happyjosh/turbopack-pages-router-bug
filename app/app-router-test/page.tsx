"use client";

/**
 * App Router test page for comparison
 * This page does NOT have the hydration delay issue
 */
import Link from "next/link";
import { useEffect } from "react";

const isClient = typeof window !== "undefined";
const moduleLoadTime = isClient ? performance.now() : 0;

if (isClient) {
  console.log(
    `[App Router] Module loaded at: ${moduleLoadTime.toFixed(2)}ms, ` +
    `visibilityState: ${document.visibilityState}`
  );
}

export default function AppRouterTestPage() {
  if (isClient) {
    const delay = performance.now() - moduleLoadTime;
    console.log(
      `[App Router] Component render at: ${performance.now().toFixed(2)}ms, ` +
      `visibilityState: ${document.visibilityState}, ` +
      `delay from module load: ${delay.toFixed(2)}ms`
    );
  }

  useEffect(() => {
    const delay = performance.now() - moduleLoadTime;
    console.log(
      `[App Router] useEffect at: ${performance.now().toFixed(2)}ms, ` +
      `visibilityState: ${document.visibilityState}, ` +
      `delay from module load: ${delay.toFixed(2)}ms`
    );
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>App Router - Hydration Test</h1>
      <p style={{ color: "#666" }}>Check browser console for timing logs (prefix: [App Router])</p>

      <div style={{ marginTop: 20, padding: 15, background: "#e8f5e9", borderRadius: 8 }}>
        <p><strong>Expected behavior (App Router works correctly):</strong></p>
        <p>When you middle-click to open in background tab, the delay should be minimal (under 100ms).</p>
      </div>

      <div style={{ marginTop: 20 }}>
        <p>Middle-click to open in background tab:</p>
        <Link
          href={`/app-router-test?t=${Date.now()}`}
          style={{ color: "green", textDecoration: "underline", fontSize: 18 }}
        >
          Open App Router Test Page
        </Link>
      </div>

      <div style={{ marginTop: 30 }}>
        <p>Compare with Pages Router (has delay bug):</p>
        <Link
          href="/"
          style={{ color: "blue", textDecoration: "underline", fontSize: 18 }}
        >
          Open Pages Router Test Page
        </Link>
      </div>
    </div>
  );
}
