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
      hash: sha256:a7072e24fa8c1bf1bf4938e7fd4d06cca64c387c10965d202717f7e215b4f763
      ids: [R1, R2, R3, R4, R5, R6]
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
---

# weforge-explorer decomposition: the site (homepage-rewrite, part 1)

## Summary

One part, `weforge-explorer: the site (homepage-rewrite)` (PART_ID), of 4 dispatched tasks in order and one task by hand after the merge.

## Selected Downstream Formulas

`build-from-convoy` with its defaults, implementing each item with `do-work-item` under `drain_policy=separate`; each later item's worktree starts at its blocker's commit through the pack's `do-work`.

## Implementation Convoy

The part's convoy holds TASK_1_1, TASK_1_2, TASK_1_3, TASK_1_4, in that order. TASK_1_5, labelled `by-hand`, is outside the convoy: a hand the Mayor starts runs it on the merged commit.

## Work Items

| ID | Status | Bead | Work |
| --- | --- | --- | --- |
| R1 | covered | TASK_1_1 | The e2e assertions and the runtime-configuration test's headline. |
| R2 | covered | TASK_1_2 | The homepage's copy, the three components and the hero. |
| R3 | covered | TASK_1_3 | The description, About, the mobile menu, `agents.md` and `docs/identity.md`. |
| R4 | covered | TASK_1_4 | The layout of the three sections. |
| R5 | covered | TASK_1_4 | The full suite on the assembled tree. |
| R5 | covered | TASK_1_5 | The full suite on the merged commit. |
| R6 | covered | TASK_1_2 | Only the named files; imports through the adapter. |
| R6 | covered | TASK_1_3 | Only the named files; the seams' reasons hold. |
