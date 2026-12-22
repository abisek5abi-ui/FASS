(()=>{
const gate=$('#nameGate'),form=$('#nameForm'),input=$('#nameInput'),error=$('#nameError'),page=$('#welcomePage');
const key='fasnaWelcomeGranted';
const reveal=welcome=>{
gate.hidden=true;
page.hidden=false;
page.dataset.welcome='Welcome, Fasna 🎀';
};
try{if(sessionStorage.getItem(key)==='true')return reveal(false)}catch{}
form.addEventListener('submit',e=>{
e.preventDefault();
const name=input.value.trim().replace(/\s+/g,' ');
if(name.toLocaleLowerCase()==='fasna'){
try{sessionStorage.setItem(key,'true')}catch{}
reveal(true);
const title=$('#greet');
if(title)title.textContent='Welcome, Fasna 🎀';
return;
}
error.textContent='Oops, this surprise is for someone special!';
form.classList.remove('shake');
void form.offsetWidth;
form.classList.add('shake');
input.select();
});
})();
