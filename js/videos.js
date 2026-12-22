const box=$('#box'),player=$('#player');
CONFIG.videoCaptions.slice(0,3).forEach((cap,i)=>{const f=el('figure',$('#videos')),b=el('button',f),v=el('video',b),src=`assets/videos/video${i+1}.mp4`;el('figcaption',f,'',cap);el('span',b,'play','▶');b.ariaLabel='Play '+cap;
Object.assign(v,{muted:true,preload:'metadata',playsInline:true});v.onerror=()=>{b.textContent=`🎬 Add video${i+1}.mp4`;b.disabled=true};v.src=src+'#t=0.5';
b.onclick=()=>{player.src=src;player.playbackRate=+$('#speed').value;$('#box p').textContent=cap;box.showModal();player.play().catch(()=>{})}});
$('#speed').onchange=e=>player.playbackRate=+e.target.value;
$('#x').onclick=()=>box.close();box.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
