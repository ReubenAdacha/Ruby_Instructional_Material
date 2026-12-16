// Factors, multiples, prime factorisation, HCF and LCM (pure, testable in Node).
const FactLib=(()=>{const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const factors=n=>{const f=[];for(let i=1;i<=n;i++)if(n%i===0)f.push(i);return f};
const multiples=(n,k)=>Array.from({length:k},(_,i)=>n*(i+1));
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const primeFactors=n=>{const o=[];for(let p=2;n>1;p++)while(n%p===0){o.push(p);n/=p}return o};
const counts=a=>a.reduce((m,x)=>(m[x]=(m[x]||0)+1,m),{});
const pow=a=>Object.entries(counts(a)).map(([p,e])=>e>1?`${p}<sup>${e}</sup>`:p).join(' × ');
const times=a=>a.join(' × ');
function tree(n){if(isPrime(n)||n<4)return{n,prime:isPrime(n),kids:[]};let p=2;while(n%p)p++;return{n,prime:false,kids:[tree(p),tree(n/p)]}}
function treeHTML(t){return`<div class="tn"><span class="${t.prime?'pn':'cn'}">${t.n}</span>${t.kids.length?`<div class="tk">${t.kids.map(treeHTML).join('')}</div>`:''}</div>`}
function hcfSteps(a,b){const fa=factors(a),fb=factors(b),c=fa.filter(x=>b%x===0),h=Math.max(...c),pa=primeFactors(a),pb=primeFactors(b),ca=counts(pa),cb=counts(pb);
const common=[];Object.keys(ca).forEach(p=>{for(let i=0;i<Math.min(ca[p],cb[p]||0);i++)common.push(+p)});
return{result:h,lines:[`Factors of ${a}: ${fa.join(', ')}.`,`Factors of ${b}: ${fb.join(', ')}.`,`Common factors: ${c.join(', ')}.`,`The highest common factor is ${h}.`],
prime:[`${a} = ${times(pa)}`,`${b} = ${times(pb)}`,common.length?`Primes in both: ${times(common)} = ${common.reduce((x,y)=>x*y,1)}`:'They share no prime factors, so the HCF is 1.'],pcheck:common.reduce((x,y)=>x*y,1)}}
function lcmSteps(a,b){const l=lcm(a,b),ma=multiples(a,l/a),mb=multiples(b,l/b),pa=primeFactors(a),pb=primeFactors(b),ca=counts(pa),cb=counts(pb),all=[];
new Set([...Object.keys(ca),...Object.keys(cb)]).forEach(p=>{for(let i=0;i<Math.max(ca[p]||0,cb[p]||0);i++)all.push(+p)});
return{result:l,lines:[`Multiples of ${a}: ${ma.join(', ')}.`,`Multiples of ${b}: ${mb.join(', ')}.`,`The smallest number in both lists is ${l}.`],
prime:[`${a} = ${times(pa)}`,`${b} = ${times(pb)}`,`Take each prime the most times it appears: ${times(all)} = ${all.reduce((x,y)=>x*y,1)}`],pcheck:all.reduce((x,y)=>x*y,1)}}
const api={gcd,lcm,factors,multiples,isPrime,primeFactors,pow,times,tree,treeHTML,hcfSteps,lcmSteps};if(typeof module!=='undefined')module.exports=api;return api})();
