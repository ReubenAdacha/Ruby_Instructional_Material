(function(){const {$,sample,shuffle}=Engine;let t=Store.get('lastTable',3);
const cards=document.getElementById('cards'),view=document.getElementById('view');
for(let n=1;n<=12;n++){const b=$('button','tile',`${n}<small>times table</small>`);b.setAttribute('aria-label',`${n} times table`);b.onclick=()=>open(n);cards.append(b)}
const rows=n=>Array.from({length:12},(_,i)=>({q:`${n} × ${i+1}`,a:n*(i+1),b:i+1}));
function open(n){t=n;Store.set('lastTable',n);[...cards.children].forEach((c,i)=>c.classList.toggle('on',i+1===n));
view.innerHTML=`<h2>${n} times table</h2><div class="tabs" role="tablist"></div><div class="panel" id="pane"></div>`;
const tabs={Learn:learn,'Fill in your answers':fill,'Drag the right answer':drag,Games:games};const bar=view.querySelector('.tabs');
Object.entries(tabs).forEach(([k,f],i)=>{const b=$('button','',k);b.setAttribute('role','tab');b.onclick=()=>{Speech.stop();[...bar.children].forEach(x=>x.setAttribute('aria-selected',x===b));f(document.getElementById('pane'))};bar.append(b);if(!i)b.click()})}
function learn(p){const r=rows(t);p.innerHTML=`<p>Listen, then say each line aloud yourself. Repeat it until you remember it!</p>
<button class="btn" id="ra">Read aloud</button><button class="btn alt" id="rp">Repeat</button><button class="btn alt" id="pa">Pause</button><button class="btn alt" id="re">Resume</button>
<p class="msg" id="sm">${Speech.ok?'':'Speech is not available in this browser. You can still read the table below aloud.'}</p><ul class="lines"></ul>`;
const ul=p.querySelector('ul'),sm=p.querySelector('#sm');
r.forEach((x,i)=>{const li=$('li','',`<span>${x.q} = ${x.a}</span><button aria-label="Read ${x.q}">🔊</button>`);li.querySelector('button').onclick=()=>{if(!Speech.one(Speech.sentence(t,x.b),()=>mark(-1)))sm.textContent='Speech is not available here.';else mark(i)};ul.append(li)});
const mark=i=>[...ul.children].forEach((l,j)=>l.classList.toggle('now',j===i));
const all=()=>{if(!Speech.readAll(r.map(x=>Speech.sentence(t,x.b)),mark))sm.textContent='Speech is not available in this browser.'};
p.querySelector('#ra').onclick=all;p.querySelector('#rp').onclick=all;p.querySelector('#pa').onclick=Speech.pause;p.querySelector('#re').onclick=Speech.resume}
function fill(p){p.innerHTML='<p>Type each answer, then press Check.</p><div></div>';Engine.fillIn(p.lastChild,rows(t).map(({q,a})=>({q,a})))}
function drag(p){p.innerHTML='<div></div>';const go=()=>Engine.match(p.firstChild,sample(rows(t),6).map(({q,a})=>({q,a})));go()}
function games(p){p.innerHTML=`<p>Choose a game. Your score appears at the end.</p><button class="btn" data-g="race">Multiplication Race</button><button class="btn" data-g="prod">Choose the correct product</button><button class="btn" data-g="miss">Missing multiplication number</button><button class="btn" data-g="match">Multiplication Matching</button><button class="btn" data-g="mental">Quick Mental Maths</button><button class="btn" data-g="comp">Complete the Table</button><div id="g" class="panel"><p>Pick a game to start.</p></div>`;
const g=p.querySelector('#g'),opts=(a,b)=>{const w=new Set([a]);while(w.size<4)w.add(b());return shuffle([...w]).map(String)};
const prod=x=>({q:`${x.q} = ?`,options:opts(x.a,()=>t*(1+Math.floor(Math.random()*12))),a:String(x.a)});
const GM={race:{i:`Answer 10 questions from the ${t} times table as fast as you can. Your time is shown at the end.`,run:b=>{const t0=Date.now();Engine.choiceRound(b,sample(rows(t),10).map(prod),'Multiplication Race',()=>`Time: ${Math.round((Date.now()-t0)/1000)} seconds`)}},
prod:{i:'Choose the correct product for each question.',run:b=>Engine.choiceRound(b,sample(rows(t),10).map(prod),'Choose the correct product')},
miss:{i:'Find the missing number in each multiplication.',run:b=>Engine.choiceRound(b,sample(rows(t),10).map(x=>({q:`${t} × ? = ${x.a}`,options:opts(x.b,()=>1+Math.floor(Math.random()*12)),a:String(x.b)})),'Missing multiplication number')},
match:{i:'Match each multiplication to its product. Drag, or tap an answer and then tap a box. This game mixes different tables.',run:b=>{const u=new Set(),it=[];while(it.length<6){const a=2+Math.floor(Math.random()*11),c=2+Math.floor(Math.random()*11);if(!u.has(a*c)){u.add(a*c);it.push({q:`${a} × ${c}`,a:a*c})}}Engine.match(b,it)}},
mental:{i:'Type the answers quickly without using a calculator. These come from tables 2 to 12.',run:b=>Engine.fillIn(b,Array.from({length:10},()=>{const a=2+Math.floor(Math.random()*11),c=2+Math.floor(Math.random()*11);return{q:`${a} × ${c}`,a:a*c}}))},
comp:{i:`Some lines of the ${t} times table are given. Fill in the missing ones.`,run:b=>{const r=rows(t),miss=new Set(sample(r.map((_,k)=>k),6));b.innerHTML='<div class="lines"></div><div></div>';const ul=b.firstChild;r.forEach((x,k)=>{if(!miss.has(k))ul.append($('li','',`<span>${x.q} = ${x.a}</span>`))});Engine.fillIn(b.lastChild,r.filter((_,k)=>miss.has(k)).map(({q,a})=>({q,a})))}}};
p.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const m=GM[b.dataset.g];g.innerHTML=`<p><b>${b.textContent}.</b> ${m.i}</p><div></div>`;m.run(g.lastChild)})}
open(t)})();
