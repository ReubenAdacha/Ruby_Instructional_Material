(function(){const {$,sample,shuffle}=Engine;const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>sample(a,1)[0];const nf=n=>n.toLocaleString('en-GB'),NG=n=>'₦'+nf(n);
const G=WPLib;
const TOP={add:'Addition',sub:'Subtraction',mul:'Multiplication',div:'Division',frac:'Fractions',money:'Money',meas:'Measurement',time:'Time',mixed:'Mixed operations'};
let topic='add',lvl=1;const nav=document.getElementById('nav'),pane=document.getElementById('pane'),bar=document.getElementById('tabs');
const sel=$('div','grid');Object.entries(TOP).forEach(([k,v])=>{const b=$('button','tile'+(k===topic?' on':''),v);b.onclick=()=>{topic=k;[...sel.children].forEach(x=>x.classList.toggle('on',x===b));draw()};sel.append(b)});
const lv=$('div','row');lv.innerHTML='<label for="lv">Level: </label><select id="lv"><option value="1">1 · Easy<option value="2">2 · Medium<option value="3">3 · Challenge</select>';lv.querySelector('select').onchange=e=>{lvl=+e.target.value;draw()};nav.append(sel,lv);
const gen=n=>{const s=new Set(),o=[];let g=0;while(o.length<n&&g++<60){const x=G[topic](lvl);if(!s.has(x.q)){s.add(x.q);o.push(x)}}return o};
const BASIC=['add','sub','mul','div'];
function draw(){bar.innerHTML='';const T={'Solve':solve};if(BASIC.includes(topic))T['Choose the operation']=choose;Object.entries(T).forEach(([k,f],i)=>{const b=$('button','',k);b.setAttribute('role','tab');b.onclick=()=>{[...bar.children].forEach(x=>x.setAttribute('aria-selected',x===b));pane.innerHTML='';f(pane)};bar.append(b);if(!i)b.click()})}
function solve(p){p.innerHTML=`<p>Read each problem. Decide what to do, work out the answer and check. After checking, each problem shows its solution steps.</p><div></div>`;Engine.fillIn(p.lastChild,gen(5).map(x=>({q:x.q,a:x.a,noeq:true,steps:x.steps})))}
function choose(p){p.innerHTML='<p>Which operation do you need?</p><div></div>';Engine.choiceRound(p.lastChild,gen(8).map(x=>({q:x.q,options:['Add','Subtract','Multiply','Divide'],a:x.op,why:`Working: ${x.steps}.`})),'Choose the operation')}
draw()})();
