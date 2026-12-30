(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.QuoteMath=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function num(x,min,max){if(String(x).trim()==='')throw Error('Missing number');const n=Number(x);if(!Number.isFinite(n)||n<min||n>max)throw Error('Number out of range: '+x);return n}
function cents(n){return Math.round((n+Number.EPSILON)*100)}
function totals(items,discount,tax){
  if(!Array.isArray(items)||items.length>1000)throw Error('Must have 0–1000 lines');
  const lines=items.map(item=>cents(num(item.quantity,0,100000)*num(item.rate,0,10000000)));
  const subtotal=lines.reduce((a,b)=>a+b,0),discountAmount=Math.round(subtotal*num(discount,0,100)/100);
  const net=subtotal-discountAmount,taxAmount=Math.round(net*num(tax,0,100)/100);
  if(!Number.isSafeInteger(subtotal+taxAmount))throw Error('Amount too large');
  return {lines,subtotal,discountAmount,net,taxAmount,total:net+taxAmount}
}
return {totals};
});
