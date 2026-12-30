'use strict';
const $=id=>document.getElementById(id), fields=['seller','client','number','date','valid','currency','notes','discount','tax'];
const storageKey='quotecraft-v1';
function notify(message){$('notice').textContent=message}
function row(item={description:'',quantity:1,rate:0}){
 const tr=document.createElement('tr');
 for(const [key,type,limits] of [['description','text',{}],['quantity','number',{min:0,max:100000,step:'any'}],['rate','number',{min:0,max:10000000,step:'any'}]]){
  const td=document.createElement('td'),input=document.createElement('input');
  input.type=type;input.dataset.field=key;input.setAttribute('aria-label',key);input.value=item[key]??'';
  if(key==='description')input.maxLength=300;
  Object.assign(input,limits);td.append(input);tr.append(td);
 }
 const amount=document.createElement('td');amount.className='amount';tr.append(amount);
 const td=document.createElement('td'),remove=document.createElement('button');td.className='controls';remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Remove line item');remove.onclick=()=>{tr.remove();refresh()};td.append(remove);tr.append(td);
 $('items').append(tr)
}
function state(){return {version:1,...Object.fromEntries(fields.map(f=>[f,$(f).value])),items:[...$('items').querySelectorAll('tr')].map(tr=>Object.fromEntries([...tr.querySelectorAll('[data-field]')].map(el=>[el.dataset.field,el.value])))}}
function refresh(){try{
 const s=state(), t=QuoteMath.totals(s.items,s.discount,s.tax), format=c=>new Intl.NumberFormat('en',{style:'currency',currency:s.currency}).format(c/100);
 for(const k of ['subtotal','discountAmount','net','taxAmount','total'])$(k).textContent=format(t[k]);
 [...$('items').querySelectorAll('.amount')].forEach((td,i)=>td.textContent=format(t.lines[i]));
 $('print').disabled=false;if($('notice').textContent.startsWith('Check quantities'))notify('Amounts are valid.');return true
 }catch(e){for(const k of ['subtotal','discountAmount','net','taxAmount','total'])$(k).textContent='—';$('items').querySelectorAll('.amount').forEach(td=>td.textContent='—');$('print').disabled=true;notify('Check quantities, rates, discount and tax: '+e.message);return false}}
function load(s){if(s.version!==1||!Array.isArray(s.items)||s.items.length>1000)throw Error('Unsupported quote data'); for(const f of fields)$(f).value=s[f]??'';$('items').replaceChildren();s.items.forEach(row);refresh()}
$('add').onclick=()=>{if($('items').children.length<1000){row();refresh();$('items').lastElementChild.querySelector('input').focus()}};
$('save').onclick=()=>{try{if(!refresh())return;localStorage.setItem(storageKey,JSON.stringify(state()));notify('Quote saved on this browser.')}catch(e){notify('Unable to save: '+e.message)}};
$('load').onclick=()=>{try{const raw=localStorage.getItem(storageKey);if(!raw){notify('No saved quote found.');return}load(JSON.parse(raw));notify('Loaded saved quote.')}catch(e){notify('Unable to load: '+e.message)}};
$('sample').onclick=()=>{load({version:1,seller:'Example Studio\n123 Sample Lane\nhello@example.com',client:'Demo Client\nProject: landing page',number:'Q-001',date:'2026-12-30',valid:'2027-01-15',currency:'INR',discount:'10',tax:'18',notes:'50% advance, remainder on delivery.',items:[{description:'Landing page design',quantity:1,rate:5000},{description:'Content updates',quantity:2,rate:500}]});notify('Synthetic sample loaded. Edit any field.')};
$('export').onclick=()=>{if(!refresh())return;const url=URL.createObjectURL(new Blob([JSON.stringify(state(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='quote.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('JSON export created.')};
$('print').onclick=()=>{if(refresh())window.print()};
document.addEventListener('input',refresh);document.addEventListener('change',refresh);
const local=new Date();$('date').value=[local.getFullYear(),String(local.getMonth()+1).padStart(2,'0'),String(local.getDate()).padStart(2,'0')].join('-');
row();refresh();
