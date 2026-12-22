const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(t,p,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;p.append(e);return e};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));sessionStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const go=u=>{document.body.classList.add('leave');setTimeout(()=>location.href=u,350)};
addEventListener('pageshow',()=>document.body.classList.remove('leave'));
document.querySelectorAll('a.btn').forEach(a=>a.onclick=e=>{e.preventDefault();go(a.getAttribute('href'))});
function cake(){const c=$('#cake');if(!c)return;c.className='cake';const r=el('div',c,'candles');for(let i=0;i<5;i++)el('i',el('span',r),'flame');[1,2,3].forEach(n=>el('div',c,'tier t'+n))}
cake();
if(!calm)for(let i=0;i<14;i++){const s=el('span',document.body,'float',['💗','🦋','✨','🎀'][i%4]);s.style.cssText=`left:${Math.random()*94}%;animation-delay:-${Math.random()*14}s;animation-duration:${10+Math.random()*8}s`}
// Music: position and settings carry across pages
(()=>{const a=new Audio(CONFIG.music.src),s=store('music')||{t:0,v:CONFIG.music.volume,on:true,m:false};a.loop=true;a.volume=s.v;a.muted=s.m;
const bar=el('div',document.body,'music'),play=el('button',bar,'','▶'),mute=el('button',bar),vol=el('input',bar);
Object.assign(vol,{type:'range',min:0,max:1,step:.05,value:s.v,ariaLabel:'Volume'});play.ariaLabel='Play or pause music';mute.ariaLabel='Mute';
const paint=()=>{play.textContent=a.paused?'▶':'⏸';mute.textContent=a.muted?'🔇':'🔊'},start=()=>a.play().catch(()=>{});
a.onloadedmetadata=()=>a.currentTime=s.t%a.duration||0;a.onplay=a.onpause=a.onvolumechange=paint;
a.onerror=()=>{bar.classList.add('off');play.disabled=mute.disabled=vol.disabled=true;bar.title='Add assets/music/birthday.mp3'};
play.onclick=()=>{s.on=a.paused;s.on?start():a.pause()};mute.onclick=()=>a.muted=!a.muted;vol.oninput=()=>a.volume=+vol.value;
const first=e=>{if(!bar.contains(e.target)&&s.on&&!document.querySelector('video:not([paused])')?.matches(':focus'))start()};
addEventListener('click',first,{once:true});if(s.on)start();paint();
addEventListener('pagehide',()=>store('music',{t:a.currentTime,v:a.volume,m:a.muted,on:s.on}));
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')a.pause()},true)})();
