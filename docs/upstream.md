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

| Date | Upstream commit | Seam conflicts | Adapter fixes | Ported or declined | Notes |
| --- | --- | --- | --- | --- | --- |
| 2026-09-10 | `fb11e4d9c2c758468b9dca5c615f2392fb011c6e` | none | none | none | initial import; matches the deployed service |
| 2026-09-30 | `00f079d0d9fb4828e570bc568ffde1dcd43ebb25` | 1 (`src/components/Header.svelte`) | 1 (`currentSeed` follows upstream's `searchSeed`) | 1 ported (the landing carousel's `searchSeed`, through the adapter), 3 declined (Arch install instructions in deleted marketing pages) | backend 0.29.0; removed the six deleted marketing routes from two new exhaustive switches in `src/lib/router.ts` |
| 2026-10-13 | `e888a949c26674076fc07e3d78537ca013ebe8f2` | 1 (`src/lib/router.ts`, a comment example) | none | 1 declined (upstream's move of the guides to radicle.dev, in marketing pages we deleted or took over) | backend 0.29.0; brings the `{@html}` hardening and npm audit fixes; stops before upstream's merge of radicle-desktop into `desktop/` |

Append a row for each update. `scripts/upstream-drift` reads the commit in the last row, so write all 40 characters.

- **Seam conflicts:** how many seams conflicted in the merge, and which.
- **Adapter fixes:** how many changes `src/weforge/upstream.ts` needed.
- **Ported or declined:** upstream changes to files we replaced or took over, and what we did with each.

These counts are the evidence for [changing the relationship](#changing-the-relationship).

## Zones

Every path belongs to one of three zones.
The zone says who may change the path and how a merge conflict in it resolves.

**WeForge-owned.** A file that exists only in our tree, plus two directories we have taken over completely: `src/marketing/` and `public/marketing/`.
New interactive features go in `src/weforge/`.
We change these freely.

**Seams.** An upstream file that we modify or delete outside the taken-over directories.
Each seam is listed in [upstream-seams.txt](upstream-seams.txt) with a one-line reason.
Adding a seam is a deliberate act in the patch that creates it.
Real merge conflicts are expected here and nowhere else.

**Upstream-owned.** Everything else, including all of `crates/` and `http-client/`.
We do not edit these files.
A bug found in one is fixed upstream, or carried as a new listed seam until upstream has it.

Three rules keep the seam list short and the merges quiet:

1. **Replace, don't rewrite.** When an upstream component needs more than a small edit, copy it into `src/weforge/` and repoint its importers. This pays off when the component has few importers.
2. **A seam edit is a deletion or a one-line hook.** Logic lives in WeForge-owned code. The upstream file only calls into it.
3. **WeForge code reaches upstream through one adapter.** Files under `src/marketing/` and `src/weforge/` import upstream stores, functions and types only from `src/weforge/upstream.ts`, which re-exports them. When upstream renames something, one file changes. Svelte components are exempt and are imported directly.

## The drift check

`scripts/upstream-drift` enforces the zones, and `scripts/weforge-check` runs it.
It compares the working tree with the last imported upstream commit and fails when:

- a file is modified or deleted relative to upstream, lies outside `src/marketing/` and `public/marketing/`, and is not in `upstream-seams.txt`;
- a listed seam no longer differs from upstream, so its entry is stale;
- a file under `src/marketing/` or `src/weforge/`, other than the adapter, imports a module from outside those two directories that is not a Svelte component. Markdown pages with script blocks count.

When it fails on a file you meant to change, either move the change into WeForge-owned code or add the seam with its reason.
When it fails on an import, re-export the name from `src/weforge/upstream.ts` and import it from there.

`scripts/upstream-drift --incoming` needs the `upstream` remote.
It lists every seam and every file in a taken-over directory that upstream has changed since the last import.

## Updating

Merge `upstream/master`. Never rebase published WeForge history, even where upstream contribution guidance suggests rebasing.
Each update is its own patch and contains nothing else.

Two events call for an update:

- an upstream backend release, so our frontend stays inside the compatibility window of the released backend;
- any WeForge patch that will touch a seam, so we alter upstream's current code and not a stale copy.

No more than about a month should pass without an update.
A person or a session starts it. Nothing watches upstream automatically.

1. Fetch the canonical remote with `git fetch upstream`.
2. Create a branch from `main` for the update.
3. Merge with `git merge upstream/master`.
4. Resolve each conflict by its zone:

   | Conflict in | Resolution |
   | --- | --- |
   | Upstream-owned file | Take upstream's side, then find out how we came to differ: the drift check should have caught it. |
   | WeForge-owned file | Keep ours. Keep our deletion when upstream edits a file we removed. |
   | Seam | Reapply our deletion or hook on top of upstream's new version. |

5. Run `npm run check`. When upstream renamed or moved something we use, fix it in `src/weforge/upstream.ts` and nowhere else.
6. Run `scripts/upstream-drift --incoming` before touching the table. A merge says nothing when upstream improves a file we replaced or took over, so for each file listed, read upstream's change and decide whether to port it into our version.
7. Append a row to the imported-revisions table with the merged upstream commit and the three counts. From here the drift check compares against the new commit.
8. Commit the merge, then run `scripts/weforge-check` from a clean checkout of the candidate and the e2e suite with `npm run test:e2e -- --project chromium`. An upstream merge is the change most likely to break a flow we do not own.
9. Open a Radicle patch against the WeForge repository for review.

The `.github/` workflows belong to upstream and are not run here. Checks run locally.
Publication through the WeForge seed and release activation remain operator tasks.

## Changing the relationship

Three relationships with upstream are possible. We are in the first.

| Relationship | What changes | Move when |
| --- | --- | --- |
| Track the whole UI (now) | Nothing. | |
| Fixes and compatibility only | Stop merging `upstream/master`. Cherry-pick fixes. Take `crates/` and `http-client/` whole at each backend release. | We decline or undo most of upstream's UI changes for several merges in a row, or seam conflicts keep rising. |
| Own app | `src/weforge/` becomes the app. Upstream views become our code or are dropped, one at a time. | A WeForge feature must change how the repo, patch or issue views work inside, or the seams under `src/` pass about 40. |

The steps go one way: once we stop merging the UI, rejoining upstream means redoing the divergence.
