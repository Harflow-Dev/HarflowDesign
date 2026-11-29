# M05 task screen — scoped owner approval

Date: 2026-11-07.

The owner reviewed the proposal, whose latest commit was then HarflowDesign `a9c65fe` (it differs from `3e85e26` by one documentation sentence), and said, as relayed by the coordinating session:

> I already review the design. I think the recomended is good. lets continue with that

The coordinator had told the owner that anything without a recommendation would be taken as drawn. That reading is the coordinator's, and is recorded here as such.

The immutable reference is the commit containing this record, with these paths:

- `v2/scripts/screens-m05-proposal.js`
- `v2/scripts/m05-proposal.js`
- `v2/styles/m05-proposal.css`
- [Semantics and copy tables](m05-task-screen-proposal.md)

That commit changes approval labels and documents only. Specimen layouts and fixtures are unchanged from the reviewed commits. Decision boards are records, and options not chosen on them are not approved.

## Approved as recommended

| Gap | Decision |
| --- | --- |
| G-TASK-STATES | Retry is Continue in a new session. Stop in both the composer and overflow; the outcome word stays Cancelled. Settling is the reported status plus a notice |
| G-OVERFLOW | Takeover entry in overflow |
| G-DIFF | Tab count rule: sum of stored rows when every repository and scope is available and none hit the row limit, otherwise no number. Current turn with a turn picker |
| G-ADAPTIVE | Pane over the transcript at 1000 × 620 |
| G-PLATFORM | Option C: accepted title position with badge and meta adjacent |

## Approved as drawn

Unknown-outcome treatments, Stop dialog wording, overflow layout, top bar facts chips, turn count and resource card placement, Changes hierarchy and attribution, three-tab pane with facts groups at the top of Events, the 900-point split threshold, and the running and failed pane defaults.

## Conditions

- **"Status unavailable"** is approved for display only. It is not a task status and does not extend the closed status vocabulary.
- **The "Won't be stopped" list** stays, labelled as client-derived. The engine returns no such list.
- **Option C** still needs a real-window check at implementation, because native title width is unmeasured. Approval does not remove it. The same applies to the 900-point threshold.
- **Takeover** is human-only and ctl-only on the engine side. No state may imply an agent can reach it.

## Contract-closure routes — redrawn, approved by the owner on 2026-11-29

- `state-cancel-partial` (now `task/cancelled-partial`) with its coverage variants `state-cancel-partial-complete` and `state-cancel-partial-unknown` (now `task/cancelled-partial-complete` and `task/cancelled-partial-unknown`): `task-cancel-cascade.v1` specifies the cascade fields (`not_signalled`, `not_recorded`, `owner_still_settling`, `sigkill_survivors`, `refused_tasks`, `unconverged`, `cascade_incomplete`, `history_incomplete`) and the read-only `cascade.observation` (scope, observed_at, coverage — complete, incomplete or unknown — truncated, per-task state, basis and status), plus `unrecorded_phase_writes`; canonical fixtures `ctl-task-cancel-partial.json`, `ctl-task-cancel-truncated.json`, `ctl-task-cancel-settled.json` and `ctl-task-cancel-unknown.json`. Redrawn against it on 2026-11-28, each coverage value drawn as its own state on 2026-11-29, and approved on 2026-11-29 with the qualifier change ([approval record](m05-contract-closure-approval-2026-11-29.md)).
- `artifacts-populated`, `artifacts-page-error`, `artifacts-empty`, `artifacts-loading`, `artifacts-error`, `artifacts-preparing`, `artifacts-unsupported` (now `task/artifacts-*`): `task-artifacts.v1` names the capability, the page and item fields, and the error reasons (`cursor_invalid`, `cursor_stale`, `ownership_preparing`); canonical fixtures `ctl-task-artifacts-*.json`. Redrawn against it on 2026-11-28, each error outcome drawn as its own state on 2026-11-29, and approved on 2026-11-29 ([approval record](m05-contract-closure-approval-2026-11-29.md)). The Artifacts tab's position in the pane was approved on 2026-11-07; its content is approved by the 2026-11-29 decision for the seven routes above and no others. The Artifacts lifecycle panes reached from other states are not part of that approval: the shared not-started pane is covered by this record's 2026-11-07 approval of `state-pending` and `events-not-started`, whose pinned proposal records that every pane tab of a pending task says the same ([Semantics and copy tables](m05-task-screen-proposal.md), `state-pending` row), and the status-unavailable Artifacts pane, reached from `task/status-unavailable`, stays provisional — the catalog marks it with a notice while its Artifacts tab is open.

`state-continue-refused` (now `task/continue-refused`) is approved and keeps its approved refusal-only drawing; the chain-stop marker it relied on now has a contract: `task-continuation-stop.v1` puts `continuation_stop` on status (canonical fixtures `ctl-task-status-continuation-stopped.json`, `ctl-task-status-continuation-not-stopped.json`, `ctl-task-status-continuation-unknown.json` and `ctl-continue-chain-stopped.json`). The marker readings are drawn on their own routes beside the refusal — `state-continue-refused-marker-stopped`, `-marker-unattributed`, `-marker-unknown`, `-marker-not-stopped`, `-marker-absent` (now `task/continue-refused-marker-*`) — and were approved on 2026-11-29 with the rest of the contract-closure routes ([approval record](m05-contract-closure-approval-2026-11-29.md)).

See [the closure record](m05-provisional-closure-2026-11-28.md) for the contract fields used, what changed in each design, and every difference from the current Mac app.

## Routes

Approved, each with `/light` and `/dark` and both frames, under `m05-proposal/`:

- **G-TASK-STATES:** `state-running`, `state-stopping`, `state-cancelled`, `state-timed-out`, `state-settling`, `state-unknown-failed`, `state-unknown-done`, `state-owner-lost`, `state-unverified`, `state-launch-unknown`, `state-status-unavailable` (display only), `state-pending`, `state-taken-over`, `state-continue-starting`, `state-continue-started`, `state-continue-refused`, `state-failed`
- **G-OVERFLOW:** `overflow-running`, `overflow-settled`, `overflow-subtask`, `cancel-dialog`, `cancel-dialog-lineage`, `takeover-dialog`
- **Top bar content:** `topbar-facts`, `topbar-resource`, `topbar-minimum`
- **G-DIFF:** `changes-single`, `changes-multi`, `changes-multi-limited`, `changes-same-path`, `changes-row-states`, `changes-incomplete`, `changes-not-captured`, `changes-unmerged`, `changes-running`, `changes-zero`, `changes-no-repository`, `changes-text`, `changes-loading`, `changes-error`, `changes-turns`
- **Events tab:** `events-populated`, `events-page`, `events-page-error`, `events-not-started`, `events-loading`, `events-empty`, `events-error`
- **G-ADAPTIVE:** `adaptive-overlay`, `adaptive-split`, `adaptive-running-closed`, `adaptive-running-open`, `adaptive-failed-default`

Decision records, not pin targets: `overview`, `retry-options`, `stop-options`, `adaptive-options`, `platform-options`. Option C appears on `platform-options` and in every screen route above.

## Limits

Approval covers state meanings, direction and presentation. It does not establish native pixel fidelity, accessibility or VoiceOver, real scroll anchoring, runtime behaviour, performance or product acceptance. It does not authorize a push, a release or a contract change.

Read-only contract review by Codex: two rounds plus a narrow confirmation at `a9c65fe` that the last four fixes hold and introduced nothing new.

## Copy amendment — 2026-11-10

The owner approved these exact copy changes. This amendment is limited to wording; it does not approve additional states or features.

- `state-continue-started`: notice title **New session accepted**; body **The engine accepted the request. It may still be waiting for resources; acceptance does not mean completion.** The catalog title and description use acceptance language. `state-continue-started` and its route ID remain unchanged.
- `state-continue-refused`: replace **Nothing started. The engine said:** with **The engine refused this request.** The engine reason remains separate and unchanged.
- `state-launch-unknown`: retain its warning and **Check for a new task** action unchanged.

## Copy amendment — 2026-11-15

The owner decided on 2026-11-15 (relayed by the coordinating session) that `task/events-page-error` (`m05-proposal/events-page-error`) uses retry wording that matches the app. This amendment is limited to wording; the state, its layout and its route are unchanged.

- The note body **Records below stay. Reloading starts again from the newest page.** becomes **Records below stay. Retrying reads the same earlier page again.**
- The action **Reload from newest** becomes **Retry history read**, the label the app uses for this retry (HarflowMac `4f695ec`, `macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/TaskDetail/Component/ObservationViews.swift:367-371`; at `f474c0b` the label is `label(.retryRead)`, `ObservationViews.swift:195-202`). The Events pane retry re-reads the same earlier page and keeps the rows already shown: `.retryRead` calls `retryObservation()` (`macos/HfCore/HfRepository/Sources/HfRepository/EventStream/EventStreamRepositoryImpl.swift:144`), which keeps the older-page cursor and asks for that page again (`EventStream/PublicObservation/PublicEventObservationSession.swift:101-116`, same lines at both commits). The transcript column retries the same way (`TaskDetail/Activity/ActivityFeedNativeObservation.swift:324-337`, `requestPage(retry: true)`). Starting again from the newest page is a separate action ("Load current activity"). The app currently titles this note "Captured history unavailable"; the design keeps its own title and body, which the app adopts when it implements the state.
- The note title **Earlier records couldn't be read** is unchanged.
