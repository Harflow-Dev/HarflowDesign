# Settings over a runtime gate

Status: **Approved.** Drawn on 2026-11-29 from the owner's instruction of the same day ("Yes, both") to draw Settings beside a runtime gate for the Web: the layout, the way back and the collapsed sidebar. The owner approved the drawing as drawn on 2026-12-13 (see [Owner approval of 2026-12-13](#owner-approval-of-2026-12-13)). The approved drawing is pinned at HarflowDesign `1b40c25`.

## Owner approval of 2026-12-13

The coordinator put the five owner questions below to the owner with a recommendation for each. The owner answered "Go with your picks" (2026-12-13, relayed by the coordinator). The answers:

- (a) Back item: approved as drawn. "Back to runtime setup" sits in a navigation of its own above the setup line and shows only while Settings is open over a gate.
- (b) Rail treatment: approved. The collapsed gate shows the static alert item, which becomes the back link while Settings is open, and Settings stays in the gated rail. On the Web this replaces the populated rail of the interactive gated states.
- (c) The runtime row under `contract_refused` and `capability_missing` stays deferred. No row is drawn.
- (d) The approved `settings/runtime-*` sidebars stay row-only. They are not redrawn beside the gate sidebar.
- (e) No 1000 × 620 Settings drawing, as the approved answer 3 already says.

The four states below are approved with these answers. No drawing changed. The catalog's interactive fixtures of the approved gate states are not redrawn; on the Web, `harness-runtime/install-required-rail` defines the collapsed gate.

## Evidence

HarflowMac at `143a8cb4`, read through git objects only.

- Settings opens under every gate (`MonitorCommands.swift:23-26`), also with the keyboard shortcut ⌘,.
- General makes no runtime call when it opens. Its runtime row shows the live setup state with the same installer action as the gate.
- The task store row is the disabled waiting row while the runtime is not ready (`StoreRecoveryPresentation.swift:150-151`).
- Harnesses loads nothing until the runtime is ready (approved `settings/harnesses-runtime-not-ready`).
- On the Mac, Settings is a separate window. On the Web it is a screen of the main window, so the drawing has to define how it sits beside a gated sidebar and how to get back. The Mac is unchanged.

## What is drawn

All four states are approved. They are built from approved templates by exact swap, so a changed base throws. The main pane of the collapsed gate is the engine-runtime gate box (`H.engineRuntimeGate`) with the install-required copy, because the approved `harness-runtime/install-required` has no string template. No approved state is edited.

| State | Route | Draws |
| --- | --- | --- |
| Settings · Runtime setup required | `settings/over-runtime-gate` | The install-required gate sidebar (header and footer kept, the setup line in place of the navigation and the lists) beside the approved `settings/runtime-install-required` row and the disabled task store row. One item, "Back to runtime setup", sits above the setup line and links to `harness-runtime/install-required`. The footer Settings item is the current page (`aria-current="page"`). The brand is not a link. Keyboard order: collapse, back item, footer Settings, appearance; the setup line is static text. |
| Harnesses · Runtime setup required | `settings/harnesses-over-runtime-gate` | The same sidebar beside the approved `settings/harnesses-runtime-not-ready` page, whose markup is unchanged. Open setup stays a button; its target is the install-required gate, the same as the back item. The General and Harnesses tabs link to the two over-gate states. |
| Runtime · Installation required · Sidebar collapsed | `harness-runtime/install-required-rail` | The install-required gate with the collapsed sidebar. The base is the string template `new-task/sidebar-collapsed`, which is retired as a route but is the markup the approved `sidebar/centered-collapsed` renders from. The kept markup is the expand item (`button.hd-rail-item` with the brand mark) and the foot items (appearance cycle, Settings). The navigation items are removed, and the setup line becomes a static `span.hd-rail-item.hd-rail-item--static` with `role="img"`, the alert icon (hidden from assistive technology) and an `aria-label` equal to the setup line. |
| Settings · Runtime setup required · Sidebar collapsed | `settings/over-runtime-gate-rail` | The same rail with Settings open. The static item becomes a link with the arrow icon labelled "Back to runtime setup" to `harness-runtime/install-required-rail`, and the Settings rail item is the current page. General is the current tab and links to this state; Harnesses is inert, because the Harnesses page has no collapsed drawing. The Settings item of `harness-runtime/install-required-rail` links to this state. |

## Decisions in the drawing

- The approved `settings/runtime-*` states define the Settings rows only. These states define the sidebar beside a gate.
- The back item shows only while Settings is open over a gate. The approved gate states do not change, and their footer Settings link still opens `settings/general`.
- `settings/over-runtime-gate` also stands for a held task link (`harness-runtime/deep-link-held`): that gate is the install-required gate plus a status line, so the sidebar is the same.
- `harness-runtime/update-failed` keeps the populated sidebar (owner answer 1 of the engine and runtime states), so its navigation is the way back. The approved `settings/runtime-update-failed` already draws that row, and no new state is drawn. The same holds for a failed listing, which keeps the navigation and a ready runtime, so it uses the approved `settings/general`. The store waiting row under an update failure is an existing inconsistency with answer 1: the store row waits although the runtime stays usable. It is not changed here.
- The rail above replaces the populated rail of the interactive gated states of the Web (owner answer (b) of 2026-12-13). The catalog renderer is not changed.
- Out of scope: the store gate, which already has an approved link to Settings.

## Owner questions

Answered on 2026-12-13; see the approval above.


- (a) Back item wording and placement: "Back to runtime setup", in a navigation of its own above the setup line, shown only while Settings is open over a gate.
- (b) Rail treatment: the static alert item, its link form while Settings is open, and keeping Settings in the gated rail. That keeping is a deliberate change from the Web today.
- (c) The runtime row under `contract_refused` and `capability_missing`. It is deferred: no row is drawn and no look is proposed.
- (d) The approved `settings/runtime-*` sidebars are row-only, as they are today. Should they be redrawn beside the gate sidebar instead of staying as they are?
- (e) Whether the Web needs a 1000 × 620 Settings drawing. The approved answer 3 says there are none for Settings, so none is drawn.

## Files

`v2/scripts/states-settings-over-gate.js`, `v2/styles/settings-over-gate.css`, `tests/settings-over-gate.test.mjs`.
