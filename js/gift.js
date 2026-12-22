for(let i=0;i<14;i++){const p=el('span',$('#stage'),'spark','✦');p.style.cssText=`left:${Math.random()*95}%;top:${Math.random()*90}%;animation-delay:-${Math.random()*2}s;font-size:${.7+Math.random()}rem`}
$('#gift').addEventListener('click',()=>{const s=$('#stage');$('#gift').disabled=true;$('#hint').textContent='';s.classList.add('open');
setTimeout(()=>{if(!calm)for(let i=0;i<60;i++){const c=el('i',s,'bit');c.style.cssText=`--x:${Math.random()*320-160}px;--y:${Math.random()*-240+40}px;background:hsl(${260+Math.random()*100},80%,74%)`;setTimeout(()=>c.remove(),1600)}},1300);
setTimeout(()=>$('#msg').textContent='INDA PAAH NEE KETA LIPSTICK EHH',calm?100:2800)},{once:true});
