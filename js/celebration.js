const cv=el('canvas',document.body,'fx'),g=cv.getContext('2d');let bits=[],raf=0,timer=0,stream,ac,listen=0;
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
const hue=()=>`hsl(${Math.random()*360},80%,68%)`;
function add(o){if(bits.length<500)bits.push(o);if(!raf)raf=requestAnimationFrame(draw)}
function draw(){g.clearRect(0,0,cv.width,cv.height);bits=bits.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.a-=p.f;if(p.a<=0)return false;g.globalAlpha=p.a;g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s);return true});raf=bits.length?requestAnimationFrame(draw):0}
function confetti(){if(!calm)for(let i=0;i<150;i++)add({x:Math.random()*cv.width,y:-Math.random()*200,vx:Math.random()*2-1,vy:2+Math.random()*2,g:.02,a:1,f:.004,s:7,c:hue()})}
function firework(){const x=cv.width*(.15+Math.random()*.7),y=cv.height*(.1+Math.random()*.4),c=hue();for(let i=0;i<70;i++){const t=Math.random()*6.28,v=1+Math.random()*4;add({x,y,vx:Math.cos(t)*v,vy:Math.sin(t)*v,g:.05,a:1,f:.014,s:4,c})}}
function stopMic(){listen=0;stream?.getTracks().forEach(t=>t.stop());ac?.close();stream=ac=null}
function out(){if(document.body.classList.contains('lit'))return;stopMic();document.body.classList.add('lit');$('#status').textContent='✨ Candles out! Close your eyes and make a wish.';$('#mic').disabled=$('#tap').disabled=true;confetti()}
async function mic(){const s=$('#status');$('#mic').disabled=true;try{s.textContent='Allow the microphone when your browser asks.';stream=await navigator.mediaDevices.getUserMedia({audio:true});
if(document.body.classList.contains('lit'))return stopMic();
ac=new AudioContext();await ac.resume();const an=ac.createAnalyser();ac.createMediaStreamSource(stream).connect(an);const d=new Uint8Array(an.fftSize),end=Date.now()+10000;let hits=0;listen=1;s.textContent='Now blow!';
const hear=()=>{if(!listen)return;an.getByteTimeDomainData(d);const r=Math.sqrt(d.reduce((a,v)=>a+((v-128)/128)**2,0)/d.length);hits=r>.18?hits+1:0;if(hits>8)return out();if(Date.now()>end){stopMic();$('#mic').disabled=false;s.textContent="I couldn't hear a blow. Try again or tap to blow.";return}requestAnimationFrame(hear)};hear()}
catch{stopMic();$('#mic').disabled=false;s.textContent='Microphone unavailable. Use Tap to blow.'}}
if(document.body.dataset.page==='wishes'){$('#tap').onclick=out;$('#mic').onclick=mic;
let list=CONFIG.wishes,shown=0;try{list=JSON.parse(localStorage.getItem('wishes'))||list}catch{}
$('#reveal').onclick=()=>{if(shown<list.length)el('div',$('#wishes'),'card pop',list[shown++]);$('#reveal').disabled=shown>=list.length};
$('#edit').onclick=()=>{const t=prompt('Wishes, separated by commas',list.join(', '));const n=t?.split(',').map(x=>x.trim()).filter(Boolean);if(!n?.length)return;list=n;shown=0;$('#wishes').textContent='';$('#reveal').disabled=false;try{localStorage.setItem('wishes',JSON.stringify(n))}catch{}}}
else{$('#greet').textContent=`${CONFIG.greeting}, ${CONFIG.name}!`;$('#final').textContent=CONFIG.finalMessage;confetti();const run=()=>{clearInterval(timer);if(!calm)timer=setInterval(()=>{if(!document.hidden)firework()},900)};run();addEventListener('pageshow',run)}
addEventListener('pagehide',()=>{stopMic();clearInterval(timer);cancelAnimationFrame(raf);raf=0;bits=[]});
