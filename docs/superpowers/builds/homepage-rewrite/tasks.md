---
schema: gc.build.decomposition.v1
workflow:
  id: homepage-rewrite-site-1
  formula: build-from-convoy
methodology:
  pack: weforge
  name: WeForge Method
producer:
  formula: planning-session
  stage: decompose
  attempt: 1
status: approved
trace:
  upstream:
    - path: requirements.md
      hash: sha256:78dfd861a3074155f5c3b94cf1b888d46cbac324397d8290d46a306cb8ddd7f5
      ids: [R1, R2, R3, R4, R5, R6, R7]
  coverage:
    - id: R1
      status: covered
    - id: R2
      status: covered
    - id: R3
      status: covered
    - id: R4
      status: covered
    - id: R5
      status: covered
    - id: R6
      status: covered
    - id: R7
      status: covered
---

# weforge-explorer decomposition: the site (homepage-rewrite, part 1)

## Summary

One part, `weforge-explorer: the site (homepage-rewrite)` (wx-cpi), of 4 dispatched tasks in order and one task by hand after the merge.

## Selected Downstream Formulas

`build-from-convoy` with its defaults, implementing each item with `do-work-item` under `drain_policy=separate`; each later item's worktree starts at its blocker's commit through the pack's `do-work`.

## Implementation Convoy

The part's convoy holds wx-cpi.1, wx-cpi.2, wx-cpi.3, wx-cpi.4, in that order. wx-cpi.5, labelled `by-hand`, is outside the convoy: a hand the Mayor starts runs it on the merged commit.

## Work Items

| ID | Status | Bead | Work |
| --- | --- | --- | --- |
| R1 | covered | wx-cpi.1 | The e2e assertions and the runtime-configuration test's headline. |
| R2 | covered | wx-cpi.2 | The homepage's copy, the three components and the hero. |
| R3 | covered | wx-cpi.3 | The description, About, the mobile menu, `agents.md` and `docs/identity.md`. |
| R4 | covered | wx-cpi.4 | The layout of the three sections. |
| R5 | covered | wx-cpi.4 | The full suite on the assembled tree. |
| R5 | covered | wx-cpi.5 | The full suite on the merged commit. |
| R6 | covered | wx-cpi.2 | Only the named files; imports through the adapter. |
| R6 | covered | wx-cpi.3 | Only the named files; the seams' reasons hold. |
| R7 | covered | wx-cpi.3 | The `/pages` page, to the declared contract. |
| R7 | covered | wx-cpi.1 | The `/pages` assertion. |
