# Mohaymen Technical Task | Federated Todo

Two React apps in a pnpm workspace. The host manages Todos and the remote provides the add and edit forms.

[Read the assignment](ASSIGNMENT.md).

## Setup

Use Node.js 22+ with pnpm 12+.

```sh
pnpm install
pnpm dev
```

The host runs at <http://localhost:3000/> and the standalone form app at <http://localhost:3001/>.

## Production preview

Stop the dev servers first. The preview uses the same ports.

```sh
pnpm verify-build # build both apps and run the supplied verifier
pnpm preview      # serve both production builds
```

## Tests

```sh
pnpm exec playwright install chromium # first run only
pnpm test
```

Playwright checks persistence, cross-tab sync, and form validation in Chromium against both production apps. Stop any running dev or preview servers first.

## App screenshots

**Host**

![Todo list and add form](docs/screenshots/host.webp)

**Standalone remote**

![Standalone add and edit forms](docs/screenshots/todo-form.webp)

## Technical decisions

### 1. React, TypeScript, and Vite with Module Federation

- Both apps run independently. The host loads the forms at runtime via `remoteEntry.js` and handles all Todo updates.
- React and its subpaths are shared as singletons so the remote forms use the host's React instance.
- `React.lazy` and Suspense handle loading. Form-level error boundaries keep the list usable if the remote fails.

### 2. Full host reload when the remote changes

In dev, `remoteHmr: 'full-reload'` reloads the host when remote code changes. Saved Todos survive the reload. Unsaved input resets.

### 3. Zustand for persistence and cross-tab sync

Zustand stores Todos in `localStorage`. `use-broadcast-ts` syncs state between host tabs via `BroadcastChannel`. New Todos use UUIDs to avoid collisions across tabs and reloads.

All tabs share the active editor. While editing, adding Todos and using other rows is disabled to reduce overlapping actions.

### 4. Clean production output

One Vite plugin removes JS comments and Tailwind's CSS banner, disables license files and source maps, and gives JS chunks hash-only names. The remote keeps a stable `remoteEntry.js`. The plugin escapes React version strings and the error docs URL after minification, preserving their runtime values.

### 5. Shared UI primitives

`packages/ui` shares buttons, inputs, and Tailwind theme tokens. Lucide provides action icons and Fontsource bundles Inter locally. ESLint checks TypeScript and React hooks, Prettier formats the code, and Husky runs checks before commits.

## Wappalyzer result

In Chromium, Wappalyzer 6.12.9 showed no React entry on either production app after using both forms.

![Wappalyzer results showing Tailwind CSS, Lucide, and GA4](docs/screenshots/wappalyzer.webp)
