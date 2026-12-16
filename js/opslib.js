// Question generators and step-by-step solutions for the four operations (pure, testable in Node).
const OpsLib=(()=>{const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const SYM={add:'+',sub:'−',mul:'×',div:'÷'},COL=['Units','Tens','Hundreds','Thousands','Ten thousands'];
function gen(op,l){let A,B,q,a;
if(op==='add'){[A,B]=l===1?[R(1,9),R(1,9)]:l===2?[R(10,99),R(10,99)]:[R(100,999),R(100,999)];a=A+B;q=`${A} + ${B}`}
else if(op==='sub'){if(l===1){A=R(4,18);B=R(1,A-1)}else if(l===2){A=R(20,99);B=R(10,A-1)}else{A=R(200,999);B=R(100,A-1)}a=A-B;q=`${A} − ${B}`}
else if(op==='mul'){if(l===1){A=R(2,12);B=R(2,12)}else if(l===2){A=R(11,99);B=R(2,9)}else if(Math.random()<.5){A=R(100,999);B=R(2,9)}else{A=R(12,99);B=R(11,30)}a=A*B;q=`${A} × ${B}`}
else{B=R(2,9);if(l<3){const Q=l===1?R(2,9):R(10,30);A=B*Q;a=Q;q=`${A} ÷ ${B}`}else{const Q=R(10,99),r=R(1,B-1);A=B*Q+r;if(Math.random()<.5){a=Q;q=`${A} ÷ ${B}: what is the whole-number quotient?`}else{a=r;q=`${A} ÷ ${B}: what is the remainder?`}}}
return{op,A,B,q,a}}
function steps(op,A,B){const L=[];let res;
if(op==='add'||op==='sub'){const sa=[...String(A)].reverse().map(Number),sb=[...String(B)].reverse().map(Number),n=Math.max(sa.length,sb.length),d=[];let c=0;
for(let i=0;i<n;i++){const x=sa[i]||0,y=sb[i]||0;
if(op==='add'){const t=x+y+c;L.push(`${COL[i]}: ${x} + ${y}${c?' + 1 (carried)':''} = ${t}. Write ${t%10}${t>=10?' and carry 1.':'.'}`);d.push(t%10);c=t>=10?1:0}
else{const t=x-c;if(t<y){L.push(`${COL[i]}: ${c?x+' − 1 (lent)':x} is too small to take away ${y}, so borrow 10. ${t+10} − ${y} = ${t+10-y}.`);d.push(t+10-y);c=1}else{L.push(`${COL[i]}: ${c?x+' − 1 (lent)':x} − ${y} = ${t-y}.`);d.push(t-y);c=0}}}
if(op==='add'&&c){L.push('Write the carried 1 in the next column.');d.push(1)}res=Number(d.reverse().join(''))}
else if(op==='mul'){const ds=[...String(B)].reverse().map(Number);
if(B<10){const sa=[...String(A)].reverse().map(Number),d=[];let c=0;sa.forEach((x,i)=>{const t=x*B+c;L.push(`${COL[i]}: ${x} × ${B}${c?' + '+c+' (carried)':''} = ${t}. Write ${t%10}${t>=10?' and carry '+Math.floor(t/10)+'.':'.'}`);d.push(t%10);c=Math.floor(t/10)});if(c){L.push(`Write the carried ${c}.`);d.push(c)}res=Number(d.reverse().join(''))}
else{const ps=ds.map((x,i)=>x*A*10**i);ds.forEach((x,i)=>L.push(`${A} × ${x}${i?' (and ×'+10**i+' because it is in the '+COL[i].toLowerCase()+' place)':''} = ${ps[i]}.`));res=ps.reduce((s,x)=>s+x,0);L.push(`Add the lines: ${ps.join(' + ')} = ${res}.`)}}
else{let rem=0;const qd=[];[...String(A)].map(Number).forEach(x=>{const cur=rem*10+x,qq=Math.floor(cur/B);rem=cur-qq*B;qd.push(qq);L.push(`Bring down ${x}: ${cur} ÷ ${B} = ${qq}${rem?' remainder '+rem:''}.`)});res=Number(qd.join(''));return{lines:L,result:res,rem}}
return{lines:L,result:res}}
const NAMES=['Amina','Tunde','Chidi','Ngozi','Musa','Bola'],ITEM=['mangoes','pencils','books','oranges','marbles'];
function wp(op,l){const g=gen(op,l);let A=g.A,B=g.B,n=pick(NAMES),it=pick(ITEM),m=Math.random()<.5;
if(op==='div'){A=B*Math.floor(A/B)}
const T={add:m?`${n} has ${A} ${it}. A friend gives ${n} ${B} more. How many ${it} does ${n} have now?`:`${n} spends ₦${A} on a book and ₦${B} on a pen. How much does ${n} spend altogether (in naira)?`,
sub:m?`A shop had ${A} ${it}. It sold ${B}. How many ${it} are left?`:`${n} has ₦${A} and buys a toy for ₦${B}. How much money is left (in naira)?`,
mul:m?`There are ${A} ${it} in each box. How many ${it} are in ${B} boxes?`:`One notebook costs ₦${A}. How much do ${B} notebooks cost (in naira)?`,
div:m?`${A} ${it} are shared equally among ${B} children. How many does each child get?`:`${n} pays ₦${A} for ${B} equal packets of biscuits. How much is one packet (in naira)?`}[op];
const a=op==='add'?A+B:op==='sub'?A-B:op==='mul'?A*B:A/B;return{q:T,a}}
function visual(op,a,b){const E='🍎',r=n=>E.repeat(n);
if(op==='add')return`${r(a)} + ${r(b)} = ${r(a+b)}`;
if(op==='sub')return`${r(a)} − ${b} → ${r(Math.max(a-b,0))} <s>${r(Math.min(b,a))}</s>`;
if(op==='mul')return Array.from({length:b},()=>`[${r(a)}]`).join(' ')+` = ${a*b}`;
const per=Math.floor(a/b),rem=a%b;return Array.from({length:b},()=>`[${r(per)}]`).join(' ')+` ${rem?'left over: '+r(rem):''} → each group has ${per}${rem?', remainder '+rem:''}`}
const api={gen,steps,wp,visual,SYM,R};if(typeof module!=='undefined')module.exports=api;return api})();
