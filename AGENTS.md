# Agent guidance - PlantComp 2022

Canonical source of truth for AI coding agents in this repo. `CLAUDE.md` and
`.github/copilot-instructions.md` symlink here.

## Core philosophy

- Challenge ambiguous, complex, or risky requests; suggest better alternatives.
- Maintainability first; KISS & YAGNI; consistency over novelty; self-documenting code,
  type hints everywhere, comments only for non-obvious _why_.

## Stack

- **Backend**: none. Content is fetched from the Evan API (`evan.ugent.be`) or from a generated
  archive snapshot in `public/data/`.
- **Frontend**: Vue 3 + Quasar CLI (Vite) SPA, TypeScript, Pinia. Builds to a static site
  (`dist/spa`).
- **Shared code**: `evan-kit` in `evan-kit/`, consumed as a `file:./evan-kit` dependency;
  `@evan/*` import alias to `evan-kit/src`. Upstream is
  [github.com/eillarra/evan-kit](https://github.com/eillarra/evan-kit); the Kesterite app uses it
  as a git submodule. Keep this copy in sync when the shared toolkit changes.
- **Legacy**: `legacy/` holds the retired Flask site locally. It is ignored by git; do not extend it,
  it is reference only.

## Commands

Node 24; Yarn 4 via corepack. `yarn <script>` from `package.json` (`postinstall` runs
`quasar prepare`).

- `yarn dev` - committed archive snapshot.
- `yarn dev:live` - live Evan API.
- `yarn archive` - refresh the committed `public/data` snapshot from Evan. The committed snapshot is
  already redacted; a refresh downloads the original abstract templates, so redact them again before
  committing.
- `yarn build` / `yarn build:archived` - static build (live API or committed snapshot).
- `yarn lint` / `yarn type-check` / `yarn format`.

## Commit conventions

Conventional Commits: `type(scope): description` - imperative, lowercase, no trailing
period, one line, no attribution trailers. Types: `feat` / `fix` / `docs` / `refactor` /
`test` / `chore` / `perf`. Breaking: `feat!:` / `BREAKING CHANGE:` footer. Never vague
(`wip`, `update`).

## TypeScript

- TS mandatory, no plain JS. No `any` without justification comment; `unknown` + type
  guards for untrusted input.
- `strict` in `tsconfig.json`; never relax flags to silence errors - fix the code.
- `interface` for extensible object shapes, `type` for unions / mapped types.
- The Evan API returns fields that `@evan/types` does not model (content files, track slugs,
  sponsor files). Narrow them in `src/types/plantcomp.ts` and `usePlantcomp`; do not sprinkle
  casts through components.

## Vue

- Composition API; `<script setup lang="ts">` mandatory. No Options API.
- Pinia only for state. Quasar components + utility classes over native HTML / custom CSS.
- No API-calling logic in components - the shared `useEventStore` and `usePlantcomp` composable.
- Complex logic out of `<script setup>`: pure functions in `src/utils/`, stateful logic in
  `src/composables/`.
- `MarkedDiv` takes `:text` (markdown), not `:content`.

## Content and design rules

- Content is managed in Evan, never hardcoded in pages.
- Preserve the legacy design: fixed left drawer with the section menu, UGent-blue right border,
  Raleway typography, one-page section layout, sponsor logos in the footer.
- Keep the old URL paths; hash URLs such as `/#/abstract-submission/` must keep redirecting.
- `public/data/` is a committed public snapshot; never add personal data or private files. The
  committed abstract templates are redacted and the example screenshots are omitted.
