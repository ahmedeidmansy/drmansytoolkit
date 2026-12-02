/* Pure calculator functions. No DOM. Works in browser (window.OrthoCalc) and Node (tests). */
(function (root) {
  'use strict';

  // QuickDASH disability/symptom score. Items scored 1-5, null = not answered.
  // Source formula: ((sum of n responses / n) - 1) x 25, at least 10 of 11 items must be answered.
  function quickdash(items) {
    var answered = items.filter(function (v) { return v !== null && v !== undefined && v !== ''; }).map(Number);
    if (items.length !== 11 || answered.length < 10) return null;
    if (answered.some(function (v) { return !(v >= 1 && v <= 5); })) return null;
    var sum = answered.reduce(function (a, b) { return a + b; }, 0);
    return ((sum / answered.length) - 1) * 25;
  }

  // Oswestry Disability Index. 10 sections scored 0-5, null = not answered.
  // Score = sum / (5 x number of answered sections) x 100. Denominator drops by 5 per unanswered section.
  function odi(sections) {
    var answered = sections.filter(function (v) { return v !== null && v !== undefined && v !== ''; }).map(Number);
    if (sections.length !== 10 || answered.length === 0) return null;
    if (answered.some(function (v) { return !(v >= 0 && v <= 5); })) return null;
    var sum = answered.reduce(function (a, b) { return a + b; }, 0);
    return sum / (5 * answered.length) * 100;
  }

  // Mirels score. Each of site, size, nature, pain scored 1-3.
  function mirels(site, size, nature, pain) {
    var vals = [site, size, nature, pain].map(Number);
    if (vals.some(function (v) { return !(v >= 1 && v <= 3); })) return null;
    var total = vals.reduce(function (a, b) { return a + b; }, 0);
    var band = total <= 7 ? 'low' : (total === 8 ? 'mid' : 'high');
    return { total: total, band: band };
  }

  // MESS. ischaemia 1-3 (doubled if > 6 h), injury 1-4, shock 0-2, age 0-2.
  function mess(ischaemia, injury, shock, age, ischaemiaOver6h) {
    var i = Number(ischaemia), j = Number(injury), s = Number(shock), a = Number(age);
    if (!(i >= 1 && i <= 3) || !(j >= 1 && j <= 4) || !(s >= 0 && s <= 2) || !(a >= 0 && a <= 2)) return null;
    var total = (ischaemiaOver6h ? i * 2 : i) + j + s + a;
    return { total: total, atOrAbove7: total >= 7 };
  }

  // Kocher criteria. Four yes/no predictors. Probabilities as published (percent).
  var KOCHER_P = ['< 0.2', '3.0', '40.0', '93.1', '99.6'];
  function kocher(fever, nonWeightBearing, esr40, wbc12000) {
    var n = [fever, nonWeightBearing, esr40, wbc12000].filter(Boolean).length;
    return { count: n, probability: KOCHER_P[n] };
  }

  // Ottawa ankle rules. Each argument is a boolean finding.
  function ottawa(f) {
    var cannotWalk = !!f.cannotWalk4Steps;
    return {
      ankleXray: !!(f.lateralMalleolus || f.medialMalleolus || cannotWalk),
      footXray: !!(f.fifthMetatarsalBase || f.navicular || cannotWalk)
    };
  }

  var api = { quickdash: quickdash, odi: odi, mirels: mirels, mess: mess, kocher: kocher, ottawa: ottawa };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.OrthoCalc = api;
})(typeof window !== 'undefined' ? window : globalThis);
