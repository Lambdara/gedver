const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// Small DOM adapter exercises the app's event handlers without a browser dependency.
class Element {
  constructor() {
    this.children = [];
    this.listeners = {};
    this.attributes = {};
    this.style = {};
    this.value = '';
    this.checked = true;
    this.classList = { add() {}, remove() {}, toggle() {} };
  }
  set innerHTML(value) { this.children = []; this.html = value; }
  get innerHTML() { return this.html; }
  append(...children) { this.children.push(...children); }
  getAttribute(key) { return this.attributes[key]; }
  setAttribute(key, value) { this.attributes[key] = value; }
  addEventListener(type, handler) { this.listeners[type] = handler; }
  dispatch(type, extra = {}) { this.listeners[type]?.({ target: this, preventDefault() {}, ...extra }); }
  getComputedTextLength() { return this.textContent.length * 7; }
  getBoundingClientRect() { return { width: 800, height: 600 }; }
}
const nodes = new Map();
const node = (id) => {
  if (!nodes.has(id)) nodes.set(id, new Element());
  return nodes.get(id);
};
const colorInputs = ['single', 'time', 'lineageX', 'lineageDepth'].map((value) => {
  const input = new Element();
  input.value = value;
  input.checked = value === 'single';
  return input;
});
const stored = { 'gedver.locations.v1': JSON.stringify({ Tolbert: { lat: 53.16, lng: 6.36 }, Amsterdam: { lat: 52.37, lng: 4.9 } }) };
// Include static translation targets from the real template.
const staticNodes = [...fs.readFileSync(require.resolve('../src/index.template.html'), 'utf8')
  .matchAll(/<[^>]+data-i18n[^>]*>/g)].map(([tag]) => {
    const id = tag.match(/\bid="([^"]+)"/);
    const element = id ? node(id[1]) : new Element();
    for (const [, key, value] of tag.matchAll(/([\w-]+)="([^"]*)"/g)) element.setAttribute(key, value);
    return element;
  });
const context = {
  document: { documentElement: {}, getElementById: node, createElement: () => new Element(), createElementNS: () => new Element(), querySelectorAll: (selector) => selector.startsWith("[data-i18n") ? staticNodes.filter((element) => element.getAttribute(selector.slice(1, -1))) : selector === "input[name='colorMode']" ? colorInputs : [] },
  localStorage: { getItem: (key) => stored[key], setItem: (key, value) => { stored[key] = value; } },
  FileReader: class { readAsText(file) { this.result = file.text; this.onload(); } },
  Option: class extends Element { constructor(text, value) { super(); this.textContent = text; this.value = value; } },
};
context.window = { GedverCore: require('../src/gedver-core'), addEventListener() {} };
vm.runInNewContext(fs.readFileSync(require.resolve('../src/app.js'), 'utf8'), context);
node('gedcomFile').files = [{ name: 'fixture.ged', text: `0 @I1@ INDI
1 NAME Hendrik/Hindrik /van der Molen/
1 BIRT
2 DATE 1793
2 PLAC Tolbert
1 BAPM
2 DATE 1794
2 PLAC Tolbert
1 DEAT
2 DATE 1870
2 PLAC Amsterdam` }];
node('gedcomFile').dispatch('change');
assert.equal(node('mappedCount').textContent, '3', 'saved coordinates load successfully');
const marker = (place) => node('markerLayer').children.find((m) => m.attributes['aria-label'].startsWith(place + ','));
marker('Tolbert').dispatch('click');
assert.equal(node('selectedPlaceTitle').textContent, 'Tolbert');
assert.equal(node('eventList').children.length, 1, 'person is listed once');
const facts = node('eventList').children[0].children.slice(2);
assert.equal(facts.length, 3, 'all facts are shown');
assert.match(facts[0].className, /is-local/);
assert.match(facts[2].className, /is-elsewhere/);
assert.equal(facts[0].textContent, "Birth · 1793 · Tolbert");
assert.match(facts[1].className, /is-local/);
marker('Amsterdam').dispatch('mouseenter');
assert.equal(node('selectedPlaceTitle').textContent, 'Tolbert', 'hover preserves selected place');
const form = node('selectedCoordinates').children[0];
assert.equal(form.children[0].children[0].value, 53.16);
form.children[0].children[0].value = '53.17';
form.dispatch('submit');
assert.equal(JSON.parse(stored['gedver.locations.v1']).Tolbert.lat, 53.17);
assert.equal(node('selectedPlaceTitle').textContent, 'Tolbert');
node('locationFile').files = [{ name: 'coordinates.json', text: JSON.stringify({ Tolbert: { lat: 53.18, lng: 6.37 } }) }];
node('locationFile').dispatch('change');
assert.equal(JSON.parse(stored['gedver.locations.v1']).Tolbert.lat, 53.18, 'coordinate import still works');
marker('Amsterdam').dispatch('keydown', { key: 'Enter' });
assert.equal(node('selectedPlaceTitle').textContent, 'Amsterdam');
console.log('ok - app selection, grouped facts, saved coordinates, submit and import');

node('locationFile').files = [{ name: 'aliases.json', text: JSON.stringify({
  Tolbert: { lat: 53.18, lng: 6.37 },
  'Old Tolbert': { lat: 53.18, lng: 6.37 },
  'Historic Tolbert': { lat: '53.180', lng: '6.370' },
}) }];
node('locationFile').dispatch('change');
node('gedcomFile').files = [{ name: 'aliases.ged', text: `0 @I1@ INDI
1 NAME First /Person/
1 BIRT
2 DATE 1793
2 PLAC Old Tolbert
1 BAPM
2 DATE 1794
2 PLAC Historic Tolbert
1 DEAT
2 DATE 1870
2 PLAC Tolbert` }];
node('gedcomFile').dispatch('change');
assert.equal(node('markerLayer').children.length, 1, 'identical coordinates produce one marker');
marker('Historic Tolbert/Old Tolbert/Tolbert').dispatch('click');
assert.equal(node('selectedPlaceTitle').textContent, 'Historic Tolbert/Old Tolbert/Tolbert');
assert.equal(node('selectedPlaceMeta').textContent, '3 events');
assert.equal(node('eventList').children.length, 1, 'aliases share a single person card');
const aliasFacts = node('eventList').children[0].children.slice(2);
assert.deepEqual(aliasFacts.map((fact) => fact.textContent), ['Birth · 1793 · Old Tolbert', 'Baptism · 1794 · Historic Tolbert', 'Death · 1870 · Tolbert']);
assert.ok(aliasFacts.every((fact) => fact.className.includes('is-local')), 'all aliases count as local');
const aliasForm = node('selectedCoordinates').children[0];
aliasForm.children[0].children[0].value = '53.18001';
aliasForm.dispatch('submit');
const updated = JSON.parse(stored['gedver.locations.v1']);
for (const name of ['Tolbert', 'Old Tolbert', 'Historic Tolbert']) assert.equal(updated[name].lat, 53.18001);
assert.equal(updated['Historic Tolbert/Old Tolbert/Tolbert'], undefined, 'combined title is never stored as a place');
assert.equal(node('markerLayer').children.length, 1);
node('filterOther').checked = false;
node('filterOther').dispatch('change');
assert.equal(node('selectedPlaceTitle').textContent, 'Old Tolbert/Tolbert', 'selection survives an alias being filtered out');
assert.ok(node('eventList').children[0].children.slice(2).every((fact) => fact.className.includes('is-local')), 'filtered aliases remain local in the full fact list');
console.log('ok - merged location marker, title, original facts, coordinate edits and selection');

node('ancestryOnly').checked = false;
node('ancestryOnly').dispatch('change');
node('filterOther').checked = true;
node('filterOther').dispatch('change');
node('gedcomFile').files = [{ name: 'relationships.ged', text: `0 @I1@ INDI
1 NAME First /Person/
1 BIRT
2 DATE 1900
2 PLAC Amsterdam
1 OCCU Molenmaker
1 OCCU bakker
2 DATE FROM BEF 13 JAN 1890 TO AFT 29 APR 1898
2 PLAC Amsterdam
2 NOTE Een opmerking
1 EVEN
2 TYPE Uitstrooien
2 DATE 1980
2 PLAC Amsterdam
1 EVEN
2 TYPE Ondertrouw
1 EVEN
2 TYPE Handlichting
1 EVEN
2 TYPE Crematie
1 EVEN
2 TYPE Custom description
1 EVEN
2 TYPE move
0 @I2@ INDI
1 NAME Second /Person/
1 BIRT
2 DATE 1910
2 PLAC Amsterdam
0 @F1@ FAM
1 HUSB @I1@
1 WIFE @I2@
1 EVEN
2 TYPE MYHERITAGE:REL_PARTNERS
1 DIV
2 DATE 1950
2 PLAC Amsterdam` }];
node('gedcomFile').dispatch('change');
marker('Amsterdam').dispatch('click');
const firstPersonFacts = () => node('eventList').children.find((row) => row.children[0].textContent === 'First PERSON').children.slice(2);
assert.equal(node('eventList').children[0].children[0].textContent, 'Second PERSON', 'newest birthday first');
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Occupation: Molenmaker'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Partnership · Second PERSON'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Divorce · 1950 · Amsterdam · Second PERSON'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Scattering of ashes · 1980 · Amsterdam'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Marriage banns'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Emancipation'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Cremation'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Custom description'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Move'));
assert.ok(firstPersonFacts().every((fact) => !/No date|Place unknown|●/.test(fact.textContent)));
assert.equal(firstPersonFacts()[0].textContent, 'Occupation · 13-01-1890 to 29-04-1898 · Amsterdam · bakker · Een opmerking');
assert.equal(firstPersonFacts()[0].title, 'FROM BEF 13 JAN 1890 TO AFT 29 APR 1898');
node('languageSelect').value = 'nl';
node('languageSelect').dispatch('change');
assert.equal(stored['gedver.language.v1'], 'nl');
assert.equal(context.document.documentElement.lang, 'nl');
assert.equal(node('selectedPlaceTitle').textContent, 'Amsterdam', 'language change preserves selection');
assert.equal(node('exportLocations').textContent, 'Coördinaten exporteren');
assert.equal(node('zoomIn').attributes['aria-label'], 'Inzoomen');
assert.match(node('selectedPlaceMeta').textContent, /feiten$/);
assert.match(node('eventBreakdown').textContent, /Geboorten/);
assert.equal(firstPersonFacts()[0].textContent, 'Beroep · 13-01-1890 tot 29-04-1898 · Amsterdam · bakker · Een opmerking');
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Partnerschap · Second PERSON'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Verhuizing'));
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Scheiding · 1950 · Amsterdam · Second PERSON'));
node('languageSelect').value = 'en';
node('languageSelect').dispatch('change');
assert.equal(node('exportLocations').textContent, 'Export coordinates');
assert.ok(firstPersonFacts().some((fact) => fact.textContent === 'Occupation: Molenmaker'));
// Reload the app to verify the saved language is applied at startup.
stored['gedver.language.v1'] = 'nl';
vm.runInNewContext(fs.readFileSync(require.resolve('../src/app.js'), 'utf8'), context);
assert.equal(node('languageSelect').value, 'nl');
assert.equal(node('statusLine').textContent, 'Geen GEDCOM geladen');
assert.equal(node('exportLocations').textContent, 'Coördinaten exporteren');
console.log('ok - chronological facts, compact missing values, relationships, date ranges and persisted language');

const generations = Array.from({ length: 15 }, (_, depth) => `0 @G${depth}@ INDI
1 NAME Generation${depth} /Ancestor/
1 BIRT
2 DATE BET 1800 AND 1802
2 PLAC Amsterdam
1 RESI
2 DATE FROM 1820 TO 1830
2 PLAC Amsterdam
${depth < 14 ? `1 FAMC @GF${depth}@` : ''}`);
const families = Array.from({ length: 14 }, (_, depth) => `0 @GF${depth}@ FAM
1 HUSB @G${depth + 1}@
1 CHIL @G${depth}@`);
node('gedcomFile').files = [{ name: 'generations.ged', text: [...generations, ...families].join('\n') }];
node('gedcomFile').dispatch('change');
node('probandSelect').value = 'INDI:G0';
node('probandSelect').dispatch('change');
marker('Amsterdam').dispatch('click');
const generationRow = (depth) => node('eventList').children.find((row) => row.children[0].textContent === `Generation${depth} ANCESTOR`);
for (const [depth, expected] of [[2, 'grootvader'], [3, 'overgrootvader'], [5, 'overoverovergrootvader'], [6, 'over⁴grootvader'], [14, 'over¹²grootvader']]) {
  assert.equal(generationRow(depth).children[1].textContent, `Verwantschap met proband: ${expected} van vaderskant`);
}
assert.equal(generationRow(0).children[2].textContent, 'Geboorte · tussen 1800 en 1802 · Amsterdam');
assert.equal(generationRow(0).children[2].title, 'BET 1800 AND 1802');
assert.equal(generationRow(0).children[3].textContent, 'Woonplaats · 1820 tot 1830 · Amsterdam');
node('languageSelect').value = 'en';
node('languageSelect').dispatch('change');
assert.equal(generationRow(0).children[2].textContent, 'Birth · between 1800 and 1802 · Amsterdam');
assert.equal(generationRow(0).children[3].textContent, 'Residence · 1820 to 1830 · Amsterdam');
assert.equal(generationRow(6).children[1].textContent, 'Relation to proband: paternal great-great-great-great-grandfather');
console.log('ok - compact Dutch ancestry and uncertain dates versus periods in both languages');

node('animationTime').value = node('animationTime').min;
node('animationTime').dispatch('input');
const captions = node('animationLayer').children.map((marker) => marker.children[1]);
assert.equal(captions.length, 15);
const offsets = captions.map((caption) => caption.attributes.transform.slice(10, -1).split(' ').map(Number));
for (let i = 1; i < offsets.length; i++) {
  assert.equal(offsets[i][0], offsets[0][0]);
  assert.equal(offsets[i][1] - offsets[i - 1][1], 18);
}
assert.equal(new Set(captions.map((caption) => caption.attributes.transform)).size, 15);
node('animationStop').dispatch('click');

// Restored radio controls and the rendered color mode must agree after reload.
let timeRamp;
for (const [mode, title] of [['time', 'Event time'], ['lineageX', 'Lineage position'], ['lineageDepth', 'Generation depth']]) {
  const input = colorInputs.find((input) => input.value === mode);
  colorInputs.forEach((radio) => { radio.checked = radio === input; });
  input.dispatch('change');
  assert.equal(stored['gedver.colorMode.v1'], mode);
  if (mode === 'time') timeRamp = node('colorLegendRamp').style.background;
  if (mode === 'lineageDepth') {
    assert.equal(node('colorLegendMin').textContent, 'Generation 14');
    assert.equal(node('colorLegendMax').textContent, 'Generation 0 (proband)');
    assert.equal(node('colorLegendRamp').style.background, timeRamp);
  }
  // Simulate the browser restoring a conflicting radio selection.
  colorInputs.forEach((radio) => { radio.checked = radio.value === 'single'; });
  vm.runInNewContext(fs.readFileSync(require.resolve('../src/app.js'), 'utf8'), context);
  assert.equal(colorInputs.find((radio) => radio.checked).value, mode);
  assert.equal(colorInputs.filter((radio) => radio.checked).length, 1);
  assert.equal(node('colorLegendTitle').textContent, title);
  node('gedcomFile').dispatch('change');
  assert.equal(node('colorLegendTitle').textContent, title);
}
for (const saved of [undefined, 'invalid']) {
  stored['gedver.colorMode.v1'] = saved;
  vm.runInNewContext(fs.readFileSync(require.resolve('../src/app.js'), 'utf8'), context);
  assert.equal(colorInputs.find((radio) => radio.checked).value, 'single');
}
console.log('ok - persisted color modes, matching selection and legend, and safe defaults');

// Exercise playback with a deterministic animation clock.
let nextFrame = 0;
const frames = new Map();
context.window.requestAnimationFrame = (callback) => { frames.set(++nextFrame, callback); return nextFrame; };
context.window.cancelAnimationFrame = (id) => frames.delete(id);
const advance = (time) => {
  const [id, callback] = frames.entries().next().value;
  frames.delete(id);
  callback(time);
};
node('gedcomFile').files = [{ name: 'animation.ged', text: `0 @I1@ INDI
1 NAME Moving /Ancestor/
1 BIRT
2 DATE 1800
2 PLAC Tolbert
1 EVEN
2 TYPE Hospitalization
2 DATE 1850
2 PLAC Amsterdam
1 DEAT
2 DATE 1900
2 PLAC Amsterdam` }];
node('gedcomFile').dispatch('change');
assert.equal(node('probandSelect').children[0].textContent, 'Moving ANCESTOR (1)');
assert.equal(node('probandSelect').children[0].value, 'INDI:I1');
node('languageSelect').value = 'nl';
node('languageSelect').dispatch('change');
marker('Amsterdam').dispatch('click');
assert.match(node('eventList').children[0].children[3].textContent, /Ziekenhuisopname/);
node('animationPlay').dispatch('click');
assert.equal(node('animationPlay').textContent, 'Pauzeren');
assert.equal(node('animationLayer').children.length, 1);
assert.equal(node('animationLayer').children[0].children[1].children[0].textContent, '* Moving ANCESTOR');
node('animationNames').checked = false;
node('animationNames').dispatch('change');
assert.equal(node('animationLayer').children[0].children.length, 1);
assert.equal(frames.size, 1);
node('animationNames').checked = true;
node('animationNames').dispatch('change');
assert.equal(node('animationLayer').children[0].children[1].children[0].textContent, '* Moving ANCESTOR');
const initialPosition = node('animationLayer').children[0].attributes.transform;
advance(0);
advance(7500);
assert.notEqual(node('animationLayer').children[0].attributes.transform, initialPosition);
node('animationPlay').dispatch('click');
assert.equal(frames.size, 0, 'pausing cancels the animation frame');
node('animationTime').value = node('animationTime').max;
node('animationTime').dispatch('input');
assert.equal(node('animationLayer').children[0].children[1].children[0].textContent, '† Moving ANCESTOR');
assert.equal(node('animationYear').textContent, '1900');
node('animationPlay').dispatch('click');
assert.equal(node('animationYear').textContent, '1800', 'play restarts after the last date');
advance(0);
advance(30000);
assert.equal(frames.size, 0, 'playback ends at the final fact');
assert.equal(node('animationYear').textContent, '1900');
node('animationStop').dispatch('click');
assert.equal(node('animationLayer').children.length, 0);
assert.equal(node('markerLayer').style.opacity, '1');
node('animationPlay').dispatch('click');
node('filterOther').dispatch('change');
assert.equal(frames.size, 0, 'filter changes cancel playback');
console.log('ok - proband number, hospitalization translation, animation playback, pause, scrub, restart and filters');

node('gedcomFile').files = [{ name: 'marriage.ged', text: `0 @I1@ INDI
1 NAME First /Partner/
1 FAMS @F1@
0 @F1@ FAM
1 HUSB @I1@
1 MARR
2 DATE 1850
2 PLAC Amsterdam` }];
node('gedcomFile').dispatch('change');
node('animationPlay').dispatch('click');
const wedding = node('animationLayer').children[0].children[1];
assert.deepEqual(wedding.children.slice(0, 2).map((ring) => ring.attributes.cx), [5, 11]);
node('animationStop').dispatch('click');

// A polygon enclosing the viewport must stay filled when its edges grow
// longer than the screen. Its lake/hole and border must stay connected too.
const mapBounds = { minLat: 48, maxLat: 55, minLng: 4, maxLng: 14 };
const country = { bbox: mapBounds, rings: [
  [[4, 48], [14, 48], [14, 55], [4, 55], [4, 48]],
  [[8, 51], [9, 51], [9, 52], [8, 52], [8, 51]],
] };
context.window.GedverMapData = { regions: [{ bbox: mapBounds, levels: [{ minZoom: 0, countries: [country], water: [], provinces: [country] }], labels: [] }] };
vm.runInNewContext(fs.readFileSync(require.resolve('../src/app.js'), 'utf8'), context);
const mapPath = (name) => node('offlineLayer').innerHTML.match(new RegExp(`class="${name}" d="([^"]+)"`))?.[1];
const pointInRing = (points, x, y) => {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i], [xj, yj] = points[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const pathRings = (path) => [...path.matchAll(/M([^MZ]+)Z/g)].map(([, ring]) =>
  [...ring.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]));
const projected = ([lng, lat], zoom) => {
  const world = 256 * 2 ** zoom;
  const mercatorY = (lat) => (0.5 - Math.log((1 + Math.sin(lat * Math.PI / 180)) / (1 - Math.sin(lat * Math.PI / 180))) / (4 * Math.PI)) * world;
  return [400 + (lng - 8.8) / 360 * world, 300 + mercatorY(lat) - mercatorY(51.45)];
};
for (let step = 0; step < 16; step++) {
  const zoom = Math.min(19, 5.6 + step);
  const land = mapPath('map-detail-land');
  assert.ok(land, 'land enclosing the viewport remains present');
  const rings = pathRings(land);
  assert.equal(rings.length, 2, 'outer ring and hole stay closed');
  for (const ring of rings) for (const [x, y] of ring) {
    assert.ok(x >= -64.1 && x <= 864.1 && y >= -64.1 && y <= 664.1, 'SVG coordinates stay near the viewport at maximum zoom');
  }
  const original = country.rings.map((ring) => ring.map((point) => projected(point, zoom)));
  for (const x of [25, 200, 400, 600, 775]) for (const y of [25, 150, 300, 450, 575]) {
    const filled = (polygons) => polygons.reduce((inside, ring) => inside !== pointInRing(ring, x, y), false);
    assert.equal(filled(rings), filled(original), 'clipping preserves visible land and holes');
  }
  if (zoom >= 12) assert.equal(mapPath('map-detail-border'), undefined, 'fully offscreen borders are omitted');
  assert.doesNotMatch(land, /NaN|Infinity/);
  node('zoomIn').dispatch('click');
}
// A real border spanning the viewport must still be visible without artificial
// edges along the viewport boundary.
country.rings = [[[8.8, 48], [8.8, 55], [14, 55], [14, 48], [8.8, 48]]];
vm.runInNewContext(fs.readFileSync(require.resolve('../src/app.js'), 'utf8'), context);
for (let step = 0; step < 16; step++) node('zoomIn').dispatch('click');
assert.equal(mapPath('map-detail-border'), 'M400.0,664.0L400.0,-64.0');
assert.ok(mapPath('map-province-border'), 'visible dashed province border is retained');
console.log('ok - high zoom clips offscreen geometry, preserves land and holes, and retains visible borders');
