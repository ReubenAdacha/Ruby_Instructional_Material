// Money, time and measurement helpers (pure, testable in Node).
const MtLib=(()=>{const pad=n=>String(n).padStart(2,'0'),h12=h=>h%12||12,naira=n=>'₦'+Number(n).toLocaleString('en-GB'),digital=(h,m)=>`${h12(h)}:${pad(m)}`;
function timeWords(h,m){const a=h12(h),b=h12(h+1),pl=x=>`${x} minute${x>1?'s':''}`;return m===0?`${a} o'clock`:m===15?`quarter past ${a}`:m===30?`half past ${a}`:m===45?`quarter to ${b}`:m<30?`${pl(m)} past ${a}`:`${pl(60-m)} to ${b}`}
const addMin=(h,m,d)=>{const t=h*60+m+d;return[Math.floor(t/60)%24,t%60]};
const CAT={length:{mm:1,cm:10,m:1000,km:1e6},mass:{g:1,kg:1000},capacity:{ml:1,l:1000}};
const convert=(v,cat,from,to)=>Number((v*CAT[cat][from]/CAT[cat][to]).toPrecision(12));
const angles=(h,m)=>({hour:(h%12)*30+m/2,min:m*6});
const api={pad,h12,naira,digital,timeWords,addMin,CAT,convert,angles};if(typeof module!=='undefined')module.exports=api;return api})();
