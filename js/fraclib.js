// Fraction and decimal helpers (pure, testable in Node).
const FracLib=(()=>{const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,simplify=(n,d)=>{const g=gcd(n,d)||1;return[n/g,d/g]};
function toDec(n,d){const[sn,sd]=simplify(n,d);let x=sd,a=0,b=0;while(x%2===0){x/=2;a++}while(x%5===0){x/=5;b++}if(x!==1)return{exact:false,text:(n/d).toFixed(3)};
const k=Math.max(a,b);let s=String(Math.round(sn*10**k/sd));if(k>0){s=s.padStart(k+1,'0');s=s.slice(0,-k)+'.'+s.slice(-k)}return{exact:true,text:s}}
function decToFrac(str){if(!/^(\d+\.?\d{0,3}|\.\d{1,3})$/.test(str))return null;const[i,f=''] =str.split('.');const n=Number((i||'0')+f),d=10**f.length,[sn,sd]=simplify(n,d);return{n,d,sn,sd,places:f.length}}
function addSub(n1,d1,n2,d2,op){const l=lcm(d1,d2),a=n1*(l/d1),b=n2*(l/d2),r=op==='add'?a+b:a-b,w=op==='add'?'add':'subtract',s=op==='add'?'+':'−',L=[];
if(d1===d2)L.push(`The denominators are the same (${d1}), so ${w} the numerators: ${n1} ${s} ${n2} = ${r}.`);
else{L.push(`The denominators are different. The lowest common denominator is ${l}.`,`${n1}/${d1} = ${a}/${l} and ${n2}/${d2} = ${b}/${l}.`,`Now ${w} the numerators: ${a} ${s} ${b} = ${r}, so the answer is ${r}/${l}.`)}
const[sn,sd]=simplify(r,l);L.push(sn===r?`${r}/${l} cannot be simplified.`:`Simplify ${r}/${l}: divide both numbers by ${gcd(r,l)} to get ${sn}/${sd}.`);return{lines:L,n:sn,d:sd}}
const api={gcd,lcm,simplify,toDec,decToFrac,addSub};if(typeof module!=='undefined')module.exports=api;return api})();
