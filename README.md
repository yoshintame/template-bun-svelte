# template-bun-svelte

Personal `bun create` template for static sites on SvelteKit 3 and Svelte 5, built and tested with Bun.

The stack: `@sveltejs/adapter-static` with the whole site prerendered, tsconfig `$app/tsconfig` + `@tsconfig/strictest`, `svelte-check` for types, type-aware oxlint (`base` + `strict` presets, with `typeCheck`) and oxfmt via `@yoshintame/ox-config`, Prettier with `prettier-plugin-svelte` for `.svelte` files only, git hooks and checks via `hk-config`, CI via `yoshintame/workflows`, `bun test`, knip and ts-reset. No Tailwind and no UI library: global design tokens live in `src/app.css`, component styles in their scoped `<style>`. The seed is a hello world page with a runes counter from `src/lib` and one tested function.

## Usage

```sh
bun create yoshintame/template-bun-svelte my-site
cd my-site
mise install
bun install
hk install --mise
bun run dev
```

## Scripts

| Script              | What                                                                             |
| ------------------- | -------------------------------------------------------------------------------- |
| `bun run dev`       | Vite dev server                                                                  |
| `bun run build`     | Prerender the site into `build/`                                                 |
| `bun run preview`   | Serve the built site                                                             |
| `bun run typecheck` | `svelte-kit sync`, `svelte-check --fail-on-warnings` (strictest), `tsc -p tests` |
| `bun run test`      | `bun test` for plain TypeScript in `src/lib`                                     |
| `bun run depscheck` | knip (unused files, deps and exports, including entry exports), a slow hk step   |

## Development

Tools come from `mise.toml`, checks from the `hk-config` preset in `hk.pkl`. Run `mise install` and `bun install`, then `hk install --mise` once per clone for the git hooks. `hk check --all --slow` runs every check CI runs, including `bun run build`, so a failing prerender fails CI; `hk fix --all` formats and applies lint fixes.

CI is `.github/workflows/ci.yml` on top of [`yoshintame/workflows`](https://github.com/yoshintame/workflows).

The preset's `types` step runs `bun run typecheck`, so hk and CI check types with `svelte-check`, which covers `.svelte` files as well as `.ts`.

Internal imports go through the `#lib/*` subpath import in `package.json`, which SvelteKit 3 uses in place of `$lib`: `#lib/clicks.ts` resolves to `./src/lib/clicks.ts`, `#lib/counter.svelte` to `./src/lib/counter.svelte`. Imports keep their extension.

`bun test` runs the tests in `tests/` against plain TypeScript from `src/lib`; tests do not import `.svelte` files. The tests have their own `tests/tsconfig.json`, which extends the root one and adds the `bun` types, so `Bun` and `bun:test` type-check in tests only; `typecheck` checks them with `tsc -p tests`. `process` stays typed in site code: Vite's types pull in `@types/node`.

Theming: `src/app.css` defines every token once with `light-dark()` under `color-scheme: light dark`, so the system preference picks the value; `data-theme="light"` or `data-theme="dark"` on `<html>` pins `color-scheme` and overrides it.

## Known limitations of `.svelte` files

- oxfmt does not format `.svelte` files, so `hk.pkl` adds a `prettier` step for `**/*.svelte` with `prettier-plugin-svelte`. `prettier.config.ts` takes the style from `oxfmt()` in `@yoshintame/ox-config` (80 columns, single quotes, no semicolons) and drops the oxfmt-only options. Imports inside `<script>` are not sorted into groups, as oxfmt does in `.ts` files.
- oxlint lints the `<script>` blocks of `.svelte` files with its syntactic rules only: the type-aware rules of the `strict` preset and `typeCheck` errors apply to `.ts` files alone, and the template markup is not linted. `svelte-check` remains the type check for components. There is no ESLint.
- `unicorn/filename-case` applies to `.svelte` files too, so components are named in kebab-case (`counter.svelte`) and imported as `Counter`.
