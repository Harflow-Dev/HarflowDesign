/* Loading states with a known title. Approved by the owner on 2026-12-17.
   When the title of a task or a parallel group is already known, the loading screen shows it in the top bar instead of
   a shimmering block. Each state is the approved loading state it redraws with that one block changed: the same loaded
   template, the same skeleton spec, minus the title op.
   - Task: the title is known once the work listing has been read, so the sidebar is the loaded one with the task
     selected; everything else is the loading placeholder of task/loading. task/loading stays for a task whose title is
     not known yet (opened before the listing is read, for example from a link on a cold start).
   - Parallel group: the group is opened by its name, so the title is always known; the redraws keep the cold-start
     sidebar of the approved states and only stop shimmering the title. They replaced parallel-group/loading,
     loading-minimum and loading-two, which are retired and redirect here (supersessions.js); the skeleton specs of
     those states stay, because these derive from them.
   Loaded after skeleton-specs.js and states-parallel-lanes.js, whose specs it derives from.

   Loading states with a known workflow name. Approved by the owner on 2026-12-17, answering the owner check the
   decision above left open. The workflow editor and run loading states show the workflow's name in the top bar when it
   is already known, for example from the Workflows list or a sidebar row. Each is the approved loading state it redraws
   with only the title op dropped, as for a parallel group; the cold-start sidebar and every other placeholder stay.
   The earlier states stay for a workflow opened before its name is known (from a link on a cold start). */
(function () {
  'use strict';
  var H = (window.HFV2 = window.HFV2 || {});
  var S = H.skeletonSpecs;
  if (!S || !S['task'] || !S['task-pane'] || !S['parallel-group'] || !S['parallel-group-minimum'] || !S['parallel-group-two']) return;
  if (!S['workflow-editor'] || !S['workflow-editor-minimum'] || !S['workflow-run'] || !S['workflow-run-parallel'] || !S['workflow-run-parallel-minimum']) return;
  var docs = (H.componentDocs = H.componentDocs || {});
  var APPROVAL = { by: 'the owner', date: '2026-12-17', decision: 'Loading states with a known title' };

  var TASK_TITLE = '.hd-m05-window .hd-app .hd-m05-bar__center .hd-topbar__title';
  var GROUP_TITLE = '.hd-app .hd-topbar .hd-topbar__title';
  // The sidebar ops of the task specs: every op inside the sidebar listing.
  var SIDEBAR = /\.hd-nav-item__count|\.hd-nav \.hd-dot|\.hd-rail|\[aria-label="(Running|Recent work)"\]/;

  // `known` names the regions that render loaded fixture text (the title; for a task also the sidebar). The allowlist
  // comparison excludes them; every other string must still be on the approved allowlist, which is copied unchanged.
  function without(base, test, known) {
    var ops = base.ops.filter(function (op) { return !test(op); });
    return Object.assign({}, base, { ops: ops, chrome: Object.assign({}, base.chrome), known: known });
  }
  function taskVariant(base) {
    return without(base, function (op) { return op.sel === TASK_TITLE || SIDEBAR.test(op.sel); }, ['title', 'sidebar']);
  }
  function groupVariant(base) {
    return without(base, function (op) { return op.sel === GROUP_TITLE && op.kind === 'text'; }, ['title']);
  }

  S['task-known-title'] = taskVariant(S['task']);
  S['task-pane-known-title'] = taskVariant(S['task-pane']);
  S['parallel-group-known-title'] = groupVariant(S['parallel-group']);
  S['parallel-group-minimum-known-title'] = groupVariant(S['parallel-group-minimum']);
  S['parallel-group-two-known-title'] = groupVariant(S['parallel-group-two']);
  // The workflow editor and run top bars draw the workflow's name with the same selector as a parallel group.
  S['workflow-editor-known-title'] = groupVariant(S['workflow-editor']);
  S['workflow-editor-minimum-known-title'] = groupVariant(S['workflow-editor-minimum']);
  S['workflow-run-known-title'] = groupVariant(S['workflow-run']);
  S['workflow-run-parallel-known-title'] = groupVariant(S['workflow-run-parallel']);
  S['workflow-run-parallel-minimum-known-title'] = groupVariant(S['workflow-run-parallel-minimum']);

  function doc(route, text) {
    docs[route] = '<p><strong>Approved by the owner · 2026-12-17.</strong> ' + text + ' The approved drawing is pinned at HarflowDesign <code>9709483</code>. <a href="docs/decisions/README.md#loading-states-with-a-known-title">Decision record</a>.</p>';
  }
  function approved(familyId, state, text) {
    doc(familyId + '/' + state.id, text);
    return H.registerState(familyId, Object.assign({ status: 'approved', approval: Object.assign({}, APPROVAL) }, state));
  }

  approved('task', {
    id: 'loading-known-title', title: 'Loading · Title known', group: 'Loading',
    description: 'A task whose title is already known, for example from the sidebar: the top bar shows the title and the sidebar is the loaded one with the task selected; the status, meta, transcript and composer options are placeholders.',
    skeleton: { of: 'task/running-stop', spec: 'task-known-title' }
  }, 'Task · Loading with the title known. The title is drawn as in the loaded screen; the other data regions are those of Task · Loading. Task · Loading remains the state for a task whose title is not known yet.');
  approved('task', {
    id: 'loading-pane-known-title', title: 'Loading · Right pane open · Title known', group: 'Loading',
    description: 'The same read with the right pane open: the top bar shows the known title, tab names are real and the pane body is a placeholder.',
    skeleton: { of: 'task/pane-running-open', spec: 'task-pane-known-title' }
  }, 'Task · Loading with the right pane open and the title known. Task · Loading · Right pane open remains the state for a task whose title is not known yet.');
  approved('parallel-group', {
    id: 'loading-known-title', title: 'Loading · Title known', group: 'Loading',
    description: 'The lanes of a parallel group being read: the top bar shows the group title; the top bar facts, each lane header and its transcript are placeholders on the real lane frames and composers.',
    skeleton: { of: 'parallel-group/lanes', spec: 'parallel-group-known-title' }
  }, 'Parallel group · Loading with the group title shown. A group opens by its name, so its title is always known.');
  approved('parallel-group', {
    id: 'loading-known-title-minimum', title: 'Loading · Title known · 1000 × 620', group: 'Minimum window',
    description: 'The lanes of a parallel group while they are read, in the minimum window: the top bar shows the group title and no meta text, the lane contents are placeholders, and the lanes keep their 360 point floor and scroll horizontally.',
    minimum: { of: 'parallel-group/lanes', fixes: ['sidebar', 'lanes', 'topbar-meta'] }, skeleton: { spec: 'parallel-group-minimum-known-title' }
  }, 'Parallel group · Loading at 1000 × 620 with the group title shown. A group opens by its name, so its title is always known.');
  approved('parallel-group', {
    id: 'loading-two-known-title', title: 'Loading · Member count unknown · Title known', group: 'Lane states',
    description: 'The lane frames while the member count is unknown: the top bar shows the group title; two frames, with the real top bar frame and composers.',
    skeleton: { of: 'parallel-group/two-lanes', spec: 'parallel-group-two-known-title' }
  }, 'Parallel group · Loading with the member count unknown and the group title shown. A group opens by its name, so its title is always known.');

  // ---- Known workflow name ----
  var NAME_APPROVAL = { by: 'the owner', date: '2026-12-17', decision: 'Loading states with a known workflow name' };
  function nameApproved(familyId, state, text) {
    docs[familyId + '/' + state.id] = '<p><strong>Approved by the owner · 2026-12-17.</strong> ' + text + ' Drawn and approved in the commit titled "Approve the known workflow name in the workflow loading states". <a href="docs/decisions/README.md#loading-states-with-a-known-workflow-name">Decision record</a>.</p>';
    return H.registerState(familyId, Object.assign({ status: 'approved', approval: Object.assign({}, NAME_APPROVAL) }, state));
  }

  nameApproved('workflow-editor', {
    id: 'loading-known-title', title: 'Loading · Name known', group: 'Loading',
    description: 'A workflow being opened whose name is already known, for example from the Workflows list: the top bar shows the name; the meta, standalone nodes, canvas graph and inspector fields are placeholders; the toolbar, node tray and zoom are real.',
    skeleton: { of: 'workflow-editor/node-selected', spec: 'workflow-editor-known-title' }
  }, 'Workflow editor · Loading with the workflow name known. The name is drawn as in the loaded screen; the other data regions are those of Workflow editor · Loading, which remains the state for a workflow whose name is not known yet.');
  nameApproved('workflow-editor', {
    id: 'loading-known-title-minimum', title: 'Loading · Name known · 1000 × 620', group: 'Minimum window',
    description: 'A workflow being opened whose name is already known, in the minimum window: the top bar shows the name and no meta text; the standalone nodes, canvas graph and inspector fields are placeholders, the canvas scrolls and the inspector is 288 points wide.',
    minimum: { of: 'workflow-editor/node-selected', fixes: ['sidebar', 'inspector', 'canvas', 'topbar-meta'] }, skeleton: { spec: 'workflow-editor-minimum-known-title' }
  }, 'Workflow editor · Loading at 1000 × 620 with the workflow name known. Workflow editor · Loading · 1000 × 620 remains the state for a workflow whose name is not known yet.');
  nameApproved('workflow-run', {
    id: 'loading-known-title', title: 'Loading · Name known', group: 'Loading',
    description: 'A run being opened on its graph whose workflow name is already known, for example from a sidebar row: the top bar shows the name; the status, meta, standalone nodes, canvas and node pane are placeholders.',
    skeleton: { of: 'workflow-run/on-demand', spec: 'workflow-run-known-title' }
  }, 'Workflow run · Loading with the workflow name known. The node pane title is a node name, not the workflow name, so it stays a placeholder. Workflow run · Loading remains the state for a run whose name is not known yet.');
  nameApproved('workflow-run', {
    id: 'loading-parallel-known-title', title: 'Loading · Parallel view · Name known', group: 'Loading',
    description: 'A run being opened as lanes whose workflow name is already known: the top bar shows the name; the status, meta, each lane and the orchestrator strip are placeholders.',
    skeleton: { of: 'workflow-run/parallel', spec: 'workflow-run-parallel-known-title' }
  }, 'Workflow run · Loading in the Parallel view with the workflow name known. Workflow run · Loading · Parallel view remains the state for a run whose name is not known yet.');
  nameApproved('workflow-run', {
    id: 'loading-parallel-known-title-minimum', title: 'Loading · Parallel view · Name known · 1000 × 620', group: 'Minimum window',
    description: 'A run as lanes whose workflow name is already known, in the minimum window: the top bar shows the name and no meta text; the lane contents are placeholders, and the lanes keep their 360 point floor and scroll horizontally.',
    minimum: { of: 'workflow-run/parallel', fixes: ['sidebar', 'lanes', 'topbar-meta'] }, skeleton: { spec: 'workflow-run-parallel-minimum-known-title' }
  }, 'Workflow run · Loading in the Parallel view at 1000 × 620 with the workflow name known. Workflow run · Loading · 1000 × 620 remains the state for a run whose name is not known yet.');
})();
