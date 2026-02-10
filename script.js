const yesBtn=document.getElementById('yesBtn');
const noBtn=document.getElementById('noBtn');
const card=document.getElementById('card');

function moveNo(){
  noBtn.style.position='absolute';
  noBtn.style.left=Math.random()*200+'px';
  noBtn.style.top=Math.random()*200+'px';
}
noBtn.addEventListener('mouseenter',moveNo);
yesBtn.addEventListener('click',()=>{
  card.innerHTML='<h1>YAY 💖</h1><p>Happy Valentine’s Day 🌹</p>';
});
