// Worked numbers for the formula calculators. Expected values were computed independently by hand/Python, not with the site code.
const assert = require('assert');
global.OrthoScores = require('../scores.js');
require('../scores-data.js');
const get = id => OrthoScores.defs.find(d => d.id === id);
const run = (id, v) => get(id).calc(v);
const has = (r, re, m) => assert.ok(re.test(r.text.en), (m || '') + ' got: ' + r.text.en);
// BMI: 80 / 1.75^2 = 26.12
has(run('bmi', { h: 175, w: 80 }), /BMI 26\.1 .*overweight/);
assert.strictEqual(run('bmi', { h: 175, w: 80 }).total, 26.1);
has(run('bmi', { h: 170, w: 50 }), /underweight/); has(run('bmi', { h: 170, w: 70 }), /healthy/); has(run('bmi', { h: 170, w: 90 }), /obese/);
has(run('bmi', { h: 1.75, w: 80 }), /Out of range/, 'height in metres must be refused');
assert.strictEqual(run('bmi', { h: 175 }), null);
// BSA: 170 cm, 70 kg
has(run('bsa', { h: 170, w: 70 }), /Mosteller 1\.82 m2\. Du Bois 1\.81 m2/);
has(run('bsa', { h: 17, w: 70 }), /Out of range/);
// Cockcroft-Gault: MSF worked example (woman 50 kg, 46 y, creatinine 212) = 23.1
has(run('crcl', { sex: 0, age: 46, w: 50, scr: 212 }), /actual weight: 23\.1 mL\/min/);
has(run('crcl', { sex: 1, age: 70, w: 80, scr: 100 }), /68\.9 mL\/min/);
// GGC weight rule: man 180 cm, 100 kg, 60 y, creatinine 110: IBW 75.0, adjusted 85.0, CrCl 76.0
const g = run('crcl', { sex: 1, age: 60, w: 100, scr: 110, h: 180 });
has(g, /Ideal weight 75\.0 kg; weight used 85\.0 kg \(adjusted\): CrCl 76\.0 mL\/min/);
has(run('crcl', { sex: 1, age: 60, w: 100, scr: 110, h: 135 }), /Out of range/);
has(run('crcl', { sex: 1, age: 60, w: 100, scr: 1.1 }), /Out of range/, 'mg/dL entered as micromol/L must be refused');
has(run('crcl', { sex: 1, age: 12, w: 40, scr: 60 }), /Out of range/, 'children refused');
assert.strictEqual(run('crcl', { age: 60, w: 100, scr: 110 }), null);
// Nadler + Gross: man 175 cm 80 kg Hct 40 -> 30: BV 5.15 L, MABL 1470 mL; woman 160 cm 60 kg Hct 38 -> 30: 3.63 L, 853 mL
has(run('abl', { sex: 1, h: 175, w: 80, hi: 40, hf: 30 }), /5\.15 L.*about 1470 mL/);
has(run('abl', { sex: 0, h: 160, w: 60, hi: 38, hf: 30 }), /3\.63 L.*about 853 mL/);
has(run('abl', { sex: 1, h: 175, w: 80, hi: 30, hf: 40 }), /must be below/);
has(run('abl', { sex: 1, h: 175, w: 80, hi: 0.4, hf: 0.3 }), /Out of range/, 'fractions refused');
// Caird: 2 predictors = 62.4%, all 5 = 97.5%
has(run('caird', { fever: 1, wbc: 1 }), /2 of 5.*62\.4%/);
has(run('caird', { fever: 1, nwb: 1, wbc: 1, esr: 1, crp: 1 }), /5 of 5.*97\.5%/);
has(run('caird', {}), /0 of 5.*16\.9%/);
// Caton-Deschamps: A 45 mm, B 45 mm = 1.00 normal; A 63, B 45 = 1.40 alta
has(run('catondeschamps', { a: 45, b: 45 }), /1\.00.*normal/);
has(run('catondeschamps', { a: 63, b: 45 }), /1\.40.*alta/);
has(run('catondeschamps', { a: 22, b: 45 }), /0\.49.*baja/);
has(run('catondeschamps', { a: 45, b: 0 }), /positive numbers/, 'zero length refused');
// Insall-Salvati: 50/45 = 1.11 normal; 56/45 = 1.24 alta; 35/45 = 0.78 baja; bad input refused
has(run('insallsalvati', { a: 50, b: 45 }), /1\.11.*normal/);
has(run('insallsalvati', { a: 56, b: 45 }), /1\.24.*alta/);
has(run('insallsalvati', { a: 35, b: 45 }), /0\.78.*baja/);
has(run('insallsalvati', { a: 50, b: 0 }), /positive numbers/, 'zero length refused');
// Blackburne-Peel: 36/45 = 0.80 normal; 47/45 = 1.04 alta; 20/45 = 0.44 baja; bad input refused
has(run('blackburnepeel', { a: 36, b: 45 }), /0\.80.*normal/);
has(run('blackburnepeel', { a: 47, b: 45 }), /1\.04.*alta/);
has(run('blackburnepeel', { a: 20, b: 45 }), /0\.44.*baja/);
has(run('blackburnepeel', { a: 36, b: 0 }), /positive numbers/, 'zero length refused');
// Local anaesthetic: 70 kg plain lidocaine 3 mg/kg = 210 mg; 1% = 21 mL
has(run('lamax', { drug: 1, w: 70, conc: 1 }), /maximum 210 mg \(3 mg\/kg, absolute maximum 300 mg\).*at most 21\.0 mL/);
has(run('lamax', { drug: 1, w: 120, conc: 1 }), /maximum 300 mg .*capped at the 300 mg/);
has(run('lamax', { drug: 2, w: 60, conc: 1 }), /maximum 420 mg \(7 mg\/kg/);
has(run('lamax', { drug: 2, w: 80, conc: 1 }), /maximum 500 mg .*capped at the 500 mg/);
has(run('lamax', { drug: 3, w: 70, conc: 0.5 }), /maximum 140 mg \(2 mg\/kg.*at most 28\.0 mL/);
has(run('lamax', { drug: 3, w: 80, conc: 0.5 }), /maximum 150 mg .*capped at the 150 mg/);
has(run('lamax', { drug: 3, w: 700, conc: 0.5 }), /Out of range/, 'weight in wrong unit refused');
has(run('lamax', { drug: 4, w: 60, conc: 0.5 }), /maximum 120 mg \(2 mg\/kg/, 'bupi+adr lower figure');
has(run('lamax', { drug: 4, w: 60, conc: 0.5 }), /Sources disagree/, 'bupi+adr disagreement stated');
has(run('lamax', { drug: 5, w: 50, conc: 2 }), /maximum 300 mg \(6 mg\/kg.*at most 15\.0 mL/, 'prilocaine 50 kg');
has(run('lamax', { drug: 5, w: 80, conc: 2 }), /maximum 400 mg .*capped at the 400 mg/, 'prilocaine cap');
has(run('lamax', { drug: 6, w: 50, conc: 1 }), /maximum 400 mg \(8 mg\/kg/, 'prilocaine+adr lower figure');

has(run('lamax', { drug: 3, w: 70, conc: 0.5 }), /Check against your local formulary/);
// Every calculator that gives a clinical number must carry a Check line, and every output has Arabic
['crcl', 'lamax'].forEach(id => has(run(id, id === 'lamax' ? { drug: 1, w: 70, conc: 1 } : { sex: 1, age: 60, w: 80, scr: 100 }), /formulary/));
['bmi', 'bsa', 'crcl', 'abl', 'lamax'].forEach(id => {
  const v = { bmi: { h: 175, w: 80 }, bsa: { h: 170, w: 70 }, crcl: { sex: 1, age: 60, w: 80, scr: 100 }, abl: { sex: 1, h: 175, w: 80, hi: 40, hf: 30 }, lamax: { drug: 1, w: 70, conc: 1 } }[id];
  assert.ok(run(id, v).text.ar.length > 20, id + ' Arabic output');
});
// ICM 2018 PJI definition
const P = v => run('icmpji', v);
has(P({ maj2: true }), /Infected: a major criterion/);
has(P({ crp: true, esr: true, swbc: true }), /score 6 of 12: Infected/);
has(P({ crp: true, esr: true }), /score 3 of 12: Possibly infected/);
has(P({ esr: true }), /score 1 of 12: Not infected/);
has(P({ crp: true, esr: true, hist: true }), /Pre-operative 3 plus intraoperative 3 = 6: Infected/);
has(P({ crp: true, intra: true, cult: true }), /= 4: Inconclusive/);
has(P({ esr: true, intra: true, cult: true }), /= 3: Not infected/);
has(P({ swbc: true, adef: true, spmn: true, scrp: true, crp: true, esr: true }), /score 12 of 12/);
// Tranexamic acid renal table (SmPC)
has(run('txarenal', { w: 70, scr: 100 }), /no reduction/);
has(run('txarenal', { w: 70, scr: 120 }), /10 mg\/kg IV every 12 hours = 700 mg/);
has(run('txarenal', { w: 70, scr: 249 }), /every 12 hours/);
has(run('txarenal', { w: 80, scr: 250 }), /every 24 hours = 800 mg/);
has(run('txarenal', { w: 80, scr: 500 }), /every 24 hours = 800 mg/);
has(run('txarenal', { w: 80, scr: 501 }), /No dose is shown/);
has(run('txarenal', { w: 8, scr: 200 }), /Out of range/);
has(run('txarenal', { w: 80, scr: 2.1 }), /Out of range/);
// DAS28-ESR: TJC 4, SJC 2, ESR 20, GH 50 = 4.31 (moderate); computed by hand: 1.12 + 0.396 + 2.097 + 0.7
has(run('das28', { tjc: 4, sjc: 2, esr: 20, gh: 50 }), /4\.31: moderate/);
has(run('das28', { tjc: 0, sjc: 0, esr: 5, gh: 10 }), /1\.\d\d: remission/);
has(run('das28', { tjc: 20, sjc: 15, esr: 90, gh: 90 }), /high disease activity/);
has(run('das28', { tjc: 30, sjc: 2, esr: 20, gh: 50 }), /Out of range/);
has(run('das28', { tjc: 4, sjc: 2, esr: 0, gh: 50 }), /Out of range/, 'ln(0) refused');
// Insall-Salvati: 40/40 = 1.00 normal; 52/38 = 1.37 alta; 25/40 = 0.62 baja; boundaries 0.8 and 1.2 are normal
has(run('isr', { tl: 40, pl: 40 }), /Ratio 1\.00, 0\.8 to 1\.2: normal/);
has(run('isr', { tl: 52, pl: 38 }), /Ratio 1\.37, above 1\.2: patella alta/);
has(run('isr', { tl: 25, pl: 40 }), /Ratio 0\.63, below 0\.8: patella baja/);
has(run('isr', { tl: 32, pl: 40 }), /normal/); has(run('isr', { tl: 48, pl: 40 }), /normal/);
has(run('isr', { tl: 4, pl: 40 }), /Out of range/, 'cm entered as mm refused');
console.log('formula tests passed');
