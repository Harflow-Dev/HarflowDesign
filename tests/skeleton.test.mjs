import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const v2 = path.join(root, 'v2');
const read = file => fs.readFileSync(path.join(v2, file), 'utf8');

function loadRuntime() {
  const context = vm.createContext({ window: {} });
  context.window = context;
  const scripts = fs.readdirSync(path.join(v2, 'scripts')).filter(name => name !== 'catalog.js');
  for (const name of ['registry.js', ...scripts.filter(name => name !== 'registry.js')]) vm.runInContext(read(path.join('scripts', name)), context, { filename: name });
  return context.HFV2;
}
const HFV2 = loadRuntime();
const json = value => JSON.parse(JSON.stringify(value));
const loadingStates = HFV2.registry.families.flatMap(family => family.states.filter(state => state.skeleton && !state.minimum && state.group === 'Loading' && state.status !== 'provisional' && !/known-title$/.test(state.skeleton.spec)).map(state => ({ family, state, route: `${family.id}/${state.id}` })));
const KINDS = ['rows', 'html', 'custom', 'text', 'fill', 'hide', 'remove', 'disable', 'drop', 'attr', 'settext', 'pin'];
const REGION_KINDS = ['rows', 'html', 'custom'];

// The loaded screen each loading state mirrors, pinned. A loaded reference is an approved, registered state.
const REFERENCES = {
  'new-task/loading': 'new-task/centered-empty',
  'sidebar/loading': 'new-task/centered-empty',
  'task/loading': 'task/running-stop',
  'task/loading-pane': 'task/pane-running-open',
  'needs-you/loading': 'needs-you/waiting',
  'menu-bar/loading': 'menu-bar/busy-approve-once',
  'workflows/loading': 'workflows/list',
  'workflow-editor/loading': 'workflow-editor/node-selected',
  'workflow-run/loading': 'workflow-run/on-demand',
  'workflow-run/loading-parallel': 'workflow-run/parallel',
  'resources/loading': 'resources/slots',
  'statistics/loading': 'statistics/overview',
  'settings/loading-general': 'settings/general',
  'settings/loading-harnesses': 'settings/harnesses',
  'settings/loading-mcp-approvals': 'settings/mcp-approvals'
};

test('every loading state mirrors a pinned, approved and current loaded state', () => {
  assert.ok(loadingStates.length > 0);
  for (const { route, state, family } of loadingStates) {
    assert.ok(route in REFERENCES, `${route} is a known loading state`);
    assert.equal(state.skeleton.of, REFERENCES[route], `${route} mirrors ${REFERENCES[route]}`);
    const loaded = HFV2.describe(state.skeleton.of);
    assert.ok(loaded && loaded.status === 'approved', `${state.skeleton.of} is a registered approved state`);
    assert.ok(!(state.skeleton.of in HFV2.routeRedirects), `${state.skeleton.of} is not retired`);
    assert.equal(state.group, 'Loading');
    assert.ok(family.groups.includes('Loading'), `${family.id} has a Loading group`);
    const d = HFV2.describe(route);
    assert.equal(d.templateKey, loaded.templateKey, `${route} renders the template of its loaded state`);
    assert.equal(d.renderer, loaded.renderer);
    assert.equal(d.mount, loaded.mount);
  }
});

test('the menu bar loading states mirror the Approve once popover and look the same as they did: the request cards are placeholders', () => {
  assert.equal(HFV2.describe('menu-bar/loading').skeleton.of, 'menu-bar/busy-approve-once');
  assert.equal(HFV2.describe('menu-bar/loading-minimum').minimum.of, 'menu-bar/busy-approve-once');
  assert.equal(HFV2.routeRedirects['menu-bar/busy'], 'menu-bar/busy-approve-once');
  // The two popovers differ only in the label of the request's button ...
  const earlier = HFV2.templates['menu-bar/busy'], now = HFV2.templates['menu-bar/busy-approve-once'];
  const button = (label) => `<button type="button" class="hd-btn hd-btn--primary hd-btn--sm">${label}</button>`;
  assert.equal(earlier.replace(button('Approve'), button('Approve once')), now);
  // ... and the spec replaces the whole request list with authored placeholders, so the label is never drawn while loading.
  const op = HFV2.skeletonSpecs['menu-bar'].ops.find(o => o.sel.endsWith('[aria-label="Needs you"] > div:last-child'));
  assert.ok(op && op.kind === 'html');
  assert.ok(!/Approve|Reject/.test(op.html()), 'the placeholders carry no label');
});

test('the amended Settings pages load as placeholders: the qualification rows, the harness list and the approvals panel are replaced, so none of their new text is drawn or allowlisted', () => {
  assert.equal(HFV2.describe('settings/loading-harnesses').skeleton.of, 'settings/harnesses');
  assert.equal(HFV2.describe('settings/loading-mcp-approvals').skeleton.of, 'settings/mcp-approvals');
  for (const key of ['settings-harnesses', 'settings-mcp-approvals']) {
    const spec = HFV2.skeletonSpecs[key];
    assert.ok(spec.ops.some(op => op.kind === 'html' && /section \.hd-form-row$/.test(op.sel)), `${key} replaces every qualification row`);
    assert.ok(spec.ops.some(op => op.kind === 'html' && /nth-child\(2\)$/.test(op.sel)), `${key} replaces the harness list, with the open approvals panel`);
    for (const text of ['Ready', 'No native qualification for this harness', 'Codex needs sign-in: run codex login, then refresh.', '~/.claude/settings.json', 'Add approval', 'server/tool or server/*']) assert.ok(!(text in spec.chrome), `${key} does not allowlist ${text}`);
    assert.equal(spec.chrome['Refresh'], 1, `${key} counts only the Refresh button of the page head`);
  }
});

test('every loading state is approved, carries its own decision and no approval note', () => {
  for (const { route, state } of loadingStates) {
    const decision = route === 'sidebar/loading' ? 'Sidebar' : 'Loading states';
    assert.equal(state.status, 'approved', route);
    assert.deepEqual(json(state.approval), { by: 'the owner', date: '2026-11-08', decision }, route);
    assert.ok(!('approvalNote' in state), `${route} carries no approval note`);
    assert.equal(HFV2.approvalLine(HFV2.findFamily(route.split('/')[0]), state), `Approved by the owner on 2026-11-08 · ${decision}`, route);
  }
  // parallel-group/loading was retired on 2026-12-17 for its known-title redraw, which is tested below.
  assert.equal(loadingStates.length, 15);
});

test('the loading strip shows the decision of its own route', () => {
  const sidebar = HFV2.loadingStrip('Sidebar'), other = HFV2.loadingStrip('Loading states');
  assert.equal(sidebar.heading, 'Approved · Sidebar · Owner 2026-11-08');
  assert.equal(other.heading, 'Approved · Loading states · Owner 2026-11-08');
  assert.match(sidebar.note, /the work rows are shimmering blocks/);
  assert.match(other.note, /its data regions are shimmering blocks/);
  for (const text of [sidebar.heading, sidebar.note, other.heading, other.note]) assert.ok(!/Provisional|needs owner approval/.test(text), text);
  for (const text of Object.values(HFV2.catalogStrips.loading)) assert.ok(!/Provisional|needs owner approval/.test(text), text);
});

test('tripwire: every renderer loading strip is derived from the route decision', () => {
  assert.match(read('scripts/catalog.js'), /options\.decision = \(d\.state\.approval \|\| \{\}\)\.decision;/);
  assert.match(read('scripts/m04-proposal.js'), /loadingStrip = loading \? H\.loadingStrip\(options\.decision\)/);
  assert.match(read('scripts/m05-proposal.js'), /H\.loadingStrip\(options\.decision\)/);
  for (const name of ['m04-proposal.js', 'm05-proposal.js', 'catalog.js']) assert.ok(!/approvedHeading|approvedNote|options\.approved/.test(read('scripts/' + name)), name);
});

test('sidebar/loading replaced sidebar/history-loading; no pending redraw pair names it', () => {
  assert.equal(HFV2.routeRedirects['sidebar/history-loading'], 'sidebar/loading');
  assert.equal(HFV2.findState(HFV2.findFamily('sidebar'), 'history-loading'), null);
  assert.equal(HFV2.resolveRoute('#sidebar/history-loading/dark'), '#sidebar/loading/dark');
  assert.equal(HFV2.resolveRoute('#m04-proposal/history-loading/light'), '#sidebar/loading/light', 'the earlier alias reaches it in one redirect');
  assert.ok(json(HFV2.pendingRedraw).every(pair => !/sidebar\/(loading|history-loading)/.test(pair.older + pair.newer)), 'no pending redraw names a sidebar loading state');
  assert.ok(!('sidebar/loading' in HFV2.routeRedirects));
});

test('specs are complete: frame, label, region ops, valid kinds and an allowlist', () => {
  // The loading drafts at 1000 × 620 (tests/minimum-frame.test.mjs) use the approved specs and their minimum variants.
  const draftSpecs = HFV2.registry.families.flatMap(f => f.states.filter(s => s.skeleton && s.minimum && s.status === 'approved').map(s => s.skeleton.spec));
  assert.equal(draftSpecs.length, 7);
  const knownTitleSpecs = [...KNOWN_TITLE, ...KNOWN_NAME].map(k => k.spec);
  const used = new Set([...loadingStates.map(({ state }) => state.skeleton.spec), ...draftSpecs, ...knownTitleSpecs]);
  for (const key of used) assert.ok(HFV2.skeletonSpecs[key], `spec ${key} exists`);
  for (const [key, spec] of Object.entries(HFV2.skeletonSpecs).filter(([key]) => used.has(key))) {
    assert.ok(spec.frame && /^Loading [A-Z]/.test(spec.label), `${key} has a frame and a label`);
    assert.ok(Array.isArray(spec.ops) && spec.ops.length >= 4, `${key} has ops`);
    for (const op of spec.ops) {
      assert.ok(KINDS.includes(op.kind), `${key}: ${op.kind} is a known kind`);
      assert.ok(typeof op.sel === 'string' && op.sel.startsWith(spec.frame.split(' ')[0]) || op.sel.startsWith('['), `${key}: ${op.sel} is scoped`);
      if (op.kind === 'rows') assert.ok(Number.isInteger(op.count) && op.count > 0 && typeof op.row === 'function');
      if (op.kind === 'html') assert.ok(typeof op.html === 'function' || typeof op.html === 'string');
    }
    assert.ok(spec.ops.some(op => REGION_KINDS.includes(op.kind)), `${key} replaces at least one data region`);
    assert.ok(!(spec.label in spec.chrome), `${key}: the loading label is the frame's own and is not counted as content`);
    for (const [text, n] of Object.entries(spec.chrome)) assert.ok(text.trim() && Number.isInteger(n) && n > 0, `${key}: ${JSON.stringify(text)} has a positive count`);
  }
  assert.notEqual(HFV2.skeletonSpecs['task'].chrome, HFV2.skeletonSpecs['task-pane'].chrome, 'the pane adds its own chrome');
});

test('the authored patterns contain blocks only: no text, digits or hrefs', () => {
  for (const [key, spec] of Object.entries(HFV2.skeletonSpecs)) {
    for (const op of spec.ops.filter(o => ['rows', 'html'].includes(o.kind))) {
      const outputs = [];
      if (op.kind === 'rows') for (let i = 0; i < op.count; i += 1) outputs.push(op.row(i, 32));
      else if (typeof op.html === 'function') for (let i = 0; i < 5; i += 1) outputs.push(op.html({}, i));
      else outputs.push(op.html);
      for (const html of outputs) {
        assert.equal(html.replace(/<[^>]*>/g, '').trim(), '', `${key}: ${op.sel} draws no text`);
        assert.ok(!/href=/.test(html), `${key}: ${op.sel} has no links`);
        assert.ok(!/\d/.test(html.replace(/ (style|class)="[^"]*"/g, '')), `${key}: ${op.sel} has no digits outside style and class`);
        assert.ok(!/aria-label|title=/.test(html), `${key}: ${op.sel} has no accessible names of its own`);
        for (const [, tag] of html.matchAll(/<(span|div|svg|line|hr)\b/g)) assert.ok(tag);
      }
    }
    for (const op of spec.ops.filter(o => o.kind === 'settext')) assert.ok(op.text in spec.chrome, `${key}: ${op.text} is allowlisted`);
    for (const op of spec.ops.filter(o => o.kind === 'attr' && o.value !== null)) assert.ok(op.value in spec.chrome, `${key}: ${op.value} is allowlisted`);
  }
});

const MAIN_AREA_AS_LOADED = ['HarflowMCP · New task', 'HarflowMCP', 'Claude Code · Opus 5.5'];
test('allowlists carry no data: no name, count, time or status from a fixture', () => {
  const DATA = /\b(Fix flaky|Nightly dependency|Review preload|Release checklist|Add retry budget|Migrate events|Opus 5\.5|gpt-6|HarflowMCP|HarflowWeb|Scan lockfiles|Draft upgrade|Security reviewer|Docs checker|\d+ of \d+|in use|waiting)\b/;
  for (const [key, spec] of Object.entries(HFV2.skeletonSpecs)) {
    for (const text of Object.keys(spec.chrome)) {
      // sidebar/loading draws the main area exactly as new-task/centered-empty does, so its pills and caption are listed.
      if (key === 'sidebar' && MAIN_AREA_AS_LOADED.includes(text)) continue;
      assert.ok(!DATA.test(text), `${key}: ${text}`);
      if (/\d/.test(text)) assert.ok(['⌘N', '65%', '70%', '7 days', '30 days', 'Tue 14:32'].includes(text), `${key}: digits only in listed numeric chrome: ${text}`);
    }
  }
});

test('the specs keep the loaded geometry: pinned regions, row counts that fit and one fixed title pattern', () => {
  const source = read('scripts/skeleton-specs.js');
  assert.match(source, /var TITLE = \[190, 140, 168, 120\]/);
  for (const [key, spec] of Object.entries(HFV2.skeletonSpecs)) {
    for (const op of spec.ops.filter(o => REGION_KINDS.includes(o.kind))) assert.ok(op.pin === 'fixed' || op.pin === 'min' || (op.pin === 'none' && /tbody$/.test(op.sel)), `${key}: ${op.sel} pins its region`);
  }
});

test('tripwire: the engine, the shimmer and the render hooks are wired in source', () => {
  const engine = read('scripts/skeleton.js');
  for (const name of ['H.skeletonize', 'H.skeletonScan', 'H.skelBlock']) assert.ok(engine.includes(name), name);
  assert.match(engine, /setAttribute\('aria-busy', 'true'\)/);
  assert.match(engine, /setAttribute\('role', 'group'\)/);
  assert.match(engine, /aria-hidden="true"/, 'blocks are hidden from assistive technology');
  const css = read('styles/skeleton.css');
  assert.match(css, /animation: hd-skel-sheen 1\.4s cubic-bezier\(0\.37, 0, 0\.63, 1\) infinite/);
  assert.match(css, /background-color: var\(--surface-active\)/);
  assert.match(css, /var\(--skeleton-sheen\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\.hd-skel--shimmer \{ animation: none; background-image: none; \}/);
  const tokens = read('styles/tokens.css');
  assert.match(tokens, /--skeleton-sheen: rgba\(255, 255, 255, 0\.75\);/);
  assert.match(tokens, /\[data-theme="dark"\][\s\S]*--skeleton-sheen: rgba\(255, 255, 255, 0\.08\);/);
  const catalog = read('scripts/catalog.js');
  assert.match(catalog, /HFV2\.skeletonize\(host, skeletonSpec\)/);
  assert.match(catalog, /options\.afterRender = applySkeleton/);
  for (const name of ['m04-proposal.js', 'm05-proposal.js']) {
    const source = read(path.join('scripts', name));
    assert.match(source, /options\.afterRender|afterRender\(host\)/, `${name} calls afterRender`);
    assert.match(source, /loading/, `${name} has a loading mount`);
  }
  const html = read('index.html');
  for (const file of ['styles/skeleton.css', 'scripts/skeleton-specs.js', 'scripts/skeleton.js']) assert.ok(html.includes(file), `${file} is loaded`);
});

test('tripwire: the loading mounts keep their guards in source', () => {
  const m04 = read('scripts/m04-proposal.js');
  assert.match(m04, /function input\(e\) \{\n      if \(loading\) return;/);
  assert.match(m04, /if\(loading\)\{ if\(e\.target\.closest\('summary'\)\)e\.preventDefault\(\); if\(!b\|\|!loadingAllows\(b\.dataset\.m04\)\)return; \}/);
  assert.match(m04, /if\(loading\)return;start\(s\);render\(\);/);
  assert.match(m04, /if \(loading\) \{ lastRoute = null; lastState = null; \}/, 'a loading mount keeps no state for the next mount');
  assert.match(read('scripts/m05-proposal.js'), /if \(ext && ext\.loading && !loadingAllows\(a\)\) return;/);
});

test('existing templates are byte-identical to the base commit apart from the token row and the retired mount', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'tests', 'data', 'templates-854caae.json'), 'utf8'));
  // The overview page is generated from the registry, so its counts change with every new state.
  // The status badge and the menu bar's running workflow row follow the owner's canonical task glyphs (2026-11-14).
  // workflows/list: the owner's decision of 2026-11-15 removed its search field; its new digest is pinned in minimum-frame.test.mjs.
  // statistics/overview: the owner's decision of 2026-11-21 removes only the All time period button; minimum-frame.test.mjs verifies that exact deletion.
  // settings/general: the owner's decisions of 2026-11-23 remove Check for updates and Show backup in Finder; minimum-frame.test.mjs reinserts them and compares the digest.
  // menu-bar/busy: the owner's decision of 2026-11-23 draws the elapsed time on the workflow row; minimum-frame.test.mjs restores "2/4" and compares the digest.
  // settings/harnesses and settings/mcp-approvals: the owner's decisions of 2026-11-23 amend the qualification rows and the approvals panel; minimum-frame.test.mjs restores them and compares the digests.
  const CHANGED = new Set(['foundations/colour', 'brand/visual-foundations', 'overview/areas', 'components/status-badge', 'menu-bar/busy', 'workflows/list', 'statistics/overview', 'settings/general', 'settings/harnesses', 'settings/mcp-approvals']);
  const RETIRED = new Set(['m04-proposal/history-loading', 'm04-proposal/centered-starting', 'app-states/setup', 'app-states/engine-error']);
  for (const [key, sha] of Object.entries(manifest)) {
    if (RETIRED.has(key)) { assert.equal(HFV2.templates[key], undefined, `${key} is removed with its state`); continue; }
    assert.equal(typeof HFV2.templates[key], 'string', `${key} still exists`);
    if (CHANGED.has(key)) continue;
    assert.equal(crypto.createHash('sha1').update(HFV2.templates[key]).digest('hex'), sha, `${key} is unchanged`);
  }
  const statistics = HFV2.templates['statistics/overview'];
  const statisticsWithHistoricalOption = statistics.replace('</button></div></div><div class="hd-grid hd-grid--4">', '</button><button type="button" class="hd-seg__item">All time</button></div></div><div class="hd-grid hd-grid--4">');
  assert.notEqual(statisticsWithHistoricalOption, statistics, 'the Statistics period decision removes its one retired option');
  assert.equal(crypto.createHash('sha1').update(statisticsWithHistoricalOption).digest('hex'), manifest['statistics/overview'], 'Statistics changes only by deleting the All time option');
});

test('the shimmer component is drawn in both appearances and its reduced-motion form', () => {
  const state = HFV2.findState(HFV2.findFamily('components'), 'skeleton-shimmer');
  assert.equal(state.status, 'approved');
  assert.deepEqual(json(state.approval), { by: 'the owner', date: '2026-11-08', decision: 'Loading states' });
  assert.ok(!('approvalNote' in state));
  const t = HFV2.templates['components/skeleton-shimmer'];
  assert.ok(t.includes('data-theme="light"') && t.includes('data-theme="dark"'));
  assert.ok(t.includes('hd-skel--shimmer hd-skel--still'), 'the static form is drawn');
  assert.ok(HFV2.componentDocs['components/skeleton-shimmer'].includes('aria-busy'));
});

test('a loading mount refuses blocked actions and lets chrome through (called, not matched)', () => {
  const m04 = HFV2.m04Proposal.model.loadingAllows, m05 = HFV2.m05Proposal.loadingAllows;
  for (const blocked of ['options', 'reset', 'recent', 'older', 'settings', 'qualified', 'created', 'install']) assert.equal(m04(blocked), false, `m04 refuses ${blocked}`);
  assert.equal(m04('collapse'), true, 'the sidebar toggle is chrome in the m04 frames');
  for (const blocked of ['menu', 'stop', 'takeover', 'load-more', 'dialog-close', 'dialog-confirm', 'reveal-notices', 'reveal-enforcement']) assert.equal(m05(blocked), false, `m05 refuses ${blocked}`);
  for (const chrome of ['pane', 'tab-changes', 'tab-artifacts', 'tab-events']) assert.equal(m05(chrome), true, `m05 allows ${chrome}`);
  assert.equal(m05('collapse'), false, 'the task frame has no sidebar toggle action');
});

test('the sidebar spec touches only the sidebar listing and inert controls', () => {
  const spec = HFV2.skeletonSpecs['sidebar'];
  for (const op of spec.ops) {
    if (op.kind === 'disable') continue;
    assert.match(op.sel, /hd-nav|hd-section|hd-rail/, `sidebar spec: ${op.kind} ${op.sel} is in the sidebar`);
  }
  assert.ok(!spec.ops.some(op => /hd-topbar|hd-composer|hd-m04-status/.test(op.sel) && op.kind !== 'disable'), 'the main area is drawn as loaded');
  assert.ok(HFV2.skeletonSpecs['new-task'].ops.some(op => /hd-m04-picker/.test(op.sel) && op.kind === 'fill'), 'new-task/loading keeps its own pills');
});

test('patterns are not shaped by fixtures: equal rows per card, a fixed-count table, uniform approval items, no unnamed control', () => {
  const resources = HFV2.skeletonSpecs['resources'].ops.find(op => /hd-grid--2/.test(op.sel) && op.kind === 'html');
  const counts = [0, 1, 2, 3, 4].map(i => (resources.html({}, i).match(/hd-task-row/g) || []).length);
  assert.equal(new Set(counts).size, 1, 'every card has the same row count');
  const stats = HFV2.skeletonSpecs['statistics'].ops.find(op => /tbody/.test(op.sel));
  assert.equal(stats.kind, 'rows');
  assert.ok(Number.isInteger(stats.count));
  assert.ok(!HFV2.skeletonSpecs['statistics'].ops.some(op => /\btd\b/.test(op.sel)), 'no cell-by-cell conversion of the fixture');
  const mcp = HFV2.skeletonSpecs['settings-mcp-approvals'].ops.find(op => /nth-child\(2\)/.test(op.sel)).html({});
  const harnesses = HFV2.skeletonSpecs['settings-harnesses'].ops.find(op => /nth-child\(2\)/.test(op.sel)).html({});
  assert.equal((mcp.match(/hd-form-row/g) || []).length, 2 * (harnesses.match(/hd-form-row/g) || []).length, 'each item has the same row count beneath it');
  assert.ok(!/<form|<input/.test(mcp));
  assert.ok(HFV2.skeletonSpecs['workflow-editor'].ops.some(op => op.kind === 'fill' && /button\.hd-form-row/.test(op.sel)), 'the fallback disclosure is replaced, not left without a name');
});

// ---- Loading with a known title (approved by the owner on 2026-12-17) ----
// Each redraws an approved loading state with the title shown. The task states keep task/loading for a title that is
// not known yet and draw the loaded sidebar; the parallel group states replaced the earlier ones, which are retired and
// redirect to them. `was` records the frame of each retired state, which the redraw keeps.
const KNOWN_TITLE = [
  { route: 'task/loading-known-title', older: 'task/loading', spec: 'task-known-title', base: 'task', known: ['title', 'sidebar'], retired: false },
  { route: 'task/loading-pane-known-title', older: 'task/loading-pane', spec: 'task-pane-known-title', base: 'task-pane', known: ['title', 'sidebar'], retired: false },
  { route: 'parallel-group/loading-known-title', older: 'parallel-group/loading', spec: 'parallel-group-known-title', base: 'parallel-group', known: ['title'], retired: true,
    was: { group: 'Loading', minimum: null, of: 'parallel-group/lanes' } },
  { route: 'parallel-group/loading-known-title-minimum', older: 'parallel-group/loading-minimum', spec: 'parallel-group-minimum-known-title', base: 'parallel-group-minimum', known: ['title'], retired: true,
    was: { group: 'Minimum window', minimum: { of: 'parallel-group/lanes', fixes: ['sidebar', 'lanes', 'topbar-meta'] }, of: undefined } },
  { route: 'parallel-group/loading-two-known-title', older: 'parallel-group/loading-two', spec: 'parallel-group-two-known-title', base: 'parallel-group-two', known: ['title'], retired: true,
    was: { group: 'Lane states', minimum: null, of: 'parallel-group/two-lanes' } }
];
const KNOWN_TITLE_APPROVAL = { by: 'the owner', date: '2026-12-17', decision: 'Loading states with a known title' };
// Loading with a known workflow name (approved by the owner on 2026-12-17, answering the owner check the known-title
// decision left open). Each draws an approved workflow loading state with only the title op dropped; the earlier state
// stays for a workflow whose name is not known yet.
const KNOWN_NAME = [
  { route: 'workflow-editor/loading-known-title', older: 'workflow-editor/loading', spec: 'workflow-editor-known-title', base: 'workflow-editor' },
  { route: 'workflow-editor/loading-known-title-minimum', older: 'workflow-editor/loading-minimum', spec: 'workflow-editor-minimum-known-title', base: 'workflow-editor-minimum' },
  { route: 'workflow-run/loading-known-title', older: 'workflow-run/loading', spec: 'workflow-run-known-title', base: 'workflow-run' },
  { route: 'workflow-run/loading-parallel-known-title', older: 'workflow-run/loading-parallel', spec: 'workflow-run-parallel-known-title', base: 'workflow-run-parallel' },
  { route: 'workflow-run/loading-parallel-known-title-minimum', older: 'workflow-run/loading-parallel-minimum', spec: 'workflow-run-parallel-minimum-known-title', base: 'workflow-run-parallel-minimum' }
];
const KNOWN_NAME_APPROVAL = { by: 'the owner', date: '2026-12-17', decision: 'Loading states with a known workflow name' };
const stateAt = route => HFV2.findState(HFV2.findFamily(route.split('/')[0]), route.split('/')[1]);

test('loading with a known title: approved states that draw the approved loading state with the title shown', () => {
  assert.deepEqual(json(HFV2.pendingRedraw), [], 'no redraw awaits approval');
  for (const k of KNOWN_TITLE) {
    const state = stateAt(k.route);
    assert.ok(state, `${k.route} is registered`);
    assert.equal(state.status, 'approved', k.route);
    assert.deepEqual(json(state.approval), KNOWN_TITLE_APPROVAL, k.route);
    assert.ok(!('approvalNote' in state), `${k.route} carries no approval note`);
    assert.equal(HFV2.describe(k.route).approval, 'Approved by the owner on 2026-12-17 · Loading states with a known title', k.route);
    assert.equal(state.skeleton.spec, k.spec);
    const guide = HFV2.componentDocs[k.route];
    assert.ok(guide.includes('decisions/README.md#loading-states-with-a-known-title'), `${k.route} links its decision record`);
    assert.ok(guide.startsWith('<p><strong>Approved by the owner · 2026-12-17.</strong>') && guide.includes('<code>9709483</code>'), `${k.route} guide is approved and pins the drawing`);
    assert.ok(!/provisional|not approved|pending/i.test(guide + state.title + state.description), `${k.route} says nothing provisional`);
    const d = HFV2.describe(k.route);
    if (k.retired) {
      assert.equal(stateAt(k.older), null, `${k.older} is retired`);
      assert.equal(HFV2.routeRedirects[k.older], k.route, `${k.older} opens ${k.route}`);
      assert.equal(state.group, k.was.group, `${k.route} sits in the group of ${k.older}`);
      assert.deepEqual(json(state.minimum || null), json(k.was.minimum), `${k.route} has the frame of ${k.older}`);
      assert.equal(state.skeleton.of, k.was.of, `${k.route} mirrors the loaded state of ${k.older}`);
      const loaded = HFV2.describe(k.was.of || k.was.minimum.of);
      assert.equal(d.templateKey, loaded.templateKey);
      assert.equal(d.renderer, loaded.renderer);
    } else {
      const older = stateAt(k.older), o = HFV2.describe(k.older);
      assert.equal(older.status, 'approved', `${k.older} keeps its approval`);
      assert.ok(!(k.older in HFV2.routeRedirects), `${k.older} stays for a title that is not known yet`);
      assert.equal(state.group, older.group, `${k.route} sits in the group of ${k.older}`);
      assert.deepEqual(json(state.minimum || null), json(older.minimum || null), `${k.route} has the frame of ${k.older}`);
      assert.equal(state.skeleton.of, older.skeleton.of, `${k.route} mirrors the loaded state of ${k.older}`);
      assert.equal(older.skeleton.spec, k.base, `${k.older} still draws ${k.base}`);
      assert.equal(d.templateKey, o.templateKey);
      assert.equal(d.renderer, o.renderer);
      assert.equal(d.mount, o.mount);
    }
  }
});

test('loading with a known title: the spec is the approved spec without the title op (and, for a task, without the sidebar ops)', () => {
  const TASK_TITLE = '.hd-m05-window .hd-app .hd-m05-bar__center .hd-topbar__title';
  const GROUP_TITLE = '.hd-app .hd-topbar .hd-topbar__title';
  const sidebar = new Set(HFV2.skeletonSpecs['task'].ops.filter(op => /hd-nav|hd-rail|aria-label="(Running|Recent work)"/.test(op.sel)).map(op => op.sel));
  assert.equal(sidebar.size, 7, 'the task spec has seven sidebar ops');
  for (const k of KNOWN_TITLE) {
    const base = HFV2.skeletonSpecs[k.base], spec = HFV2.skeletonSpecs[k.spec];
    const title = k.base.startsWith('task') ? TASK_TITLE : GROUP_TITLE;
    const dropped = base.ops.filter(op => !spec.ops.includes(op));
    assert.deepEqual(spec.ops, base.ops.filter(op => !dropped.includes(op)), `${k.spec} keeps the other ops in order`);
    assert.deepEqual(json(dropped.filter(op => op.sel === title).map(op => op.kind)), ['text'], `${k.spec} drops the title block`);
    const rest = dropped.filter(op => op.sel !== title);
    if (k.known.includes('sidebar')) assert.deepEqual(new Set(rest.map(op => op.sel)), sidebar, `${k.spec} draws the loaded sidebar`);
    else assert.equal(rest.length, 0, `${k.spec} drops nothing else`);
    assert.deepEqual(json(spec.known), k.known);
    assert.deepEqual(json(spec.chrome), json(base.chrome), `${k.spec} keeps the allowlist of ${k.base}`);
    assert.equal(spec.label, base.label);
    assert.equal(spec.frame, base.frame);
  }
  for (const key of ['task', 'task-pane', 'parallel-group', 'parallel-group-minimum', 'parallel-group-two']) {
    assert.ok(!('known' in HFV2.skeletonSpecs[key]), `the approved spec ${key} shows no known data`);
    assert.ok(HFV2.skeletonSpecs[key].ops.some(op => /hd-topbar__title$/.test(op.sel) && op.kind === 'text'), `the approved spec ${key} still shimmers the title`);
  }
});

test('loading with a known title: its own approved loading strip, and the earlier strips are unchanged', () => {
  const strip = HFV2.loadingStrip('Loading states with a known title');
  assert.equal(strip.heading, 'Approved · Loading states with a known title · Owner 2026-12-17');
  assert.match(strip.note, /^Approved by the owner, 2026-12-17\. /);
  assert.match(strip.note, /the title already known is shown, with the loaded sidebar for a task/);
  assert.equal(HFV2.loadingStrip(undefined).heading, 'Provisional · not approved');
  assert.equal(HFV2.loadingStrip('Loading states').heading, 'Approved · Loading states · Owner 2026-11-08');
});


test('loading with a known workflow name: approved states beside the earlier ones, drawn from the same loaded state', () => {
  for (const k of KNOWN_NAME) {
    const state = stateAt(k.route), older = stateAt(k.older);
    assert.ok(state, `${k.route} is registered`);
    assert.equal(state.status, 'approved', k.route);
    assert.deepEqual(json(state.approval), KNOWN_NAME_APPROVAL, k.route);
    assert.ok(!('approvalNote' in state), `${k.route} carries no approval note`);
    assert.equal(HFV2.describe(k.route).approval, 'Approved by the owner on 2026-12-17 · Loading states with a known workflow name', k.route);
    assert.equal(state.skeleton.spec, k.spec);
    const guide = HFV2.componentDocs[k.route];
    assert.ok(guide.startsWith('<p><strong>Approved by the owner · 2026-12-17.</strong>'), `${k.route} guide is approved`);
    assert.ok(guide.includes('decisions/README.md#loading-states-with-a-known-workflow-name'), `${k.route} links its decision record`);
    assert.ok(!/provisional|not approved|pending/i.test(guide + state.title + state.description), `${k.route} says nothing provisional`);
    assert.ok(older && older.status === 'approved', `${k.older} keeps its approval`);
    assert.ok(!(k.older in HFV2.routeRedirects), `${k.older} stays for a name that is not known yet`);
    assert.equal(older.skeleton.spec, k.base, `${k.older} still draws ${k.base}`);
    assert.equal(state.group, older.group, `${k.route} sits in the group of ${k.older}`);
    assert.deepEqual(json(state.minimum || null), json(older.minimum || null), `${k.route} has the frame of ${k.older}`);
    assert.equal(state.skeleton.of, older.skeleton.of, `${k.route} mirrors the loaded state of ${k.older}`);
    const d = HFV2.describe(k.route), o = HFV2.describe(k.older);
    assert.equal(d.templateKey, o.templateKey);
    assert.equal(d.renderer, o.renderer);
    assert.equal(d.mount, o.mount);
  }
});

test('loading with a known workflow name: the spec is the approved spec without the title op, and nothing else', () => {
  const TITLE = '.hd-app .hd-topbar .hd-topbar__title';
  for (const k of KNOWN_NAME) {
    const base = HFV2.skeletonSpecs[k.base], spec = HFV2.skeletonSpecs[k.spec];
    const dropped = base.ops.filter(op => !spec.ops.includes(op));
    assert.deepEqual(json(dropped.map(op => [op.sel, op.kind])), [[TITLE, 'text']], `${k.spec} drops only the title block`);
    assert.deepEqual(json(spec.known), ['title']);
    assert.deepEqual(json(spec.chrome), json(base.chrome), `${k.spec} keeps the allowlist of ${k.base}`);
    assert.equal(spec.label, base.label);
    assert.equal(spec.frame, base.frame);
    assert.ok(!('known' in base), `the approved spec ${k.base} shows no known data`);
    assert.ok(base.ops.some(op => op.sel === TITLE && op.kind === 'text'), `the approved spec ${k.base} still shimmers the name`);
  }
  // The run's node pane title is a node name, not the workflow name, so it stays a placeholder.
  assert.ok(HFV2.skeletonSpecs['workflow-run-known-title'].ops.some(op => /hd-pane__head \.hd-topbar__title$/.test(op.sel) && op.kind === 'text'));
});

test('loading with a known workflow name: its own approved loading strip', () => {
  const strip = HFV2.loadingStrip('Loading states with a known workflow name');
  assert.equal(strip.heading, 'Approved · Loading states with a known workflow name · Owner 2026-12-17');
  assert.match(strip.note, /^Approved by the owner, 2026-12-17\. /);
  assert.match(strip.note, /the workflow name already known is shown in the top bar/);
  assert.equal(HFV2.loadingStrip('Loading states with a known title').heading, 'Approved · Loading states with a known title · Owner 2026-12-17');
});
