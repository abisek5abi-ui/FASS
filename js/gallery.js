const shots=[],box=$('#box');let now=0,timer=0;
CONFIG.photoCaptions.slice(0,8).forEach((cap,i)=>{const f=el('figure',$('#photos')),b=el('button',f),img=el('img',b);el('figcaption',f,'',cap);const src=`assets/images/photo${i+1}.jpg`;
img.alt=cap;img.onload=()=>shots[i]={src,cap};img.onerror=()=>{b.textContent=`📷 Add photo${i+1}.jpg`;b.disabled=true};img.src=src;
b.onclick=()=>{if(shots[i]){show(i);box.showModal()}}});
function show(i){now=i;$('#box img').src=shots[i].src;$('#box img').alt=$('#box p').textContent=shots[i].cap}
const step=d=>{let i=now;do i=(i+d+8)%8;while(!shots[i]);show(i)};
const stop=()=>clearInterval(timer);
$('#show').onclick=()=>{const i=shots.findIndex(Boolean);if(i<0)return $('#show').textContent='Add photos to start the slideshow';stop();show(i);box.showModal();timer=setInterval(()=>step(1),3000)};
$('#x').onclick=()=>box.close();box.onclose=stop;$('#prev').onclick=()=>{stop();step(-1)};$('#next').onclick=()=>{stop();step(1)};
addEventListener('keydown',e=>{if(!box.open)return;if(e.key==='ArrowLeft')$('#prev').click();if(e.key==='ArrowRight')$('#next').click()});
