(function(){const {$,sample,shuffle}=Engine;
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const facs=n=>{const f=[];for(let i=1;i<=n;i++)if(n%i===0)f.push(i);return f};
const kind=n=>n===1?'neither':isP(n)?'prime':'composite';
const why=n=>n===1?'1 has only one factor (1), so it is neither prime nor composite.':isP(n)?`${n} has exactly two factors: 1 and ${n}. So it is prime.`:`${n} has factors ${facs(n).join(', ')}. More than two factors, so it is composite.`;
const PR=[...Array(100).keys()].map(i=>i+1).filter(isP),CO=[...Array(100).keys()].map(i=>i+1).filter(n=>n>1&&!isP(n));
let timer=null;const pane=document.getElementById('pane'),bar=document.getElementById('tabs');
const tabs={Learn:learn,'Factors':factors,'Prime or composite?':poc,'Chart 1–100':chart,'Sieve of Eratosthenes':sieve,'Exercises':exercises};
Object.entries(tabs).forEach(([k,f],i)=>{const b=$('button','',k);b.setAttribute('role','tab');b.onclick=()=>{clearInterval(timer);[...bar.children].forEach(x=>x.setAttribute('aria-selected',x===b));f(pane)};bar.append(b);if(!i)b.click()});
function learn(p){p.innerHTML=`<h2>What is a prime number?</h2><p>A <b>prime number</b> is a whole number greater than 1 that has exactly two different factors: 1 and itself.</p>
<ul><li>2 has factors 1 and 2. Prime.</li><li>3 has factors 1 and 3. Prime.</li><li>5 has factors 1 and 5. Prime.</li><li>7 has factors 1 and 7. Prime.</li></ul>
<h3>Composite numbers</h3><p>A <b>composite number</b> has more than two factors. 4 has factors 1, 2 and 4. 6 has factors 1, 2, 3 and 6. 9 has factors 1, 3 and 9.</p>
<h3>Special cases</h3><p><b>1 is neither prime nor composite</b>, because it has only one factor. <b>2 is the only even prime number</b>, because every other even number can be divided by 2.</p>
<p>There are <b>25</b> prime numbers from 1 to 100.</p>`}
function factors(p){p.innerHTML=`<p>A <b>factor</b> of a number divides it exactly, with nothing left over. Factors come in pairs: 12 = 1 × 12, 2 × 6 and 3 × 4.</p>
<label for="fn">Type a number from 1 to 100: </label><input class="ans" id="fn" type="number" min="1" max="100" value="12"><div class="panel" id="fo" aria-live="polite"></div><h3>Practice</h3><div id="fx"></div>`;
const i=p.querySelector('#fn'),o=p.querySelector('#fo');const show=()=>{const n=Math.floor(+i.value);if(!(n>=1&&n<=100)){o.textContent='Enter a whole number from 1 to 100.';return}
const f=facs(n),pairs=f.filter(x=>x*x<=n).map(x=>`${x} × ${n/x}`).join(', ');o.innerHTML=`Factors of ${n}: <b>${f.join(', ')}</b><br>Factor pairs: ${pairs}<br>${n} is <b>${kind(n)}</b>. ${why(n)}`};i.oninput=show;show();
Engine.fillIn(p.querySelector('#fx'),sample([4,6,7,9,10,12,13,15,16,18,20,24],5).map(n=>({q:`How many factors does ${n} have?`,a:facs(n).length})))}
function poc(p){p.innerHTML='<p>Is the number prime, composite or neither? You get an explanation after each answer.</p><div></div>';
const ns=[1,...sample(PR,4),...sample(CO,5)];Engine.choiceRound(p.lastChild,shuffle(ns).map(n=>({q:String(n),options:['prime','composite','neither'],a:kind(n),why:why(n)})),'Prime or composite?')}
function grid(box,cls){box.innerHTML='';const g=$('div','nums');for(let n=1;n<=100;n++){const b=$('button',cls(n),n);b.dataset.n=n;g.append(b)}box.append(g);return g}
function chart(p){p.innerHTML=`<p>Tap any number to see its factors.</p><div class="legend"><span><i style="background:var(--ruby)"></i>Prime</span><span><i style="background:var(--card)"></i>Composite</span><span><i style="background:var(--sun);border-style:dashed"></i>1 (neither)</span></div><div id="g"></div><div class="panel" id="gi" aria-live="polite">Tap a number.</div>`;
const g=grid(p.querySelector('#g'),n=>n===1?'one':isP(n)?'p':'');g.onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;g.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');p.querySelector('#gi').innerHTML=`<b>${n}</b> is ${kind(n)}. Factors: ${facs(n).join(', ')}. ${why(n)}`}}
function sieve(p){const P=[2,3,5,7];let s=0;p.innerHTML=`<p class="msg" id="sx" aria-live="polite"></p><button class="btn alt" id="pv">Previous</button><button class="btn" id="nx">Next</button><button class="btn alt" id="rs">Reset</button><div id="g"></div>`;
const txt=['Start with the numbers 1 to 100. We will cross out numbers that are not prime.','Cross out 1. It is not prime.',...P.map(q=>`2 is prime. Keep it and cross out all its other multiples.`.replace('2',q)),'Every number left that is not crossed out is prime. That is 25 numbers. We can stop at 7 because the next prime, 11, gives 11 × 11 = 121, which is more than 100.'];
const draw=()=>{const out=new Set(),keep=new Set();if(s>=1)out.add(1);P.forEach((q,i)=>{if(s>=i+2){keep.add(q);for(let m=q*2;m<=100;m+=q)out.add(m)}});const cur=s>=2&&s<=5?P[s-2]:null;
if(s===6)PR.forEach(q=>keep.add(q));const g=grid(p.querySelector('#g'),n=>(out.has(n)?'out':keep.has(n)?'p':'')+(n===cur?' cur':''));p.querySelector('#sx').textContent=`Step ${s} of 6: `+txt[s];p.querySelector('#pv').disabled=s===0;p.querySelector('#nx').disabled=s===6};
p.querySelector('#nx').onclick=()=>{s++;draw()};p.querySelector('#pv').onclick=()=>{s--;draw()};p.querySelector('#rs').onclick=()=>{s=0;draw()};draw()}
function exercises(p){p.innerHTML='<button class="btn" data-e="a">Find all primes</button><button class="btn" data-e="b">Select the composite</button><button class="btn" data-e="c">Missing prime</button><button class="btn" data-e="d">Timed challenge</button><div class="panel" id="ex">Choose an exercise.</div>';
const ex=p.querySelector('#ex'),run={a:findAll,b:composite,c:missing,d:timed};p.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{clearInterval(timer);run[b.dataset.e](ex)})}
function findAll(b){const ns=shuffle([...sample(PR.filter(x=>x<50),4),...sample(CO.filter(x=>x<50),7),1]);b.innerHTML='<p>Tap every prime number, then press Check.</p><div class="pick"></div><div class="score"></div>';
const pick=b.querySelector('.pick'),sc=b.querySelector('.score');ns.forEach(n=>{const c=$('button','chip',n);c.onclick=()=>c.classList.toggle('sel');pick.append(c)});
const chk=$('button','btn','Check');chk.onclick=()=>{let ok=0;[...pick.children].forEach(c=>{const n=+c.textContent,sel=c.classList.contains('sel'),good=sel===isP(n);if(good)ok++;c.classList.remove('sel');c.classList.add(good?'ok':'bad');c.textContent=n+(isP(n)?' ✓ prime':' ✗ not prime');c.disabled=true});
sc.textContent=`Score: ${ok} / ${ns.length}. ${Engine.encourage?'':''}${ok===ns.length?'Perfect!':'Green is right, red needs another look.'}`;chk.disabled=true};
const again=$('button','btn alt','Try again');again.onclick=()=>findAll(b);b.append(chk,again)}
function composite(b){const qs=Array.from({length:6},()=>{const c=sample(CO,1)[0],o=[c,...sample(PR,3)].map(String);return{q:'Which number is composite?',options:shuffle(o),a:String(c),why:why(c)}});Engine.choiceRound(b,qs,'Select the composite')}
function missing(b){const qs=Array.from({length:6},()=>{const i=2+Math.floor(Math.random()*(PR.length-4)),m=PR[i],seq=PR.slice(i-2,i+3).map(x=>x===m?'?':x).join(', ');const w=new Set([m]);while(w.size<4){const c=m+Math.floor(Math.random()*7)-3;if(c>1)w.add(c)}
return{q:seq,options:shuffle([...w]).map(String),a:String(m),why:`${m} is prime, and it is the next prime in the list.`}});Engine.choiceRound(b,qs,'Missing prime')}
function timed(b){let t=30,sc=0,n=0,total=0;b.innerHTML='<p>You have 30 seconds. Is the number prime?</p><button class="btn" id="go">Start</button>';
b.querySelector('#go').onclick=()=>{const nx=()=>{n=Math.floor(Math.random()*49)+2;if(Math.random()<.5)n=sample(PR,1)[0];b.innerHTML=`<div class="score" id="tm">Time: ${t}s · Score: ${sc}</div><div class="big-q">${n}</div><button class="btn" data-a="1">Prime</button><button class="btn alt" data-a="0">Not prime</button><div class="msg" id="fb"></div>`;
b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{total++;const good=(x.dataset.a==='1')===isP(n);if(good)sc++;nx2(good)})};
const nx2=g=>{nx();b.querySelector('#fb').textContent=g?'✓ Correct':'✗ Wrong, try the next one'};
nx();timer=setInterval(()=>{t--;const el=b.querySelector('#tm');if(el)el.textContent=`Time: ${t}s · Score: ${sc}`;if(t<=0){clearInterval(timer);b.innerHTML=`<div class="score">Time is up! You got ${sc} out of ${total} correct.</div><button class="btn" id="ag">Play again</button>`;b.querySelector('#ag').onclick=()=>timed(b)}},1000)}}
})();
