/* Settings beside a runtime gate (Web). Approved by the owner on 2026-12-13.
   On the Web, Settings is a screen of the main window, so it has to sit beside the sidebar of a window that cannot load
   work yet, and the collapsed sidebar needs a form under that gate. Each state is an approved template with only the
   blocks it changes replaced, by exact swap, so a changed base throws instead of silently drawing another screen:
   - the sidebar of the install-required gate (the navigation and the lists give way to the setup line) with one back item
     above the line, beside the approved Settings rows (settings/runtime-install-required) or the approved Harnesses note
     (settings/harnesses-runtime-not-ready);
   - the install-required gate with the collapsed sidebar, from the string template new-task/sidebar-collapsed (the markup
     the approved sidebar/centered-collapsed renders from), and the same with Settings open.
   The approved states are not edited; this script only reads their templates. Decision record:
   docs/decisions/settings-over-runtime-gate.md. Display only: no engine calls. */
(function () {
  'use strict';
  var H = (window.HFV2 = window.HFV2 || {});
  var T = (H.templates = H.templates || {});
  var docs = (H.componentDocs = H.componentDocs || {});
  H.settingsOverGateStates = H.settingsOverGateStates || [];

  var APPROVAL = { by: 'the owner', date: '2026-12-13', decision: 'Settings over a runtime gate' };
  var RECORD = '<a href="docs/decisions/settings-over-runtime-gate.md">Decision record</a>';
  var SETUP_LINE = 'Runtime setup required before creating or loading work.';
  var BACK = 'Back to runtime setup';
  var GATE_ROUTE = 'harness-runtime/install-required';
  var RAIL_ROUTE = 'harness-runtime/install-required-rail';
  var RUNTIME_ROW = 'settings/runtime-install-required';
  var HARNESSES_NOT_READY = 'settings/harnesses-runtime-not-ready';
  var RAIL = 'new-task/sidebar-collapsed';

  function swap(html, find, replace, base) {
    var at = html.indexOf(find);
    if (at < 0) throw new Error('Block not found in ' + base + ': ' + find.slice(0, 60));
    if (html.indexOf(find, at + 1) >= 0) throw new Error('Block not unique in ' + base + ': ' + find.slice(0, 60));
    return html.slice(0, at) + replace + html.slice(at + find.length);
  }
  function between(html, open, close, base) {
    var from = html.indexOf(open), to = from < 0 ? -1 : html.indexOf(close, from);
    if (from < 0 || to < 0) throw new Error('Block not found in ' + base + ': ' + open.slice(0, 60));
    if (html.indexOf(open, from + 1) >= 0) throw new Error('Block not unique in ' + base + ': ' + open.slice(0, 60));
    return html.slice(from, to + close.length);
  }
  function lazy(route, make) {
    Object.defineProperty(T, route, {
      enumerable: true, configurable: true,
      get: function () {
        var value = make();
        Object.defineProperty(T, route, { enumerable: true, configurable: true, writable: true, value: value });
        return value;
      }
    });
  }
  function ensureGroup(familyId, name) {
    var family = H.findFamily(familyId);
    if (!family.groups || family.groups.indexOf(name) >= 0) return;
    var at = family.groups.indexOf('Loading');
    family.groups.splice(at < 0 ? family.groups.length : at, 0, name);
  }
  function template(route) {
    var html = T[route];
    if (typeof html !== 'string') throw new Error('No template ' + route);
    return html;
  }
  function mainOf(html, base) { return between(html, '<main class="hd-main">', '</main>', base); }
  function icon(name) { return '<span class="hd-i hd-i-' + name + '" aria-hidden="true"></span>'; }

  // ---- Expanded sidebar ---------------------------------------------------------------------------------------------------
  // The gate sidebar of the approved install-required window (the setup line in place of the navigation and the lists) with
  // one navigation item above the line that returns to the gate. The footer Settings item is the current page.
  function backNav() {
    return '<nav class="hd-nav" aria-label="Main"><a class="hd-nav-item" href="#' + GATE_ROUTE + '">' + icon('arrow-left') +
      '<span class="hd-nav-item__label">' + BACK + '</span></a></nav>';
  }
  function gateSidebar(html, base) {
    var body = between(html, '<nav class="hd-nav" aria-label="Main">', '</section>\n    <div class="hd-sidebar__foot">', base);
    body = body.slice(0, body.length - '<div class="hd-sidebar__foot">'.length).replace(/\s+$/, '');
    html = swap(html, body, backNav() + '\n    <div class="hd-m04-sidebar-gate">' + SETUP_LINE + '</div>', base);
    return swap(html, '<a class="hd-nav-item is-active" href="#settings/general" style="flex: 1;">',
      '<a class="hd-nav-item is-active" href="#settings/general" aria-current="page" style="flex: 1;">', base);
  }
  var TAB_GENERAL_ON = '<a class="hd-tab is-active" role="tab" aria-selected="true" href="#settings/general"';
  var TAB_GENERAL_OFF = '<a class="hd-tab" role="tab" aria-selected="false" href="#settings/general"';
  var TAB_HARNESSES_ON = '<a class="hd-tab is-active" role="tab" aria-selected="true" href="#settings/harnesses"';
  var TAB_HARNESSES_OFF = '<a class="hd-tab" role="tab" aria-selected="false" href="#settings/harnesses"';
  function retarget(html, find, base, href) {
    return swap(html, find, find.replace(/href="[^"]*"/, href === null ? '' : 'href="#' + href + '"').replace(/ $/, ''), base);
  }

  // ---- Collapsed sidebar --------------------------------------------------------------------------------------------------
  var RAIL_NAV_OPEN = '    <a class="hd-rail-item is-active" href="#new-task/default"';
  var RAIL_NAV_CLOSE = 'title="Statistics"><span class="hd-i  hd-i-chart" aria-hidden="true"></span></a>\n';
  var RAIL_SETTINGS = '<a class="hd-rail-item" href="#settings/general" aria-label="Settings" title="Settings">';
  var RAIL_SETTINGS_LINK = RAIL_SETTINGS.replace('#settings/general', '#settings/over-runtime-gate-rail');
  // The setup line in rail form: a static indicator, not a link.
  var RAIL_STATIC = '    <span class="hd-rail-item hd-rail-item--static is-active" role="img" aria-label="' + SETUP_LINE + '" title="' + SETUP_LINE + '">' +
    '<span class="hd-i hd-i-alert" aria-hidden="true"></span></span>\n';
  var RAIL_BACK = '    <a class="hd-rail-item" href="#' + RAIL_ROUTE + '" aria-label="' + BACK + '" title="' + BACK + '">' +
    '<span class="hd-i hd-i-arrow-left" aria-hidden="true"></span></a>\n';

  // The main pane of the install-required gate: the engine-runtime gate box, with the copy of the approved install-required gate.
  function installGate() {
    if (typeof H.engineRuntimeGate !== 'function') throw new Error('No engine runtime gate');
    return H.engineRuntimeGate({
      title: 'Set up Harflow', body: 'The required runtime is not installed.', status: '',
      actions: '<button type="button" class="hd-btn hd-btn--secondary hd-btn--sm">Install runtime</button>'
    });
  }
  function railGate() {
    var html = template(RAIL);
    html = swap(html, between(html, RAIL_NAV_OPEN, RAIL_NAV_CLOSE, RAIL), RAIL_STATIC, RAIL);
    html = swap(html, RAIL_SETTINGS, RAIL_SETTINGS.replace('#settings/general', '#settings/over-runtime-gate-rail'), RAIL);
    return swap(html, mainOf(html, RAIL), installGate(), RAIL);
  }
  function railSettings() {
    var html = railGate();
    html = swap(html, RAIL_STATIC, RAIL_BACK, RAIL_ROUTE);
    html = swap(html, RAIL_SETTINGS_LINK, '<a class="hd-rail-item is-active" href="#settings/over-runtime-gate-rail" aria-current="page" aria-label="Settings" title="Settings">', RAIL_ROUTE);
    var main = mainOf(template(RUNTIME_ROW), RUNTIME_ROW);
    main = retarget(main, TAB_GENERAL_ON, RUNTIME_ROW, 'settings/over-runtime-gate-rail');
    main = retarget(main, TAB_HARNESSES_OFF, RUNTIME_ROW, null);
    return swap(html, mainOf(html, RAIL_ROUTE), main, RAIL_ROUTE);
  }

  // ---- Definitions --------------------------------------------------------------------------------------------------------
  var DEFS = [
    {
      family: 'settings', id: 'over-runtime-gate', group: 'Harflow runtime',
      title: 'Settings · Runtime setup required',
      description: 'Settings beside the sidebar of the install-required window: the sidebar keeps its header and footer, shows one item back to setup above the setup line, and the Harflow runtime row offers the install.',
      build: function () {
        var base = RUNTIME_ROW, html = gateSidebar(template(base), base);
        html = retarget(html, TAB_GENERAL_ON, base, 'settings/over-runtime-gate');
        return retarget(html, TAB_HARNESSES_OFF, base, 'settings/harnesses-over-runtime-gate');
      },
      guide: 'Settings on the Web, where it is a screen of the main window, while the runtime gate holds. The main pane is the approved <a href="#settings/runtime-install-required">Harflow runtime row</a> with the disabled task store row. The sidebar is the install-required gate sidebar of <a href="#harness-runtime/install-required">Runtime · Installation required</a> with one added item, "Back to runtime setup", above the setup line, which returns to that gate; Settings in the footer is the current page. The approved runtime states define rows only; the sidebar beside them is defined here. The same drawing stands for a held task link, which is the install-required gate plus a status line. The approved gate sidebars still link their footer Settings item to <a href="#settings/general">General</a>. On the Mac, Settings stays a separate window.'
    },
    {
      family: 'settings', id: 'harnesses-over-runtime-gate', group: 'Harness registration',
      title: 'Harnesses · Runtime setup required',
      description: 'The Harnesses page beside the sidebar of the install-required window: the note with Open setup stays, and the sidebar gives the way back to setup.',
      build: function () {
        var base = HARNESSES_NOT_READY, html = gateSidebar(template(base), base);
        html = retarget(html, TAB_GENERAL_OFF, base, 'settings/over-runtime-gate');
        return retarget(html, TAB_HARNESSES_ON, base, 'settings/harnesses-over-runtime-gate');
      },
      guide: 'The approved <a href="#settings/harnesses-runtime-not-ready">Harnesses · Runtime not ready</a> page beside the same gate sidebar as <a href="#settings/over-runtime-gate">Settings · Runtime setup required</a>. The page markup is unchanged: Open setup is a button whose target is the install-required gate, the same destination as "Back to runtime setup". The tabs link to their siblings in this pair.'
    },
    {
      family: 'harness-runtime', id: 'install-required-rail',
      title: 'Runtime · Installation required · Sidebar collapsed',
      description: 'The install-required window with the sidebar collapsed: the rail keeps its expand button and its footer, and one static alert item stands for the setup line.',
      build: railGate,
      guide: 'The gate of <a href="#harness-runtime/install-required">Runtime · Installation required</a> with the collapsed sidebar. The rail is the markup of the string template <code>new-task/sidebar-collapsed</code>, which the approved <a href="#sidebar/centered-collapsed">collapsed sidebar</a> renders from: the expand button (the brand mark) and the footer items (appearance cycle, Settings) are kept, and the navigation items are removed, as the expanded gate sidebar removes its navigation. The setup line is drawn as a static alert item (an image with the line as its label), not a link. On the Web, this rail replaces the populated rail of the interactive gated states.'
    },
    {
      family: 'settings', id: 'over-runtime-gate-rail', group: 'Harflow runtime',
      title: 'Settings · Runtime setup required · Sidebar collapsed',
      description: 'Settings beside the collapsed rail of the install-required window: the alert item becomes a back item and Settings in the rail is the current page.',
      build: railSettings,
      guide: 'The Harflow runtime row of <a href="#settings/over-runtime-gate">Settings · Runtime setup required</a> beside the collapsed rail of <a href="#harness-runtime/install-required-rail">Runtime · Installation required · Sidebar collapsed</a>. The static alert item becomes a link with the arrow icon labelled "Back to runtime setup", which returns to that collapsed gate; Settings in the rail is the current page. Keeping Settings in the gated rail is a deliberate change from the Web today. General is the current tab and links to this state; Harnesses is inert here, because the Harnesses page has no collapsed drawing. Settings in the gated rail of the collapsed gate links to this state.'
    }
  ];

  // ---- Registration -------------------------------------------------------------------------------------------------------
  ['Harflow runtime', 'Harness registration'].forEach(function (g) { ensureGroup('settings', g); });
  DEFS.forEach(function (d) {
    var route = d.family + '/' + d.id;
    lazy(route, d.build);
    docs[route] = '<p><strong>Approved by the owner · 2026-12-13.</strong> ' + d.guide + ' The drawing is pinned at HarflowDesign <code>1b40c25</code>. ' + RECORD + '.</p>';
    H.settingsOverGateStates.push(route);
    var state = { id: d.id, title: d.title, description: d.description, status: 'approved', approval: { by: APPROVAL.by, date: APPROVAL.date, decision: APPROVAL.decision } };
    if (d.group) state.group = d.group;
    H.registerState(d.family, state);
  });
})();
