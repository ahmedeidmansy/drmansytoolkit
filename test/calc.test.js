const assert = require('assert');
const C = require('../calc.js');
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' != ' + b);

// QuickDASH: published formula ((sum/n)-1)*25
near(C.quickdash(Array(11).fill(1)), 0);
near(C.quickdash(Array(11).fill(5)), 100);
near(C.quickdash([3,3,3,3,3,3,3,3,3,3,3]), 50);
// one missing item allowed: 10 answered, sum 30, n=10 -> (3-1)*25 = 50
near(C.quickdash([3,3,3,3,3,3,3,3,3,3,null]), 50);
// two missing -> not calculable
assert.strictEqual(C.quickdash([3,3,3,3,3,3,3,3,3,null,null]), null);
// hand-worked: sum=33 n=11 -> (3-1)*25 = 50 ; sum=22 -> (2-1)*25 = 25
near(C.quickdash([2,2,2,2,2,2,2,2,2,2,2]), 25);

// ODI: sum/(5*answered)*100
near(C.odi([0,0,0,0,0,0,0,0,0,0]), 0);
near(C.odi([5,5,5,5,5,5,5,5,5,5]), 100);
near(C.odi([2,2,2,2,2,2,2,2,2,2]), 40);   // 20/50
near(C.odi([2,2,2,2,2,2,2,2,2,null]), 40); // 18/45 = 40 (denominator reduced by 5)
near(C.odi([1,2,3,0,0,0,0,0,0,null]), 6/45*100);

// Mirels: bands <=7 / 8 / >=9
assert.deepStrictEqual(C.mirels(1,1,1,1), { total: 4, band: 'low' });
assert.deepStrictEqual(C.mirels(2,2,2,1), { total: 7, band: 'low' });
assert.deepStrictEqual(C.mirels(2,2,2,2), { total: 8, band: 'mid' });
assert.deepStrictEqual(C.mirels(3,2,2,2), { total: 9, band: 'high' });
assert.deepStrictEqual(C.mirels(3,3,3,3), { total: 12, band: 'high' });

// MESS: ischaemia doubled > 6 h
assert.deepStrictEqual(C.mess(1,1,0,0,false), { total: 2, atOrAbove7: false });
assert.deepStrictEqual(C.mess(3,4,2,2,true), { total: 14, atOrAbove7: true });
assert.deepStrictEqual(C.mess(2,3,1,1,false), { total: 7, atOrAbove7: true });
assert.deepStrictEqual(C.mess(2,2,1,1,false), { total: 6, atOrAbove7: false });
assert.deepStrictEqual(C.mess(2,2,1,0,true),  { total: 7, atOrAbove7: true });

// Kocher published probabilities
assert.strictEqual(C.kocher(false,false,false,false).probability, '< 0.2');
assert.strictEqual(C.kocher(true,false,false,false).probability, '3.0');
assert.strictEqual(C.kocher(true,true,false,false).probability, '40.0');
assert.strictEqual(C.kocher(true,true,true,false).probability, '93.1');
assert.strictEqual(C.kocher(true,true,true,true).probability, '99.6');

// Ottawa
assert.deepStrictEqual(C.ottawa({}), { ankleXray: false, footXray: false });
assert.deepStrictEqual(C.ottawa({ lateralMalleolus: true }), { ankleXray: true, footXray: false });
assert.deepStrictEqual(C.ottawa({ navicular: true }), { ankleXray: false, footXray: true });
assert.deepStrictEqual(C.ottawa({ cannotWalk4Steps: true }), { ankleXray: true, footXray: true });
console.log('all calculator tests passed');
