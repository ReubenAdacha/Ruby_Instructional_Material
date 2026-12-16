// Pure number helpers (also testable in Node).
const NumLib=(()=>{const O='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),T='_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function words(n){if(n<20)return O[n];if(n<100)return T[Math.floor(n/10)]+(n%10?'-'+O[n%10]:'');if(n<1000){const r=n%100;return O[Math.floor(n/100)]+' hundred'+(r?' and '+words(r):'')}
const [u,name]=n<1e6?[1e3,'thousand']:[1e6,'million'];const r=n%u;return words(Math.floor(n/u))+' '+name+(r?(r<100?' and ':' ')+words(r):'')}
function roman(n){let o='';[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].forEach(([v,s])=>{while(n>=v){o+=s;n-=v}});return o}
const round=(n,to)=>Math.floor(n/to+.5)*to; // halves round up
const fmt=n=>n.toLocaleString('en-GB');
const expanded=n=>String(n).split('').map((d,i,a)=>d==='0'?null:fmt(+d*10**(a.length-1-i))).filter(Boolean).join(' + ');
const api={words,roman,round,fmt,expanded};if(typeof module!=='undefined')module.exports=api;return api})();
