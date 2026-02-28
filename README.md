# Turbopack + Pages Router Hydration Delay Bug

## Description

When using **Turbopack** with **Pages Router**, opening a page in a **background tab** (via middle-click or Ctrl+click) causes a significant delay in React hydration. The hydration is postponed until the tab becomes visible.

This issue does **NOT** occur with:
- App Router + Turbopack ✅
- Pages Router + Webpack ✅

## Environment

- Next.js: 16.x
- React: 19.x
- Turbopack: enabled

## Steps to Reproduce

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start dev server with Turbopack:
   ```bash
   npm run dev
   ```

3. Open http://localhost:4000 in browser

4. **Middle-click** (or Ctrl+click) the "Open Pages Router Test Page" link to open in a background tab

5. Wait 3-5 seconds

6. Switch to the new tab

7. Check browser console - you will see output like:
   ```
   [Pages Router] Module loaded at: 1200.00ms, visibilityState: hidden
   [Pages Router] App render at: 9200.00ms, visibilityState: visible, delay from module load: 8000.00ms
   ```

## Expected Behavior

Hydration should complete regardless of tab visibility state. The delay should be minimal (under 100ms).

## Actual Behavior

When `visibilityState` is `hidden` at module load time, React hydration is delayed by several seconds until the tab becomes `visible`.

## Comparison

### Pages Router (BUG - has delay):
```
[Pages Router] Module loaded at: 1200ms, visibilityState: hidden
[Pages Router] App render at: 9200ms, visibilityState: visible
// ~8 seconds delay!
```

### App Router (OK - no delay):
```
[App Router] Module loaded at: 1200ms, visibilityState: hidden
[App Router] Component render at: 1250ms, visibilityState: hidden
// ~50ms delay (normal)
```

## Workaround

Use Webpack instead of Turbopack for development:
```bash
npm run dev:webpack
```

## Scripts

- `npm run dev` - Start with Turbopack (shows the bug)
- `npm run dev:webpack` - Start with Webpack (no bug)
