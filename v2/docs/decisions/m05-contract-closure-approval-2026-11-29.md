# M05 contract-closure states — owner approval of 2026-11-29

Status: **Approved by the owner on 2026-11-29** ("approve with qualifier change", relayed by the coordinator). Approved design basis: HarflowDesign `5dfd53c8182069753e9da92a9b6e91f97c2f9128` (`5dfd53c`, "Close M05 provisional routes against the landed task contracts"), which contains the redraw and its three review rounds, **plus the qualifier change** applied in the change that records this approval and described below. The approval covers exactly the fifteen routes listed here, in both appearances. It does not broaden other provisional states, does not establish native pixel fidelity, VoiceOver behaviour or product acceptance, and does not close the open gaps the closure record lists. Only the owner approves; this record changes no earlier approval.

## Question and answer

The owner reviewed screenshots of the M05 states at HarflowDesign `5dfd53c` on 2026-11-29: the three cancelled-partial coverage states, the chain-stop marker beside the refused Continue, and the Artifacts populated and ownership-preparing states, with the remaining marker and Artifacts variants described as following the same pattern. The proposed qualifier change was explained: the observation row "Running · confirmed live identity: Generate the report · Completed" reads as a contradiction, so the status would be written as "status reads Completed". The question was: "Do you approve the M05 states? Your options: approve as they are; approve with the qualifier change, which I recommend; send them back with notes." The owner's answer was: **"approve with qualifier change"**. The approval covers the fifteen provisional contract-closure routes listed below.

## The qualifier change

The cancel-observation rows previously put the observed state and the task's recorded status side by side, for example "Running · confirmed live identity: Generate the report · Completed", which users read as a contradiction. Following the owner's qualifier, every row that carries a status now writes it as "status reads &lt;Status&gt;": "This task · status reads Cancelled", "Draft the release notes · status reads Cancelled", "Generate the report · status reads Completed". The Unknown row carries no status and stays as it was. The observed state and the recorded status can no longer read as one claim; the status is the engine's recorded resolution, never inferred from the observed state.

## Approved routes

All fifteen routes are in the Task family, registered from the `m05-proposal` mounts, in both appearances and both frames:

| Route | Mount | Draws |
| --- | --- | --- |
| `task/cancelled-partial` | `state-cancel-partial` | Cancel observation, coverage incomplete with truncation |
| `task/cancelled-partial-complete` | `state-cancel-partial-complete` | Cancel observation, coverage complete, its own consistent report |
| `task/cancelled-partial-unknown` | `state-cancel-partial-unknown` | Cancel observation, coverage unknown, no rows listed |
| `task/continue-refused-marker-stopped` | `state-continue-refused-marker-stopped` | Refused Continue beside a stopped, attributed chain-stop marker |
| `task/continue-refused-marker-unattributed` | `state-continue-refused-marker-unattributed` | Stopped marker that names no task as its cause |
| `task/continue-refused-marker-unknown` | `state-continue-refused-marker-unknown` | Marker that could not be read safely |
| `task/continue-refused-marker-not-stopped` | `state-continue-refused-marker-not-stopped` | Verified marker absence under an unchanged task directory |
| `task/continue-refused-marker-absent` | `state-continue-refused-marker-absent` | No marker observation at all |
| `task/artifacts-populated` | `artifacts-populated` | Registered references with stat-only availability |
| `task/artifacts-page-error` | `artifacts-page-error` | A failed continuation read; loaded rows stay |
| `task/artifacts-empty` | `artifacts-empty` | No registrations; a missing manifest is not an error |
| `task/artifacts-loading` | `artifacts-loading` | The consumer request state, no wire state |
| `task/artifacts-error` | `artifacts-error` | An unreadable manifest, retry the read |
| `task/artifacts-preparing` | `artifacts-preparing` | Ownership preparation incomplete; retry the same request, loaded page shown |
| `task/artifacts-unsupported` | `artifacts-unsupported` | No `task-artifacts.v1` capability, no retry |

## What this approval does not change

- `task/continue-refused` keeps its own 2026-11-07 approval and its refusal-only drawing; the marker variants sit beside it and never grant continuation eligibility.
- The provisional redraw routes (`task/changes-inline`, `events-result-usage`, `events-usage`, `running-composer-empty`, `running-composer-draft` and their `-minimum` variants) and every other provisional state stay provisional; this approval does not reach them.
- The status vocabulary is unchanged: "Status unavailable" stays approved for display only, and settling and unknown remain derived, not statuses.
- Native fidelity, VoiceOver behaviour and product acceptance remain open, as for every approval in this repository; the browser approximations the closure record lists still stand, and the outstanding browser checks it names were not performed in the session that recorded this approval.
- The Artifacts lifecycle panes reached from other states' panes are not covered. The shared not-started pane is covered by the 2026-11-07 approval of `state-pending` and `events-not-started`, whose pinned proposal records that every pane tab of a pending task says the same ([Semantics and copy tables](m05-task-screen-proposal.md), `state-pending` row), so it carries no notice. The status-unavailable Artifacts pane, reached from `task/status-unavailable`, is not covered by any approval; it stays provisional, and the catalog marks it with a notice while its Artifacts tab is open.
- The open contract limits of the closure record (background processes outside recorded tasks, the client-derived "Won't be stopped" list, artifact contents, workflow-bound artifacts, registration identity) remain undrawn or undecorated.

## Files

`v2/scripts/m05-proposal.js` (the qualifier change and the narrowed lifecycle-pane notice), `v2/scripts/screens-m05-proposal.js` (approval metadata, strips, flags and guides), this record, `v2/docs/decisions/README.md`, `v2/docs/decisions/m05-task-screen-approval.md`, `v2/docs/decisions/m05-task-screen-proposal.md`, `v2/docs/decisions/m05-provisional-closure-2026-11-28.md`, `v2/docs/route-map.md`, `v2/docs/migration-coverage.md`, and the pinning tests in `tests/v2.test.mjs`.
