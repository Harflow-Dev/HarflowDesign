import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const v2 = path.join(root, 'v2');
const read = file => fs.readFileSync(path.join(v2, file), 'utf8');
const SCRIPT = 'states-settings-over-gate.js';

function loadRuntime(skip = []) {
  const context = vm.createContext({ window: {} });
  context.window = context;
  const scripts = fs.readdirSync(path.join(v2, 'scripts')).filter(name => name !== 'catalog.js' && !skip.includes(name));
  for (const name of ['registry.js', ...scripts.filter(name => name !== 'registry.js')]) vm.runInContext(read(path.join('scripts', name)), context, { filename: name });
  return { H: context.HFV2, context };
}
const { H: HFV2 } = loadRuntime();

const ROUTES = ['settings/over-runtime-gate', 'settings/harnesses-over-runtime-gate', 'harness-runtime/install-required-rail', 'settings/over-runtime-gate-rail'];
const EXPANDED = ROUTES.slice(0, 2), RAIL = ROUTES.slice(2);
const NAMING_RULE = /\bm0\d\b|d2b|propos(al|ed)|native entry|\bG-[A-Z]+\b/i;
const STATUS_WORDS = /provisional|not approved|redraw|draft/i;
const SETUP_LINE = 'Runtime setup required before creating or loading work.';
const BACK = 'Back to runtime setup';
const stateOf = route => { const [f, s] = route.split('/'); return HFV2.findState(HFV2.findFamily(f), s); };
const part = (html, from, to) => html.slice(html.indexOf(from), html.indexOf(to, html.indexOf(from)) + to.length);
const sidebarBody = html => html.slice(html.indexOf('<nav class="hd-nav" aria-label="Main">'), html.indexOf('<div class="hd-sidebar__foot">'));
const tabs = html => part(html, '<div class="hd-tabs"', '</div>');
// A description carries its whole family, whose state list grows with the new states; the state itself must not change.
const card = s => JSON.stringify([s.id, s.title, s.description, s.group, s.status, s.approval, s.approvalNote]);
const own = ({ family, ...rest }) => rest;
const main = html => html.slice(html.indexOf('<main class="hd-main">'), html.indexOf('</main>') + 7);

test('the four states are registered as approved by the owner on 2026-12-13, with status wording only in the guide, and keep a separate list', () => {
  assert.deepEqual([...HFV2.settingsOverGateStates], ROUTES);
  assert.equal(HFV2.engineRuntimeStates.length, 26, 'the engine and runtime list is unchanged');
  for (const route of ROUTES) assert.ok(!HFV2.engineRuntimeStates.includes(route), route);
  for (const route of ROUTES) {
    const state = stateOf(route);
    assert.ok(state, `${route} is registered`);
    assert.equal(state.status, 'approved', route);
    assert.deepEqual({ ...state.approval }, { by: 'the owner', date: '2026-12-13', decision: 'Settings over a runtime gate' }, route);
    assert.equal(state.approvalNote, undefined, `${route} carries no provisional note`);
    assert.ok(HFV2.describe(route).approval.includes('2026-12-13'), route);
    for (const text of [route, state.id, state.title, state.description, state.group || '']) {
      assert.ok(!NAMING_RULE.test(text), `${route}: ${text}`);
      assert.ok(!STATUS_WORDS.test(text), `${route}: ${text}`);
    }
    assert.equal(typeof HFV2.templates[route], 'string', `${route} has a template`);
    const guide = HFV2.componentDocs[route];
    assert.ok(guide.startsWith('<p><strong>Approved by the owner · 2026-12-13.</strong>'), route);
    assert.ok(guide.includes('<code>1b40c25</code>'), `${route} pins the drawing`);
    assert.ok(!/provisional|not approved|proposes/i.test(guide), `${route} guide has no provisional wording`);
    assert.ok(guide.includes('docs/decisions/settings-over-runtime-gate.md'), `${route} links its record`);
    assert.ok(!NAMING_RULE.test(guide), `${route} guide`);
  }
  assert.deepEqual(Array.from(HFV2.findFamily('settings').groups), ['Settings', 'Harflow runtime', 'Task store', 'Harness registration', 'Harness qualification', 'MCP approvals', 'Notifications', 'Loading'], 'no group was added');
});

test('the expanded states are exact derivations of approved templates', () => {
  const cases = [
    ['settings/over-runtime-gate', 'settings/runtime-install-required', 'settings/over-runtime-gate', 'settings/harnesses-over-runtime-gate'],
    ['settings/harnesses-over-runtime-gate', 'settings/harnesses-runtime-not-ready', 'settings/over-runtime-gate', 'settings/harnesses-over-runtime-gate']
  ];
  for (const [route, base] of cases) {
    const html = HFV2.templates[route], approved = HFV2.templates[base];
    assert.notEqual(html, approved, route);
    // Put the approved sidebar body, footer link and tab links back: the approved template is what remains.
    let undone = html.replace(sidebarBody(html), sidebarBody(approved));
    undone = undone.replace(' aria-current="page"', '');
    undone = undone.replace(tabs(html), tabs(approved));
    assert.equal(undone, approved, `${route} changes only the sidebar body, the footer current page and the tab links of ${base}`);
    assert.equal(part(html, '<div class="hd-sidebar__top">', '</div>\n'), part(approved, '<div class="hd-sidebar__top">', '</div>\n'), `${route} keeps the sidebar header`);
    assert.equal(part(html, '<div class="hd-sidebar__foot">', '</aside>').replace(' aria-current="page"', ''), part(approved, '<div class="hd-sidebar__foot">', '</aside>'), `${route} keeps the sidebar footer`);
    assert.equal(html.slice(0, html.indexOf('<aside')), approved.slice(0, approved.indexOf('<aside')), `${route} keeps the app frame`);
    assert.equal(main(html).replace(tabs(html), tabs(approved)), main(approved), `${route} keeps the main pane`);
  }
  // The sidebar is the gate sidebar of the approved window: the same setup line and class.
  const gate = HFV2.templates['harness-runtime/deep-link-held'];
  assert.ok(gate.includes(`<div class="hd-m04-sidebar-gate">${SETUP_LINE}</div>`));
  for (const route of EXPANDED) assert.ok(HFV2.templates[route].includes(`<div class="hd-m04-sidebar-gate">${SETUP_LINE}</div>`), route);
  // The Harnesses page keeps its Open setup button.
  assert.ok(HFV2.templates['settings/harnesses-over-runtime-gate'].includes('<button type="button" class="hd-btn hd-btn--secondary">Open setup</button>'));
  // The Settings state keeps the approved runtime row and the disabled task store row.
  const general = HFV2.templates['settings/over-runtime-gate'];
  assert.ok(general.includes('Install required components') && general.includes('Inspect task store') && general.includes('aria-disabled="true"'));
});

test('the back item is only in the new states, above the setup line, and returns to the gate', () => {
  const holders = Object.keys(HFV2.templates).filter(key => HFV2.templates[key].includes(BACK));
  assert.deepEqual(holders.sort(), ROUTES.filter(route => route !== RAIL[0]).sort(), 'the rail gate has no back item');
  for (const route of EXPANDED) {
    const html = HFV2.templates[route];
    const nav = '<nav class="hd-nav" aria-label="Main"><a class="hd-nav-item" href="#harness-runtime/install-required"><span class="hd-i hd-i-arrow-left" aria-hidden="true"></span><span class="hd-nav-item__label">' + BACK + '</span></a></nav>';
    assert.ok(html.includes(nav), route);
    assert.ok(html.indexOf(nav) < html.indexOf(SETUP_LINE), `${route}: the back item is above the setup line`);
    assert.ok(!/<a class="hd-brand|<a[^>]*><span class="hd-brand/.test(html), `${route}: the brand is not a link`);
    assert.ok(stateOf('harness-runtime/install-required'), 'the back item targets a registered gate');
    // Keyboard order: collapse, back item, footer Settings, appearance; the setup line is static text.
    const order = ['aria-label="Collapse sidebar"', 'href="#harness-runtime/install-required"', 'href="#settings/general" aria-current="page"', 'aria-label="Appearance"'].map(x => html.indexOf(x));
    assert.ok(order.every(i => i > 0) && order.every((i, n) => n === 0 || i > order[n - 1]), `${route} keeps that keyboard order`);
    assert.ok(!/<(a|button)[^>]*>[^<]*Runtime setup required before/.test(html), `${route}: the setup line is static`);
  }
  // The approved gates do not change: their footer Settings item still opens ungated General.
  for (const route of ['harness-runtime/deep-link-held', 'app-states/contract-refused']) assert.ok(!HFV2.templates[route].includes(BACK), route);
});

test('the tabs link to their siblings and the footer Settings item is the current page', () => {
  const general = HFV2.templates['settings/over-runtime-gate'], harnesses = HFV2.templates['settings/harnesses-over-runtime-gate'];
  assert.ok(tabs(general).includes('<a class="hd-tab is-active" role="tab" aria-selected="true" href="#settings/over-runtime-gate"'));
  assert.ok(tabs(general).includes('<a class="hd-tab" role="tab" aria-selected="false" href="#settings/harnesses-over-runtime-gate"'));
  assert.ok(tabs(harnesses).includes('<a class="hd-tab" role="tab" aria-selected="false" href="#settings/over-runtime-gate"'));
  assert.ok(tabs(harnesses).includes('<a class="hd-tab is-active" role="tab" aria-selected="true" href="#settings/harnesses-over-runtime-gate"'));
  for (const route of EXPANDED) {
    const html = HFV2.templates[route];
    assert.equal(html.split('aria-current="page"').length - 1, 1, `${route} marks one current page`);
    assert.ok(html.includes('<a class="hd-nav-item is-active" href="#settings/general" aria-current="page"'), route);
  }
  // aria-current is new: the approved states carry none on these items.
  for (const route of ['settings/runtime-install-required', 'settings/harnesses-runtime-not-ready', 'new-task/sidebar-collapsed']) assert.ok(!HFV2.templates[route].includes('aria-current="page"'), route);
});

test('the collapsed states keep the expand item and the foot items and replace the navigation with one indicator', () => {
  const [gate, over] = [HFV2.templates[RAIL[0]], HFV2.templates[RAIL[1]]];
  const base = HFV2.templates['new-task/sidebar-collapsed'];
  for (const html of [gate, over]) {
    assert.ok(html.includes(part(base, '<div class="hd-rail__top">', '</div>\n')), 'the expand item is kept');
    assert.ok(html.includes('<button class="hd-rail-item" aria-label="Expand sidebar" title="Expand sidebar"><span class="hd-brand__mark" aria-hidden="true"></span></button>'));
    assert.ok(html.includes('<button type="button" class="hd-rail-item" aria-label="Change appearance" title="Appearance">'), 'the appearance item is kept');
    assert.ok(html.includes('aria-label="Settings" title="Settings"'), 'the Settings item is kept');
    for (const name of ['New task', 'Needs you', 'Workflows', 'Resources', 'Statistics']) assert.ok(!html.includes(`aria-label="${name}"`), `${name} is removed from the rail`);
    assert.ok(!html.includes('hd-sidebar'), 'no expanded sidebar');
  }
  // The gate: a non-interactive indicator carrying the setup line.
  const indicator = `<span class="hd-rail-item hd-rail-item--static is-active" role="img" aria-label="${SETUP_LINE}" title="${SETUP_LINE}"><span class="hd-i hd-i-alert" aria-hidden="true"></span></span>`;
  assert.ok(gate.includes(indicator), 'the static indicator');
  assert.ok(!over.includes('hd-rail-item--static'));
  assert.ok(!gate.includes(BACK) && !gate.includes('<a class="hd-rail-item" href="#harness-runtime'), 'no back item on the gate');
  assert.ok(gate.includes('<a class="hd-rail-item" href="#settings/over-runtime-gate-rail" aria-label="Settings" title="Settings">'), 'the gate rail opens Settings over the gate rail');
  // Settings open: the indicator becomes the back link and Settings is current.
  const back = `<a class="hd-rail-item" href="#harness-runtime/install-required-rail" aria-label="${BACK}" title="${BACK}"><span class="hd-i hd-i-arrow-left" aria-hidden="true"></span></a>`;
  assert.ok(over.includes(back));
  assert.ok(over.includes('<a class="hd-rail-item is-active" href="#settings/over-runtime-gate-rail" aria-current="page" aria-label="Settings" title="Settings">'));
  assert.equal(over.split('aria-current="page"').length - 1, 1);
  assert.ok(stateOf('harness-runtime/install-required-rail'), 'the back link targets a registered state');
  // The gate rail is the string template with only the navigation and the main pane replaced.
  const undone = gate.replace('    ' + indicator + '\n', base.slice(base.indexOf('    <a class="hd-rail-item is-active" href="#new-task/default"'), base.indexOf('    <span class="hd-rail__spacer">'))).replace('href="#settings/over-runtime-gate-rail" aria-label="Settings"', 'href="#settings/general" aria-label="Settings"').replace(main(gate), main(base));
  assert.equal(undone, base, 'harness-runtime/install-required-rail changes only the navigation items and the main pane');
  // The gate main is the install-required gate; the Settings main is the approved runtime row, with the tabs unlinked.
  assert.ok(main(gate).includes('Set up Harflow') && main(gate).includes('Install runtime'));
  const row = HFV2.templates['settings/runtime-install-required'];
  assert.equal(main(over).replace(tabs(over), tabs(row)), main(row), 'the Settings main differs from the approved row only in its tabs');
  assert.ok(tabs(over).includes('<a class="hd-tab is-active" role="tab" aria-selected="true" href="#settings/over-runtime-gate-rail"'), 'General is the current tab and stays focusable');
  assert.ok(tabs(over).includes('<a class="hd-tab" role="tab" aria-selected="false" style='), 'Harnesses is inert in the rail state');
  const css = read('styles/settings-over-gate.css');
  assert.ok(css.includes('.hd-rail-item--static') && /cursor:\s*default/.test(css) && css.includes('--static:hover'));
});

test('a changed base throws instead of drawing another screen', () => {
  const EXPECTED = { 'settings/runtime-install-required': EXPANDED.slice(0, 1), 'settings/harnesses-runtime-not-ready': EXPANDED.slice(1), 'new-task/sidebar-collapsed': RAIL };
  const bases = ['settings/runtime-install-required', 'settings/harnesses-runtime-not-ready', 'new-task/sidebar-collapsed'];
  const changes = {
    'settings/runtime-install-required': html => html.replace('aria-label="Main"', 'aria-label="Primary"'),
    'settings/harnesses-runtime-not-ready': html => html.replace('<a class="hd-nav-item is-active" href="#settings/general"', '<a class="hd-nav-item" href="#settings/general"'),
    'new-task/sidebar-collapsed': html => html.replace('title="Statistics"', 'title="Stats"')
  };
  for (const base of bases) {
    const { H, context } = loadRuntime([SCRIPT]);
    const original = H.templates[base];
    const changed = changes[base](original);
    assert.notEqual(changed, original, base);
    Object.defineProperty(H.templates, base, { value: changed, writable: true, configurable: true, enumerable: true });
    vm.runInContext(read(path.join('scripts', SCRIPT)), context, { filename: SCRIPT });
    const affected = ROUTES.filter(route => { try { return typeof H.templates[route] !== 'string'; } catch (error) { return /Block not found/.test(error.message); } });
    assert.deepEqual(affected, EXPECTED[base], `${base}: exactly these routes are refused`);
  }
});

test('every approved route renders byte-identical with and without the new script', () => {
  const without = loadRuntime([SCRIPT]).H;
  // The overview pages are generated from the registry (state counts and links), so they change with every state added.
  const keys = Object.keys(without.templates).filter(key => !key.startsWith('overview/'));
  assert.ok(keys.length > 300);
  for (const key of keys) assert.equal(HFV2.templates[key], without.templates[key], `${key} template`);
  assert.deepEqual(Object.keys(HFV2.templates).filter(key => !(key in without.templates)).sort(), [...ROUTES].sort(), 'the new script adds exactly its four templates');
  const approved = HFV2.registry.families.flatMap(f => f.states.filter(s => s.status === 'approved').map(s => `${f.id}/${s.id}`)).filter(route => !ROUTES.includes(route));
  assert.ok(approved.length > 300);
  for (const route of approved) {
    assert.equal(JSON.stringify(own(HFV2.describe(route))), JSON.stringify(own(without.describe(route))), `${route} description`);
    assert.equal(HFV2.componentDocs[route], without.componentDocs[route], `${route} guide`);
  }
  for (const family of HFV2.registry.families.filter(f => f.id !== 'overview')) {
    const before = without.findFamily(family.id);
    assert.deepEqual(Array.from(family.groups || []), Array.from(before.groups || []), `${family.id} groups`);
    assert.deepEqual(Array.from(family.states.filter(s => !ROUTES.includes(`${family.id}/${s.id}`)).map(card)), Array.from(before.states.map(card)), `${family.id} states`);
  }
});

test('the module is loaded after the harness settings, its stylesheet is linked, and the record and index row exist', () => {
  const html = read('index.html');
  const script = html.indexOf('scripts/states-settings-over-gate.js');
  assert.ok(script > html.indexOf('scripts/states-engine-runtime.js') && script > html.indexOf('scripts/states-harness-settings.js'));
  assert.ok(html.includes('<link rel="stylesheet" href="styles/settings-over-gate.css">'));
  const record = read('docs/decisions/settings-over-runtime-gate.md');
  for (const route of ROUTES) assert.ok(record.includes('`' + route + '`'), `${route} is in the record`);
  for (const letter of ['a', 'b', 'c', 'd', 'e']) assert.equal(record.split(`- (${letter}) `).length - 1, 2, `owner question (${letter}) and its answer`);
  assert.ok(record.includes('Status: **Approved.**') && !/Provisional, not approved/.test(record));
  assert.ok(record.includes('"Go with your picks"') && record.includes('2026-12-13'));
  assert.ok(record.includes('stays deferred') && record.includes('stay row-only') && record.includes('No 1000 × 620 Settings drawing'));
  const index = read('docs/decisions/README.md');
  assert.ok(index.includes('[settings-over-runtime-gate.md](settings-over-runtime-gate.md)'));
  assert.ok(index.includes('| Settings over a runtime gate | Settings and setup | Approved | The owner, 2026-12-13'), 'the index row is approved');
  for (const route of ROUTES) assert.ok(index.includes('`' + route.split('/')[1] + '`') || index.includes('`' + route + '`'), `${route} is in the index row`);
});
