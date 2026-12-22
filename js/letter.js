$('#env').addEventListener('click',()=>{const e=$('#env'),v=$('#letterVideo'),status=$('#videoStatus');e.disabled=true;e.classList.add('opened');v.hidden=false;
v.src=v.dataset.src;v.play().catch(()=>{status.textContent='Video playback did not start. Press Play to watch.'})},{once:true});
$('#letterVideo').addEventListener('error',()=>{$('#videoStatus').textContent='The video could not be loaded. Check that assets/videos/video4.mp4 is available.'});
