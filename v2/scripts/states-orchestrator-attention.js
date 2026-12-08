/* Approved orchestrator attention redraws of workflow-run states. */
(function () {
  'use strict';
  var H = window.HFV2, T = H.templates, docs = H.componentDocs, family = 'workflow-run';
  var defs = [
    { id:'orchestrator-attention', base:'topbar-no-more', title:'Orchestrator · Run needs you', group:'Run top bar' },
    { id:'orchestrator-attention-minimum', base:'topbar-no-more-minimum', title:'Orchestrator · Run needs you · 1000 × 620', group:'Minimum window', minimum:true },
    { id:'orchestrator-attention-waiting', base:'orchestrator-steering-waiting', title:'Orchestrator · Needs you', group:'Messages and goal', waiting:true }
  ];
  // These source templates remain required if their routes are retired.
  function make(d) {
    var html = T[family + '/' + d.base];
    var start = html.indexOf('<button type="button" class="hd-node hd-node--orchestrator');
    var end = html.indexOf('</button>', start);
    if (start < 0 || end < 0 || html.indexOf('<button type="button" class="hd-node hd-node--orchestrator', start + 1) >= 0) throw new Error('Expected one orchestrator card');
    var card = html.slice(start, end + 9);
    var oldLabel = d.waiting ? 'Orchestrator, locked, selected' : 'Orchestrator, locked';
    var newLabel = d.waiting ? 'Orchestrator, locked, selected, needs you' : 'Orchestrator, locked, run needs you';
    var oldMeta = '<div class="hd-node__meta"><span class="hd-glyph hd-glyph--running is-animated" aria-label="Running"></span>Choosing the next node</div>';
    var cue = '<div class="hd-node__meta hd-orchestrator-attention__cue"><span class="hd-i hd-i--sm hd-i-hand" aria-hidden="true"></span>' + (d.waiting ? 'Needs you' : 'Run needs you') + '</div>';
    if (card.indexOf('aria-label="' + oldLabel + '"') < 0 || card.indexOf(oldMeta) < 0) throw new Error('Expected orchestrator label and running metadata');
    card = card.replace('hd-node--orchestrator', 'hd-node--orchestrator hd-orchestrator-attention')
      .replace('aria-label="' + oldLabel + '"', 'aria-label="' + newLabel + '"')
      .replace(oldMeta, d.waiting ? cue : oldMeta + cue);
    html = html.slice(0, start) + card + html.slice(end + 9);
    if (d.waiting) {
      var activity = '<div style="display:flex;align-items:center;gap:var(--space-2);font-size:13px;line-height:18px;color:var(--text-secondary);"><span class="hd-glyph hd-glyph--running" aria-label="Running"></span><span>Orchestrator is choosing the next node…</span></div>';
      if (html.indexOf(activity) < 0 || html.indexOf(activity) !== html.lastIndexOf(activity)) throw new Error('Expected one leading activity summary');
      html = html.replace(activity, '');
    }
    return html;
  }
  defs.forEach(function (d) {
    var route = family + '/' + d.id;
    Object.defineProperty(T, route, { enumerable:true, configurable:true, get:function () {
      var value = make(d);
      Object.defineProperty(T, route, { enumerable:true, configurable:true, writable:true, value:value });
      return value;
    } });
    docs[route] = '<p><strong>Approved by the owner · 2026-12-08.</strong> An attention cue on the orchestrator points to a run that needs the person. In the worker approval examples the worker still owns the approval. The running metadata remains and “Run needs you” is a run-level cue. When the orchestrator itself awaits the caller, “Needs you” replaces its running metadata and the outdated activity summary is removed. This drawing adds no interaction or authority. The approved drawing is pinned at HarflowDesign <code>dbb933a</code>. HarflowMac <code>00e2d7187d7fd694b065f950f6eb18ebf39ce646</code>, <code>macos/HfFeatures/MainWindowFeature/Sources/MainWindowFeature/Workflow/WorkflowStandaloneBar.swift</code> and <code>WorkflowStandaloneActivity.swift</code> project orchestrator running or pending. Derived from <code>workflow-run/' + d.base + '</code> at HarflowDesign <code>1b40c25</code>. See the <a href="docs/decisions/README.md#orchestrator-attention-cue">decision record</a>.' + (d.minimum ? ' The minimum window is 1000 × 620, with a scrolling sidebar and canvas, a narrowed run pane, and top bar metadata on hover and focus.' : '') + '</p>';
    var state = { id:d.id, title:d.title, description:d.waiting ? 'The orchestrator awaits a reply.' : 'A worker approval needs attention in the run.', group:d.group, status:'approved', approval:{ by:'the owner', date:'2026-12-08', decision:'Orchestrator attention cue' } };
    if (d.minimum) { state.description += ' Drawn in the minimum window.'; state.specimenSize = '1000 × 620'; state.source = { renderer:'runQuestions', mount:'orchestrator-attention-minimum' }; }
    H.registerState(family, state);
  });
})();
