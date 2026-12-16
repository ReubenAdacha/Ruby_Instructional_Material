// Web Speech API wrapper: turns symbols into spoken sentences, reads lines in sequence.
const Speech=(()=>{const ok='speechSynthesis' in window;let token=0,paused=false;
const ones='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),tens='_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function words(n){if(n<20)return ones[n];if(n<100)return tens[Math.floor(n/10)]+(n%10?'-'+ones[n%10]:'');return ones[Math.floor(n/100)]+' hundred'+(n%100?' and '+words(n%100):'')}
const sentence=(a,b)=>`${words(a)} times ${words(b)} equals ${words(a*b)}.`;
function say(text,done){const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.85;u.onend=u.onerror=done;speechSynthesis.speak(u)}
function stop(){token++;paused=false;if(ok)speechSynthesis.cancel()}
function readAll(items,onLine,onEnd){if(!ok)return false;stop();const my=token;let i=0;(function next(){if(my!==token)return;if(i>=items.length){onLine(-1);onEnd&&onEnd();return}onLine(i);say(items[i],()=>{i++;next()})})();return true}
function one(text,onEnd){if(!ok)return false;stop();say(text,onEnd);return true}
return{ok,words,sentence,readAll,one,stop,pause(){if(ok){speechSynthesis.pause();paused=true}},resume(){if(ok)speechSynthesis.resume()}}})();
