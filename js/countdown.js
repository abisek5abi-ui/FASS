(()=>{
const welcome=$('#welcomePage');
if(welcome?.dataset.welcome){
$('#greet').textContent=welcome.dataset.welcome;
const m=/^(\d\d)-(\d\d)$/.exec(CONFIG.birthday);
if(m){
const now=new Date(),birthday=new Date(now.getFullYear(),m[1]-1,+m[2]);
if(+birthday===+new Date(now.getFullYear(),now.getMonth(),now.getDate())){
const birthYear=CONFIG.birthYear||2007;
const age=now.getFullYear()-birthYear;
setTimeout(()=>{$('#greet').textContent=`Happy ${age}th Birthday, ${CONFIG.name}!`;},1200);
}
}
return;
}
const m=/^(\d\d)-(\d\d)$/.exec(CONFIG.birthday);
const now=new Date();
if(m){
const birthday=new Date(now.getFullYear(),m[1]-1,+m[2]);
const today=+birthday===+new Date(now.getFullYear(),now.getMonth(),now.getDate());
if(today){
const birthYear=CONFIG.birthYear||2007;
let age=now.getFullYear()-birthYear;
if(now.getMonth()<birthday.getMonth()||(now.getMonth()==birthday.getMonth()&&now.getDate()<birthday.getDate()))age--;
$('#greet').textContent=`Happy ${age}th Birthday, ${CONFIG.name}!`;
}else $('#greet').textContent=`${CONFIG.greeting}, ${CONFIG.name}!`;
}else $('#greet').textContent=`${CONFIG.greeting}, ${CONFIG.name}!`;
})();
let surpriseUnlocked=false;
(()=>{const m=/^(\d\d)-(\d\d)$/.exec(CONFIG.birthday),box=$('#count'),note=$('#note'),start=$('#start'),key='birthdaySurpriseUnlocked';
if(!m){note.textContent='Set the birthday in js/config.js to start the countdown.';return}
try{surpriseUnlocked=sessionStorage.getItem(key)==='true'}catch{}
if(surpriseUnlocked){start.hidden=false;note.textContent='Your surprise is ready! 🎉';box.textContent='';return}
let id;const unlock=()=>{surpriseUnlocked=true;start.hidden=false;note.textContent="It's your birthday today! 🎉";box.textContent='';try{sessionStorage.setItem(key,'true')}catch{};clearInterval(id)};
const tick=()=>{const now=new Date(),day=new Date(now.getFullYear(),now.getMonth(),now.getDate());let y=now.getFullYear(),t=new Date(y,m[1]-1,+m[2]);
if(+t===+day){unlock();return}
start.hidden=true;
const passed=t<now;if(passed)t=new Date(y+1,m[1]-1,+m[2]);let s=Math.floor((t-now)/1000);
note.textContent=passed?"This year's birthday has passed. Counting to the next one:":'Counting down to your day:';
box.textContent='';[['days',86400],['hours',3600],['minutes',60],['seconds',1]].forEach(([l,n])=>{const c=el('div',box,'card');el('b',c,'',Math.floor(s/n));el('small',c,'',l);s%=n})};
tick();if(!surpriseUnlocked)id=setInterval(tick,1000);addEventListener('pagehide',()=>clearInterval(id))})();
$('#start').onclick=e=>{if(!surpriseUnlocked)return;e.target.disabled=true;let n=CONFIG.surpriseSeconds;const b=$('#big');if(!n)return go('surprise.html');b.hidden=false;b.textContent=n;const id=setInterval(()=>{if(--n)b.textContent=n;else{clearInterval(id);go('surprise.html')}},1000)};
addEventListener('pageshow',()=>{$('#start').disabled=false;$('#big').hidden=true});
