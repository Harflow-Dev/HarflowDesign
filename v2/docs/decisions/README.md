# Decisions

Every owner decision behind the `v2/` interface reference, in one place. The catalog itself names screens and components only; the history of how each state was proposed, reviewed and approved lives here.

A decision record is the commit that contains it. Cite the HarflowDesign commit, the file path and the route. Approval covers the design direction of the listed states; it does not establish native pixel fidelity or product acceptance.

Routes are written as the current route, with the route used before the information architecture changed in parentheses. Old routes still open. An alias opens the same design under its current route. A route the owner retired opens its replacement. [route-map.md](../route-map.md) lists every one.

## Index

| Decision | Area | Status | Approved by and date | Recording commit | Routes | Files |
| --- | --- | --- | --- | --- | --- | --- |
| Menu bar and notification states | Attention; Settings and setup | Approved | The owner, 2026-11-23 ("approve with your pick", relayed by the coordinator), with seven answers; drawn the same day on the owner's decisions N1, N2 and L2 (N3 confirmed) | Drawing `344d56f`; approval recorded in the commit titled "Approve the harness settings and menu bar states" | `menu-bar/runtime-setup`, `runtime-preparing`, `runtime-failed`, `engine-call-failed`, `question-typing`, `question-submitting`, `question-answered`, `question-already-answered`, `question-stale`, `question-failed`, `question-unknown`, `question-caller-returned`, `needs-you-unsupported`, `workflow-status-unavailable` (each with a `-minimum` twin); `notifications/banners`; `settings/notifications-not-requested`, `notifications-denied`, `notifications-allowed`, `notifications-unavailable` | [menu-bar-and-notifications.md](menu-bar-and-notifications.md), `v2/scripts/states-menu-bar-notifications.js`, `v2/scripts/screens-menu-bar.js`, `tests/menu-bar-notifications.test.mjs`, `tests/minimum-frame.test.mjs` |
| Harness settings states | Settings and setup | Approved | The owner, 2026-11-23 ("approve with your pick", relayed by the coordinator), with seven answers; drawn the same day on the owner's decisions O3 and N2, from the Mac inventory items S6, S7 and S8 | Drawing `76a680d`; approval recorded in the commit titled "Approve the harness settings and menu bar states" | `settings/harnesses-runtime-not-ready`, `harnesses-registration-failed`, `harnesses-empty`, `harnesses-setup-refused`, `harnesses-remove-confirm`; `settings/qualification-mixed`, `qualification-not-checked`, `qualification-cancelled`, `qualification-unsupported`, `qualification-discovery-failed`; `settings/mcp-approvals-empty`, `mcp-approvals-add-confirm`, `mcp-approvals-remove-confirm`, `mcp-approvals-write-refused`, `mcp-approvals-vibe`, `mcp-approvals-unsupported`, `mcp-approvals-read-failed`, `mcp-approvals-capability-missing`, `mcp-approvals-human-only` | [harness-settings.md](harness-settings.md), `v2/scripts/states-harness-settings.js`, `v2/scripts/screens-settings.js`, `tests/harness-settings.test.mjs`, `tests/minimum-frame.test.mjs` |
| Engine and runtime states | Settings and setup | Approved | The owner, 2026-11-23 ("ok approved", relayed by the coordinator), with eight answers; drawn the same day on the owner's decisions S2, S4, S5, O2, O3, O4, L2 and N2 | Drawing `8e3e5b7`; approval recorded in the commit titled "Approve the engine and runtime states" | `harness-runtime/update-failed`, `deep-link-held`; `app-states/contract-refused`, `capability-missing`, `engine-call-failed`, `engine-call-timed-out`, `store-unusable` (each with a `-minimum` twin); `settings/runtime-checking`, `runtime-install-required`, `runtime-update-required`, `runtime-installing`, `runtime-updating`, `runtime-update-failed`, `runtime-failed`; `settings/store-inspecting`, `store-missing`, `store-incompatible`, `store-interrupted`, `store-inspect-failed` | [engine-and-runtime.md](engine-and-runtime.md), `v2/scripts/states-engine-runtime.js`, `tests/engine-runtime.test.mjs` |
| Owner decisions of 2026-11-23 on approved states (Settings General, first run, Harnesses, MCP approvals, popover) | Settings and setup; Attention | Approved | The owner, 2026-11-23 (decisions S4, S5 and O2, relayed by the coordinator; the ready row and `app-states/engine-error` follow from the engine and runtime answers 4 and 7; the qualification rows, the approvals panel and the popover workflow row from the harness settings answers 1, 3 and 5 and the menu bar answer 5) | This record, amendment of `settings/general` and retirement of `app-states/setup` at `be78fa4`; ready row at `344d56f`; the Harnesses, MCP approvals and popover amendments in the commit titled "Approve the harness settings and menu bar states" | `settings/general` (amended: two controls removed, ready row reads the app's copy), `settings/loading-general` (follows it); `settings/harnesses` and `settings/mcp-approvals` (amended: qualification rows, approvals panel, placeholder), `settings/loading-harnesses` and `settings/loading-mcp-approvals` (follow them, unchanged); `menu-bar/busy` (the base) and the approved popovers derived from it (amended: workflow row shows the elapsed time); `app-states/setup` (retired; opens `harness-runtime/install-required`) | This file ([Owner decisions of 2026-11-23](#owner-decisions-of-2026-11-23)), `tests/minimum-frame.test.mjs` |
| Inline approvals in the selected workflow inspector | Workflow run | Approved | The owner, 2026-11-21 | This record, drawing at `cc96337` | `workflow-run/inspector-approvals-single`, `inspector-approvals`, `inspector-approvals-expanded`, `inspector-approvals-settled`, `inspector-approvals-steering` and each `-minimum` variant | [Selected workflow inspector approvals](selected-inspector-approvals.md) |
| Task conversation composer edge | Task; Parallel group; Workflow run | Approved | The owner, 2026-11-21 | This record, drawing at `f345556` | `task/composer-edge`, `composer-edge-end`, `composer-edge-short`, `composer-edge-minimum`, `composer-edge-embedded`; `parallel-group/composer-edge`, `composer-edge-minimum`; `workflow-run/composer-edge-parallel`, `composer-edge-graph` and their `-minimum` variants | [Task conversation composer edge](task-composer-edge.md) |
| Inline Task Detail and workflow approval disclosures | Task; Workflow run | Approved | The owner, 2026-11-21 | This record, drawing at `5539168` | `task/changes-inline`, `events-result-usage`, `events-usage`, `running-composer-empty`, `running-composer-draft`; `workflow-run/root-approval-single`, `root-approval-five`, `root-approval-several`; all with `-minimum` variants | [Task Detail and workflow approvals](task-detail-and-workflow-approvals.md) |
| Harflow Desktop redesign, design system, foundations, brand and components | All areas | Approved; twelve of its states are retired (see [Retired designs](#retired-designs)); `settings/general` is amended (see [Owner decisions of 2026-11-23](#owner-decisions-of-2026-11-23)) | The owner, 2026-11-03; design system republished 2026-11-04 | `24958cf` (amendments `3643d08`, `d7d3f46`; foundations and brand `c3fc670`) | Every base route (nine now retired, see Retired designs): `new-task/default`, `harness-menu`, `sidebar-collapsed`, `needs-you/*`, `workflows/*`, `workflow-editor/*`, `task/running`, `approval`, `done`, `failed`, `parallel-group/*`, `workflow-run/*`, `resources/*`, `statistics/*`, `settings/*`, `menu-bar/*`, `app-states/*`, `brand/*`, `foundations/*`, `components/*` | [approval.md](approval.md) |
| Activity transcript states of the task screen (observation design) | Task | Approved | The owner, 2026-11-05, with spacing and sidebar corrections applied | `227da87` (proposal `ba10e2d`) | `task/activity-observed` (`d2b-proposal/observed`), `activity-loading` (`loading`), `activity-partial` (`partial`), `activity-unavailable` (`unavailable`), `activity-integrity-failed` (`integrity-failed`), `activity-reconnecting` (`reconnecting`), `activity-capacity` (`capacity`), `activity-sources` (`events`). Retired 2026-11-08: each opens `task/transcript-<state>` (`transcript-sources` for `activity-sources`) | [d2b-observation-approval.md](d2b-observation-approval.md), [d2b-observation-proposal.md](d2b-observation-proposal.md) |
| Entry, sidebar and runtime states (entry direction) | Start work; Settings and setup | Approved | The owner, 2026-11-05 | `5b37a3d` (earlier `ad80bcd`, `bd5d349`) | 24 states, thirteen of them now retired (see Retired designs): `sidebar/expanded`, `collapsed`, `minimum` and `history-loading` (now `sidebar/loading`); `new-task/composer-loading`, `composer-unqualified`, `composer-invalid`, `composer-starting`, `composer-refused`, `options-open`, `options-closed`, `composer-ready` and `composer-unknown`. The other `history-*` and the `harness-runtime/*` states stay. Old routes `m04-proposal/*`, listed in the route map | [m04-proposal.md](m04-proposal.md), [approval.md](approval.md) |
| Centered composer amendment, with the unified sidebar scroll | Start work | Approved, separately from the entry direction | The owner, 2026-11-06 | `9d64bfd` | `new-task/centered-empty`, `centered-ready`, `centered-growing`, `centered-capped`, `centered-options`, `centered-unknown` (`m04-proposal/amendment-*`) | [m04-centered-composer-proposal.md](m04-centered-composer-proposal.md) |
| Centered and transcript redraws | Start work; Task | Approved | The owner, 2026-11-08 ("Yes, accept all", relayed by the coordinator) | `b19520c` (base `3f12d29`); the hint under the Harness select of `new-task/centered-harness-open` follows in `48a54d3`; the gated option follows in `19365d9`; its Model field is amended to the editable combo on 2026-11-15 ([Model picker states](#model-picker-states)) | `new-task/centered-loading`, `centered-unqualified`, `centered-invalid`, `centered-refused`, `centered-options-closed`, `centered-harness-open`; `sidebar/centered-collapsed`, `centered-minimum`; `task/transcript-observed`, `transcript-loading`, `transcript-partial`, `transcript-unavailable`, `transcript-integrity-failed`, `transcript-reconnecting`, `transcript-capacity`, `transcript-sources`. Eighteen earlier states are retired (see Retired designs). The starting state accepted here as `new-task/centered-starting` was replaced on 2026-11-09 (see Starting row) | This file ([Centered and transcript redraws](#centered-and-transcript-redraws)), [m04-centered-composer-proposal.md](m04-centered-composer-proposal.md) |
| Queued messages and approval states | Task; Needs you; Menu bar; Workflow run | Approved | The owner, 2026-11-15 (directly to the coordinating session, confirmed in this session). Owner answers of 2026-11-14 (chat, relayed by the coordinator) were applied first | The commit titled "Add provisional queued-message and approval state drafts" (base `fec5719`), and the commit titled "Drop the two drafts without a contract surface and tidy records"; the commit titled "Apply owner answers to the queued-message and approval drafts"; approval recorded in the commit titled "Approve the provisional drafts of 2026-11-15" | `task/message-*` (eight states), `task/approval-exact`, `task/approval-stale`, `task/approval-expired`, `task/approval-answered-elsewhere`, `task/approval-refused`, `task/approval-uncertain`, `needs-you/approval-stale`, `needs-you/approval-expired`, `needs-you/answered-elsewhere`, `needs-you/checkpoint-stale`, `menu-bar/approval-stale`, `menu-bar/answered-elsewhere`, and since 2026-11-14 `workflow-run/lane-message-undeliverable`, `menu-bar/busy-approve-once`, and the 1000 × 620 versions `workflow-run/lane-message-undeliverable-minimum` and `menu-bar/busy-approve-once-minimum`. Retired by the approval, 2026-11-15: `task/approval` (opens `task/approval-exact`), `menu-bar/busy` (opens `menu-bar/busy-approve-once`) and `menu-bar/busy-minimum` (opens `menu-bar/busy-approve-once-minimum`). The approval does not close the contract gaps listed in the record | `v2/scripts/screens-messages.js`, `v2/scripts/messages-screen.js`, `v2/styles/messages-screen.css`, `v2/scripts/screens-approval-states.js`, `v2/styles/approval-states.css`, `v2/scripts/states-workflow-run-lanes.js` |
| Starting row | Start work | Approved | The owner, 2026-11-09 (explicit decision in chat): approved as drawn. No visible status row under the composer while starting; Start stays disabled and named "Starting task"; "Starting task…" is announced once; the centered composer group moves up about 18 px on submit with no space reserved; refused, created and unknown outcomes bring the row back; focus moves to the document body after submit | Draft `9b5b389` (tidy `d82b59f`); approval recorded in the commit titled "Approve the starting state without a status row" | `new-task/centered-starting-plain`. `new-task/centered-starting` is retired (see Retired designs) | This file ([Starting row and runtime card](#starting-row-and-runtime-card)) |
| Runtime card in the sidebar (provisional draft) | Settings and setup | Dropped by the owner, 2026-11-14; retired | None. Drawn on 2026-11-08 after owner testing. The owner dropped it on 2026-11-14 for the case it was parked for (an already set-up app whose runtime updates) and asked for the main-pane state instead (chat answer relayed by the coordinator) | The commit titled "Add provisional redraws without the starting row and with the runtime card in the sidebar" (base `6ed567f`); retired in the commit titled "Draw the runtime update in the main pane and retire the sidebar card draft". The old design is visible at `4ff7d83` | `harness-runtime/installing-sidebar` (retired; opens `harness-runtime/updating`) | [Starting row and runtime card](#starting-row-and-runtime-card) |
| Runtime update in the main pane | Settings and setup | Approved | The owner, 2026-11-15 (directly to the coordinating session, confirmed in this session), decision "Runtime update". Drawn on 2026-11-14 on the owner's decision (chat answer relayed by the coordinator): the runtime update of an already set-up app is a main-pane state, as the app does it | Drawn in the commit titled "Draw the runtime update in the main pane and retire the sidebar card draft"; approval recorded in the commit titled "Approve the provisional drafts of 2026-11-15" | `harness-runtime/updating` | [Starting row and runtime card](#starting-row-and-runtime-card), `v2/scripts/m04-proposal.js`, `v2/scripts/screens-m04-proposal.js` |
| Canonical task glyphs | All screens with task rows or status badges | Approved (owner decision), applied | The owner, 2026-11-14 (chat answer relayed by the coordinator): the task-row glyphs of `new-task/centered-ready` are canonical everywhere | The commit titled "Apply the canonical task glyphs" | `menu-bar/busy` (and the states drawn from it), `components/status-badge`, `components/sidebar-task-row` (guidelines), `foundations/colour`, the task screen states with a timed-out status | [Canonical task glyphs](#canonical-task-glyphs), `v2/scripts/screens-menu-bar.js`, `v2/scripts/components.js`, `v2/scripts/component-docs.js`, `v2/scripts/foundations.js`, `v2/scripts/m05-proposal.js` |
| Model picker states, the default tag and the Model field of the open harness picker | Start work | Approved | The owner, 2026-11-15: accepted all nine recommendations (chat answer relayed by the coordinator). `new-task/centered-model-default` approved the same day, directly to the coordinating session and confirmed in this session | Design `f8d7147`; approval recorded in the commit titled "Apply owner answers to the model picker states"; `new-task/centered-model-default` in the commit titled "Approve the provisional drafts of 2026-11-15" | `new-task/centered-model-loading`, `centered-model-unavailable`, `centered-model-not-installed`, `centered-model-truncated`, `centered-model-empty`; amended `new-task/centered-harness-open`; `new-task/centered-model-default` | [Model picker states](#model-picker-states), `v2/scripts/m04-proposal.js`, `v2/scripts/screens-m04-proposal.js`, `v2/styles/m04-proposal.css` |
| Loading states | All screens with a first load | Approved | The owner, 2026-11-08 (`sidebar/loading` in the redraw decision; the other 15 states and the shimmer primitive: "I see the design and I think all looks good. I approve", relayed by the coordinator) | `8f52ad3` (the primitive and specs), `28f5066` (the start work and task states, the sidebar approval and the retirement of `sidebar/history-loading`), `a4a2c82` (the other states); review fixes `abb416c` and `ba8c928` (the approved design); approval recorded in the commit titled "Approve the loading states" | `new-task/loading`, `sidebar/loading`, `task/loading`, `task/loading-pane`, `parallel-group/loading`, `needs-you/loading`, `menu-bar/loading`, `workflows/loading`, `workflow-editor/loading`, `workflow-run/loading`, `workflow-run/loading-parallel`, `resources/loading`, `statistics/loading`, `settings/loading-general`, `settings/loading-harnesses`, `settings/loading-mcp-approvals`, `components/skeleton-shimmer` | `v2/scripts/skeleton.js`, `v2/scripts/skeleton-specs.js`, `v2/styles/skeleton.css`, `v2/scripts/screens-loading-work.js`, `v2/scripts/screens-loading-more.js` |
| Orchestrator attention cue | Workflow run | Approved | The owner, 2026-12-08, after viewing the previews | Drawing `dbb933a`. Approval recorded in this commit | `workflow-run/orchestrator-attention`, `orchestrator-attention-minimum`, `orchestrator-attention-waiting` | [Orchestrator attention cue](#orchestrator-attention-cue), `v2/scripts/states-orchestrator-attention.js`, `v2/styles/orchestrator-attention.css` |
| Loading states with a known title | Task; Parallel group | Approved | The owner, 2026-12-17 ("Approve all five", relayed by the coordinator). Drawn on 2026-11-15 from the owner's answer of 2026-11-08 (row 1 of [Open design questions](#open-design-questions)) | Drawing `9709483`; approval recorded in the commit titled "Approve the known-title loading states" | `task/loading-known-title`, `task/loading-pane-known-title`, `parallel-group/loading-known-title`, `parallel-group/loading-known-title-minimum`, `parallel-group/loading-two-known-title`; `parallel-group/loading`, `parallel-group/loading-minimum` and `parallel-group/loading-two` retired | [Loading states with a known title](#loading-states-with-a-known-title), `v2/scripts/states-titled-loading.js` |
| Loading states with a known workflow name | Workflow editor; Workflow run | Approved | The owner, 2026-12-17 ("Yes", relayed by the coordinator), the answer to "should the workflow editor and run screens show the workflow's name while they load?", the owner check that the decision "Loading states with a known title" left open | Drawn and approved in the commit titled "Approve the known workflow name in the workflow loading states" | `workflow-editor/loading-known-title`, `workflow-editor/loading-known-title-minimum`, `workflow-run/loading-known-title`, `workflow-run/loading-parallel-known-title`, `workflow-run/loading-parallel-known-title-minimum`; the earlier five workflow loading states stay for a name not known yet | [Loading states with a known workflow name](#loading-states-with-a-known-workflow-name), `v2/scripts/states-titled-loading.js` |
| Settings over a runtime gate | Settings and setup | Approved | The owner, 2026-12-13 ("Go with your picks", relayed by the coordinator), with five answers: (a) the back item as drawn, (b) the rail treatment, (c) the contract-refused and capability-missing runtime row stays deferred, (d) the runtime Settings sidebars stay row-only, (e) no 1000 × 620 Settings drawing. Drawn on 2026-11-29 from the owner's instruction of the same day ("Yes, both") | Drawing `1b40c25`; approval recorded in the commit titled "Approve Settings over a runtime gate" | `settings/over-runtime-gate`, `settings/harnesses-over-runtime-gate`, `settings/over-runtime-gate-rail`; `harness-runtime/install-required-rail` | [settings-over-runtime-gate.md](settings-over-runtime-gate.md), `v2/scripts/states-settings-over-gate.js`, `v2/styles/settings-over-gate.css`, `tests/settings-over-gate.test.mjs` |
| Workflow name before first save | Workflow editor | Approved | The owner, 2026-11-17 | Proposal `533c579`; approval recorded in this commit | `workflow-editor/name-entry-empty`, `name-entry-focused`, `name-entry-named`, `name-entry-long`, and their `-minimum` states | [Design record](workflow-first-save-name.md), [states-workflow-naming.js](../../scripts/states-workflow-naming.js) |
| Repository picker | Start work | Approved | The owner, 2026-11-19: "Approve with middle" (relayed by the coordinator): the five states, chips as wide as their row, middle truncation, the path checked when the field is committed with Start held, and the empty-field status | Proposal `52dfa6d`; approval recorded in the commit titled "Approve the repository picker with middle truncation" | `new-task/centered-repository-empty`, `centered-repository-recents`, `centered-repository-hover`, `centered-repository-focus`, `centered-repository-invalid` | [Design record](repository-picker.md), `v2/scripts/m04-proposal.js`, `v2/scripts/screens-m04-proposal.js`, `v2/styles/m04-proposal.css` |
| Run questions (top bar, run pane, held orchestrator conversations, message locks) | Workflow run | Approved | The owner, 2026-11-20 (relayed by the coordinator; the owner viewed the drawings first). Answers: started line, no More actions menu, elapsed time in the sidebar row; run pane with a new toggle (the Mac cannot hide its run sidebar today; the owner chose "Add the toggle") and the Graph view drawn; Dismiss on every held state, one Needs you badge, `command_refused` drawn; all five message locks | Drawn in `eadd22d`; approved in the commit titled "Approve the workflow-run question states"; `orchestrator-steering-command-refused` approved after the owner viewed it, in the commit titled "Approve the refused orchestrator conversation state" | `workflow-run/topbar-no-more`, `parallel-run-pane`, `orchestrator-steering-stale`, `-expired`, `-dismissing`, `-dismissed`, `lanes-completed`, `lanes-cancelling`, `cancelled-node-locked`, `cancelled-orchestrator-locked`, `lanes-unsupported`, `parallel-run-pane-collapsed`, `graph-no-selection`, `orchestrator-steering-command-refused` approved; each with a `-minimum` twin. `orchestrator-steering-open`, `-waiting` and `-unknown` (approved 2026-11-15) amended with Dismiss. Retired: `topbar-started`, `topbar-counts`, `topbar-more-actions`, `topbar-more-actions-disabled` and their twins | [Run top bar](run-top-bar.md), [Run pane](parallel-run-pane.md), [Orchestrator conversation](orchestrator-steering-held.md), [Run message locks](run-message-locks.md), `v2/scripts/states-run-questions.js` |
| Workflow and capacity states | Workflows; Capacity and usage | Approved; `statistics/partial-accounting` amended 2026-11-23 (see [Partial Statistics cost](#partial-statistics-cost-2026-11-23)) | The owner, 2026-11-15 (decision "Workflow and capacity states", relayed by the coordinator): the 54 states drawn earlier the same day, with the answers to the fourteen questions recorded under [Owner decisions](#owner-decisions-2026-11-15). The owner then approved the six states drawn on those answers (2026-11-15), with one change: the builder options show every fallback's Effort, Turn limit and Caller approvals switch, and the primary builder's switch | Drawn in the commit titled "Draw provisional workflow and capacity gap states"; approved and amended in the commit titled "Apply the owner's answers on the workflow and capacity states"; the six approved, with full builder options, in the commit titled "Approve the remaining workflow and capacity states" | `workflow-editor/` `checking`, `invalid`, `validate-unavailable`, `name-required`, `missing-child`, `missing-child-paths`, `missing-child-replace`, `conflict`, `conflict-unreadable`, `save-failed`, `load-failed`, `agent-request`, `agent-starting`, `agent-working`, `agent-failed`, `agent-cancelled`, `agent-canvas-changed`, `more-actions`, `more-actions-unsaved`, `delete-confirm`, `delete-failed`, `generate-starting`, `generate-working`, `generate-ready`, `generate-failed`; `workflows/` `new-menu`, `generate`, `generate-refused`, `generate-uncertain`; `workflow-run/` `orchestrator-selected`, `orchestrator-steering-open`, `orchestrator-steering-unavailable`, `node-message-queued`, `node-message-refused`, `node-message-unavailable`, `messages-unsupported`, `revise-goal`, `goal-revised`, `revise-goal-unavailable`, `revise-goal-answered-elsewhere`, `revise-goal-failed`; `resources/` `not-enabled`, `unsupported`, `unavailable`, `unavailable-permission`, `empty`, `stale`, `over-capacity`; `statistics/` `empty`, `error`, `stale`, `partial-accounting`, `all-time` (retired 2026-11-21), `unsupported`. Also approved: `workflow-editor/delete-confirm-saved`, `discard-confirm`; `workflows/generate-builder-options`; `workflow-run/orchestrator-steering-waiting`, `orchestrator-steering-cancelling`, `workflow-run/orchestrator-steering-unknown` (all 60 states; `statistics/all-time` later retired) | [states-workflow-gaps.js](../scripts/states-workflow-gaps.js), [states-run-actions.js](../scripts/states-run-actions.js), [states-capacity-gaps.js](../scripts/states-capacity-gaps.js), [gap-workflow.css](../styles/gap-workflow.css), [gap-run-capacity.css](../styles/gap-run-capacity.css) |
| Minimum window (1000 × 620) | Needs you, Parallel group, Workflow run, Workflow editor, Menu bar | Approved; one of its states is retired (see [Retired designs](#retired-designs)) | The owner, 2026-11-08: "Yes, approve", the answer to "Approve the 11 minimum-window screens with my three fixes?", relayed by the coordinator. The three fixes: the canvas scrolls, as on Mac; the meta dot is keyboard-focusable and shows its text on focus; the wrapped label at 288 is accepted. Sizes decided earlier the same day ("Yes, take them") | `9fca1fb`, `70ba6ab`, `c15dae3`, `6428285`, `1279752` and `c147372` (the states, the sizing decisions, the orchestrator and loading states, review fixes, and the canvas and meta fixes, in the commit titled "Scroll the workflow canvas and make the top bar meta focusable at the minimum window"); approval recorded in the commit titled "Approve the minimum window states" | `workflow-editor/orchestrator-minimum`, `needs-you/loading-minimum`, `parallel-group/loading-minimum`, `workflow-run/loading-parallel-minimum`, `workflow-editor/loading-minimum`, `menu-bar/loading-minimum`, `needs-you/waiting-minimum`, `parallel-group/lanes-minimum`, `workflow-run/parallel-minimum`, `workflow-editor/node-selected-minimum`, `menu-bar/busy-minimum` (retired; opens `menu-bar/busy-approve-once-minimum`) | `v2/scripts/screens-minimum.js`, `v2/scripts/minimum-frame.js`, `v2/styles/minimum-frame.css`, `tests/minimum-frame.test.mjs` |
| Open design questions (five answers) | Task, Workflow run, Settings, Task store, Task contract blockers | Recorded | The owner, 2026-11-08: "Yes, all five", the answer to the coordinator's five recommendations, relayed by the coordinator | The commit titled "Record the owner's decisions on the open design questions" | `task/loading` (title note only); no state is added or changed | This file ([Open design questions](#open-design-questions)), [migration-coverage.md](../migration-coverage.md) |
| Task screen states (statuses, actions, top bar, changes, events, artifacts, layout) | Task | Approved | The owner, 2026-11-07, relayed by the coordinator | `17739e4` (proposal `3e85e26`, `a9c65fe`) | `task/running-stop` (`m05-proposal/state-running`), the other status, action, top bar, changes, events and layout routes, and the decision boards under `records/` (`m05-proposal/overview`, `retry-options`, `stop-options`, `adaptive-options`, `platform-options`). The contract-closure routes below were redrawn on 2026-11-28 against the contracts that landed in HarflowMCP 0.0.14 and approved on 2026-11-29 ([contract-closure approval](m05-contract-closure-approval-2026-11-29.md)); `task/continue-refused` keeps its approved refusal-only drawing | [m05-task-screen-approval.md](m05-task-screen-approval.md), [m05-task-screen-proposal.md](m05-task-screen-proposal.md), [m05-provisional-closure-2026-11-28.md](m05-provisional-closure-2026-11-28.md) |
| Task screen contract-closure states (cancel observation coverage, chain-stop markers, Artifacts) | Task | Approved | The owner, 2026-11-29: "approve with qualifier change", relayed by the coordinator; the question and the answer are quoted in the record | `5dfd53c` (the redraw and its three review rounds), plus the qualifier change applied in the change that records this approval | `task/cancelled-partial`, `cancelled-partial-complete`, `cancelled-partial-unknown`; `task/continue-refused-marker-stopped`, `-marker-unattributed`, `-marker-unknown`, `-marker-not-stopped`, `-marker-absent`; `task/artifacts-populated`, `-page-error`, `-empty`, `-loading`, `-error`, `-preparing`, `-unsupported`. The qualifier change writes every observed cancel-observation status as "status reads &lt;Status&gt;"; the Unknown row carries no status. The Artifacts pane reached from `task/status-unavailable` is not covered and stays provisional, with its catalog notice | [m05-contract-closure-approval-2026-11-29.md](m05-contract-closure-approval-2026-11-29.md), [m05-provisional-closure-2026-11-28.md](m05-provisional-closure-2026-11-28.md) |
| Parallel group lane decisions and undrawn lane and group states | Parallel group | Approved | The owner, 2026-11-12, directly in the coordinating session: “Approve all (Recommended)”, the answer to the question quoted in [the approval](parallel-group-proposal.md#owner-approval-of-2026-11-12) | The approved design is `2153ab1d963709d8fbe77cd0bfd678292202a863` (proposal `964607b`); approval recorded in the commit titled "Record parallel group lane approval" | `parallel-group/lanes-titled`, `lane-menu-open`, `prompt-shown`, `cancel-all-confirm`, `lanes-settled`, `lane-failed`, `lane-cancelled`, `lane-taken-over`, `lane-activity-unavailable`, `lane-history-boundary`, `lane-messages-queued`, `lane-message-delivering`, `lane-message-uncertain`, `lane-message-cancelled`, `group-empty`, `two-lanes`, `loading-two` and the 1000 × 620 versions `lanes-titled-minimum`, `lane-menu-open-minimum`, `prompt-shown-minimum`, `cancel-all-confirm-minimum`, `lanes-settled-minimum`, `lane-cancelled-minimum`, `lane-failed-minimum`, `group-empty-minimum` | [parallel-group-proposal.md](parallel-group-proposal.md) |
| Accepted deviations of 2026-11-14 | Settings and setup; Task; Parallel group | Recorded | The owner, 2026-11-14, chat answers relayed by the coordinator | The commit titled "Record accepted deviations of 2026-11-14" | `harness-runtime/listing`; `task/pending-incomplete`, `pending-*` detail states; `parallel-group/prompt-shown`, `lanes-settled`, `lane-messages-queued`, `lane-message-delivering`, `lane-message-uncertain`, `lane-message-cancelled` and their lane siblings. No state is added or changed | [Accepted deviations (2026-11-14)](#accepted-deviations-2026-11-14), [m04-proposal.md](m04-proposal.md), [pending-launch-discovery.md](pending-launch-discovery.md), [parallel-group-proposal.md](parallel-group-proposal.md) |

Copy-only amendment approved by the owner on 2026-11-10: continuation acceptance wording, refusal wording, and unchanged launch-unknown warning/action. No additional states or features were approved. See [M05 task screen approval](m05-task-screen-approval.md#copy-amendment--2026-11-10).

Copy-only amendment decided by the owner on 2026-11-15: `task/events-page-error` retries the same earlier page, so its action reads "Retry history read" instead of "Reload from newest", and its note says the same page is read again. See [M05 task screen approval](m05-task-screen-approval.md#copy-amendment--2026-11-15).

## Retired designs

The owner answered the five replacement questions on 2026-11-08. A retired design leaves navigation, the picker and the overview counts. Its route still opens and shows the replacement; the old design stays in Git history, at the commits below. Records live in `v2/scripts/supersessions.js` (`routeRedirects` and `retired`).

Pins use the route names at each commit: the old milestone routes (`m04-proposal/*`) at `17739e4`, and the current names at `bce377c`.

| Retired route | Opens | Basis | Old design visible at |
| --- | --- | --- | --- |
| `task/running` | `task/running-stop` | Q5, owner answer 2026-11-08 | `task/running` at `17739e4` and `bce377c` |
| `task/done` | `task/changes-single` | Q1, owner answer 2026-11-08. The approved Changes state shows the done screen with the pane open; `task/pane-split` is a layout state, not the done screen | `task/done` at `17739e4` and `bce377c` |
| `task/failed` | `task/failed-continue` | The approved row for the failed state replaces Retry with Continue in a new session. Previously applied as a hidden state with a note; now a redirect like the others | `task/failed` at `17739e4` and `bce377c` |
| `new-task/default` | `new-task/centered-empty` | Q2 owner answer 2026-11-08; target confirmed by the coordinator 2026-11-08 | `new-task/default` at `17739e4` and `bce377c` |
| `new-task/sidebar-collapsed` | `sidebar/centered-collapsed` | Q2, owner answer 2026-11-08; repointed on 2026-11-08 when `sidebar/collapsed` was retired for its centered redraw | `new-task/sidebar-collapsed` at `17739e4` and `bce377c` |
| `new-task/harness-menu` | `new-task/centered-harness-open` | Q2 and Q3, owner answers 2026-11-08; repointed on 2026-11-08 to the centered composer's harness picker open (item 5 of the owner decision below) | `new-task/harness-menu` at `17739e4` and `bce377c` |
| `new-task/composer-ready` | `new-task/centered-ready` | Q3, owner answer 2026-11-08. A centered drawing exists | `m04-proposal/composer-ready` at `17739e4`; `new-task/composer-ready` at `bce377c` |
| `new-task/composer-unknown` | `new-task/centered-unknown` | Q3, owner answer 2026-11-08. A centered drawing exists | `m04-proposal/composer-unknown` at `17739e4`; `new-task/composer-unknown` at `bce377c` |
| `new-task/options-open` | `new-task/centered-options` | Q3, owner answer 2026-11-08. A centered drawing exists | `m04-proposal/advanced` at `17739e4`; `new-task/options-open` at `bce377c` |
| `new-task/composer-loading` | `new-task/centered-loading` | Owner answer 2026-11-08: redraws accepted | `new-task/composer-loading` at `3f12d29` |
| `new-task/composer-unqualified` | `new-task/centered-unqualified` | Owner answer 2026-11-08: redraws accepted | `new-task/composer-unqualified` at `3f12d29` |
| `new-task/composer-invalid` | `new-task/centered-invalid` | Owner answer 2026-11-08: redraws accepted | `new-task/composer-invalid` at `3f12d29` |
| `new-task/composer-starting` | `new-task/centered-starting-plain` | Owner answer 2026-11-08: redraws accepted; repointed on 2026-11-09 when `new-task/centered-starting` was retired for its redraw | `new-task/composer-starting` at `3f12d29` |
| `new-task/centered-starting` | `new-task/centered-starting-plain` | Owner decision 2026-11-09: no status row under the composer while starting ([Starting row](#starting-row-and-runtime-card)) | `new-task/centered-starting` at `d82b59f` (mount `centered-starting`) |
| `new-task/composer-refused` | `new-task/centered-refused` | Owner answer 2026-11-08: redraws accepted | `new-task/composer-refused` at `3f12d29` |
| `new-task/options-closed` | `new-task/centered-options-closed` | Owner answer 2026-11-08: redraws accepted | `new-task/options-closed` at `3f12d29` (mount `advanced-closed`) |
| `sidebar/expanded` | `new-task/centered-empty` | Owner answer 2026-11-08: redraws accepted; owner item 1: the expanded shell and its centered redraw both drew the window of `new-task/centered-empty` | `sidebar/expanded` at `3f12d29` (mount `shell`) |
| `sidebar/centered-expanded` | `new-task/centered-empty` | Owner answer 2026-11-08: redraws accepted; accepted, then retired as a duplicate (owner item 1) | `sidebar/centered-expanded` at `3f12d29` (mount `centered-shell`) |
| `sidebar/collapsed` | `sidebar/centered-collapsed` | Owner answer 2026-11-08: redraws accepted | `sidebar/collapsed` at `3f12d29` (mount `shell-collapsed`) |
| `sidebar/minimum` | `sidebar/centered-minimum` | Owner answer 2026-11-08: redraws accepted | `sidebar/minimum` at `3f12d29` (mount `shell-narrow`) |
| `task/activity-observed` | `task/transcript-observed` | Owner answer 2026-11-08: redraws accepted | `task/activity-observed` at `3f12d29` (mount `observed`) |
| `task/activity-loading` | `task/transcript-loading` | Owner answer 2026-11-08: redraws accepted | `task/activity-loading` at `3f12d29` (mount `loading`) |
| `task/activity-partial` | `task/transcript-partial` | Owner answer 2026-11-08: redraws accepted | `task/activity-partial` at `3f12d29` (mount `partial`) |
| `task/activity-unavailable` | `task/transcript-unavailable` | Owner answer 2026-11-08: redraws accepted | `task/activity-unavailable` at `3f12d29` (mount `unavailable`) |
| `task/activity-integrity-failed` | `task/transcript-integrity-failed` | Owner answer 2026-11-08: redraws accepted | `task/activity-integrity-failed` at `3f12d29` (mount `integrity-failed`) |
| `task/activity-reconnecting` | `task/transcript-reconnecting` | Owner answer 2026-11-08: redraws accepted | `task/activity-reconnecting` at `3f12d29` (mount `reconnecting`) |
| `task/activity-capacity` | `task/transcript-capacity` | Owner answer 2026-11-08: redraws accepted | `task/activity-capacity` at `3f12d29` (mount `capacity`) |
| `task/activity-sources` | `task/transcript-sources` | Owner answer 2026-11-08: redraws accepted; owner item 3 | `task/activity-sources` at `3f12d29` (mount `events`) |
| `sidebar/history-loading` | `sidebar/loading` | Owner answer 2026-11-08 (option B): the first listing shows skeleton rows instead of text only. The earlier state said the initial listing has no fabricated work rows; the skeleton rows carry no work data | `sidebar/history-loading` at `854caae` (mount `history-loading`) |
| `harness-runtime/installing-sidebar` | `harness-runtime/updating` | Owner decision 2026-11-14: the runtime update of an already set-up app is a main-pane state, as the app does it, and the sidebar card draft is dropped ([Starting row and runtime card](#starting-row-and-runtime-card)). It opened a provisional state until the owner approved that state on 2026-11-15 | `harness-runtime/installing-sidebar` at `4ff7d83` (mount `runtime-installing-sidebar`) |
| `task/approval` | `task/approval-exact` | Owner decision 2026-11-15: each approval covers one exact action, so the card no longer offers Approve for this task ([Queued messages and approval states](#queued-messages-and-approval-states)) | `task/approval` at `9709483` |
| `menu-bar/busy` | `menu-bar/busy-approve-once` | Owner decision 2026-11-15: the request button reads Approve once ([Queued messages and approval states](#queued-messages-and-approval-states)) | `menu-bar/busy` at `9709483` |
| `menu-bar/busy-minimum` | `menu-bar/busy-approve-once-minimum` | Owner decision 2026-11-15: the request button reads Approve once ([Queued messages and approval states](#queued-messages-and-approval-states)) | `menu-bar/busy-minimum` at `9709483` |
| `workflow-run/topbar-started` | `workflow-run/orchestrator-attention` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-started` at `eadd22d` |
| `workflow-run/topbar-started-minimum` | `workflow-run/orchestrator-attention-minimum` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-started-minimum` at `eadd22d` |
| `workflow-run/topbar-counts` | `workflow-run/orchestrator-attention` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-counts` at `eadd22d` |
| `workflow-run/topbar-counts-minimum` | `workflow-run/orchestrator-attention-minimum` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-counts-minimum` at `eadd22d` |
| `workflow-run/topbar-more-actions` | `workflow-run/orchestrator-attention` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-more-actions` at `eadd22d` |
| `workflow-run/topbar-more-actions-minimum` | `workflow-run/orchestrator-attention-minimum` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-more-actions-minimum` at `eadd22d` |
| `workflow-run/topbar-more-actions-disabled` | `workflow-run/orchestrator-attention` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-more-actions-disabled` at `eadd22d` |
| `workflow-run/topbar-more-actions-disabled-minimum` | `workflow-run/orchestrator-attention-minimum` | Owner decision 2026-11-20: the run top bar reads the started line, has no More actions menu and the sidebar row shows the elapsed time ([Run top bar](run-top-bar.md)). It was a provisional drawing | `workflow-run/topbar-more-actions-disabled-minimum` at `eadd22d` |
| `statistics/all-time` | `statistics/overview` | Owner decision 2026-11-21: Statistics offers only 7 days and 30 days, with 30 days selected by default | `statistics/all-time` at `3101abe` |
| `app-states/setup` | `harness-runtime/install-required` | Owner decision 2026-11-23 (O2): first run keeps the implemented runtime pane ([Owner decisions of 2026-11-23](#owner-decisions-of-2026-11-23)) | `app-states/setup` at `be78fa4` |
| `app-states/engine-error` | `app-states/engine-call-failed` | Owner decision 2026-11-23 (engine and runtime approval, answer 7): the mock-era engine-not-running specimen is replaced by the engine call failed and contract refused states ([record](engine-and-runtime.md)) | `app-states/engine-error` at `344d56f` |
| `workflow-run/topbar-no-more` | `workflow-run/orchestrator-attention` | [Owner decision 2026-12-08](#orchestrator-attention-cue): the workflow run highlights the orchestrator when it needs attention | `workflow-run/topbar-no-more` at `dbb933a` |
| `workflow-run/topbar-no-more-minimum` | `workflow-run/orchestrator-attention-minimum` | [Owner decision 2026-12-08](#orchestrator-attention-cue): the minimum window uses the same attention cue | `workflow-run/topbar-no-more-minimum` at `dbb933a` |
| `workflow-run/orchestrator-steering-waiting` | `workflow-run/orchestrator-attention-waiting` | [Owner decision 2026-12-08](#orchestrator-attention-cue): the orchestrator waiting for a reply shows Needs you | `workflow-run/orchestrator-steering-waiting` at `dbb933a` |
| `parallel-group/loading` | `parallel-group/loading-known-title` | [Owner decision 2026-12-17](#loading-states-with-a-known-title): a parallel group opens by its name, so its loading screen shows the title | `parallel-group/loading` at `e2bfeba` |
| `parallel-group/loading-minimum` | `parallel-group/loading-known-title-minimum` | [Owner decision 2026-12-17](#loading-states-with-a-known-title): the same at 1000 × 620 | `parallel-group/loading-minimum` at `e2bfeba` |
| `parallel-group/loading-two` | `parallel-group/loading-two-known-title` | [Owner decision 2026-12-17](#loading-states-with-a-known-title): the same while the member count is unknown | `parallel-group/loading-two` at `e2bfeba` |

The three parallel group loading states retired on 2026-12-17 had no template of their own (each skeletonized a loaded lanes template, which stays); their skeleton specs stay, because the known-title redraws derive from them. The eight `workflow-run/topbar-*` templates retired on 2026-11-20 were deleted with their states: no renderer clones them. The templates that other states clone (`task/running`, `task/done`, `task/failed`, `new-task/default`, `new-task/sidebar-collapsed`, and since 2026-11-15 `task/approval` and `menu-bar/busy`, from which the approval states are derived) stay in the code. Deleted with their states: the `new-task/harness-menu` template; the `m04-proposal/*` templates and mounts of the retired composer and shell states, and the `m04-proposal/centered-starting` template and mount of the starting state retired on 2026-11-09, and the `m04-proposal/runtime-installing-sidebar` template and mount of the runtime card draft retired on 2026-11-14; the activity transcript wrapper templates, guides, mount and renderer (`d2b-proposal/*`); and the all-time derived template and guide. The transcript fixtures and builders stay, because the transcript routes use them.

### Owner answers of 2026-11-08

| Question | Answer |
| --- | --- |
| Q1: is `task/done` replaced by the Changes states? | Yes. Retired, see above |
| Q2: is the base New task screen replaced by the entry states? | Yes. `new-task/default` opens `new-task/centered-empty`; the collapsed variant opens `sidebar/collapsed` |
| Q3: composer states drawn only in the bottom layout | Redraw the six (loading, unqualified, invalid, starting, refused, task options closed) in the centered layout with the same content and copy. The redraws were provisional; the owner approved them on 2026-11-08 (see [Centered and transcript redraws](#centered-and-transcript-redraws)) |
| Q4: is the standalone Events pane replaced by the Events tab? | Replaced. `task/activity-sources` was resolved on 2026-11-08: it opens `task/transcript-sources` |
| Q5: is the base running Task screen replaced by the running state with Stop in the composer? | Yes. Retired, see above |

"Task options closed" in Q3 means `new-task/options-closed`.

<a id="open-design-questions"></a>

### Open design questions

On 2026-11-08 the owner answered "Yes, all five" to the coordinator's five recommendations (relayed by the coordinator). Records only: no drawing changed.

| # | Question | Decision |
| --- | --- | --- |
| 1 | Task title while loading | When the task's title is already known, for example from the sidebar, the screen shows it while the task loads. The question under Loading states is closed. `task/loading` still shimmers the title, for a task opened before its title is known. Drawn on 2026-11-15 and approved by the owner on 2026-12-17: see [Loading states with a known title](#loading-states-with-a-known-title) |
| 2 | Run messages and revising the goal (M09) | Accepted as kept capabilities, consistent with full parity including steering. The ledger row is Accepted (owner, 2026-11-08). G-RUN-ACTIONS stays a DESIGN gap because nothing is drawn yet |
| 3 | Worktree and scratch observation (M10) | Accepted as read-only observation, with no create or delete |
| 4 | Task store recovery actions (M11) | Deferred until the Rust store design (R01) settles |
| 5 | M05 contract blockers | The contracts landed in HarflowMCP 0.0.14: `task-cancel-cascade.v1`, `task-artifacts.v1` and `task-continuation-stop.v1`. The affected designs were redrawn against them on 2026-11-28, each coverage value, marker reading and Artifacts error outcome drawn as its own state on 2026-11-29, and were approved by the owner on 2026-11-29 ([contract-closure approval](m05-contract-closure-approval-2026-11-29.md)): `task/cancelled-partial`, `task/cancelled-partial-complete`, `task/cancelled-partial-unknown`, `task/artifacts-*` and the chain-stop marker routes `task/continue-refused-marker-*` beside the approved `task/continue-refused` ([closure record](m05-provisional-closure-2026-11-28.md)). The 2026-11-08 blocker is closed. Only the Artifacts pane reached from `task/status-unavailable` stays provisional |

Resolved (QA), 2026-11-08: `task/activity-sources` opens `task/transcript-sources`, the transcript state redrawn inside the task screen frame (owner item 3 in [Centered and transcript redraws](#centered-and-transcript-redraws)).

<a id="provisional-redraws-awaiting-owner-review"></a>

## Centered and transcript redraws

The owner decided on 2026-11-08, answering "Yes, accept all", relayed by the coordinator: all 17 redraws of the batch at `3f12d29` are accepted, with the coordinator's six recommendations.

| Item | Decision |
| --- | --- |
| 1 | `sidebar/expanded` is retired and opens `new-task/centered-empty`. `sidebar/centered-expanded` is identical, so it is accepted and then retired the same way |
| 2 | The four Events elements the approved Events tab omits (Copy record, the Recovered message disclosure, Record ordering and "independent of captured activity") are kept and approved on the eight `task/transcript-*` routes |
| 3 | `task/activity-sources` opens `task/transcript-sources`. This resolves the open question (QA) of the earlier Q4 answer |
| 4 | The `new-task/centered-invalid` task options popover over the greeting is accepted at the minimum frame |
| 5 | The open harness pill menu is drawn in the centered composer as the new state `new-task/centered-harness-open`, approved by extension |
| 6 | Sidebar loading: option B. `sidebar/loading` (skeleton rows) is approved and `sidebar/history-loading` is retired and opens it; see [Loading states](#loading-states) |

Sixteen redraws survive as approved states, and `sidebar/centered-expanded` is retired as a duplicate. Eighteen earlier states are retired (see [Retired designs](#retired-designs)): the 17 earlier states and the duplicate. `HFV2.pendingRedraw` (`v2/scripts/supersessions.js`) was empty when these were approved. Three parallel group loading title pairs (see [Loading states with a known title](#loading-states-with-a-known-title)) were pending until the owner approved their redraws on 2026-12-17; `HFV2.pendingRedraw` is empty again. The owner approved the three [orchestrator attention redraws](#orchestrator-attention-cue) on 2026-12-08. The exact-action approval and the two menu bar relabels were pending until the owner approved them on 2026-11-15 (see [Queued messages and approval states](#queued-messages-and-approval-states)). The starting state without its status row was pending until the owner approved it on 2026-11-09 (see [Starting row and runtime card](#starting-row-and-runtime-card)). Each of these redraws reuses the fixtures and copy of its earlier state; only the layout changes, and no in-app copy is invented. A pending redraw may also change copy when an owner decision requires it: `task/approval-exact` removed a button because of the exact-action decision of S03. The earlier states stay in Git history at `3f12d29`.

### The harness picker open

`new-task/centered-harness-open` is the centered composer's own harness pill picker, opened, with the fixtures of the closed centered states. Basis: item 5 of the owner decision above, relayed by the coordinator, and the coordinator's confirmation of 2026-11-08 of the content, option (a). The retired `new-task/harness-menu` list is not drawn and none of its content is used. The coordinator added one requirement: the unavailable harness must show its gated treatment with an explanation. The fixtures already hold the pieces, so the state selects "Unavailable harness" (model Default, qualification unqualified): Start is disabled and the status line reads "Choose a qualified harness and model.", the existing copy of the composer when the qualification is not ready. The open menu hid most of that line, so the same string is repeated verbatim as a hint directly under the Harness select inside the menu (referenced by `aria-describedby`); the closed status line stays. No other copy is added. The picker is a native `<details>` and `<summary>`, anchored by the existing picker placement; Escape does not close the picker, the same as the other centered pickers: it is left to the native control and there is no custom handler. The "Unavailable harness" option is disabled and stays selected, so the row itself carries the gated state. Reset restores the state as drawn, with the picker open. On 2026-11-15 the owner amended its Model field to the editable combo of the model picker states ([Model picker states](#model-picker-states), answer 2); the Harness select, its gated option and hint are unchanged.

### Redraws and the questions put to the owner

| Redraw | Earlier state | Basis | Question put to the owner |
| --- | --- | --- | --- |
| `new-task/centered-loading` | `new-task/composer-loading` | Q3, owner answer 2026-11-08: redraw the six composer states drawn only in the bottom layout, in the centered layout, with the same content and copy | Is the centered layout accepted for this state? |
| `new-task/centered-unqualified` | `new-task/composer-unqualified` | Q3 | Is the centered layout accepted for this state? |
| `new-task/centered-invalid` | `new-task/composer-invalid` | Q3 | Is the task options popover acceptable where the placement rule of `new-task/centered-options` puts it, including at the minimum frame, where the space is smaller? |
| `new-task/centered-starting-plain` | `new-task/composer-starting` | Q3. Accepted on 2026-11-08 as `new-task/centered-starting`, with the status row; replaced on 2026-11-09 by this state without the row ([Starting row](#starting-row-and-runtime-card)) | Answered: accepted without the status row (2026-11-09) |
| `new-task/centered-refused` | `new-task/composer-refused` | Q3 | Is the centered layout accepted for this state? |
| `new-task/centered-options-closed` | `new-task/options-closed` | Q3 | Is the centered layout accepted for this state? |
| `sidebar/centered-expanded` (retired) | `sidebar/expanded` | Q2, owner answer 2026-11-08, and the coordinator's confirmation of 2026-11-08 that the three shell states still draw the bottom composer | See the duplication note below |
| `sidebar/centered-collapsed` | `sidebar/collapsed` | Q2 and the same confirmation. `new-task/sidebar-collapsed` already redirects to `sidebar/collapsed`; on sign-off that redirect is repointed to this redraw | Is the centered layout accepted beside the collapsed rail? |
| `sidebar/centered-minimum` | `sidebar/minimum` | Q2 and the same confirmation | Does the centered layout fit the minimum window without clipping, as drawn? |
| `task/transcript-observed` | `task/activity-observed` | Q4, owner answer 2026-11-08: the Events side pane is replaced by the Events tab. None of the eight activity states has an approved equivalent, because the approved Events states draw different content | Is the transcript, drawn inside the task screen frame with the Events pane, accepted for this state? |
| `task/transcript-loading` | `task/activity-loading` | Q4 | The same. The loading placeholders are static |
| `task/transcript-partial` | `task/activity-partial` | Q4 | The same. Events adds the unsupported-record stub and the record ordering disclosure |
| `task/transcript-unavailable` | `task/activity-unavailable` | Q4 | The same |
| `task/transcript-integrity-failed` | `task/activity-integrity-failed` | Q4 | The same. The request text stays withheld |
| `task/transcript-reconnecting` | `task/activity-reconnecting` | Q4 | The same |
| `task/transcript-capacity` | `task/activity-capacity` | Q4 | The same |
| `task/transcript-sources` | `task/activity-sources` | Q4, and the owner's pending scope decision (QA) for this state. It holds the public stubs, the file order disclosure and a recovery source that `task/events-populated` lacks | The same, and whether `task/activity-sources` is redirected to `task/events-populated` instead |
| Events content the approved Events tab omits (all eight `task/transcript-*` routes) | The approved `task/events-*` states | `v2/docs/decisions/m05-task-screen-proposal.md:168`: Events holds the activity transcript content "as D2B has them", but the approved Events states omit four elements the activity states have: Copy normalized record, the Recovered message disclosure, Record ordering and the "independent of captured activity" qualifier. The redraws draw all four, with the earlier side pane sections verbatim and their own headings, inside the approved Events tab frame | Does Events keep the four elements, or do the approved Events states stand as drawn? |

**Events open.** Each transcript route has an Events-open state, reached by the right pane toggle in the top bar or by the deep link below. It is a state of the route, not a separate route: the owner reviews eight routes and each has an open state. The deep link `/events` follows the state and precedes the appearance; opening or closing Events by clicking does not change the address.

| Route | Closed | Events open |
| --- | --- | --- |
| `task/transcript-observed` | `#task/transcript-observed` | `#task/transcript-observed/events` |
| `task/transcript-loading` | `#task/transcript-loading` | `#task/transcript-loading/events` |
| `task/transcript-partial` | `#task/transcript-partial` | `#task/transcript-partial/events` |
| `task/transcript-unavailable` | `#task/transcript-unavailable` | `#task/transcript-unavailable/events` |
| `task/transcript-integrity-failed` | `#task/transcript-integrity-failed` | `#task/transcript-integrity-failed/events` |
| `task/transcript-reconnecting` | `#task/transcript-reconnecting` | `#task/transcript-reconnecting/events` |
| `task/transcript-capacity` | `#task/transcript-capacity` | `#task/transcript-capacity/events` |
| `task/transcript-sources` | `#task/transcript-sources` | `#task/transcript-sources/events` |

Append `/light`, `/dark` or `/system` for an appearance, for example `#task/transcript-observed/events/dark`. A view a state does not declare is dropped; it never opens the overview.

**Catalog limitations of the transcript redraws.** The top bar shows only the facts the earlier state has: title, meta, status and the Events toggle. It has no notices or continuity chips and no More menu, because the earlier state has none; at the minimum frame the meta drops, as it does on the approved top bar. The Changes and Artifacts tabs keep their approved chrome but are disabled, with no content and no new copy, because the earlier state has no changes or artifacts data and the task screen fixtures would invent it. The earlier request disclosure replaces the task screen's Original request disclosure (with its "Complete stored request" caption) in these routes only.

**Duplication, resolved.** `sidebar/centered-expanded` duplicated `new-task/centered-empty`: its fixture equals the centered empty draft apart from the route, and a headless browser comparison found the window markup and pixels identical in both appearances at 1280 × 800 and 1000 × 620. Item 1 retires it, together with `sidebar/expanded`.

On sign-off a pair moves into the retired designs table above: the earlier state, its templates and its guides are removed, and a redirect that already targeted the earlier state is repointed to the redraw (`new-task/sidebar-collapsed` and `new-task/harness-menu`).

The questions the redraws left open were answered by the items above: the `new-task/centered-invalid` popover (item 4), the open harness pill (item 5), `task/activity-sources` (item 3) and the four Events elements (item 2).

<a id="starting-row-and-runtime-card"></a>

## Starting row and runtime card

Drawn on 2026-11-08 on top of `6ed567f` after the owner tested the candidate app. Each is drawn by the existing entry renderer from the fixture of its source state; the approved states are unchanged byte for byte. **The starting row is approved (2026-11-09); the runtime card was dropped (2026-11-14) and its replacement, the main-pane update state, is approved (2026-11-15).** `new-task/centered-starting-plain` is approved and carries its own approval object (decision "Starting row"). `harness-runtime/updating` carries its own approval object (decision "Runtime update", the owner, 2026-11-15, directly to the coordinating session and confirmed in this session).

**Starting row.** The owner's words, relayed by the coordinator: the loading under the composer looks bad, and the spinner after sending a task should go. The catalog has no spinner; its `new-task/centered-starting` shows the text row "Starting task…" under the composer, which is the drawn equivalent, so removing that row is the reading drafted here. HarflowMac shows a `ProgressView` there (`NewSessionView.swift:329`) and would follow the same change when Mac implements an approved redraw; HarflowMac is not edited.

| Route | Earlier state | Change |
| --- | --- | --- |
| `new-task/centered-starting-plain` | `new-task/centered-starting` | No visible row under the composer. Start stays disabled and is named "Starting task" (as in Mac), so a task cannot be submitted twice. The existing text "Starting task…" stays in the single status element, visually hidden, so it is announced once. Refused, created and unknown outcomes bring the row back. The composer group is centered, so it moves up about 18 px on submit when the row goes; the space is not reserved, because the owner asked for the row to go. Focus moves to the document body after submit, as on the approved routes. |

**Approved by the owner on 2026-11-09,** in an explicit decision in chat, as drawn: no visible status row under the composer while starting; Start stays disabled and named "Starting task"; "Starting task…" is announced once to assistive technology, through the existing visually hidden single status element of the browser drawing; the centered composer group moves up about 18 px on submit with no space reserved; refused, created and unknown outcomes bring the row back; focus moves to the document body after submit, as on the approved routes. Approval covers the design direction; it does not establish native fidelity (HarflowMac still shows a `ProgressView` there until it implements this redraw). `new-task/centered-starting` is retired and opens `new-task/centered-starting-plain`, and `new-task/composer-starting`, which redirected to it, is repointed to the same state. The template and guide of the retired state are removed; the plain state draws from the fixture of `composer-starting`, as the retired one did. The drawing is unchanged by the approval. The approved design is at `d82b59f`; the approval is recorded in the commit titled "Approve the starting state without a status row".

**Runtime card in the sidebar (dropped 2026-11-14).** The owner's words, relayed by the coordinator on 2026-11-08: the runtime preparation card moves into the sidebar, under Statistics and directly above Running, with the Harflow title and the collapse button unobstructed. A later owner message narrowed the scope: Mac implements first run to match the approved `harness-runtime/installing` and the setup checklist `app-states/setup` (retired on 2026-11-23, see [Owner decisions of 2026-11-23](#owner-decisions-of-2026-11-23)), with no sidebar card in the not-ready state; the placement was parked for the already-set-up, runtime-updating case. The draft, `harness-runtime/installing-sidebar`, drew the card ("Installing runtime", "Preparing and verifying the required runtime…", one status "Installation in progress", no buttons) inside the sidebar scroll, with a disabled first-run sidebar and a locked composer. On 2026-11-14 the owner decided the parked case differently: the runtime update of an already set-up app is a main-pane state, as the app does it, and the sidebar card draft is dropped (chat answer relayed by the coordinator). The draft is retired and its route opens `harness-runtime/updating` (see [Retired designs](#retired-designs); the old design is visible at `4ff7d83`, mount `runtime-installing-sidebar`). Its open owner questions (placement, the collapsed rail, the draft's copy, the setup checklist and View log, the loading status capsule) were questions of the card and are closed with it. The first-run not-ready state (`harness-runtime/installing`) stays as approved; the setup checklist `app-states/setup` was retired on 2026-11-23.

**Runtime update in the main pane.** `harness-runtime/updating` is approved (the owner, 2026-11-15, decision "Runtime update"; before that it was provisional). The approval covers the drawing as described here; the owed failed-update state stays undrawn. HarflowMac `e4635dc` does this (`docs/migration-receipts/M05.md:695-698`): the `updating` runtime state reuses the installing body, with the title "Updating runtime" and the status "Update in progress", no spinner and no buttons, as installing. Drawn from the entry renderer (`m04-proposal.js`, mount `runtime-updating`), so every approved state is unchanged.

| Route | Draws |
| --- | --- |
| `harness-runtime/updating` | The approved centered shell of `new-task/centered-empty`: the sidebar populated and usable (navigation enabled, Running and Recent work rows, Collapse works), as in an app that is already set up. The main pane shows the gate of `harness-runtime/installing` in the same box: the top bar "Harflow · Runtime setup", the title "Updating runtime", the body "Preparing and verifying the required runtime…", one status "Update in progress", no spinner, no buttons. There is no composer in the main pane, as in the approved installing state. Fixture controls: Updating and Runtime ready; Runtime ready shows the centered composer again |

The status "Update in progress" and the title are Mac's; the body is the approved installing body. Choices made: a fresh mount (`runtime-updating`) rather than a repurposed card mount, because the card mount's branches (the disabled first-run sidebar, the locked composer, the collapse lock) were exclusive to the retired draft and are removed with it; the gate markup is a shared function used by the approved installing state and by this state, so the two stay the same box. Owed, not drawn: the failed update. Mac's `updateFailed` reads "The installed runtime was kept. Review the failure and retry when ready." (`M05.md:696-698`); no state shows it. Owner checks: that the New task item stays selected in the sidebar while the main pane shows the gate (it is the template's selection), and that Collapse stays usable during an update.

<a id="canonical-task-glyphs"></a>

## Canonical task glyphs

**Decision.** The owner decided on 2026-11-14 (chat answer relayed by the coordinator) that the task-row glyphs drawn in `new-task/centered-ready` are canonical everywhere, and that a design screen drawing them differently is wrong. HarflowMac draws exactly this set at `4a05fa9`. The glyphs are plain coloured glyphs with no filled circle behind them.

| Status | Glyph | Colour |
| --- | --- | --- |
| Done | check (`hd-i-check`) | success |
| Failed | x (`hd-i-x`) | danger |
| Cancelled | filled rounded square (`hd-i-stop`) | tertiary text |
| Needs you | hand (`hd-i-hand`) | attention |
| Running | spinner (`hd-glyph--running`) | accent |
| Finished workflow run | workflow (`hd-i-workflow`) | success |
| Running parallel group | parallel (`hd-i-parallel`) | accent |

**Applied on 2026-11-15.** Two drawings and one guideline conflicted with the set and are corrected; the approval of each state is unchanged, since the change applies the owner's decision:

- `menu-bar/busy` drew a running workflow run as the workflow glyph in accent colour. Running is the spinner, so the row now draws `hd-glyph--running` (label "Workflow run, running"). The states drawn from `menu-bar/busy` follow it.
- "Timed out" was drawn with a clock: a warning-coloured clock badge in `components/status-badge`, and a clock in the badge and sidebar glyph of the task screen's timed-out state (`m05-proposal.js`). Timed out is a failure, and the app draws it as one, so it is now the failed x in danger colour. The StatusBadge guidelines say so, and the colour roles in `foundations/colour` move Timed out from `--warning` to `--danger`.
- The SidebarTaskRow guidelines (`components/sidebar-task-row`) told workflow runs and parallel groups to tint their own icon by status, which gives the accent workflow glyph just removed. They now use the task status glyphs, with two kind glyphs: a running parallel group (parallel icon, accent) and a finished workflow run (workflow icon, success). Their row for a finished parallel group points at the open question below.

The template digests that pin approved drawings record `components/status-badge`, `menu-bar/busy` and `foundations/colour` as changed on purpose, pinned at their new digests, and the task screen digest is updated; reverting only the timed-out strings restores its previous value.

Not changed: the menu bar labels the running workflow row "Workflow run, running", where the app speaks "Running". That is a label, not a glyph, and is outside this decision.

**Outside the canonical set.** The set does not cover these, so they stay as drawn and are not corrections of it:

- Queued or pending: the dashed circle (`hd-glyph--queued`), and the neutral clock of the Pending badge in `components/status-badge`.
- Paused: `hd-i-pause`.
- Owner lost, not verified and status unavailable: `hd-i-alert`.
- Harness states in Settings (`screens-settings.js`).
- The clock in the task screen's neutral notices and in the Pending launches navigation item: these are not task statuses.

**Open question for the owner.** A finished parallel group is drawn as the parallel glyph in success colour (`components/sidebar-task-row`, in `components.js`; no screen sidebar draws one); the app shows the group's backend dots instead. Which should the design and the app use?

<a id="model-picker-states"></a>
<a id="model-picker-states-provisional"></a>

## Model picker states

Drawn on 2026-11-15 at the coordinator's request. **Approved by the owner on 2026-11-15**: the owner accepted all nine recommendations, listed under Owner answers below (chat answer in the coordinating session, relayed by the coordinator). The design is the commit titled "Add provisional model picker state drafts" (`f8d7147`); the approval, the amendment of `new-task/centered-harness-open`, the default tag and the Cursor terminology are recorded in the commit titled "Apply owner answers to the model picker states". The five states carry `status: 'approved'` and the approval "Model picker" of 2026-11-15. They are drawn by the entry renderer (`m04-proposal.js`) from the fixture of the approved `new-task/centered-ready`, with the harness picker of `new-task/centered-harness-open` open.

**Sources.** The engine fact is `harflow-ctl backend-models --backend NAME --json`, capability `backend-models.v1` (HarflowMCP `5f2ce12b858a670b01f32f64520404c0a1ec5cef`, `docs/contracts.md`, "Backend model listing", and the `contracts/v1/ctl-backend-models-*.json` fixtures). A result has `state` (`available`, `not_installed`, `unsupported`, `unavailable`), a `reason` for `unavailable` (`timeout`, `exit_nonzero`, `auth_required`, `unparseable`, `source_missing`, `output_ceiling`, `spawn_failed`), `truncated`, `dropped_count`, `advisory: true`, `scope: "user"` and `models` rows of `id`, `label`, `default` and `effort_levels`, in the engine's order. The listing is advisory: a harness may accept a model it does not list. App behaviour is HarflowMac `1fff32487818868e997742e6d3502f4857ec3c84`, `macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/NewSession/` (`Component/ModelCombo.swift`, `NewSessionVM.swift`, `NewSessionView.swift`). Owner decisions of 2026-11-13 on the listing: free text only when the engine lacks the capability, agent callers refused, bounded CLI runs allowed.

**What the states keep from the app.** The Model field is an editable combo, as `ModelCombo` is: a text field that takes any model id, with the placeholder "Default", and a menu button labelled "Suggested models" whose list starts with "Default" followed by the harness's models. The button is disabled while only "Default" is offered (`choices.count < 2`). The field accepts free text in every state, including while the listing loads, and the listing never blocks Start by itself. A loading or degraded harness list blocks Start only for a non-default model, effort or turn limit, with the approved string "Harness options can't be checked until the harness list is available." (Fixture control "Harness list loading".) Whether a harness takes a model at all is the harness list's model control, not the listing: a harness whose control says it takes none (Mistral Vibe in the fixture) has no listing read, keeps the field and, while the harness list is ready, shows the approved string "Model selection isn't available for this harness."; a model typed there gives the app's "This harness does not accept a model option. Choose Default explicitly." (Pick Mistral Vibe in the Harness select.) A model chosen for one harness and kept after switching to another gives the app's "Review and select the model for this harness." until a model is chosen for the new harness or the field is cleared. A harness that is not installed is marked " — not installed" in the Harness select and shows the app's note "{harness} wasn't found on your PATH — starting this harness may fail.", as the app does. Effort follows the app and is not drawn here: `effort_levels: null` keeps the harness's levels, `[]` hides the effort control.

**What the states add.** The app today turns every listing that is not `available` into an empty list without saying why (`ModelCatalogRepository`). They give one note under the Model field for each listing state, so implementing them needs the listing state and reason to reach the New task screen. The listing state `unsupported` (the engine has no source for that harness) is not the harness taking no model: it shows "Suggested models aren't available for this harness. You can still type a model name." and does not block a typed model. Any other state, including one the design does not know, shows "Suggested models aren't available. You can still type a model name."

| Route | Draws | Note under the Model field |
| --- | --- | --- |
| `new-task/centered-model-loading` | Claude Code; the listing in flight; suggestions button disabled; Start enabled with Default ("Ready to start · Default"). Fixture control "Listing finished" shows Fable, Opus and Sonnet | "Loading suggested models… You can still type a model name." |
| `new-task/centered-model-unavailable` | Codex, `reason: source_missing`; suggestions button disabled; a "Try again" button under the note reads the listing again; Start enabled with Default. Fixture controls switch to each reason, with a harness whose source can fail that way (Codex for `source_missing`, Cursor for `auth_required`, Opencode for the others; the contract fixtures of `exit_nonzero` and `unparseable` are Antigravity's, which these states draw as not installed) | "Suggested models aren't available. Codex's model cache wasn't found. You can still type a model name." |
| `new-task/centered-model-not-installed` | Antigravity, marked "Antigravity — not installed" in the Harness select; suggestions button disabled; Start disabled with the existing status "Choose a qualified harness and model." | "Antigravity wasn't found on your PATH — starting this harness may fail." (the app's string) |
| `new-task/centered-model-truncated` | Opencode with 400 rows (`truncated: true`); the suggestions open, "Default" checked; Start enabled with Default. Fixture controls "Dropped rows: 0" and "Dropped rows: 3" | "Showing the first 400 models Opencode listed. You can type a model name that isn't shown." |
| `new-task/centered-model-empty` | Codex, `available` with no rows; only "Default" is offered, so the suggestions button is disabled; Start enabled with Default | "Codex lists no models. You can still type a model name." |

**Every new string (approved with the states, 2026-11-15).**

- Loading: "Loading suggested models… You can still type a model name."
- Unavailable: "Suggested models aren't available." then the reason sentence, then "You can still type a model name." Any harness can report any reason, so each reason sentence is a template; `{Harness}` is the harness's display name. Reason sentences: `source_missing` depends on the listing's `source`: `harness_cache` "{Harness}'s model cache wasn't found."; `config_aliases` "{Harness}'s model configuration wasn't found."; any other source (`cli_output`, `documented_aliases` or `null`) "{Harness}'s model list wasn't found."; `timeout` "{Harness} took too long to list its models."; `exit_nonzero` "{Harness} stopped with an error while listing its models."; `auth_required` "{Harness} needs you to sign in before it can list models."; `unparseable` "{Harness}'s model list couldn't be read."; `output_ceiling` "{Harness}'s model list was too long to read."; `spawn_failed` "{Harness} couldn't be started to list its models.". An unknown reason drops the reason sentence. The `source` values are the contract's (HarflowMCP `5f2ce12`, `docs/contracts.md`, "Backend model listing"). The drawn states and fixture controls fill the templates with concrete harnesses: Codex for `source_missing` with `harness_cache` ("Codex's model cache wasn't found."), Cursor for `auth_required`, Opencode for the others.
- Unavailable action: "Try again".
- Truncated: "Showing the first {count} models {Harness} listed. You can type a model name that isn't shown." `{count}` is the number of rows returned, which can be under 400 when the byte limit applied.
- Dropped rows (`dropped_count` counts invalid and repeated rows), appended to the truncated note or shown alone: "{n} entries were invalid or repeated and were left out." (one: "1 entry was invalid or repeated and was left out.").
- Listing state `unsupported`: "Suggested models aren't available for this harness. You can still type a model name."
- Unknown listing state: "Suggested models aren't available. You can still type a model name." It also covers a listing that can't be read at all: the engine lacks the `backend-models.v1` capability, the request is refused, the transport fails, or there is no runtime yet.
- Empty: "{Harness} lists no models. You can still type a model name."
- Default tag: "default", after the label of a suggestion whose row has `default: true` (owner answer 5; the route that draws it is `new-task/centered-model-default`, approved on 2026-11-15).

Kept verbatim from the app: "Default" (placeholder and first suggestion), "Suggested models" (button label), " — not installed", "{harness} wasn't found on your PATH — starting this harness may fail." (the app interpolates the backend id, `antigravity`; the owner decided on 2026-11-15 that it names the harness by its display name, as drawn), "Model selection isn't available for this harness.", "Harness options can't be checked until the harness list is available.", "This harness does not accept a model option. Choose Default explicitly.", "Review and select the model for this harness.". Existing catalog copy: "Choose a qualified harness and model." and "Ready to start · {model}".

**Choices made.** The suggestions are drawn as a floating list beside the open harness picker, sized to the space left in the frame: the app's suggestions are a native menu, which the window does not clip, so this is a browser approximation. Each state keeps the open harness picker of `new-task/centered-harness-open`; its Harness select lists the harnesses of the contract (Claude Code, Codex, Opencode, Mistral Vibe, Antigravity, Cursor) instead of the approved fixture's list, and switching harness reads that harness's fixture listing. Codex states clear the fixture's turn limit of 12, because Codex takes none. In these states both an empty turn limit and the fixture's 12 count as default; the app counts only an empty turn limit as default, so a 12 the user typed there would block Start while the harness list loads. The rows are the contract fixtures' (`ctl-backend-models-available-claude.json`, `-codex.json`, and the first six of `-opencode.json`), so the menu shows the label and writes the id into the field; the Opencode rows after the sixth, up to 400, are illustrative. Cursor's rows are `-cursor.json`'s, with `auto` marked `default: true`. Picking Cursor in the Harness select of any model state now lists those rows with the tag; before the owner answers it showed the `auth_required` unavailable note, which the fixture control "Reason: auth_required" still reaches. Escape, a click outside the Model field and picking a suggestion close the open suggestions; Escape returns focus to their button and picking returns it to the field. The app's "Use default model" button under the field is not drawn: the owner removed it on 2026-11-15, since "Default" at the top of the suggestions does that job and clearing the field gives Default too. Where the compose area would clip the list beside the picker (the 1000 × 620 frame), it drops below the Model field instead and scrolls; the first drawing of `f8d7147` let it run past the compose area there, corrected with the owner answers. Checked in both appearances at 1280 × 800 and 1000 × 620: the open picker, the note and the suggestions stay inside the frame.

**Owner answers (2026-11-15).**

1. The five states are approved as drawn.
2. `new-task/centered-harness-open` is amended: its Model field is the editable combo of these states, not a plain select (an owner-approved amendment of 2026-11-15; the rest of the state is unchanged). The gated "Unavailable harness" stays selected; no listing is read for a harness that is not available, so the field is empty with the placeholder "Default", only "Default" is offered (the suggestions button is disabled) and no note shows. Picking another harness in that state reads its fixture listing. Its approval reads "Approved by the owner on 2026-11-15 · Centered composer · Model field".
3. "Try again" stays in the unavailable state.
4. No standing advisory note is added; "You can still type a model name." carries it.
5. A suggestion the harness reports as its default (`default: true`) carries a small neutral "default" tag after its label. Only Cursor (`auto`) and Mistral Vibe (its configured model) mark a default in the contract fixtures; Opencode, Claude Code and Codex rows carry `default: null`, so the tag is not drawn in the truncated Opencode state. It is drawn in the new state `new-task/centered-model-default` (Cursor, suggestions open, "Auto" tagged) and appears whenever Cursor is picked in any model state. The owner approved that route's composition on 2026-11-15, directly to the coordinating session and confirmed in this session, with the decision "Model picker"; the tag itself was the owner's decision of the same record.
6. The harness is named "Cursor"; it is added to `docs/terminology.md` and `v2/docs/terminology.md`.
7. The listing state `unsupported` has no route; it is defined by its copy alone.
8. A harness that is not installed is named by its display name: "Antigravity wasn't found on your PATH — starting this harness may fail." The app currently names the backend id and must change.
9. No "Use default model" button is drawn. "Default" at the top of the suggestions does that job. This is a deliberate removal for the app.

**What the app must change to match** (HarflowMac `1fff32487818868e997742e6d3502f4857ec3c84`, `macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/NewSession/` and its model catalog repository):

- Keep each listing's `state`, `reason`, `truncated` and `dropped_count`, and each row's `default`, through to New task; `ModelCatalogRepository` today turns every listing that is not `available` into an empty list, and its `ModelOption` has no `default` field.
- Show one note under the Model field per listing state, with the copy above: loading, unavailable with the reason sentence, not installed, truncated (with dropped rows appended), dropped rows alone, empty, `unsupported` and unknown state.
- Add "Try again" under the unavailable note; it reads the listing again.
- Tag a suggestion whose row has `default: true` with a small "default" tag after its label.
- Name a harness that is not installed by the name the Harness select shows for it (`BackendStyle.displayName`, which capitalises the id: "Antigravity") in the New task not-found note, not by its backend id. The design's fixture names ("Claude Code", "Mistral Vibe") are catalog fixtures and do not ask the app to change its names. The sidebar empty state's own not-found note (`SidebarVM+EmptyState.swift`, "{id} wasn't found on your PATH — install its CLI to run {id} tasks.") is a different string on another screen and is not covered by this answer.
- Remove the "Use default model" button under the Model field (deliberate removal); "Default" first in the suggestions and an empty field keep the harness default.
- No change for "Cursor": the app already shows the `cursor` backend as "Cursor" (`BackendStyle.displayName`; `SetupClient.swift`).
- No standing advisory note and no separate state for the listing state `unsupported`.

<a id="queued-messages-and-approval-states-provisional"></a>

## Queued messages and approval states

Drawn on 2026-11-08 at the coordinator's request, on top of `fec5719`. **Approved by the owner on 2026-11-15** (see below). Before that, every state carried `status: 'provisional'` and the note "Provisional · not approved", with the suffix "· contract gap open" where the contract has a gap. Covers the open ledger rows G-QUEUE (M06), G-APPROVAL-STATES and G-APPROVAL-WORDING (M07). M05 items 1 to 3 are not drawn.

**Owner answers applied 2026-11-14.** The owner answered the questions this record put (chat answers relayed by the coordinator): Send now is a separate composer control; "Approve once" everywhere a harness permission is approved, including the menu bar, with no "Approve for this task"; the drafts bind to messaging.v1 only. The owner asked for the missing undeliverable state to be drawn and for the placeholder wording to be replaced by real copy. This revision applies those answers: one state added (`workflow-run/lane-message-undeliverable`, with its 1000 × 620 version), the menu bar relabel drawn as two pending pairs (`menu-bar/busy-approve-once` and its 1000 × 620 version), and every line that was neutral wording now has a Mac source or is marked "Proposed copy". The approved states were unchanged byte for byte.

**Approved 2026-11-15.** The owner approved every state of this record, directly to the coordinating session and confirmed in this session (decision "Queued messages and approval states"): the eight `task/message-*` states, the six `task/approval-*` states, the four `needs-you/*` states, the four `menu-bar/*` states including the minimum window version, and `workflow-run/lane-message-undeliverable` with its 1000 × 620 version. Each now carries `status: 'approved'` and its own approval object; the approval line reads "Approved by the owner on 2026-11-15 · Queued messages and approval states". **The approval does not close any contract gap:** the states that carried "contract gap open" (`task/message-send-now-refused`, `message-uncertain`, `message-unsupported`, `message-queued-settled`, `task/approval-answered-elsewhere`, `needs-you/answered-elsewhere`, `menu-bar/answered-elsewhere`) keep it in their guide, and the gaps below stay open. The wording marked "Proposed copy" is approved with the states as drawn. Three redraws replace approved drawings and their routes are retired on the owner's decision: `task/approval` by `task/approval-exact`, which removes "Approve for this task"; `menu-bar/busy` by `menu-bar/busy-approve-once`; and `menu-bar/busy-minimum` by `menu-bar/busy-approve-once-minimum`. Each old route opens its replacement ([Retired designs](#retired-designs)); the old designs are visible at `9709483`. The templates `task/approval` and `menu-bar/busy` stay, because the approval states are derived from them. `menu-bar/loading` and `menu-bar/loading-minimum` now mirror `menu-bar/busy-approve-once`; their request cards are placeholders, so the label Approve or Approve once is not shown and the loading drawings are visually unchanged.

**Sources.** Meaning comes only from the contract, read in place at HarflowMCP `0936746`: `docs/contracts.md` (queued messaging, lines 1667 to 1720; approval ledgers and typed refusals, line 258), `docs/harness-permissions.md` (lines 605 and 702 to 717) and `contracts/v1` (fixtures and `mcp-v1/tools.json`). Copy comes from the contract, from the approved v2 copy, or from HarflowMac (read with `git show`; behavioural evidence for parity): first at `3fdf0e8`, and since 2026-11-14 re-read at `e4635dc`, whose paths and line numbers the table below gives. Nothing is copied from `archive/v1`. Where HarflowMac has no line, the copy is written for the product from the contract meaning and the glossary and marked "Proposed copy" in its source column, for the owner to approve with the states.

### Queued messages

Eight states draw the task screen frame (`task/running-stop` or `task/failed-continue`) with queued-message bubbles added to the transcript and, where stated, a change to the composer. The composer of the approved states is untouched. The bubbles follow the Mac bubble: captioned, pinned ones below the live activity, settled ones above it. The ninth, `workflow-run/lane-message-undeliverable`, draws a lane of a workflow run that has ended (the last row).

| Route | Base | Shows | Source |
| --- | --- | --- | --- |
| `task/message-queued` | `task/running-stop` | Two pinned bubbles captioned Queued, each with Cancel. The composer adds Send now beside Send. Cancel removes the bubble, shows "Queued message cancelled." and moves focus to that line | `contracts.md:1679-1681` (a queued send never folds into the live turn), `:1707` (statuses), `:1713` (cancel only while queued); `tools.json` `send_message`, `cancel_queued_message` |
| `task/message-delivering` | same | One bubble still captioned Queued, no Cancel, with "Delivery is in progress." | `contracts.md:1708-1713` (`reserved` maps to `delivering`; claims are atomic) |
| `task/message-delivered` | same | No bubble, the line "Message delivered." | `contracts.md:1709-1710` (delivered means handed to an issued process, not successful execution; delivered records keep metadata only); `ctl-workflow-messages.json`, sequence 2, `delivery_task_id` |
| `task/message-cancelled` | same | One bubble left, the line "Queued message cancelled." | `contracts.md:1707`, `:1710` (cancelled records keep metadata only) |
| `task/message-send-now-refused` | same | The bubble stays queued with the refusal under it and Cancel stays | `ctl-messaging-queued.json` (`interrupt_unsupported`, status `queued`), `contracts.md:1692-1695`, `send_message`: "preserving the message for later" |
| `task/message-uncertain` | same | A bubble captioned Delivery uncertain with a reason, above the live activity, no Cancel, not requeued | `contracts.md:1709-1712` (uncertain delivery never requeues; uncertain consumption stays `delivering` with a reason) |
| `task/message-unsupported` | `task/running-stop` | Send now removed; input locked: no placeholder, no hint. The disabled Send button stays | `contracts.md:1669-1671` (consumers must require `messaging.v1`); Mac `CtlClient.swift:217-218` requires it too |
| `task/message-queued-settled` | `task/failed-continue` | Queued bubbles with Cancel beside the one Continue in a new session; the composer is the approved one, with no Send now | `contracts.md:1697-1702` (`target_settled`, `target_status`; the message waits for `resume_task` or `continue_task`), `:1680-1681` (automatic continuation never consumes it) |
| `workflow-run/lane-message-undeliverable`, `workflow-run/lane-message-undeliverable-minimum` (1000 × 620) | `workflow-run/parallel` | A cancelled run as lanes. The lane that was running ends cancelled and holds one bubble captioned Undeliverable with the engine's reason, no Cancel, not requeued. The run badge reads Cancelled, Pause and Cancel run are gone, the run is a Recent work row, the never-started node has no lane and both lane composers are locked | `contracts.md:1683-1685` (completed or cancelled non-builder workflows mark waiting messages `undeliverable` with a reason; failed runs keep them for recovery), `:1697-1702` (the same fields on a node message when the owning run is cancelled); Mac caption `WorkMessageQueue.swift:50`, reason as the bubble note (`:55-58`) |

Choices made while drawing:

- **One vocabulary. Decided (owner, 2026-11-14): messaging.v1 only.** The drafts bind only to messaging.v1 (queued, delivering, delivered, undeliverable, cancelled). `conversation_delivery_v1` (`contracts.md:2446-2447`: queued, claimed, consumed, unknown, cancelled) is not used, and no `ctl-conversation-*` fixture is cited.
- **Undeliverable is drawn on a lane of a finished workflow run.** The contract marks a waiting message `undeliverable` when its owning workflow run is completed or cancelled (`contracts.md:1683-1685`). A standalone task never reaches it, because its queued messages wait for `resume_task` or `continue_task` (`:1679-1683`, `:1697-1700`), and a standalone parallel group is not a workflow run, so neither the task screen nor `parallel-group/*` can show it. The surface is the workflow run's lane view (`workflow-run/parallel`, a different screen from Parallel group), which shows each node task as a lane. The state is derived from the approved `workflow-run/parallel` template and draws the run as cancelled with existing patterns only: the neutral badge pattern of the parallel group top bar, the cancelled glyph and end row of the lane, and the locked composer of `parallel-group/lane-taken-over`. The bubble is the lane bubble of the approved lane states (captioned, no Cancel, not pinned, above nothing live); its caption is Mac's "Undeliverable" and its note is the engine-supplied reason, as Mac projects it (`WorkMessageQueue.swift:50, :55-58`). The reason in the fixture is Mac's own example ("The workflow ended before this message could be delivered.", `WorkMessageQueue.swift:168`, preview data) and the message text is fixture content. The send-time notice "Undeliverable — {reason}" (`WorkMessageOutcome.swift:13`) is the same reason shown once after a send; this state shows the reason once, as the bubble note, and does not repeat it as an outcome line. A failed run keeps its queued messages for recovery (`:1683-1685`), so the state is not drawn for it.
- **Delivered and cancelled.** The contract keeps metadata only for both, so no message text is drawn for them.
- **Send now. Decided (owner, 2026-11-14): a separate composer control.** The approved composer has one Send button and a hint that already mentions Send now (`m05-proposal.js` composer). The drafts draw a separate Send now button beside Send, as the Mac composer has. The approved composer is not changed here; on approval of the drafts it needs the same button.

### Approval states

Each approval state starts from a base template and replaces exactly one block: the row of decision buttons (`task/approval-exact`), the label of one button (`menu-bar/busy-approve-once`), or one approval card (the others, derived in `v2/scripts/screens-approval-states.js`). The head and body of the card stay as approved, the card takes the approved settled style (`hd-approval--settled`), and a result block replaces the buttons. Counts, badges and waiting times outside the card are those of the approved state.

| Route | Base | Shows | Source |
| --- | --- | --- | --- |
| `task/approval-exact` | `task/approval` (retired 2026-11-15; its template is the base) | "Approve for this task" is removed; Approve once and Reject stay | `scope: "exact_action_once"` (`ctl-approval-get-claude-bash.json`), `harness-permissions.md:605-607`, `:674-676`, `respond_approval_request`: never installs reusable grants |
| `menu-bar/busy-approve-once`, `menu-bar/busy-approve-once-minimum` (1000 × 620) | `menu-bar/busy`, `menu-bar/busy-minimum` (both retired 2026-11-15; the popover is drawn from the template of `menu-bar/busy`) | The request's button reads "Approve once" instead of "Approve"; nothing else changes. The question card keeps its Answer button | The exact-action decision (below); Mac `CallerApprovalCard.swift:174` and `NeedsYouDetailView.swift:153` use "Approve once" |
| `task/approval-stale`, `needs-you/approval-stale`, `menu-bar/approval-stale` | `task/approval-exact`; the first card of `needs-you/waiting`; the first card of `menu-bar/busy` | No decision buttons, the refusal sentence and Refresh | `contracts.md:258` (`not_current`, its precedence, the unchanged ledger, read-only refresh); `ctl-approval-error-not-current.json` |
| `task/approval-expired` | `task/approval-exact` | Expired; recorded decision approve, effective and delivered decision reject; delivery sent; execution unknown | `ctl-approval-state-expired-override.json`; `harness-permissions.md:702-717` (expiry rejects, never approves; delivery and outcome are separate facts) |
| `needs-you/approval-expired` | first card of `needs-you/waiting` | Expired with no caller decision; the same rejection facts | `ctl-approval-state-expired-unanswered.json` |
| `task/approval-answered-elsewhere` | `task/approval-exact` | Answered in Harflow, the decision and the time | `ctl-approval-error-already-answered.json` (`answered_by` monitor, `answer`, `answered_at`); `contracts.md:245`, `harness-permissions.md:689-700` (`responder`) |
| `needs-you/answered-elsewhere`, `menu-bar/answered-elsewhere` | first card of `needs-you/waiting`; first card of `menu-bar/busy` | Already answered by the caller, the time and the decision | the same fixture, altered: the responder is changed to the caller and the time is the fixture's |
| `task/approval-refused` | `task/approval-exact` | The `settled` refusal sentence, no buttons | `ctl-approval-error-settled.json` |
| `task/approval-uncertain` | `task/approval-exact` | Decision recorded, delivery unknown, never retried | `ctl-approval-state-delivery-unknown.json`; `contracts.md:258`, `harness-permissions.md:676-678` (`sent` is not proof of execution) |
| `needs-you/checkpoint-stale` | second card of `needs-you/waiting` | The checkpoint changed; no decision; Refresh | `ctl-workflow-attention-stale.json` (`attention_checkpoint_stale`, product 0.0.5) |

**The exact-action relabel (G-APPROVAL-WORDING).** S03 decided exact-action approval with no task-wide authority. "Approve for this task" occurs only on `task/approval`; Needs you already says "Approve once". Removing the button is how the draft applies S03, because Approve once already names the exact action. `task/approval` is not changed. The owner approved the redraw on 2026-11-15, so `task/approval` is retired and redirects to `task/approval-exact`; its template stays as the base of the approval states.

**"Approve once" everywhere (owner, 2026-11-14).** The owner answered that a harness-permission approval says "Approve once" on every surface, the menu bar included, and never offers "Approve for this task". That scope is harness-permission approvals, which are exact harness actions (`scope: "exact_action_once"`). It covers the task card (`task/approval-exact`), Needs you (already "Approve once", `screens-needs-you.js:63`) and the menu bar popover. The menu bar was drawn as two pairs, both required because `menu-bar/busy-minimum` also said "Approve": `menu-bar/busy` to `menu-bar/busy-approve-once`, and `menu-bar/busy-minimum` to `menu-bar/busy-approve-once-minimum` (the minimum state derives from the first). The owner approved both on 2026-11-15 and the earlier routes are retired. The stale and answered-elsewhere menu bar states stay derived from the template of `menu-bar/busy`, because they replace the whole action row.

Not part of "everywhere", and left as they are: workflow publish approvals, which ask permission for a publish rather than an exact harness action, and the Approve button of the Button specimen. They are `screens-needs-you.js:76` (the publish card of Needs you), `screens-workflow-run.js:64` (the publish card of the run graph), `components.js:743` (the publish specimen of the approval card page) and `components.js:76` (the Button size specimen). Owner check: whether publish approvals should also say "Approve once".

Owed, not drawn: `components.js:731`, the "Pending command approval" specimen of the approval card component, is a harness command approval and still says "Approve". The components page is approved, so it is not edited. It is recorded here as an owed redraw without a catalog pair: a provisional component specimen would need its own state, guide and registry entry for one label, so the redraw goes with the next change to that page.

### Wording of the states

Every line the specimens show, with its source. A line with a HarflowMac source uses that line. A line marked "Proposed copy" has no HarflowMac line; it is product copy written from the contract meaning and the glossary, approved by the owner with the states on 2026-11-15. Mac paths are in `macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/` unless they start with `macos/`; line numbers are at `e4635dc` (re-read on 2026-11-14; the drafts of 2026-11-08 cited `3fdf0e8`, and several line numbers have moved).

| Line | Source |
| --- | --- |
| Queued; Delivery uncertain; Undeliverable | `TaskDetail/Component/WorkMessageQueue.swift:49, :50, :51`; a claimed message keeps Queued (`:114`) |
| Cancel; accessible name "Cancel queued message" | `Component/PromptBubbleView.swift:93`, `:98` |
| Send now; its tooltip "Ask for immediate delivery; an engine refusal keeps the message queued" | `TaskDetail/Component/MessageBoxView.swift:366`, `:370` |
| Send now isn't available. This operation can't be interrupted safely. | `WorkMessageQueue.swift:67` |
| Delivery is in progress. | `macos/HfCore/HfRepository/Sources/HfRepository/TaskAction/TaskActionRepositoryImpl.swift:237`; `TaskDetail/Component/WorkMessageOutcome.swift:15` |
| Message delivered. | `TaskActionRepositoryImpl.swift:238`; `WorkMessageOutcome.swift:17` |
| Queued message cancelled. | `Parallel/ParallelViewRepository.swift:114` |
| Queue a message…; Send queues. Send now requests delivery when safe. (unchanged) | approved composer, `m05-proposal.js` |
| Delivery could not be confirmed. The message is not requeued. | the approved lane state `parallel-group/lane-message-uncertain` (owner, 2026-11-12), so the task and lane drawings say the same. HarflowMac shows only the engine's reason under the caption (`WorkMessageQueue.swift:55-58`); no fixed sentence |
| The workflow ended before this message could be delivered. (the reason of the undeliverable bubble) | engine-supplied reason; the example in `WorkMessageQueue.swift:168`. Fixture content |
| Messages are off — this run was cancelled (placeholder of a locked lane composer) | Proposed copy, in the form of the approved `Messages are off — you took this task over in Terminal` (`parallel-group/lane-taken-over`) |
| Refresh | approved Refresh button, `m05-proposal.js` banners; `TaskDetail/CallerApprovalPresentation.swift:8` |
| The request changed or is no longer current. This response did not change it. Refresh to review the current action. | `TaskDetail/CallerApprovalPresentation.swift:8` |
| This request already has an answer. This response did not change it. | `CallerApprovalPresentation.swift:10` |
| This request has already settled. This response did not change it. | `CallerApprovalPresentation.swift:12` |
| This request changed. Review it again. | `macos/HfCore/HfRepository/Sources/HfRepository/NeedsYou/NeedsYouModels.swift:190` |
| Delivery is unknown. The decision will not be retried. | `TaskDetail/CallerApprovalController.swift:349` |
| Answered in Harflow · approve | `CallerApprovalController.swift:328` |
| Already answered by the caller | `NeedsYou/NeedsYouVM+Actions.swift:87` |
| Answered in Harflow · {time}; Answered by the caller · {time} | `CallerApprovalPresentation.swift:50-51` |
| Recorded decision: approve; Effective decision: reject; Delivered decision: reject | `CallerApprovalPresentation.swift:54-56` |
| Delivery: sent; Delivery: delivery_unknown; Observed execution: unknown | `TaskDetail/CallerApprovalCard.swift:165-166` |
| Approve once | `TaskDetail/CallerApprovalCard.swift:174`; `NeedsYou/NeedsYouDetailView.swift:153` |
| Expired | Proposed copy. Mac shows the engine's `disposition` value, `expired`, in the settled status line (`CallerApprovalCard.swift:119-120`); the drawing capitalises it as a title. Fixtures `ctl-approval-state-expired-*.json` |
| Harflow rejected the request when it expired. | Proposed copy. Meaning: `harness-permissions.md:710-714` (expiry delivers a rejection and never approves); fixtures `delivered_decision: reject`, `delivery: sent`, `expiry_rejection: true`. Mac shows only the engine's `system_rejection` text and "Rejected by Harflow" when Harflow decided (`CallerApprovalCard.swift:124`, `:167`), and neither field is in the fixtures |
| It can't be approved later. After the task finishes, continue it in a new session. | Proposed copy. Owner check: the contract also allows `resume_task` in the same session (`harness-permissions.md:718`), so "new session" is narrower than the contract. Meaning: `harness-permissions.md:718` (recovery is a new `resume_task` or `continue_task` of a finished task, never an approval); the action is named as in Mac, "Continue in a new session" (`TaskDetail/Component/TaskContinuationBanner.swift:92`) |
| Times such as "Oct 14, 2026, 5:46 PM" | Mac style: an abbreviated date and a shortened time (`CallerApprovalPresentation.swift:51`). The mock writes the fixture's `answered_at` or `decided_at` clock time (UTC in the fixture) in that style, without converting to the viewer's zone |
| Once the fix is in, run the whole slots suite one more time.; Then summarise what changed in two sentences.; Also list which advisories have a fixed version. | mock messages a person typed. Fixture content |
| Open task; Open run; the card heads and bodies | the approved templates, unchanged |
| Approved by the owner on 2026-11-15 · Queued messages and approval states | the registry's approval line; before 2026-11-15 the drafts read "Provisional · not approved[ · contract gap open]" |

Typed refusals with a Mac line that no state draws: `expired` ("The request's deadline has passed. This response did not change it.", `CallerApprovalPresentation.swift:14`), `ownership_lost` ("No new decision was applied. The request owner is gone; Harflow may have invalidated the request.", `:16`, the only refusal without the unchanged-ledger guarantee, `contracts.md:258`), `unauthorized` (`:18`), `unsupported` (`:20`), `caller_undecidable` (`:22`) and `incomplete` (`:25`). The untyped failure line is `CallerApprovalController.swift:~340` ("The result could not be confirmed. This request is read-only here and your answer will not be retried.").

### Open gaps

Contract gaps:

1. **Answered elsewhere.** The contract names only the channel, caller or Monitor. It does not name the surface, device or person, and Monitor identity is not authenticated (`contracts.md:245`; `harness-permissions.md:699-700`, issue 43).
2. **messaging.v1 fixtures.** There is none for cancel, uncertain (`delivering` with a reason), undeliverable (drawn from the contract text and Mac's example reason), delivered with text, or the now-refusals `workflow_checkpoint_required` and `continuation_refused`. Reason texts are supplied by the engine, so the reasons drawn are neutral.
3. **Two status vocabularies. Decided (owner, 2026-11-14): messaging.v1.** messaging.v1 and `conversation_delivery_v1` differ (`contracts.md:2446-2447`). The drafts follow messaging.v1, which the Mac client sends through (`CtlClient.swift:217-224`), and the product binds to it only.
4. **Settled-target note.** `target_settled` has a note in the contract and no fixture or copy. None is drawn.
5. **Unsupported engine.** The contract defines a usage error, no copy. The composer is locked with no text.

Design gaps (the contract defines the meaning; the drawing is missing):

6. **Approval delivery uncertain after expiry.** `delivery_unknown` after an expiry rejection is not drawn; the contract says it is never resent and the outcome stays unknown.
7. **Untyped `approval_error` or a transport timeout.** The contract says to refresh read-only without resubmitting (`contracts.md:258`). Mac has a line (`CallerApprovalController.swift:~340`); no state is drawn.
8. **Other typed refusals.** `expired`, `ownership_lost`, `unauthorized`, `unsupported`, `caller_undecidable` and `incomplete` have Mac lines (listed above) and no drawing.
9. **Placement.** Where a delivered message appears in the transcript is not defined, because delivered records keep metadata only. Settled bubbles are drawn above the live activity as the Mac bubble does; native placement is unchecked.
10. **Workflow question card — drawing approved on 2026-11-17.** The original gap was: “Needs a v2 workflow question card.” At that checkpoint the approved Needs you had none, so the receipt for a workflow `resume` answer (`interaction_already_answered`, synthetic fixture `ctl-workflow-shared-already-answered-synthetic.json`; Mac copy "Already answered by the caller", `Workflow/WorkflowInteractionOutcomeView.swift:16`) is not drawn. A free-text answer on the publish-approval card would mix two meanings.
11. **Undeliverable is drawn on the lanes of a finished workflow run.** Undeliverable (`contracts.md:1683-1685`) applies to messages waiting for a node of a completed or cancelled non-builder workflow run. Lanes are that surface (`workflow-run/parallel`, a different screen from Parallel group); only the terminal-run lane was missing and is now drafted (`workflow-run/lane-message-undeliverable`). Open: the lane head and end row of a terminal run are borrowed (below), and the run's own task screen is not drawn.
12. **Unchanged context.** The derived Needs you and menu bar states keep the approved counts, badges and waiting times, because only one block changes.

Owner checks recorded with the drafts (the approval of 2026-11-15 covers the states as drawn; these questions stay open):

- Which of the proposed lines are acceptable: "Expired", "Harflow rejected the request when it expired.", "It can't be approved later. After the task finishes, continue it in a new session.", and the locked lane placeholder "Messages are off — this run was cancelled"?
- Is the lane view of a cancelled run the right surface for undeliverable? Borrowed for it, with no approved terminal-run drawing: the neutral run badge reading Cancelled (the pattern of the parallel group top bar), Pause and Cancel run removed, the run listed under Recent work, the never-started node with no lane, and both lane composers locked. A task screen for a node task of a finished run is not drawn.
- Should workflow publish approvals also say "Approve once", or stay "Approve"? They are outside "everywhere" (see the exact-action relabel). The harness command specimen of the approval card component (`components.js:731`) still says "Approve" and is owed a redraw.
- The undeliverable state shows the engine's reason once, as the bubble note. Is the send-time notice "Undeliverable — {reason}" wanted as a separate outcome line as well?

### Evidence and limits

Checked at the first drafts, in headless Chrome 157, in light and dark: every route registered at `fec5719` compared with `fec5719` on its app frame, DOM and pixels (594 captures; the only pixel differences are intermittent ones on `workflow-run/on-demand`, `workflow-editor/edit-with-agent` and `task/topbar-facts`, which also differ between two runs of `fec5719` against itself, with identical DOM); a second comparison of every route of the first drafts commit against its successor, whose only differences are the two dropped drafts and the settled composer of `task/message-queued-settled` (the same intermittent pixel noise aside); and, at the commit titled "Drop the two drafts without a contract surface and tidy records" (`6ab78d2`), a browser suite of 74 checks, all passing, on the 20 new routes in both appearances: text contrast of the new bubbles and result blocks (at least 4.5); decision buttons absent from every settled card; Cancel by click and by Enter, with focus moving to the outcome line; overflow of the eight message states at 1280 × 800 and 1000 × 620. The first two comparisons ran at `72f95aa` and its successor; the screenshots of all 20 routes and `task/approval` were retaken at `6ab78d2`. The approval states are static 1280 × 800 specimens like their bases, and were not drawn at 1000 × 620. The states added or changed on 2026-11-14 (`workflow-run/lane-message-undeliverable`, `menu-bar/busy-approve-once` and their 1000 × 620 versions, the replaced lines) are covered by the unit tests only; they were not checked in a browser when they were written, and the owner check list above says what is borrowed. Not checked: native Mac rendering, VoiceOver, a real engine. Approval of any state is a separate owner decision.

## Approval of the provisional drafts of 2026-11-15

On 2026-11-15 the owner approved every draft listed under "Provisional routes" of [route-map.md](../route-map.md), directly to the coordinating session, confirmed in this session. Recording commit: the commit titled "Approve the provisional drafts of 2026-11-15". Each approved state carries `status: 'approved'` and its own approval object, so its approval line reads "Approved by the owner on 2026-11-15 · <decision>".

| Decision name | States |
| --- | --- |
| Queued messages and approval states | `task/message-queued`, `message-delivering`, `message-delivered`, `message-cancelled`, `message-send-now-refused`, `message-uncertain`, `message-unsupported`, `message-queued-settled`; `task/approval-exact`, `approval-stale`, `approval-expired`, `approval-answered-elsewhere`, `approval-refused`, `approval-uncertain`; `needs-you/approval-stale`, `approval-expired`, `answered-elsewhere`, `checkpoint-stale`; `menu-bar/busy-approve-once`, `busy-approve-once-minimum`, `approval-stale`, `answered-elsewhere`; `workflow-run/lane-message-undeliverable`, `lane-message-undeliverable-minimum` ([record](#queued-messages-and-approval-states)) |
| Runtime update | `harness-runtime/updating` ([record](#starting-row-and-runtime-card)) |
| Model picker | `new-task/centered-model-default`, with the five model picker states approved earlier the same day ([record](#model-picker-states)) |

**Approved later.** The known-title loading states drawn in commit `9709483` were not part of this approval: `task/loading-known-title`, `task/loading-pane-known-title`, `parallel-group/loading-known-title`, `parallel-group/loading-known-title-minimum` and `parallel-group/loading-two-known-title`. The owner approved them on 2026-12-17 ([record](#loading-states-with-a-known-title)).

**Contract gaps stay open.** The approval does not close a contract gap. A state that said "contract gap open" keeps the gap in its guide, and the gaps under [Open gaps](#open-gaps) remain.

**Three retirements.** Three redraws replace approved drawings, so the earlier routes are retired on the owner's decision. Each opens its replacement, with the `/light`, `/dark` or `/system` suffix kept (see [Retired designs](#retired-designs)). The old designs are visible at `9709483`.

- `task/approval` is replaced by `task/approval-exact`, which removes "Approve for this task".
- `menu-bar/busy` is replaced by `menu-bar/busy-approve-once`, and `menu-bar/busy-minimum` by `menu-bar/busy-approve-once-minimum`; the request button reads Approve once.

The templates `task/approval` and `menu-bar/busy` are kept: the approval states are derived from them. `menu-bar/loading` and `menu-bar/loading-minimum` now mirror `menu-bar/busy-approve-once`. Their request cards are shimmered, so the label Approve or Approve once is not visible and the loading drawings are visually unchanged.

<a id="accepted-deviations-2026-11-14"></a>

## Accepted deviations (2026-11-14)

On 2026-11-14 the owner accepted the native behaviours below, in chat answers relayed by the coordinator. An accepted deviation means the native behaviour is accepted. The approved drawings are not redrawn and stay byte for byte as approved: no state, route, copy or approval changes with this record.

Sources are HarflowMac `e4635dc`, read with `git show e4635dc:<path>`; `M05.md` is `docs/migration-receipts/M05.md` at that commit.

| Group | Accepted deviation | Mac source |
| --- | --- | --- |
| Listing | `harness-runtime/listing`: a failed listing shows the engine message as selectable status text (identifier `runtimeSetup.error`), as the setup failure screen does. The drawn listing states leave the status line empty. Detail: [m04-proposal.md](m04-proposal.md#accepted-deviation-2026-11-14) | `M05.md:764-766`; `macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/Sidebar/RuntimeGateView.swift:43` |
| Pending launches | Four of the five recorded deviations, numbered as in the owner's answer: 1 Back button, 2 copy-free checking placeholder, 4 a missing or blank reason drops the "Reason: ..." sentence, 5 "Check again" replaces "Check next page". Detail: [pending-launch-discovery.md](pending-launch-discovery.md#accepted-deviations-owner-2026-11-14) | `M05.md:1293-1296` (H2d1) and `M05.md:1346-1360` (H2d2) |
| Parallel group | The View prompt stays pinned above the lane feed, capped at 40 percent of the lane body and scrolling inside it; the outcome line sits in the lane's feed tail. Detail: [parallel-group-proposal.md](parallel-group-proposal.md#accepted-deviations-owner-2026-11-14) | `M05.md:1722` and `M05.md:1680` (the lane slices) |

Not deviations, and not recorded as accepted here: the pending-launch top-bar "Pending launch" badge and launch title (owner item 3, the Mac build adds them as drawn); the third-lane peek of 14 points at 1000 × 620, the absent separator after the last lane and the model labels from the backend models (the Mac build follows the drawing for the first two and shows the raw id when no label exists); and the menu bar approve label "Approve once" (a drawing change in the provisional queued-message and approval drafts, not a deviation). Also owed, not drawn here: the Mac `updateFailed` line "The installed runtime was kept. Review the failure and retry when ready." (`M05.md:696-698`); no state shows it.

## Loading states

The owner asked on 2026-11-08 for "the shimmer page for each page", each "resembling the new design". Every screen with a first load has one state named Loading, in a Loading group under its own screen. Each is drawn from the loaded state it mirrors: the loaded template and renderer run, then the data regions of that screen are replaced by shimmering blocks and everything else stays real (`v2/scripts/skeleton.js`; the regions and patterns are authored in `v2/scripts/skeleton-specs.js`). The region boxes, column widths, top bar, pane geometry and row height therefore equal the loaded screen's; the patterns inside a region (row counts, line widths, the four-node graph) are fixed and authored, not measured from fixtures.

**Sidebar.** The owner chose option B (item 6 of [Centered and transcript redraws](#centered-and-transcript-redraws)): `sidebar/loading` shows skeleton rows while the work listing is read, and it is **approved** (the owner, 2026-11-08, decision "Sidebar"). `sidebar/history-loading`, which showed text only ("Initial listing has no fabricated work rows"), is retired and opens it. The skeleton rows carry no work data, which is what the earlier state's rule protected.

**When it shows.** The sidebar shimmers only while the sidebar listing itself is unread, on a cold start; the drawings depict a cold start, which is why every loading screen shimmers the sidebar. On navigation the loaded sidebar stays; the other loading states do not clear it, because it is already known.

**Partial loads stay as approved.** These depict part of a screen loading while the rest is known, and they are not changed: `task/changes-loading`, `task/events-loading`, `task/artifacts-loading`, `task/transcript-loading`, `sidebar/history-older`, `new-task/centered-loading` (re-checking options that are already known), `harness-runtime/checking` and `listing`, and `app-states/loading` (connecting to the engine; they are the first-load screens of their own areas).

**Loading states (approved).** The owner approved `sidebar/loading` first (2026-11-08, decision "Sidebar"). On 2026-11-08 the owner approved the other 15 states and the shimmer primitive (decision "Loading states"; "I see the design and I think all looks good. I approve", relayed by the coordinator). The approved design is at `ba8c928`. Approval does not establish native fidelity: the Mac differences and the 1000 × 620 gaps below stand. Each mirrors the region geometry of an approved state. Static families are drawn at their native frame (1280 × 800) only; the New task, Sidebar and Task states offer both frames through their Frame control. Five loading states at 1000 × 620 for the static screens are approved with the minimum window states and are recorded in [Minimum window](#minimum-window).

| Route | Mirrors | What shimmers |
| --- | --- | --- |
| `new-task/loading` | `new-task/centered-empty` | The repository, the three option pills, the status line and the sidebar work rows and counts. The greeting, composer frame, task options trigger and navigation are real |
| `sidebar/loading` (approved) | `new-task/centered-empty` | Sidebar rows only: the Needs you count and the Running and Recent work rows. The main area, including the option pills and the top-bar caption, is drawn exactly as `new-task/centered-empty` draws it (the pills are `aria-disabled` in the specimen; that is a catalog limitation, not designed behaviour: only the sidebar rows were approved, and the composer does not depend on the sidebar listing, so Mac and Web keep it operable while the listing loads). It differs from `new-task/loading`, which also shimmers the pills, the caption and the status line |
| `task/loading` | `task/running-stop` | Title, status badge, meta and chips; the transcript; the Stop button; the sidebar rows. The right pane toggle, composer and sidebar navigation are real |
| `task/loading-pane` | `task/pane-running-open` | As `task/loading`, plus the pane body. Tab names are real |
| `parallel-group/loading` | `parallel-group/lanes` | The top bar facts and, in each of the three lanes (as the loaded state draws), the header and transcript. Lane frames and composers are real |
| `needs-you/loading` | `needs-you/waiting` | The waiting count and the request cards |
| `menu-bar/loading` | `menu-bar/busy-approve-once` (since 2026-11-15; `menu-bar/busy` is retired) | The running count, the Needs you cards and the Running and Recent rows. The section headings and footer actions are real |
| `workflows/loading` | `workflows/list` | The workflow rows. The title, search and New workflow are real |
| `workflow-editor/loading` | `workflow-editor/node-selected` | Title, meta, standalone nodes, the canvas graph (four nodes at the loaded node size with connectors) and the inspector fields. The toolbar is real and its actions are disabled |
| `workflow-run/loading` | `workflow-run/on-demand` | Header, standalone nodes, graph and node pane |
| `workflow-run/loading-parallel` | `workflow-run/parallel` | Header and the three lanes, and the orchestrator strip |
| `resources/loading` | `resources/slots` | The five harness cards and the waiting row |
| `statistics/loading` | `statistics/overview` | The four figures, the chart and the table cells. Labels, range control and column headers are real |
| `settings/loading-general` | `settings/general` | Toggles and the runtime and task store status |
| `settings/loading-harnesses` | `settings/harnesses` | The harness rows and the qualification rows |
| `settings/loading-mcp-approvals` | `settings/mcp-approvals` | Five uniform harness items, each with one approval row beneath; no item is expanded |
| `components/skeleton-shimmer` | the primitive | Light, dark and the reduced-motion form |

**Rules the drawings follow.**
- No data: names, counts, digits and times do not appear. Count slots are empty pills. A hand-written allowlist per screen (`chrome` in the spec) lists every string the screen may show, with its count; a check compares both ways. The only digits are numeric chrome: `⌘N`, the editor and run zoom (65%, 70%), the range control (7 days, 30 days), and the clock of the operating system menu bar around the popover.
- Motion: a sheen sweeps each block every 1.4 s (`cubic-bezier(0.37, 0, 0.63, 1)`), clipped to the block. Under reduced motion the block is static: no sweep and no pulse. Both are drawn on `components/skeleton-shimmer`.
- Interaction: one rule. An action that needs the data is blocked: the renderer ignores it and the control is `aria-disabled` (or replaced by a block when the control itself is data). Chrome works: navigation, the right pane and its tabs, and the sidebar toggle in the New task and Sidebar frames (the task frame has none). Each screen carries `aria-busy` and one label, "Loading <screen>", which is not counted as content; blocks are hidden from assistive technology, and no focusable control is left without an accessible name. The catalog Frame control keeps working.
- Handoff: the catalog draws states, not transitions. When content arrives Mac crossfades the placeholder (0.18 s, ease-out, instant under Reduce Motion); this is a note for implementers, not drawn. A task title that is already known renders for real instead of shimmering (owner, 2026-11-08); it is drawn in the states of [Loading states with a known title](#loading-states-with-a-known-title).

**Differences from HarflowMac** (evidence at HarflowMac `3fdf0e8`, not a target; Mac and Web implement from the drawings):

| | Mac | Drawings |
| --- | --- | --- |
| Fill | Black at 6% (light) and white at 7% (dark), `Shimmer.swift:20` | The opaque `--surface-active` |
| Sheen | White at 75% (light) and 8% (dark), `Shimmer.swift:25`; a 1.4 s clock-driven cosine sweep clipped to each block, `Shimmer.swift:48-53` | The same colours as `--skeleton-sheen`; the same period; a cubic-bezier approximation of the cosine |
| Reduced motion | The block pulses its opacity between 0.55 and 1.0 every 1.6 s, `Shimmer.swift:45-46` | Static: no sweep and no pulse |
| Layout ownership | While loading, only the placeholder is rendered; the real content takes over layout in the prepared and revealing phases, `SkeletonContent.swift:101-120` | The data regions inside the loaded layout are replaced, so the loaded geometry holds by construction |
| Sidebar headings | Hidden during the skeleton in the unified sidebar, `SidebarListReconciler.swift:186-191`; kept in the sectioned roles, `:214-218` | Kept (the section headings are static chrome) |
| Screens with a spinner or text | New task first load: a pulsing 260 × 12 status capsule, `StartScreenView.swift:49-57`; `InitialWorkLoadingView.swift:21-24` is a spinner and "Loading your work for the first time…" (the runtime listing screen); Needs you: a spinner, `NeedsYouListView.swift:62-65`; Statistics: a spinner, `StatisticsView.swift:57-60`; the workflow runner sheet: a disabled picker and a spinner, `WorkflowRunnerView.swift:51,56`; Events and Artifacts: text, `ObservationViews.swift:181,211,223`; menu bar counts: "…", `MenuBarLabelView.swift:60` | Skeletons. Workflows, the sidebar, Resources (`ResourceSlotsContent.swift:43-44`) and the workflow screens already use skeletons on Mac |
| Workflow editor and run | A fixed graph skeleton of four nodes (`WorkflowLoadingView.swift:36-46`), and header blocks, `WorkflowView.swift:65-70, 551` | The same four-node graph at the loaded node size |
| Parallel lanes | Deferred lane placeholders, `ParallelView.swift:204-243` | The same lane structure on the real lane frames |
| Accessibility | One label, "Loading workflow run" or "Loading workflow canvas", `WorkflowLoadingView.swift:26-27` | `aria-busy` and one label per screen, "Loading <screen>" |
| Task title | The real title and repository when already known, `TaskLoadingSkeleton.swift:55-62` | Shimmered in `task/loading`; the owner decided on 2026-11-08 that a known title shows for real (see [Open design questions](#open-design-questions)). Drawn in `task/loading-known-title` and `task/loading-pane-known-title`, approved on 2026-12-17 ([Loading states with a known title](#loading-states-with-a-known-title)); the repository stays a placeholder in the meta |
| Task toolbar | Fixed-size blocks, `TaskLoadingSkeleton.swift:216-290` | Blocks at the approved top bar's own geometry |

**Loaded-screen gaps at 1000 × 620.** The drawings keep the static families at their native frame, but the check renders each loaded static screen and its loading state at 1000 × 620 as well. They agree, and the check showed gaps in the loaded designs. The first measurements were corrected when the minimum window states were drawn; their status is in [Minimum window](#minimum-window). The five loading states at 1000 × 620 are approved; the approved loading states at 1280 × 800 are not redrawn.

**Questions for the owner.**
- Closed on 2026-11-08: a known task title is shown for real while the rest loads. See [Open design questions](#open-design-questions).

## Loading states with a known title

**Approved.** The owner approved all five states on 2026-12-17 ("Approve all five", relayed by the coordinator, after the coordinator described the five states and recommended approving them). The approved drawing is pinned at HarflowDesign `9709483`. On approval, `parallel-group/loading`, `parallel-group/loading-minimum` and `parallel-group/loading-two` were retired and open their redraws (see [Retired designs](#retired-designs)); their skeleton specs stay, because the redraws derive from them. `task/loading` and `task/loading-pane` stay approved for a task whose title is not known yet. The owner check under "Not changed" below was not part of this approval; the owner answered it on 2026-12-17 (see [Loading states with a known workflow name](#loading-states-with-a-known-workflow-name)).

Drawn on 2026-11-15 from the owner's answer of 2026-11-08 to open design question 1: "When the task's title is already known, for example from the sidebar, the screen shows it while the task loads." The approved loading states are not changed. Each new state is the approved loading state it redraws with one block changed: the same loaded template, the same skeleton spec and allowlist, without the op that shimmers the title. The regions a spec names in `known` (the title; for the task states also the sidebar) render the loaded fixture text, so the allowlist comparison excludes them; every other string still has to be on the approved allowlist (`v2/scripts/states-titled-loading.js`; `tests/skeleton.test.mjs` checks that nothing else differs, apart from the task sidebar below).

| Route | Redraws | Changed | Earlier state |
| --- | --- | --- | --- |
| `task/loading-known-title` | `task/loading` | The top bar shows the title. The sidebar is the loaded one with the task selected | Stays: `task/loading` is for a title that is not known yet |
| `task/loading-pane-known-title` | `task/loading-pane` | As above, with the right pane open | Stays: `task/loading-pane` is for a title that is not known yet |
| `parallel-group/loading-known-title` | `parallel-group/loading` | The top bar shows the group title | Retired 2026-12-17; opens the redraw |
| `parallel-group/loading-known-title-minimum` | `parallel-group/loading-minimum` | The same at 1000 × 620 | Retired 2026-12-17; opens the redraw |
| `parallel-group/loading-two-known-title` | `parallel-group/loading-two` | The same while the member count is unknown | Retired 2026-12-17; opens the redraw |

**When the title is known.**
- Task: the title comes from the work listing (the sidebar), which is read before the task itself. Once the listing is read the sidebar is loaded, so the known-title states draw the loaded sidebar of `task/running-stop` with the task's row selected, following the rule under [Loading states](#loading-states) that the sidebar shimmers only while the listing itself is unread. Everything else is the approved placeholder: the status badge, the meta (including the repository), the chips, the transcript, the Stop button and the right pane body. `task/loading` and `task/loading-pane` remain the states for a task opened before the listing is read, for example from a link on a cold start; their title shimmers because nothing knows it yet. Both task states offer 1280 × 800 and 1000 × 620 through their Frame control, in both appearances.
- Parallel group: a group is opened by its name, so its title is always known, including on a cold start. The redraws keep the cold-start sidebar and every other placeholder of the approved states and only show the title. Since the owner approved them on 2026-12-17, `parallel-group/loading`, `parallel-group/loading-minimum` and `parallel-group/loading-two` are retired and open their redraws.

**What stays a placeholder.** Only the title is known. The status, the meta and its repository, the facts, counts and times are read with the task, so they still shimmer. In the task states the selected sidebar row shows the task's status glyph while the top bar badge shimmers: the row's glyph comes from the listing, while the badge waits for the task's evidence (`TaskTopBarContent.swift:86`, `TaskBadgeModel.make(evidence:)`), so the two coexist. The frame keeps `aria-busy` and its one label ("Loading Task", "Loading Parallel group"); the title is real text, so assistive technology reads it.

**Undrawn combination.** A title known from elsewhere than the sidebar (for example the menu bar or Needs you) on a cold start, while the sidebar listing is still unread, would show the title with a shimmering sidebar. It is not drawn; it combines the top bar of `task/loading-known-title` with the sidebar of `task/loading`.

**Not changed.** The workflow editor and workflow run loading states also shimmer a title (the workflow's name). The owner's decision names the task's title, so they are not redrawn here. Owner check: whether a known workflow name shows the same way. Answered on 2026-12-17: yes, see [Loading states with a known workflow name](#loading-states-with-a-known-workflow-name).

**What HarflowMac must change to match** (evidence at HarflowMac `f474c0b`, paths under `macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/`; the Mac implements from the approved drawings):
- The standalone task window shows no task title and no placeholder while the task loads. `TaskLoadingSkeleton` draws no title line in the standalone chrome (`TaskDetail/Component/TaskLoadingSkeleton.swift:26,35`), and the top bar has nothing to draw: `topBarContent` is `nil` until the task and its evidence are read (`TaskDetail/TopBar/TaskTopBarContent.swift:85-86`), so `TaskTopBarPrincipal` falls back to the shell's caption, "Harflow · Work", in the secondary font (`TaskDetail/TopBar/TaskTopBarPrincipal.swift:134-146`; `Coordinator/MainWindowNavigationView.swift:123-134`).
- To match `task/loading-known-title`: while the task loads and `loadingHeader` has a title (`TaskDetail/TaskDetailVM+Actions.swift:167-170`, read from the listing), the standalone top bar shows that title as the loaded title draws it (reading font, title weight, one line, tail truncation, `help` and accessibility label), followed by shimmer blocks for the status badge and the meta at the geometry `task/loading` draws (the pattern `groupBody` already uses for a loading group, `TaskTopBarPrincipal.swift:92-96`). The repository from `loadingHeader` is not shown in the top bar; it belongs to the meta, which is still a placeholder. The sidebar keeps the task's row selected.
- To match `task/loading` (title not known yet): the top bar shows a title-sized shimmer block, then the badge and meta blocks, instead of the "Harflow · Work" caption.
- The loaded content replaces the loading content in place, so the title does not move when the task arrives.
- The embedded and group chromes, which draw `loadingHeader` as a heading inside the skeleton (`TaskLoadingSkeleton.swift:55-62`), are not part of the redesigned window and are not changed by this design.
- Parallel group: no change. The Mac already publishes the group name as the title while membership loads, with a 150 pt badge block and a 300 pt meta block (`Parallel/ParallelVM+TopBar.swift:10`; `TaskTopBarPrincipal.swift:92-96`), which is what the parallel group redraws draw.

## Loading states with a known workflow name

**Approved.** The owner answered the owner check left open by [Loading states with a known title](#loading-states-with-a-known-title) on 2026-12-17: "Yes", relayed by the coordinator, to the question "should the workflow editor and run screens show the workflow's name while they load?". The five states below were drawn on that answer and are approved by it; they are drawn and approved in the commit titled "Approve the known workflow name in the workflow loading states". No earlier state is retired or changed.

Each new state is the approved workflow loading state it redraws with only the op that shimmers the top bar title dropped, as for a parallel group (`v2/scripts/states-titled-loading.js`): the same loaded template, the same skeleton spec and allowlist, `known: ['title']`. The cold-start sidebar and every other placeholder stay, following the rule under [Loading states](#loading-states) that the drawings depict a cold start and that on navigation the loaded sidebar simply stays. The 1000 × 620 states keep their minimum fixes and the minimum variant of the spec, so the top bar still drops its meta.

| Route | Redraws | Changed |
| --- | --- | --- |
| `workflow-editor/loading-known-title` | `workflow-editor/loading` | The top bar shows the workflow name |
| `workflow-editor/loading-known-title-minimum` | `workflow-editor/loading-minimum` | The same at 1000 × 620 |
| `workflow-run/loading-known-title` | `workflow-run/loading` | The top bar shows the workflow name. The node pane title is a node's name, not the workflow's, so it stays a placeholder |
| `workflow-run/loading-parallel-known-title` | `workflow-run/loading-parallel` | The top bar shows the workflow name |
| `workflow-run/loading-parallel-known-title-minimum` | `workflow-run/loading-parallel-minimum` | The same at 1000 × 620 |

**When the name is known.** The workflow editor is opened from a row of the Workflows list, and a run from its sidebar row, Needs you or the menu bar; each of these has read the workflow's name. The earlier five states stay approved for a workflow or run opened before its name is read, for example from a link on a cold start, so their title shimmers.

**What stays a placeholder.** Only the name is known. The status badge, the meta, the graph, the standalone nodes, the inspector fields, the node pane and the lanes are read with the workflow or run, so they still shimmer, and the toolbar actions stay disabled. The frame keeps `aria-busy` and its label ("Loading Workflow editor", "Loading Workflow run"); the name is real text.

**Native.** No HarflowMac checkout was available when these were drawn, so whether the Mac already shows a known workflow name while the editor or a run loads was not checked. The Mac implements from the approved drawings.

<a id="workflow-and-capacity-gap-states"></a>
<a id="workflow-and-capacity-states"></a>

## Workflow and capacity states

**Approved by the owner on 2026-11-15** (decision "Workflow and capacity states"): the 60 states below (54 drawn first, six drawn on the owner's answers and approved later the same day), with the amendments recorded under [Owner decisions](#owner-decisions-2026-11-15). They were drawn the same day, ahead of implementation, on the owner's decision that the stage-3 families are drawn before they are implemented. Each state is derived from an approved template by exact block swaps (a swap fails when its block is missing or not unique); apart from the amendments under Owner decisions, no approved template changes. The states are display only and use fixture text. Behavioural evidence is HarflowMac `f474c0bfb80ce89702dc545ffd47de33df4ad215`; paths below are relative to `macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/`, written `MWF/`; `W/` is its `Workflow/` folder. The steering contract is HarflowMCP `src/harflow_mcp/workflow_steering.py` and `src/harflow_mcp/ctl.py:556-581`. The catalog names no gap id; they appear in this record only. The approval line reads "Approved by the owner on 2026-11-15 · Workflow and capacity states".

Copy source column: a Mac path and line is verbatim Mac copy; "fixture" is an invented example of text the engine supplies; "design wording" is copy the Mac does not have.

### G-EDITOR: validation, conflicts, missing child references, builder

Group "Validation and saving" (base `workflow-editor/node-selected`):

| Route | Derived from | Shows | Copy source |
| --- | --- | --- | --- |
| `workflow-editor/checking` | `node-selected` | Status row "Checking workflow… · 6 nodes · 1 on demand" with the running glyph; Save disabled | `W/WorkflowVM+Save.swift:38`; the glyph is a design addition |
| `workflow-editor/invalid` | `node-selected` | Status row with the failed glyph and the engine's reason; Save disabled, labelled "Save, fix the problem first" | Reason: fixture (the Mac shows the engine string, `W/WorkflowVM+Save.swift:58`) |
| `workflow-editor/validate-unavailable` | `node-selected` | "Unable to validate workflow." and the detail; Save disabled | Mac caption; detail: fixture |
| `workflow-editor/name-required` | `node-selected` | A new unsaved workflow with a faint "New workflow" title; row "Enter a workflow name."; Save disabled | Title: design wording |
| `workflow-editor/missing-child` | `node-selected` | Both parallel branches are Run workflow nodes with a warning outline and "Unavailable workflow"; row "2 missing workflow references" with "Review missing workflows"; inspector with a warning, a Workflow select and "Replace all matching nodes…" | `W/WorkflowInspector.swift:160-186`, `W/WorkflowValidationStatus.swift:36-44`; the outline is a design addition |
| `workflow-editor/missing-child-paths` | `missing-child` | The Review missing workflows menu open, two dependency paths, then the note "Additional missing references may remain; validate again after repairs." | Paths: fixture; note: `W/WorkflowValidationStatus.swift:38` |
| `workflow-editor/missing-child-replace` | `missing-child` | Dialog "Replace unavailable workflow in 2 nodes?" listing the two nodes and the replacement; Cancel, Replace all | `W/WorkflowVM+Conflict.swift:63-66`; node labels and replacement: fixture |
| `workflow-editor/conflict` | `node-selected` | Warning row "The saved workflow changed or was replaced. Your draft is preserved. Save a copy and reload to reconcile it." with "Save copy and reload"; Save disabled | `W/WorkflowVM+Save.swift:120`, `W/WorkflowValidationStatus.swift:15-17` |
| `workflow-editor/conflict-unreadable` | `conflict` | "The current saved workflow could not be read. It may have been deleted. Your unsaved draft is preserved." and the engine detail | Mac copy; detail: fixture |
| `workflow-editor/save-failed` | `node-selected` | Danger banner "Couldn't save the workflow." under the top bar; edits kept, Save available | `W/WorkflowVM.swift:581-591` (generic error text); reason: fixture |
| `workflow-editor/load-failed` | `node-selected` | Top bar actions disabled; empty state "Workflow could not be loaded" with Retry | `W/WorkflowView.swift:93`, `W/WorkflowVM+Editor.swift:44-45`; reason: fixture |
| `workflow-editor/discard-confirm` | `node-selected` | Dialog "Discard unsaved changes?" and "The workflow returns to revision 7, its last saved revision."; Cancel, Discard (danger) (owner decision 10) | Design wording; the Mac discards without asking |

Group "Edit with agent" (base `workflow-editor/edit-with-agent`; the canvas of `node-selected` without a selection where no suggested changes exist yet):

| Route | Derived from | Shows | Copy source |
| --- | --- | --- | --- |
| `workflow-editor/agent-request` | `node-selected` | Dialog "Edit workflow with agent" with the request filled in; Cancel, Propose changes | Mac dialog copy; request: fixture |
| `workflow-editor/agent-starting` | `edit-with-agent` | Request bubble and "Starting workflow builder…"; Apply disabled; composer locked | `W/WorkflowView.swift:427-435` |
| `workflow-editor/agent-working` | `edit-with-agent` | Adds Pause and Cancel run; transcript in progress | `W/WorkflowView.swift:216-229`; transcript lines: fixture |
| `workflow-editor/agent-failed` | `edit-with-agent` | Failed badge and glyph, the reason in warning colour, no Apply, composer open | `MWF/TaskDetail/TaskDetailVM+Actions.swift:188` (placeholder); reason: fixture |
| `workflow-editor/agent-cancelled` | `edit-with-agent` | Cancelled badge and glyph; no Apply; composer locked. Stands for a cancelled Generate too | Design wording |
| `workflow-editor/agent-canvas-changed` | `edit-with-agent` | Warning "The canvas changed after this request. …"; Apply disabled | `W/WorkflowVM+AgentEdit.swift:48` |

### G-WORKFLOW-MENU: More actions and Delete

Group "More actions" (base `node-selected`):

| Route | Derived from | Shows | Copy source |
| --- | --- | --- | --- |
| `workflow-editor/more-actions` | `node-selected` | Menu: Generate with agent…, separator, Delete… (danger). No Duplicate or Rename. The label ends with an ellipsis (owner decision 13) | `W/WorkflowView.swift:239-249`; the ellipsis is design wording |
| `workflow-editor/more-actions-unsaved` | `name-required` | The same menu on a never-saved workflow; Delete… disabled | `W/WorkflowView.swift:248` |
| `workflow-editor/delete-confirm` | `node-selected` (unsaved changes) | Dialog "Delete workflow ‘Release checklist’?", "Existing run snapshots remain available." and "Unsaved changes will be lost." (owner decision 4) | `W/WorkflowVM.swift:406-422`; the last line is design wording |
| `workflow-editor/delete-confirm-saved` | `orchestrator` (the saved editor: Revision 7, Save and Discard off) | The same dialog without the line about unsaved changes; Cancel returns to the saved editor | `W/WorkflowVM.swift:406-422` |
| `workflow-editor/delete-failed` | `node-selected` | Danger banner "Couldn't delete the workflow."; the workflow stays open | Generic error text; reason: fixture |


### G-GENERATE: New workflow menu and Generate

| Route | Derived from | Shows | Copy source |
| --- | --- | --- | --- |
| `workflows/new-menu` | `workflows/list` | The New workflow button open with Blank workflow and Generate with agent…; the list has no search field (owner decision 2) | Items: `W/WorkflowView.swift:268-270` (two buttons on the Mac); one menu: design |
| `workflows/generate` | `workflows/run` | Page "Generate a workflow" with name, description, "No repository" and builder pills, Generate | `W/WorkflowLaunchSheet.swift:12-144`; hint: `W/WorkflowLaunchSheet.swift:19`; pill labels: design wording; name, description: fixture |
| `workflows/generate-builder-options` | `workflows/generate` | The builder pill opened as a popover: Harness, Model, Effort (Default), Turn limit (empty) and the switch "Caller approvals: ask before each eligible action" (off), then "Fallback harnesses (1)" expanded with Fallback 1 (Move up and Move down off, Remove, and the same five fields as the builder: Harness, Model, Effort, Turn limit, Caller approvals), Add fallback and "Tried in order for confirmed quota, model or availability failures." (owner decision 6) | `W/WorkflowAgentEditor.swift:170-346` (fields, accessibility labels, caption); the popover container is design. The nested fallback editor is `W/WorkflowAgentEditor.swift:309-323` with `allowsFallbacks: false`. The popover body scrolls within the 800px frame while its title stays in view; the switch rows are drawn enabled, although the Mac disables the switch for a harness without caller approval support. The change from the first drawing is owner decision 6 amended (2026-11-15) |
| `workflows/generate-refused` | `workflows/generate` | Danger note "The workflow agent is already starting or running." | `W/WorkflowVM+Generate.swift:12` |
| `workflows/generate-uncertain` | `workflows/generate` | Warning "The previous workflow agent request was interrupted before its run ID was received. …"; Generate stays enabled | `W/WorkflowVM+BuilderSession.swift:85-86`; the Mac does not block |
| `workflow-editor/generate-starting` | `edit-with-agent` | Title, "Generating" badge, empty canvas with a note, request and "Starting workflow builder…"; no Apply | Note: design wording; title, request: fixture |
| `workflow-editor/generate-working` | `generate-starting` | Adds Pause and Cancel run | `W/WorkflowView.swift:216-229` |
| `workflow-editor/generate-ready` | `edit-with-agent` | Draft on the canvas, "Draft saved" badge, "Open generated draft", closing line "Draft saved · 6 nodes" | `W/WorkflowView.swift:196-203`; closing line: design wording; draft is the Node selected canvas as a stand-in |
| `workflow-editor/generate-failed` | `generate-starting` | Failed badge, reason, composer open | Reason: fixture |

Not drawn: a cancelled Generate (it shares `agent-cancelled`, owner decision 14). The request sheet of Edit with agent has no builder pill, so it needs no options state.

### G-RUN-ACTIONS: messages and goal

Group "Messages and goal". Bases: `workflow-run/on-demand` for messages and `workflow-run/graph-needs-you` (its pane GOAL block) for the goal.

| Route | Derived from | Shows | Copy source |
| --- | --- | --- | --- |
| `workflow-run/orchestrator-selected` | `on-demand` | The root orchestrator selected; decision line, one earlier exchange, composer "Message the orchestrator" | Decision line `W/WorkflowRunStatus.swift:89`; composer label and placeholder: design wording (the Mac has no root orchestrator composer); exchange: fixture |
| `workflow-run/orchestrator-steering-open` | `orchestrator-selected` | A new message sent; "Waiting for the orchestrator to respond"; composer locked. Covers the in-flight engine states: classifying, queued boundary, turn reserved, discussing | Design wording over the engine's unsettled steering states |
| `workflow-run/orchestrator-steering-unavailable` | `orchestrator-selected` | Composer locked with "Answer the run's open question first." and a link to Needs you | Design wording for the engine refusal `steering_question_pending` |
| `workflow-run/orchestrator-steering-waiting` | `on-demand` | Engine state `awaiting_caller`: the orchestrator's reply is a question; caption "The orchestrator asked a question. Reply to continue."; composer open, placeholder "Reply to the orchestrator"; no Needs you glyph and no new status word | Design wording; question: fixture |
| `workflow-run/orchestrator-steering-cancelling` | `on-demand` | Run status `cancelling`: top bar badge "Cancelling" (the running-style spinner badge, since no cancelling badge exists), no Pause or Cancel run; composer locked "Messages are off — this run is cancelling" | Lock text follows the approved lane lock text ("Messages are off — this run was cancelled"); the badge is a design choice; the canvas is the on-demand base fixture and is not redrawn for cancelling |
| `workflow-run/orchestrator-steering-unknown` | `on-demand` | Engine state `delivery_unknown`: the sent message captioned "Delivery unknown" with "Harflow couldn't confirm the orchestrator received this message. It will not be sent again."; composer locked until the engine settles it | Design wording aligned with the approved caller-approval phrasing |
| `workflow-run/node-message-queued` | `on-demand` | Queued bubble with Cancel; separate Send now control | Approved task message states (`H.laneParts.queue`) |
| `workflow-run/node-message-refused` | `node-message-queued` | "Send now isn't available. This operation can't be interrupted safely."; the message stays queued | Approved `screens-messages.js` copy |
| `workflow-run/node-message-unavailable` | `on-demand` | Node not started; composer locked "This node has no issued task or child workflow to message yet." | `W/WorkflowActivityMessageComposer.swift:17` |
| `workflow-run/messages-unsupported` | `on-demand` | Composer locked with the copy of `task/message-unsupported` | Approved copy |
| `workflow-run/revise-goal` | `graph-needs-you` goal block | "Goal · revision 2", "Revised workflow goal" prefilled, shared-answering note, Cancel, Save goal | `W/WorkflowGoalView.swift:54` (note), `W/WorkflowVM+Goal.swift:16-17` |
| `workflow-run/goal-revised` | `graph-needs-you` goal block | "Goal · revision 3", assessment, Revision history disclosure, Revise goal… | "Goal · revision": `W/WorkflowGoalView.swift:16`; assessment: fixture (the Mac default is "unverifiable") |
| `workflow-run/revise-goal-unavailable` | `graph-needs-you` goal block | Revise goal… disabled with the reason "Waiting for workers to finish." | The reason is the engine's `goal_revision_reason` (fixture text); displayed via `W/WorkflowGoalView.swift:74-76` |
| `workflow-run/revise-goal-answered-elsewhere` | `graph-needs-you` goal block | "Already answered by the caller", the caller's answer and "Your saved draft" | `W/WorkflowInteractionOutcomeView.swift:15-28`; classes of the approved answered-elsewhere cards |
| `workflow-run/revise-goal-failed` | `revise-goal` | "Couldn't save the goal." with the engine message; the draft is kept | Message: fixture |

Known base issue: the approved `workflow-run/graph-needs-you` pane clips its Publish changes approval card (flex shrink); the derived goal states give it `flex:none`; the approved template is unchanged.

Steering is drawn for the root orchestrator only (owner decision 7: confirmed). The contract holds one open conversation at a time and refuses another with `steering_busy`. Engine evidence: HarflowMCP `src/harflow_mcp/workflow_steering.py` (the steering states and the unsettled set), the `cancelling` refusal and the `awaiting_caller` window.

Not drawn: the child-workflow node's message target ("Message the child workflow orchestrator"); "The selected Activity target is refreshing."; the steering states stale, expired, dismissing, dismissed and command refused, and Dismiss (with `dismiss_pending_settlement`), which the owner decided on 2026-11-20 ([Orchestrator conversation](orchestrator-steering-held.md)); Dismiss was then added to the open, waiting and unknown states above.

### G-RESOURCES: resource slots

Group "Resource states" (base `resources/slots`).

| Route | Derived from | Shows | Copy source |
| --- | --- | --- | --- |
| `resources/not-enabled` | `slots` | "Resource slots are not enabled" | `MWF/ResourceSlots/ResourceSlotsAssembly.swift:57-64,89` |
| `resources/unsupported` | `slots` | "Resource slots are unsupported", "phase-slots.v1" | `MWF/ResourceSlots/ResourceSlotsAssembly.swift:57-64,89` |
| `resources/unavailable` | `slots` | "Resource slots are unavailable" with Retry | `MWF/ResourceSlots/ResourceSlotsAssembly.swift:57-64,89` |
| `resources/unavailable-permission` | `unavailable` | The engine's message replaces the default, so a permission refusal stays folded into unavailable (owner decision 12) | Message: fixture |
| `resources/empty` | `slots` | "No resource slots" | `MWF/ResourceSlots/ResourceSlotsAssembly.swift:57-64,89` |
| `resources/stale` | `slots` | Populated page with "Showing the last successful observations. Refresh failed." and Retry | `MWF/ResourceSlots/ResourceSlotsAssembly.swift:47` |
| `resources/over-capacity` | `slots` | "3 of 2 in use · above capacity", a third used cell with a warning outline, "Phase capacity is overcommitted" | `MWF/ResourceSlots/ResourceSlotsAssembly.swift:161` (value), `:153` (detail); the outline is a design addition |

Not drawn: "Refreshing resource observations…"; capacity unavailable; capacity that differs between reads; cleanup-service warnings; the 256-lease note.

### G-STATS: statistics

Group "Statistics states" (base `statistics/overview`).

| Route | Derived from | Shows | Copy source |
| --- | --- | --- | --- |
| `statistics/empty` | `overview` | "No finished work in this retained history." | `MWF/Statistics/StatisticsProjection.swift:60` (title); the Mac text "or adjust the filters" is dropped |
| `statistics/error` | `overview` | "History is incomplete or unavailable. No totals are shown." with Retry | `MWF/Statistics/StatisticsHistoryWorker.swift:121` |
| `statistics/stale` | `overview` | "Showing the last complete snapshot. Refresh failed: …" and Retry refresh | `MWF/Statistics/StatisticsVM.swift:128`; reason: fixture |
| `statistics/partial-accounting` | `overview` | Reported cost as a partial sum with its execution count, "$157.20" "from 148 of 284 executions; Codex, Vibe and Antigravity don't report cost"; the By harness cost as a partial sum with "N of M executions" ($104.90, 118 of 130; $52.30, 30 of 38) and "Unavailable" for harnesses where none reported; the usage accounting line "Partial · 212 of 284 independent executions · 340 execution records." Amended 2026-11-23 (see [Partial Statistics cost](#partial-statistics-cost-2026-11-23)); the drawing of 2026-11-15 read "Unavailable" for the total | Caption: design wording derived from the Mac usage-chart sentence; counts and sums: fixture |
| `statistics/all-time` (retired 2026-11-21) | `overview` | Historical drawing: All time selected (owner decision 11: the Mac's 90 day option was not adopted); "Retained history only. Retention: 90 days; selected ranges may exceed retained history." | `MWF/Statistics/StatisticsProjection+Metrics.swift:57-60`; old design at `statistics/all-time` in `3101abe` |
| `statistics/unsupported` | `overview` | "Statistics are unavailable in this runtime" | Design wording (the Mac shows a technical command message) |

Not drawn (`MWF/Statistics/StatisticsProjection+Metrics.swift:57-60`): "History retention is disabled." and "History retention window is unknown."

### Not drawn

- No 1000 × 620 variants of any of these states (owner decision 9).
- The items listed under each family above.

### Owner decisions (2026-11-15)

The owner answered the open questions on 2026-11-15 (decision "Workflow and capacity states", relayed by the coordinator).

| # | Decision | Applied in |
| --- | --- | --- |
| 1 | Approve all 54 states | The 54 states drawn earlier are `approved` and their guides read "Approved by the owner · 2026-11-15."; the six states drawn on these answers were approved later the same day (see below) |
| 2 | Drop "Search workflows" from the Workflows list | `workflows/list` and the states derived from it; see the control amendment below |
| 3 | Keep Save disabled while the workflow is invalid (as drawn) | `workflow-editor/invalid` unchanged |
| 4 | The delete dialog says unsaved changes are lost, only when there are some | `workflow-editor/delete-confirm` (unsaved) and `delete-confirm-saved` |
| 5 | Keep the Blank workflow and Generate with agent menu | `workflows/new-menu` unchanged |
| 6 | Draw the builder options (fallbacks, effort, turn limit, caller approvals) behind the builder harness pill | `workflows/generate-builder-options` |
| 7 | Steering confirmed; draw waiting for you, cancelling and unknown now | `orchestrator-steering-waiting`, `orchestrator-steering-cancelling`, `orchestrator-steering-unknown` |
| 8 | Plain unsupported wording for Statistics | `statistics/unsupported` unchanged |
| 9 | No 1000 × 620 versions | None drawn |
| 10 | Discard gets a confirmation | `workflow-editor/discard-confirm` |
| 11 | Statistics range "All time" | Historical decision, superseded 2026-11-21 by the Statistics period amendment below. At the time, `statistics/overview` offered 7 days, 30 days and All time and `statistics/all-time` drew it; the Mac's 90 day option was not adopted |
| 12 | A permission refusal stays folded into unavailable | `resources/unavailable-permission` unchanged |
| 13 | The label is "Delete…" | `more-actions`, `more-actions-unsaved` |
| 14 | One shared cancelled state for Edit with agent and Generate | `workflow-editor/agent-cancelled` unchanged |

### Statistics period amendment (2026-11-21)

The owner superseded the 2026-11-15 Statistics range decision: the selector offers only 7 days and 30 days, with 30 days selected by default. The earlier All time decision and `statistics/all-time` drawing remain historical records; the route is retired and redirects to `statistics/overview`. The partial-accounting design remains approved and is not changed by the period amendment; its reported cost was amended separately on 2026-11-23 (see [Partial Statistics cost](#partial-statistics-cost-2026-11-23)).

**Control amendment to an approved screen (2026-11-15).** The approved `workflows/list` drew a "Search workflows" field in its page head. The owner dropped it, consistent with the earlier removal of product search ([ledger](../migration-coverage.md)). The page head now holds the title and New workflow. The change reaches `workflows/list`, `workflows/new-menu` and `workflows/loading` (which mirrors the list, so its real chrome no longer includes the field); `workflows/empty` never had it. The generic field specimen in `components/` is a design system example, not the Workflows screen, and is unchanged. The digest of `workflows/list` is pinned in `tests/minimum-frame.test.mjs` after checking that the diff is only the removed field.

**Approval of the six states (2026-11-15).** The owner approved the six states drawn on these answers, relayed by the coordinator: `workflow-editor/delete-confirm-saved`, `workflow-editor/discard-confirm`, `workflows/generate-builder-options`, `workflow-run/orchestrator-steering-waiting`, `workflow-run/orchestrator-steering-cancelling` and `workflow-run/orchestrator-steering-unknown`, with one change: `workflows/generate-builder-options` also shows each fallback's Effort, Turn limit and Caller approvals switch, and the primary builder's Caller approvals switch, as the Mac editor does, so nothing is lost. All 60 states of this decision are approved; the amended states (`delete-confirm`, `more-actions`, `more-actions-unsaved`, `workflows/list`, `workflows/new-menu`, `workflows/loading`) stay approved under it.

### Partial Statistics cost (2026-11-23)

Status: **Approved by the owner** on 2026-11-23, an amendment of the approved `statistics/partial-accounting`. The owner decided ("yes i want that wording", relayed by the coordinator) that the cost total shows a partial sum when only some executions reported cost, with the count of executions that did, and a note that harnesses which do not report cost (Codex, Vibe, Antigravity) are not included. The unit is executions, matching the screen's coverage lines. "Unavailable" is only for a total or harness where no execution reported. The same rule applies per harness. This supersedes the approved all-or-nothing drawing of 2026-11-15, whose total read "Unavailable" whenever accounting was partial; the state stays approved under the amendment recorded here. The drawing: tile "Reported cost $157.20" with "from 148 of 284 executions; Codex, Vibe and Antigravity don't report cost"; By harness Claude Code "$104.90" with "118 of 130 executions", Opencode "$52.30" with "30 of 38 executions", Codex, Mistral Vibe and Antigravity "Unavailable". The two harness sums and counts add up to the total ($104.90 + $52.30 = $157.20; 118 + 30 = 148). All figures are fixtures, and the denominator 284 is chosen to match the coverage line; the engine's cost denominator can be smaller because it excludes native logical children. Only the derived state changes; `statistics/overview` and its digest are untouched, because the base already draws a complete sum. The earlier drawing is visible at `8ec4d38`.

**Data availability.** HarflowMCP `6ef3c0c0` (read through git objects): `docs/contracts.md`, "Cost and observed model (`statistics-cost-model.v1`)", gives every execution fact `cost_usd` (null is unknown, never zero), `cost_provenance`, `cost_additive` and `requested_harness`, and the page `cost_coverage {eligible_executions, available_executions}` for the whole snapshot (example `contracts/v1/ctl-statistics-page-cost-reported-and-silent.json`: 2 of 3). The contract says to sum `cost_usd` over rows with `cost_additive: true`, so a reported-cost sum and its overall counts are exposed. Per-harness counts are not engine fields: a client derives them by grouping the execution facts of a complete generation by `requested_harness`, as HarflowMac does (`StatisticsProjection.swift:78-83`). No engine need results. Only Claude Code and opencode report a cost, matching the note. App change: HarflowMac `27b722aa` computes the same counts ("Reported by N of M executions", `StatisticsProjection.swift:110-124`) but returns no value unless every eligible execution reported (`guard amounts.count == eligible`), so the app must show the partial sum when it implements this design.

### Deviations from the Mac

- Save is disabled while the workflow is invalid, instead of the Mac's alert.
- The status-row glyphs are a design addition.
- The statistics unsupported copy is plain.
- Statistics has no filters, so "or adjust the filters" is dropped.
- The generate form is a page like Run workflow, not a sheet.
- A New workflow menu replaces the two buttons.
- The failed badge is `hd-badge--failed`.
- Discard asks for a confirmation (the Mac discards without asking), and the delete confirmation names unsaved changes when there are some.
- The More actions label is "Delete…" (the Mac reads "Delete").
- The Cancelling badge is the running-style spinner badge with the word Cancelling, because the status vocabulary has no cancelling badge. This is a design choice.
- The Mac nests a full agent editor per fallback (`W/WorkflowAgentEditor.swift:309-323`); the builder options draw it in full. The switch rows are drawn enabled, although the Mac disables the switch for a harness that does not support caller approvals.

<a id="minimum-window-drafts"></a>

## Minimum window

**Approved.** Every loading state, including those at 1000 × 620, is approved, including the later states of [Loading states with a known title](#loading-states-with-a-known-title) (owner, 2026-12-17). `parallel-group/loading-minimum` is retired and opens `parallel-group/loading-known-title-minimum`. On 2026-11-08 the owner decided four sizes ("Yes, take them", relayed by the coordinator): the lane floor is 360, the inspector is 288, the popover is 380 and the top bar meta drops first on the lane screens. Later the same day the owner answered "Yes, approve" to "Approve the 11 minimum-window screens with my three fixes?" (relayed by the coordinator), which approved all 11 states with three fixes: the canvas scrolls, as on Mac; the meta dot is keyboard-focusable and shows its text on focus; and the wrapped "On-demand calls per decision" label at 288 is accepted as it is. The approval decision is "Minimum window". Approval does not establish native fidelity: the lane floor of 360 against Mac's 630 and the popover bounded by the 620 frame are drawing decisions. Six states draw loaded screens, and five more draw their loading, in the 1000 × 620 window with the fixes that window needs. They are derived states: the loaded template runs unchanged and `HFV2.applyMinimum` (`v2/scripts/minimum-frame.js`) wraps, moves or hides existing nodes after rendering; it adds no text. The stylesheet is `v2/styles/minimum-frame.css`, and every selector in it sits under `.hdc-specimen--minimum`. The 1280 × 800 states stay as approved; no approved pixel or copy changed.

| Route | Derived from | Fixes |
| --- | --- | --- |
| `needs-you/waiting-minimum` | `needs-you/waiting` | Sidebar. The representative drawing of the shared sidebar rule |
| `parallel-group/lanes-minimum` | `parallel-group/lanes` | Sidebar, lanes, top bar meta |
| `workflow-run/parallel-minimum` | `workflow-run/parallel` | Sidebar, lanes, top bar meta |
| `workflow-editor/node-selected-minimum` | `workflow-editor/node-selected` | Sidebar, inspector (288), canvas, top bar meta |
| `workflow-editor/orchestrator-minimum` | `workflow-editor/orchestrator` | Sidebar, inspector (288), canvas, top bar meta |
| `menu-bar/busy-minimum` (retired 2026-11-15; opens `menu-bar/busy-approve-once-minimum`) | `menu-bar/busy` | Popover (380 × 560) |

The loading states are the minimum window state of the same screen with its loading skeleton applied: the template runs, then the minimum fixes, then the skeleton (`v2/scripts/catalog.js`), so the skeleton pins the boxes the fixes have laid out. Each declares both a minimum and a skeleton and resolves its template from the loaded route in one hop. Titles read "Loading · 1000 × 620"; they are approved.

| Route | Loading of | Skeleton spec | Fixes |
| --- | --- | --- | --- |
| `needs-you/loading-minimum` | `needs-you/waiting-minimum` | `needs-you` (the approved spec) | Sidebar |
| `parallel-group/loading-minimum` | `parallel-group/lanes-minimum` | `parallel-group-minimum` | Sidebar, lanes, top bar meta |
| `workflow-run/loading-parallel-minimum` | `workflow-run/parallel-minimum` | `workflow-run-parallel-minimum` | Sidebar, lanes, top bar meta |
| `workflow-editor/loading-minimum` | `workflow-editor/node-selected-minimum` | `workflow-editor-minimum` | Sidebar, inspector (288), canvas, top bar meta |
| `menu-bar/loading-minimum` | `menu-bar/busy-approve-once` at 1000 × 620 (it derived from the retired `menu-bar/busy-minimum`) | `menu-bar` (the approved spec) | Popover |

The approved loading specs of the lane screens and the editor draw a shimmering block in place of the top bar meta, which would undo the meta fix. Their minimum variants (`v2/scripts/skeleton-specs.js`) leave the approved specs untouched and change only the meta and where the graph is found: the block is not drawn, the hidden text is removed (the meta is data), the meta leaves the tab order and loses its role, and its dot is hidden, so the loading screen has no focusable meta. The graph placeholder is drawn in the canvas viewport, which keeps its name and scrolls. The meta box keeps the geometry it has in the minimum loaded state. The variant of the editor draws the title block 117 wide, the width of the loaded title at 1000 × 620 (the approved spec draws 150, which is its width at 1280 × 800 and not the loaded one). There is no loading state for `workflow-editor/orchestrator-minimum`: the loaded orchestrator screen has no loading state.
**Evidence.** HarflowMac at `3fdf0e8`, read with `git show 3fdf0e8:<path>`:
- Sidebar: a fixed header, a scrolling list and a fixed footer (`macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/Sidebar/SidebarView.swift:143-147`, `SidebarNativeList.swift:19-20`).
- Lanes: a 630 point floor, scrolling horizontally (`Parallel/ParallelLayout.swift:8-24`, `Parallel/ParallelView.swift:112-117`, same package).
- Inspector: initial 288, minimum 220, maximum 500, canvas minimum 400 (`macos/HfFoundation/HfUI/Sources/HfUI/Style/HfRadius.swift:226-229`; `Workflow/WorkflowInspectorSplit.swift:15-18`).
- Popover: a fixed 380 × 560 frame with a fixed header and footer and a scrolling body (`macos/HfFeatures/MenuBarFeature/Sources/MenuBarFeature/MenuBar/MenuBarView.swift:127-146`, `HfRadius.swift:383,385`).

**What each fix does.**
- **Sidebar.** The navigation and the work sections scroll as one body between the fixed header (44) and footer. This is the rule of the approved 2026-11-06 correction (the New task, Sidebar and Task frames already have it), applied to the static screens. It is drawn on five loaded routes (`needs-you/waiting-minimum` and the four window states with a sidebar: the two lane screens, the node selected editor and the orchestrator) and on the four loading states that carry a sidebar.
- **Lanes.** The effective lane width of the loaded states at 1000 × 620 is 320 points (the templates set a 320 floor inline): three lanes and two gaps need 962 and the detail area is 736. These states use a 360 point floor, the component minimum: 3 × 360 + 2 = 1082, so two whole lanes show (722) and 14 points of the third peek in. The lanes scroll horizontally, are not snapped (Mac does not snap), and the third lane's controls (its composer where it has one) are reached by horizontal scroll and by Tab.
- **Top bar meta.** The meta text drops first on the editor and on both lane screens, as `task/topbar-minimum` does. Every meta element of the top bar keeps its text once in the accessibility tree as visually hidden text, and shows it as a tooltip when the pointer is on the meta or the meta has keyboard focus. The meta is a small focusable target (`tabindex="0"`, `role="note"`) with the catalog focus ring. It is 16 × 16 on all four screens, laid out as before (padding 5 and margin −5 cancel), around a 6 point dot. The editor's dot is its own `.hd-dot`, which the editor template sets to 6 points (the component default is 8). The lane screens and the orchestrator have none, so `applyMinimum` adds one empty, `aria-hidden` dot of 6 points in the tertiary text colour (not the attention colour, which would suggest unsaved changes). Six points is the size the editor already draws, it reads as neutral next to an 8 point attention dot elsewhere, and it keeps the top bar slack: no title or control width changes. The meta has no `title`, so there is no second exposure and no native tooltip. The tooltip sits directly under the meta with no gap, so the pointer can move onto it, and it is above the lanes, the canvas and the inspector. Escape dismisses it, whether hover or focus revealed it; it stays dismissed until both the pointer and the focus have left. The lane meta of `parallel-group/lanes` is the enforcement statement ("Enforced for every agent here: Network: not controlled."); that of `workflow-run/parallel` is "Run started 02:00 · HarflowMCP", which is not one. Measured at 1000 × 620: the editor title goes from 54.92 (cut to an ellipsis, the More actions button squeezed from 26 to 18) to 117.28 untruncated, the button is 26 and the top bar `scrollWidth` is 736 of 736; the `parallel-group/lanes` title goes from 31.67 to 150 (of 150) and the `workflow-run/parallel` title from 98.63 to 173.34 (of 173.34), both with `scrollWidth` equal to `clientWidth`. Adding the dot to the lane screens and the orchestrator changed no title width and no control width: the top bar spacer absorbs the 6 points. In the Chrome accessibility tree the text appears once, as the static text of the focused note. VoiceOver was not run.
- **Canvas.** The graph canvas scrolls, as on Mac (`Workflow/WorkflowCanvas.swift:125` at `3fdf0e8`). The graph layer, and only that layer, is wrapped in a viewport with a thin visible scrollbar; the add-node tray and the zoom control stay over it, and the dot grid scrolls with the graph. The viewport is focusable (`tabindex="0"`, `role="region"`) and carries the canvas label, moved verbatim; the arrow keys scroll it. It scrolls to the graph's own edge: 741 wide in a 448 point viewport, with no blank travel, and no vertical scrolling (the graph is 279.5 tall in 429). The scroll position is 0 when the state renders, as on Mac. The loading state of the editor draws its graph placeholder in the same viewport.
- **Inspector.** The editor inspector is 288 points wide, as Mac opens it. The canvas gains 52 points, from 396 to 448 (the inspector was 340). No field of the inspector is clipped. Fields that wrap at 288 and not at 340: none on `workflow-editor/node-selected`; none that are new there (its three two-line helper texts also wrap at 340). The canvas scrolls (see Canvas).
- **Popover.** The popover is 380 wide and 560 tall (the space below the menu bar is 580), as on Mac. The header and footer stay fixed and the Needs you, Running and Recent sections scroll between them. Its left edge is at 550 and it ends 70 points inside the frame; it was 360 wide.

**Coverage of the sidebar rule.** The rule is drawn on five loaded routes (`needs-you/waiting-minimum` and four app-window states: `parallel-group/lanes-minimum`, `workflow-run/parallel-minimum`, `workflow-editor/node-selected-minimum`, `workflow-editor/orchestrator-minimum`) and, separately, on the four loading states with a sidebar (`needs-you/loading-minimum`, `parallel-group/loading-minimum`, `workflow-run/loading-parallel-minimum`, `workflow-editor/loading-minimum`). Every static template with a sidebar has the structure the rule needs (header, navigation, sections, footer as direct children); `tests/minimum-frame.test.mjs` checks exactly 27 templates: the 22 static screens below plus `new-task/default`, `task/running`, `task/done`, `task/failed` (templates the New task and Task renderers read) and `components/sidebar`. A check in a browser applied the rule to the 22 static screens that have a sidebar, in both appearances, outside the catalog: the header is 44, the footer is inside the frame and the sidebar does not overflow. Those 22 are not drawn as routes. The collapsed rail, the menu bar and the New task, Sidebar and Task frames are outside the rule: the first two have no sidebar column and the frames already have the fix.

**Status of the gaps found at 1000 × 620.**

| Gap | Status |
| --- | --- |
| The static sidebar has no bounded scrolling body, so its header shrinks and its sections compress | Drawn, approved (`needs-you/waiting-minimum` and the four window states with a sidebar; the four loading states with a sidebar are listed separately) |
| `parallel-group/lanes` and `workflow-run/parallel`: the lanes scroll horizontally and the third lane's composer is off screen | Drawn, approved, with a 360 floor (decided by the owner, 2026-11-08). The first measurement said "at least 360 needs 962"; the loaded states use 320, which needs 962, and 360 needs 1082 |
| `workflow-editor/node-selected`: the top bar content overflows by about 2 points | Corrected: the top bar does not overflow, its title and a button are squeezed. Drawn, approved |
| `menu-bar/busy`: the popover is 739 points tall and the frame is 620 | Drawn, approved, at the Mac size of 380 × 560 (width decided by the owner, 2026-11-08) |
| The top bar title of `parallel-group/lanes` is cut to 31.67 of 150 points and that of `workflow-run/parallel` to 98.63 of 173 at 1000 × 620 | Fixed (`parallel-group/lanes-minimum`, `workflow-run/parallel-minimum`): the meta drops first, as the owner decided on 2026-11-08; its dot is focusable and shows the text on hover and focus, as the owner required on 2026-11-08 (the meta was a `title` on a span that keyboard and touch users could not reach). The titles are 150 of 150 and 173.34 of 173.34 points. The `workflow-run/parallel` meta is not an enforcement statement |
| `workflow-editor/orchestrator`: the frame overflows at 1000 × 620 | Fixed (`workflow-editor/orchestrator-minimum`), approved. Measured: the main area is not wider than the frame (736 of 736); the frame's scroll height was 632 of 620. The cause was the visually hidden label of the Instructions field, whose containing block was the frame because the inspector body did not establish one, so it sat 12 points below the frame instead of scrolling with its field. The inspector body is now the containing block, as the sidebar and popover bodies are (part of the inspector fix); the frame measures 620 of 620. At 288 the orchestrator inspector label "On-demand calls per decision" wraps to two lines; it fits one line at 340. Accepted by the owner, 2026-11-08; not restyled |
| The canvas viewport clips the graph at 1000 × 620 (`workflow-editor/orchestrator-minimum` and `workflow-editor/node-selected-minimum`) | Fixed: scrolls like the native canvas (`Workflow/WorkflowCanvas.swift:125` at `3fdf0e8`). A 741 point graph sits in 448 points of canvas (396 before the inspector was 288), and the canvas scrolls horizontally to the last node |
| The rect check at 1000 × 620 between a loading state and its loaded state leaves out the static families' sidebar regions: their loaded sidebar has no bounded scrolling body, so its sections compress by flexbox rather than by design, and two renders of the same compressing layout cannot be held to 0.5 px. The main area is checked | Closed for the five routes below: the check runs on the minimum window states, whose sidebar is bounded, and includes the sidebar regions (within 0.5 points). It stays open for the approved loading states at 1280 × 800 of the other static families, which are not drawn at 1000 × 620 |
| The Loading states at 1000 × 620 for these screens | Drawn, approved: `needs-you/loading-minimum`, `parallel-group/loading-minimum`, `workflow-run/loading-parallel-minimum`, `workflow-editor/loading-minimum`, `menu-bar/loading-minimum`. The other static screens have no loading state at 1000 × 620; the orchestrator has no loading state |

Checks of the loading states, light and dark: the frame is 1000 × 620 and does not overflow; region rects (including the sidebar, the top bar, its title and the meta box, the lanes, the inspector and the popover) match the minimum loaded state within 0.5 points, with one exception: the x position of the zero-width hidden meta of `workflow-run/loading-parallel-minimum` is 0.64 points off, because the integer-width blocks drawn for the title and the badge sum a rounding of 0.64 (checked to 1 point); row rhythm; the two-way data-free allowlist; the loading scan holds neither the meta text nor a title, and no loading meta is focusable (no focusable element is unnamed except the lane composer fields, which carry no name at the base commit either); `aria-busy` and the label; blocked controls; reduced motion (no animation).

**Approved by the owner, 2026-11-08 ("Yes, approve", relayed by the coordinator), with three fixes.**
- The canvas scrolls, as on Mac. Applied to `workflow-editor/node-selected-minimum`, `workflow-editor/orchestrator-minimum` and `workflow-editor/loading-minimum`; see Canvas above.
- The meta dot is keyboard-focusable and shows its text on focus. Applied to the four screens with a meta (the two lane screens, the editor and the orchestrator); see Top bar meta above. Keyboard access of the dropped meta text is therefore not a limitation any more. Not verified: VoiceOver, and native Mac fidelity of the reveal.
- The wrapped "On-demand calls per decision" label at 288 is accepted as it is.

**Superseded: "Decided by the owner, 2026-11-08 ('Yes, take them', relayed by the coordinator): sizing only; the drafts stay provisional."** These four sizing decisions stand; the states are no longer provisional:
- Lane floor: 360 (two lanes visible), not Mac's 630.
- Inspector width: 288, as Mac opens it (minimum 220); it was 340.
- Popover width: 380, as Mac; it was 360. On Mac the popover is bounded by the screen, so the 620 frame is a drawing bound.
- The lane screens' top bar: the meta drops first and the title stays whole.

## Owner decisions of 2026-11-23

Status: **Approved by the owner** on 2026-11-23, decisions S4, S5 and O2 of the stage-4 answers, relayed by the coordinator. They change two approved designs, so they are recorded apart from the provisional drawings that follow them. The owner's answers of the same day to the engine and runtime, harness settings and menu bar approvals amend further approved designs (the ready row of General, the qualification rows and approvals panel of Harnesses and MCP approvals, and the workflow row of the popover), recorded below. Evidence: HarflowMac `27b722aa` (read through git objects only).

| Decision | Owner answer | Reaches |
| --- | --- | --- |
| S4 | Remove "Check for updates". The app pins the runtime to an exact version (`ManagedRuntimeInstaller.swift:177-186`, recorded from the stage-4 reading), so there is no update check to offer. | `settings/general`, `settings/loading-general` |
| S5 | Hide the task store backup, reset and resume until the engine recovery work lands. This removes "Show backup in Finder". | `settings/general`, `settings/loading-general` |
| O2 | First run keeps the implemented runtime pane. The setup checklist (runtime preparation followed by harness registration) is not a first-run step. | `app-states/setup` (retired) |

**Amendment of `settings/general` (S4, S5).** The approved screen drew "Check for updates" on the Harflow runtime row and "Show backup in Finder" beside "Inspect task store". Both controls are removed; the rest of the screen is unchanged. The Harflow runtime row keeps its status line "Harflow runtime 0.9.3 is ready" and the Task store row keeps "Task store is compatible" with "Inspect task store". `settings/loading-general` mirrors the screen, so its skeleton no longer draws or counts the two labels (`v2/scripts/skeleton-specs.js`). The digest of `settings/general` is re-pinned in `tests/minimum-frame.test.mjs` after checking that the diff is only these two controls: the test reinserts both buttons at their exact positions and compares the result with the digest of the approved template, and `tests/skeleton.test.mjs` lists the screen among the intentional changes. The earlier design is visible at `be78fa4`.

**What the app would change.** HarflowMac at `27b722aa` draws "Show backup in Finder" in the store recovery panel (`macos/HfFeatures/SettingsFeature/Sources/SettingsFeature/General/StoreRecoveryPanel.swift:45`); the app removes it. A search of that tree finds no "Check for updates" control, so the removal there is nothing to change. Task store backup, reset and resume stay in the engine; this decision removes only the app surface.

**Ready row of `settings/general` (2026-11-23, engine and runtime approval, answer 4).** The approved ready row read "Harflow runtime 0.9.3 is ready" with no detail. The owner amended it to the app's copy: "Harflow runtime is ready" with the detail "MCP registrations are managed separately in Harnesses.", keeping the done glyph. The digest of `settings/general` is re-pinned in `tests/minimum-frame.test.mjs`: restoring the earlier row reproduces the digest of `257610e`, and reinserting the two controls of the earlier amendment reproduces the digest of the approved template. The earlier design is visible at `257610e`.

**Qualification rows, approvals panel and placeholder of `settings/harnesses` and `settings/mcp-approvals` (2026-11-23, harness settings approval, answers 1, 3 and 5).** The approved qualification section drew Claude Code and Mistral Vibe Ready, Codex "Codex needs sign-in: run codex login, then refresh.", Opencode Ready and Antigravity not found. It now draws Claude Code, Codex and Mistral Vibe Ready (the approved populated example), Opencode "No native qualification for this harness" with no action and no glyph, and Antigravity unchanged; there is no sign-in state, because neither the engine nor the app models one and native qualification targets Claude Code, Codex and Vibe only (G-HARNESS). `settings/mcp-approvals` shares the page, so it follows. Its approvals panel also draws, under the first note, the config path `~/.claude/settings.json` and the engine's read detail "Global rules apply to future sessions. Harness deny rules and project overrides still apply.", a Refresh button after Add approval, and the placeholder "server/tool or server/*" (Vibe keeps "server/tool" in `settings/mcp-approvals-vibe`). Nothing else on either page changes. `settings/loading-harnesses` and `settings/loading-mcp-approvals` replace the qualification rows, the harness list and the open panel with placeholders and count only the Refresh button of the page head, so their specs and allowlists do not change; `tests/skeleton.test.mjs` lists both pages among the intentional changes and pins that. The digests are re-pinned in `tests/minimum-frame.test.mjs` (`settings/harnesses` `d45c7727…` to `80434b92…`, `settings/mcp-approvals` `910c7ee1…` to `2a3fd24d…`): restoring the two old qualification rows reproduces the digest of the approved `settings/harnesses`, and restoring them together with the old panel (no path, no detail, no Refresh, the placeholder "server/tool") reproduces the digest of the approved `settings/mcp-approvals`, with the length difference checked. The earlier design is visible at `e1c9230`.

**Workflow row of the approved popover (2026-11-23, menu bar approval, answer 5).** The approved popover drew the retired step count "2/4" on its workflow row. The owner replaced it with the elapsed time, as the run top bar decision of 2026-11-20 did for the sidebar row ([run-top-bar.md](run-top-bar.md)): the row meta reads "06:31". The amendment is made once, in the base `menu-bar/busy` (a retired route whose template stays as the base of the approval states), so it reaches `menu-bar/busy-approve-once`, `menu-bar/approval-stale`, `menu-bar/answered-elsewhere` and the 1000 × 620 twin of `menu-bar/busy-approve-once`, the `menu-bar/loading` skeleton (which replaces the rows with placeholders and draws no meta) and the states of the menu bar record derived from them. The parallel group row ("1/3") is unchanged. The digests are re-pinned in `tests/minimum-frame.test.mjs` (`menu-bar/busy` `958939dc…` to `a25356f8…`, `menu-bar/busy-approve-once` `b1eb8a1b…` to `555fc44f…`, `menu-bar/approval-stale` `52e9acad…` to `4ba5f314…`, `menu-bar/answered-elsewhere` `70e91a99…` to `e003b5b2…`): restoring "2/4" on the workflow row reproduces each digest of `e1c9230`. The earlier design is visible at `e1c9230`.

**Retirement of `app-states/setup` (O2).** The owner decided that first run keeps the implemented harness-runtime pane, so the approved checklist (runtime preparation followed by harness registration) is not drawn as a first-run step. The route is retired through `v2/scripts/supersessions.js`; `app-states/setup` opens `harness-runtime/install-required`, with the `/light`, `/dark` and `/system` suffix kept. The template is deleted with the state because no renderer clones it. The old design stays in Git at `be78fa4`. The migration ledger, the screen inventory, the route map and the sentences of this file that said the checklist stays as approved now say it is retired. Harness registration stays in `settings/harnesses`; the qualification step is not part of first run.

**Files.** `v2/scripts/screens-settings.js`, `v2/scripts/screens-menu-bar.js`, `v2/scripts/skeleton-specs.js`, `v2/scripts/screens-app-states.js`, `v2/scripts/registry.js`, `v2/scripts/supersessions.js`, `tests/minimum-frame.test.mjs`, `tests/skeleton.test.mjs`, `tests/v2.test.mjs`.

## By screen

Each screen links here from the overview. The decision that covers it is listed first.

### `overview`

Not a design state. It indexes the current design.

### `new-task`

Approved 2026-11-09: `new-task/centered-starting-plain`, the starting state without a status row ([record](#starting-row-and-runtime-card)).

Approved 2026-11-15: `new-task/centered-model-loading`, `centered-model-unavailable`, `centered-model-not-installed`, `centered-model-truncated`, `centered-model-empty`, the model picker states, and the Model field of `new-task/centered-harness-open` ([record](#model-picker-states)).

Approved 2026-11-15: `new-task/centered-model-default`, the default tag drawn on Cursor's suggestions ([record](#model-picker-states)).

Approved 2026-11-19: `new-task/centered-repository-empty`, `centered-repository-recents`, `centered-repository-hover`, `centered-repository-focus`, `centered-repository-invalid`, the repository picker ([design record](repository-picker.md)).

[approval.md](approval.md) (base states), [m04-proposal.md](m04-proposal.md) (composer and task options), [m04-centered-composer-proposal.md](m04-centered-composer-proposal.md) (centered composer).

### `sidebar`

[m04-proposal.md](m04-proposal.md) and [m04-centered-composer-proposal.md](m04-centered-composer-proposal.md) (the sidebar body scrolls as one bounded area). Centered shell redraws: [Centered and transcript redraws](#centered-and-transcript-redraws).

### `task`

[approval.md](approval.md) (base states), [d2b-observation-approval.md](d2b-observation-approval.md) (activity transcript), [m05-task-screen-approval.md](m05-task-screen-approval.md) (status, actions, top bar, changes, events, artifacts, layout). Transcript redraws: [Centered and transcript redraws](#centered-and-transcript-redraws). Queued messages and approval states: [Queued messages and approval states](#queued-messages-and-approval-states) (approved 2026-11-15; `task/approval` is retired and opens `task/approval-exact`). Loading with a known title: [Loading states with a known title](#loading-states-with-a-known-title) (provisional drafts).

### `parallel-group`

[approval.md](approval.md). Lane decisions of 2026-11-12 and the undrawn lane and group states: [Parallel group lane decisions](#parallel-group-lane-decisions) (approved 2026-11-12). Loading with the group title shown: [Loading states with a known title](#loading-states-with-a-known-title) (approved 2026-12-17; the three earlier parallel group loading states are retired).

### `needs-you`

[approval.md](approval.md). Approval states: [Queued messages and approval states](#queued-messages-and-approval-states) (approved 2026-11-15).

### `menu-bar`

[approval.md](approval.md). Approval states: [Queued messages and approval states](#queued-messages-and-approval-states) (approved 2026-11-15). `menu-bar/busy` and `menu-bar/busy-minimum` are retired and open `menu-bar/busy-approve-once` and `menu-bar/busy-approve-once-minimum`.

Approved 2026-11-23: fourteen popover states with 1000 × 620 twins (runtime not ready, a failed refresh, the stages of answering a question, unsupported questions, unavailable workflow status) ([record](menu-bar-and-notifications.md)). The workflow row of the approved popovers shows the elapsed time instead of "2/4" ([amendment](#owner-decisions-of-2026-11-23)).

### `notifications`

Approved 2026-11-23: `notifications/banners`, the banners Harflow posts, with no action buttons ([record](menu-bar-and-notifications.md)). Settings → General notification permission rows are `settings/notifications-*` ([record](menu-bar-and-notifications.md)).

### `workflows`

[approval.md](approval.md).

New workflow menu and Generate states: [Workflow and capacity states](#workflow-and-capacity-states) (approved by the owner on 2026-11-15). The search field was dropped from `workflows/list` ([Owner decisions](#owner-decisions-2026-11-15)).

### `workflow-editor`

[approval.md](approval.md), including the 2026-11-03 connector style and builder pane amendments.

Validation, Edit with agent, More actions and Generate states: [Workflow and capacity states](#workflow-and-capacity-states) (approved by the owner on 2026-11-15).

### `workflow-run`

[approval.md](approval.md). Approved 2026-11-15: `workflow-run/lane-message-undeliverable` and its 1000 × 620 version ([Queued messages and approval states](#queued-messages-and-approval-states)).

Messages and goal states: [Workflow and capacity states](#workflow-and-capacity-states) (approved by the owner on 2026-11-15).

Approved by the owner on 2026-11-20 (relayed by the coordinator): the run top bar ([record](run-top-bar.md)), the run pane ([record](parallel-run-pane.md)), the held orchestrator conversation states ([record](orchestrator-steering-held.md)) and the run message locks ([record](run-message-locks.md)). The run pane toggle is new behaviour the owner chose to add (the Mac cannot hide its run sidebar today). `orchestrator-steering-command-refused`, drawn on those answers, was approved the same day after the owner viewed it. Amended on the same day, still approved: `orchestrator-steering-open`, `-waiting` and `-unknown` carry Dismiss ([amendment](orchestrator-steering-held.md)). The four top bar states the owner did not choose are retired ([Retired designs](#retired-designs)).

### `resources`

[approval.md](approval.md).

Resource states: [Workflow and capacity states](#workflow-and-capacity-states) (approved by the owner on 2026-11-15).

### `statistics`

[approval.md](approval.md).

Statistics states: [Workflow and capacity states](#workflow-and-capacity-states) (approved by the owner on 2026-11-15); `statistics/partial-accounting` amended 2026-11-23 ([Partial Statistics cost](#partial-statistics-cost-2026-11-23)).

### `settings`

[approval.md](approval.md). Approved 2026-11-23: the seven `settings/runtime-*` and five `settings/store-*` states of General, and the amended ready row of `settings/general` ([record](engine-and-runtime.md)). Approved 2026-11-23: four notification permission rows of General ([record](menu-bar-and-notifications.md)). Approved 2026-11-23: nineteen harness registration, qualification and MCP approval states of Harnesses ([record](harness-settings.md)); the qualification rows of `settings/harnesses`, the approvals panel and placeholder of `settings/mcp-approvals` are amended ([amendment](#owner-decisions-of-2026-11-23)).

### `app-states`

[approval.md](approval.md). `app-states/setup` is retired and opens `harness-runtime/install-required` (owner decision 2026-11-23, [record](#owner-decisions-of-2026-11-23)); the runtime update draft never superseded it ([record](#starting-row-and-runtime-card)). Approved 2026-11-23: `contract-refused`, `capability-missing`, `engine-call-failed`, `engine-call-timed-out` and `store-unusable`, each with a 1000 × 620 twin ([record](engine-and-runtime.md)). `app-states/engine-error` is retired and opens `app-states/engine-call-failed`.

### `harness-runtime`

[m04-proposal.md](m04-proposal.md). Accepted deviation of 2026-11-14: a failed listing shows the engine message as the status line ([record](#accepted-deviations-2026-11-14)). Approved 2026-11-15: `harness-runtime/updating`, the runtime update in the main pane ([record](#starting-row-and-runtime-card)); the sidebar card draft `harness-runtime/installing-sidebar` is retired and opens it. Approved 2026-11-23: `harness-runtime/update-failed` (the populated sidebar stays usable) and `deep-link-held` ([record](engine-and-runtime.md)).

### `brand`

[approval.md](approval.md).

### `foundations`

[approval.md](approval.md).

### `components`

[approval.md](approval.md).

## Moved from

These files were in `v2/docs/` until the information architecture changed. Receipts and sibling repositories that cite the old paths record them as they were.

| Earlier path | Path now |
| --- | --- |
| `v2/docs/approval.md` | `v2/docs/decisions/approval.md` |
| `v2/docs/d2b-observation-approval.md` | `v2/docs/decisions/d2b-observation-approval.md` |
| `v2/docs/d2b-observation-proposal.md` | `v2/docs/decisions/d2b-observation-proposal.md` |
| `v2/docs/m04-proposal.md` | `v2/docs/decisions/m04-proposal.md` |
| `v2/docs/m04-centered-composer-proposal.md` | `v2/docs/decisions/m04-centered-composer-proposal.md` |
| `v2/docs/m05-task-screen-approval.md` | `v2/docs/decisions/m05-task-screen-approval.md` |
| `v2/docs/m05-task-screen-proposal.md` | `v2/docs/decisions/m05-task-screen-proposal.md` |

`v2/docs/migration-coverage.md`, `screen-inventory.md` and `terminology.md` stay where they were.

<a id="pending-launch-discovery-and-controls-provisional"></a>

## Pending-launch discovery and controls

Status: **Approved** by the owner on 2026-11-10, explicitly “Yes, approve this design”. Approved design commit: `83d820f57e6ec2d82cccd3a1e335128332fdb672`. [Approval record, API mapping, exact copy and limits](pending-launch-discovery.md). Sparse sample history does not truncate production history or disable actual overflow. Approval covers only these 21 states. Routes: `task/pending-inventory`, `pending-loading`, `pending-empty`, `pending-failed`, `pending-incomplete`, `pending-waiting`, `pending-preparing`, `pending-preparing-handshake`, `pending-granted`, `pending-not-started`, `pending-unavailable`, `pending-missing`, `pending-recorded`, `pending-handoff-failed`, `pending-stop-confirm`, `pending-stop-confirm-minimum`, `pending-stop-requested`, `pending-stop-requested-minimum`, `pending-stop-uncertain`, `pending-stop-refused`, `pending-waiting-minimum`. Files: `v2/scripts/screens-pending-launches.js`, `v2/styles/pending-launches.css`, `v2/index.html`. Existing approved `task/pending` stays unchanged.

<a id="parallel-group-lane-decisions-provisional"></a>

<a id="parallel-group-lane-decisions"></a>

## Parallel group lane decisions

Status: **Approved** by the owner on 2026-11-12, “Approve all (Recommended)”. Approved design commit: `2153ab1d963709d8fbe77cd0bfd678292202a863`. [Owner decisions and answers of 2026-11-12, approval, coordinator defaults, native citations and open questions](parallel-group-proposal.md). Routes: `parallel-group/lanes-titled`, `lane-menu-open`, `prompt-shown`, `cancel-all-confirm`, `lanes-settled`, `lane-failed`, `lane-cancelled`, `lane-taken-over`, `lane-activity-unavailable`, `lane-history-boundary`, `lane-messages-queued`, `lane-message-delivering`, `lane-message-uncertain`, `lane-message-cancelled`, `group-empty`, `two-lanes`, `loading-two`, `lanes-titled-minimum`, `lane-menu-open-minimum`, `prompt-shown-minimum`, `cancel-all-confirm-minimum`, `lanes-settled-minimum`, `lane-cancelled-minimum`, `lane-failed-minimum` and `group-empty-minimum`. Files: `v2/scripts/states-parallel-lanes.js`, `v2/styles/parallel-lanes.css`, `v2/index.html`. The approved `parallel-group/lanes`, `loading`, `lanes-minimum` and `loading-minimum` stay unchanged.

## Workflow questions

Approved by the owner on 2026-11-17 (“Approve these cards”). Approved design commit: `9093e7515a7759f864c106a210649292209f87e4`. [Proposal, sources, approval and validation limits](workflow-questions.md). Eight new Needs you routes draw a free-text workflow question, usage-limit offered answers, an answer won by the caller with the local draft retained, and an unavailable last-known source, each at 1280 × 800 and 1000 × 620. Files: `v2/scripts/states-workflow-questions.js`, `v2/styles/workflow-questions.css`. Existing approved routes retain their meanings. The drawing portion of open gap 10 is closed for these eight states only; generic stale and transport-unknown outcomes and native implementation remain open. This approval authorizes native Mac implementation of these cards; it does not establish a new retention policy.

## Orchestrator attention cue

The owner approved the three previews on 2026-12-08 after viewing them. The drawing is pinned at `dbb933a` in `v2/scripts/states-orchestrator-attention.js` and `v2/styles/orchestrator-attention.css`.

The orchestrator card shows an amber border and tint, a hand icon, and **Run needs you** when a worker approval requires attention. The worker still owns its approval and the orchestrator card keeps its running status. When the orchestrator waits for a reply, its card shows **Needs you** and the inspector shows the question, reply field and Dismiss control. The worker-approval cue is also drawn at 1000 × 620.

The earlier routes open the approved redesigns. Their source templates remain available to the redraws and related workflow fixtures. Earlier top bar bookmarks open the approved redesigns directly.
