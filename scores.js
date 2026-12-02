/* Data-driven scores. Each def: fields (select with points in opt.v, check with p, or num), bands, verify, sources.
   Works in browser (window.OrthoScores) and Node (tests). Content in scores-data.js. */
(function (root) {
  'use strict';
  var S = { defs: [], pending: [] };

  // Sum-type scores. vals: {fieldId: number | boolean}. Returns null until every non-optional select is answered.
  S.compute = function (def, vals) {
    var total = 0, max = 0, min = 0;
    for (var i = 0; i < def.fields.length; i++) {
      var f = def.fields[i];
      if (f.type === 'check') {
        max += Math.max(f.p, 0); min += Math.min(f.p, 0);
        if (vals[f.id]) total += f.p;
      } else if (f.type === 'num') {
        continue;
      } else {
        var pts = f.opts.map(function (o) { return o.v; });
        max += Math.max.apply(null, pts); min += Math.min.apply(null, pts);
        if (vals[f.id] === undefined || vals[f.id] === null) {
          if (!f.optional) return null;
        } else {
          if (pts.indexOf(Number(vals[f.id])) < 0) return null;
          total += Number(vals[f.id]);
        }
      }
    }
    var band = null;
    (def.bands || []).forEach(function (b) { if (total >= b.min && total <= b.max) band = b; });
    return { total: total, max: max, min: min, band: band };
  };

  S.bandCoverage = function (def) {
    // every integer from min to max must fall in exactly one band
    var r = S.compute(def, (function () { var v = {}; def.fields.forEach(function (f) { if (f.type !== 'check' && f.type !== 'num') v[f.id] = f.opts[0].v; }); return v; })());
    var lo = 0, hi = 0;
    def.fields.forEach(function (f) {
      if (f.type === 'check') { hi += Math.max(f.p, 0); lo += Math.min(f.p, 0); }
      else if (f.type !== 'num') { var p = f.opts.map(function (o) { return o.v; }); hi += Math.max.apply(null, p); lo += Math.min.apply(null, p); }
    });
    var bad = [];
    for (var t = lo; t <= hi; t++) {
      var n = (def.bands || []).filter(function (b) { return t >= b.min && t <= b.max; }).length;
      if (n !== 1) bad.push(t);
    }
    return { lo: lo, hi: hi, bad: bad };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = S; else root.OrthoScores = S;
})(typeof window !== 'undefined' ? window : globalThis);
