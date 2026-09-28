# Upstream

WeForge Explorer tracks [Radicle Explorer](https://seed.radicle.dev/z4V1sjrXqjvFdnCUbxPFqd5p4DtH5.git).
Its RID is `rad:z4V1sjrXqjvFdnCUbxPFqd5p4DtH5`.
The [GitHub mirror](https://github.com/radicle-dev/radicle-explorer) is a fallback source.

The canonical remote is named `upstream`. Remotes do not travel with clones.
In a fresh clone, add it from the repository root:

```sh
git remote add upstream https://seed.radicle.dev/z4V1sjrXqjvFdnCUbxPFqd5p4DtH5.git
```

The initial import merged upstream master with unrelated histories, so
every upstream commit is preserved and the WeForge history is not
rewritten. At import, the built bundle was identical to the one the deployed service served.

## Imported revisions

| Date | Upstream commit | Notes |
| --- | --- | --- |
| 2026-09-10 | `fb11e4d9c2c758468b9dca5c615f2392fb011c6e` | initial import; matches the deployed service |

Append a row for each subsequent update.

## Updating

Use merges for upstream updates. Never rebase published WeForge history.
This policy applies even where upstream contribution guidance suggests rebasing.
Keep upstream updates in their own patch, separate from feature work.

1. Fetch the canonical remote with `git fetch upstream`.
2. Create a branch from the current WeForge integration branch for the update.
3. Merge with `git merge upstream/master`.
4. Resolve conflicts only in WeForge-owned paths. Keep our changes in these paths and review relevant upstream changes rather than accepting either side wholesale:
   - Patches 0 and 1: `README.md`, `.gitignore`, `docs/` (including `docs/configuration.md`), `scripts/weforge-check`, `config/custom-environment-variables.json`, `examples/config.json`, `tests/unit/configEnvironment.test.ts`, and `tests/e2e/config.spec.ts`.
   - Patch 2 assets and styles: `public/fonts/Anybody-SemiBold.woff2`, `public/fonts/RecursiveSans-*.woff2`, `public/fonts/FiraCode-*.woff2`, `public/fonts/OFL-*.txt`, `public/images/`, `public/favicon.svg`, `public/favicon.png`, `public/app.webmanifest`, `public/typography.css`, `public/colors.css`, `public/index.css`, `public/prettylights.css`, and `index.html`.
   - Patch 2 application and tests: `src/components/Logo.svelte` (deleted and replaced by `src/components/Wordmark.svelte`), `src/components/Header.svelte`, `src/lib/appearance.ts`, `src/lib/router.ts`, `src/views/explore/router.ts`, `tests/e2e/theme.spec.ts`, and `tests/e2e/router.spec.ts`.
   - Patch 3 site: `src/marketing/` and `public/marketing/` are WeForge-owned. Keep ours, and keep our deletions when upstream modifies a file we deleted. The same applies to `public/agents.md`, `public/fonts/BricolageGrotesque-Latin.woff2`, `public/fonts/OFL-BricolageGrotesque.txt`, `src/components/Mark.svelte`, `config/weforge-landing.json`, the `start:landing` script in `package.json`, `src/App.svelte`, `src/env.d.ts`, `src/lib/router/definitions.ts`, and `tests/e2e/marketing.spec.ts`. Keep the deletions of `public/fonts/Booton-*`, `public/fonts/JetBrainsMono-*`, and `public/radicle.svg`.
   - Explorer links: `src/components/ErrorMessage.svelte`, `src/modals/ErrorModal.svelte`, `src/views/repos/Header/CloneButton.svelte`, `src/views/repos/Header/SeedButton.svelte`, `src/views/repos/Release/DownloadButton.svelte`, `src/views/users/View.svelte`, and `tests/e2e/repo.spec.ts` carry WeForge wording and links. Keep ours and review upstream changes to them. Keep the deletion of `src/App/Footer.svelte`.
5. Run `scripts/weforge-check` from a clean checkout of the candidate.
6. Append the import date, full upstream commit, and notes to the table.
7. Open a Radicle patch against the WeForge repository for review.

The `.github/` workflows belong to upstream and are not run here. Checks run locally.
Publication through the WeForge seed and release activation remain operator tasks.
