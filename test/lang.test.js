const assert = require('assert');
global.window = global;
require('../langs.js');
['zh', 'ja', 'hi'].forEach(c => require('../lang-' + c + '.js'));
const L = global.OrthoLangs;
assert.deepStrictEqual(L.list.map(m => m.code), ['en', 'ar', 'zh', 'ja', 'hi']);
const keys = Object.keys(L.packs.zh.ui).sort();
['zh', 'ja', 'hi'].forEach(c => {
  assert.deepStrictEqual(Object.keys(L.packs[c].ui).sort(), keys, c + ' ui keys');
  assert.ok(L.meta(c).machine === true, c + ' must be labelled machine-translated');
  keys.forEach(k => assert.ok(L.packs[c].ui[k].length > 0, c + '.' + k));
  assert.ok(!/Ahmed Mansy/.test(JSON.stringify(L.packs[c])), 'no full name');
});
assert.ok(L.meta('en').machine === false && L.meta('ar').machine === false);
assert.ok(L.dosingIds.includes('lamax') && L.dosingIds.includes('txarenal'));
console.log('lang tests passed: ' + L.list.length + ' languages');
