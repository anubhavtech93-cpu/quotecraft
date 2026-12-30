const assert=require('node:assert/strict');const {totals}=require('./calc.js');
let count=0;function test(name,body){body();count++;console.log('PASS',name)}
const a=(quantity,rate)=>({quantity,rate});
test('sample discount and tax',()=>assert.deepEqual(totals([a(1,5000),a(2,500)],10,18),{lines:[500000,100000],subtotal:600000,discountAmount:60000,net:540000,taxAmount:97200,total:637200}));
test('zero values',()=>assert.equal(totals([a(0,50)],0,0).total,0));
test('blank quantity rejected',()=>assert.throws(()=>totals([a('',50)],0,0)));
test('negative amount rejected',()=>assert.throws(()=>totals([a(1,-5)],0,0)));
test('invalid discount rejected',()=>assert.throws(()=>totals([a(1,1)],101,0)));
test('invalid tax rejected',()=>assert.throws(()=>totals([a(1,1)],0,NaN)));
test('100 percent discount',()=>assert.equal(totals([a(1,100)],100,18).total,0));
test('fractional quantities',()=>assert.equal(totals([a(0.25,20)],0,0).total,500));
test('empty items',()=>assert.equal(totals([],0,0).total,0));
test('cents and tax rounding',()=>assert.equal(totals([a(3,0.1)],0,15).total,35));
console.log(count+' checks passed');
