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
4. Resolve conflicts only in WeForge-owned paths: `README.md`, `.gitignore`, `docs/`, and `scripts/weforge-check`. Keep our README and review relevant upstream documentation changes. Preserve upstream files elsewhere without local edits.
5. Run `scripts/weforge-check` from a clean checkout of the candidate.
6. Append the import date, full upstream commit, and notes to the table.
7. Open a Radicle patch against the WeForge repository for review.

The `.github/` workflows belong to upstream and are not run here. Checks run locally.
Publication through the WeForge seed and release activation remain operator tasks.
