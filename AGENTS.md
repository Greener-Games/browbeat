# Execution Guardrails

- **Scope & Output**: Target diffs/modified blocks only (no full-file dumps). Preserve unrelated code and comments. Never perform unsolicited refactoring.
- **Command Boundaries**: Do **not** run build scripts, linters, formatters, or test suites unless explicitly requested. Prefix terminal commands with `rtk run -- <cmd>` when `rtk` is available in PATH; otherwise, run commands directly.

---

# Project Map: So Close

- `src/services/round.service.ts` holds every rule of a round as pure functions (`Round` in, `Round` out). Change rules here, with a test in `tests/`, never in a component.
- `src/services/tilt.service.ts` turns `beta`/`gamma` into "where is up". Never compare raw `beta` or `gamma`: they jump by 180 degrees in the exact pose this game is held in.
- `src/composables/useRound.ts` connects the rules to the clock, sensor, sound and buzzes.
- `src/composables/useStartRound.ts` must be called straight from a tap. iPhones only grant motion access and sound then.
- `PlayView.vue` stays upright until the countdown, then turns to landscape, rotating the stage itself when the browser stays in portrait (rotation lock, iPhones).
- Decks live in `src/data/decks/`, one file each, and are grouped in `src/data/series.ts`.
- Rules for giving clues live in `src/data/rules.ts`. Decks only list rule ids; never write rule wording into a deck or a view.
- The look is "The Gap": two halves that nearly touch. In the results list, `GapDisc.vue` is whole for a right answer and split for a pass. Red always means pass and blue always means correct.
- The mascot is a red and blue sausage dog who is also the timer. Read `docs/MASCOT.md` before drawing him, dressing him or giving him a new reaction. Every deck needs a costume in `src/data/costumes.ts`. Only the deck changes how he looks, never the clue rule.

---

# Architecture & Conventions: Vue 3 + Vite + Tailwind 4 (TS Strict)

## Directory & Module Structure

- `src/stores/*.store.ts`: Domain-specific Pinia setup stores (`defineStore('id', () => { ... })`). Never mega-stores. Always use `storeToRefs()` for destructuring.
- `src/services/*.service.ts`: External API calls and business logic.
- `src/composables/`: Shared stateful logic. Extract logic here if a component script exceeds 50 lines.
- `src/router/`: Routes must use dynamic imports (`() => import('@/views/Foo.vue')`).
- `src/utils/logger.ts`: **No `console.log`**. Use imported `logger` (`logger.info()`, `logger.error()`).

## Vue SFC & Component Standards

- **Block Order**: Strictly `<template>` -> `<script setup lang="ts">` -> `<style>`.
- **Reactivity**: Prefer `ref()` over `reactive()` for all state.
- **Props & Emits**: Pure type compiler macros (`defineProps<{ ... }>()`, `defineEmits<{ ... }>()`).
- **Icons**: Lucide Icons. Base SVGs must use `currentColor` to allow color injection via Tailwind text classes.

## Styling (Tailwind CSS 4)

- **RTL-First**: Strictly use logical properties (`ms-`, `pe-`, `text-start`, `border-s`) instead of physical (`ml-`, `pr-`, `text-left`, `border-l`).
- **Theme & Tokens**: Theme variables live in `src/assets/main.css` (`@theme`). Use semantic tokens (`text-primary`, `bg-surface`) over fixed brand values.
- **Base Typography**: Style standard HTML elements (`h1`-`h3`) globally inside `@layer base` via `@apply` in `main.css`.
- **Reusable Component Classes**: Avoid repeating long utility chains across templates. Extract recurring UI patterns into semantic classes in `@layer components` (e.g., `.lead`, `.muted`, `.card-surface`) using `@apply` in `main.css`. Keep templates lean and declarative.
- **Motion**: Use subtle micro-interactions guarded with `motion-safe:`.

## Quality & Workflow

- **JSDoc**: Include a 1-line JSDoc summary explaining intent/"why" for every exported function, action, and composable.
- **Error UI**: Never fail silently; pair async error handling with visible UI feedback (toast/banner/skeleton).
- **Docs & Commits**: Follow `RELEASE_PROCESS.md` conventional commit prefixes (`feat:`, `fix:`, `docs:`). Use `docs:` when editing docs to avoid triggering automated releases. Update relevant `README.md` files upon changes.
- **Quality commands** (when asked to verify): `npm run lint` (ESLint + Stylelint + Prettier + vue-tsc), `npm run lint:fix`, `npm run build`, `npm run health-check` (CI gate: grade must be A–C).
