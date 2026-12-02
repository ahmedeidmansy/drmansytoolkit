const assert = require('assert');
const S = require('../scores.js');
global.OrthoScores = S;
require('../scores-data.js');
const ids = new Set();
let nEx = 0;
S.defs.forEach(d => {
  assert.ok(!ids.has(d.id), 'duplicate id ' + d.id); ids.add(d.id);
  assert.ok(d.name.en && d.name.ar && d.intro.en && d.intro.ar, d.id + ' names/intro');
  assert.ok(d.verify && d.verify.level >= 2 && d.verify.en && d.verify.ar, d.id + ' needs verification text and level >= 2');
  assert.ok(d.sources.length >= 2, d.id + ' needs at least two sources');
  d.sources.forEach(s => assert.ok(/^https?:\/\//.test(s.u) && s.t, d.id + ' source'));
  d.fields.forEach(f => {
    assert.ok(f.label.en && f.label.ar, d.id + '.' + f.id + ' label');
    if (f.opts) f.opts.forEach(o => assert.ok(o.en && o.ar, d.id + '.' + f.id + ' option text'));
  });
  (d.bands || []).forEach(b => assert.ok(b.en && b.ar));
  if (d.bands && !d.calc) {
    const c = S.bandCoverage(d);
    assert.deepStrictEqual(c.bad, [], d.id + ' band gaps/overlaps at ' + c.bad);
  }
  (d.examples || []).forEach(e => {
    const r = S.compute(d, e.vals);
    assert.ok(r, d.id + ' example not computable');
    assert.strictEqual(r.total, e.total, d.id + ' example ' + JSON.stringify(e.vals));
    nEx++;
  });
});
// Ottawa knee custom rule
const ok = S.defs.find(d => d.id === 'ottawaknee');
assert.ok(/not indicated/.test(ok.calc({}).text.en));
assert.ok(/indicated/.test(ok.calc({ age55: true }).text.en) && !/not indicated/.test(ok.calc({ age55: true }).text.en));
const nx = S.defs.find(d => d.id === 'nexus');
assert.ok(/low risk by NEXUS/.test(nx.calc({}).text.en));
assert.ok(/Not low risk/.test(nx.calc({ intox: true }).text.en));
// Band edges for the published thresholds
const band = (id, vals) => S.compute(S.defs.find(d => d.id === id), vals).band;
assert.ok(/nonoperative/.test(band('tlics', { morph: 1, plc: 2, neuro: 0 }).en)); // 3
assert.ok(/4:/.test(band('tlics', { morph: 2, plc: 2, neuro: 0 }).en));          // 4
assert.ok(/5 or more/.test(band('tlics', { morph: 2, plc: 3, neuro: 0 }).en));   // 5
assert.ok(/nonoperative/.test(band('slic', { morph: 3, dlc: 0, neuro: 0, comp: false }).en)); // 3
assert.ok(/indeterminate/.test(band('slic', { morph: 3, dlc: 1, neuro: 0, comp: false }).en)); // 4
assert.ok(/5 or more/.test(band('slic', { morph: 3, dlc: 2, neuro: 0, comp: false }).en));      // 5
assert.ok(/stable/.test(band('sins', { loc: 2, pain: 3, lesion: 1, align: 0, collapse: 0, post: 0 }).en)); // 6
assert.ok(/indeterminate/.test(band('sins', { loc: 2, pain: 3, lesion: 2, align: 0, collapse: 0, post: 0 }).en)); // 7
assert.ok(/unstable/.test(band('sins', { loc: 3, pain: 3, lesion: 2, align: 4, collapse: 1, post: 0 }).en)); // 13
// NHFS max
assert.strictEqual(S.compute(S.defs.find(d => d.id === 'nhfs'), { age: 4, male: true, hb: true, amts: true, inst: true, comorb: true, malig: true }).max, 10);
// Ottawa ankle rule logic and Mirels band edges
const oa = S.defs.find(d => d.id === 'ottawaankle');
assert.ok(/Ankle X-ray/.test(oa.calc({ painAnkle: true, lat: true }).text.en));
assert.ok(/not indicated/.test(oa.calc({ painAnkle: true }).text.en));
assert.ok(/Foot X-ray/.test(oa.calc({ painFoot: true, nav: true }).text.en) && !/Ankle X-ray/.test(oa.calc({ painFoot: true, nav: true }).text.en));
assert.ok(!/X-ray series indicated/.test(oa.calc({ lat: true }).text.en)); // tenderness without pain region: rule not applied
assert.ok(/7 or less/.test(band('mirels', { site: 2, pain: 2, nature: 2, size: 1 }).en)); // 7
assert.ok(/8:/.test(band('mirels', { site: 2, pain: 2, nature: 2, size: 2 }).en));       // 8
assert.ok(/9 or more/.test(band('mirels', { site: 2, pain: 2, nature: 2, size: 3 }).en)); // 9
console.log('scores tests passed: ' + S.defs.length + ' scores, ' + nEx + ' examples');
const html = require('fs').readFileSync(__dirname + '/../index.html', 'utf8');
['calc.js', 'data.js', 'scores.js', 'scores-data.js', 'app.js'].forEach(f => assert.ok(html.includes('src="' + f + '"'), 'index.html must load ' + f));
console.log('index.html script tags ok');
