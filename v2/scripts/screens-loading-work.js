// Loading states of the start-work and task screens. Each is drawn from the loaded screen it mirrors: the loaded
// template and renderer run, then HFV2.skeletonize replaces the data regions (patterns in skeleton-specs.js).
(function () {
  'use strict';
  var H = (window.HFV2 = window.HFV2 || {});
  var APPROVAL = { by: 'the owner', date: '2026-11-08', decision: 'Loading states' };
  var SIDEBAR_APPROVAL = { by: 'the owner', date: '2026-11-08', decision: 'Sidebar' };

  function loading(familyId, state) {
    var base = { group: 'Loading', status: 'approved', approval: Object.assign({}, APPROVAL) };
    Object.keys(state).forEach(function (k) { base[k] = state[k]; });
    return H.registerState(familyId, base);
  }

  loading('new-task', {
    id: 'loading', title: 'Loading', description: 'The first listing: the composer options, the repository and the sidebar work rows are placeholders while the greeting, composer frame and navigation are the real screen.',
    skeleton: { of: 'new-task/centered-empty', spec: 'new-task' }
  });
  loading('sidebar', {
    id: 'loading', title: 'Loading', description: 'Running and Recent work rows are placeholders while the navigation, section headings and footer are real.',
    skeleton: { of: 'new-task/centered-empty', spec: 'sidebar' }, approval: Object.assign({}, SIDEBAR_APPROVAL)
  });
  loading('task', {
    id: 'loading', title: 'Loading', description: 'A task being read for the first time: the title, status, transcript and composer options are placeholders; the top bar frame, Events toggle and composer are the real screen.',
    skeleton: { of: 'task/running-stop', spec: 'task' }
  });
  loading('task', {
    id: 'loading-pane', title: 'Loading · Right pane open', description: 'The same first read with the right pane open: tab names are real and the pane body is a placeholder.',
    skeleton: { of: 'task/pane-running-open', spec: 'task-pane' }
  });

  // parallel-group/loading was retired on 2026-12-17: its known-title redraw replaced it (states-titled-loading.js).
  // Its skeleton spec 'parallel-group' stays in skeleton-specs.js because the redraw derives from it.
})();
