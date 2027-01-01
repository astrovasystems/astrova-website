const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation'),drop=document.querySelector('.dropbtn');menu.addEventListener('click',()=>{const v=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',v);nav.classList.toggle('open',v)});drop.addEventListener('click',()=>{const v=drop.getAttribute('aria-expanded')!=='true';drop.setAttribute('aria-expanded',v);drop.closest('.dropdown').classList.toggle('expanded',v)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');drop.setAttribute('aria-expanded','false');drop.closest('.dropdown').classList.remove('expanded')}));
const comparison=document.querySelector('#ranking-comparison'), gridReveal=document.querySelector('#grid-reveal');
if(comparison&&gridReveal){
const updateGrid=()=>{const value=Number(gridReveal.value);comparison.style.setProperty('--reveal',value+'%');comparison.classList.toggle('show-after-label',value<=81);comparison.classList.toggle('hide-before-label',value<=17);gridReveal.setAttribute('aria-valuetext', (100-value)+' percent after');document.querySelectorAll('[data-grid-value]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.gridValue)===value)))};
gridReveal.addEventListener('input',updateGrid);
document.querySelectorAll('[data-grid-value]').forEach(b=>b.addEventListener('click',()=>{gridReveal.value=b.dataset.gridValue;updateGrid()}));
updateGrid();
}
const channel=document.getElementById('ad-channel'),budget=document.getElementById('ad-budget');
if(channel&&budget){
  const format=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  const update=()=>{const [low,high]=channel.value==='meta'?[5,10]:[20,30];const value=Number(budget.value);document.getElementById('budget-label').textContent=format(value);document.getElementById('planner-cpl').textContent='At '+format(low)+'–'+format(high)+' per lead';document.getElementById('planner-leads').textContent=Math.floor(value/high).toLocaleString('en-US')+'–'+Math.floor(value/low).toLocaleString('en-US');};
  channel.addEventListener('change',update);budget.addEventListener('input',update);update();
}
document.querySelectorAll('video').forEach(video=>video.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause()})));

// Independent pause for the client-logo rail; also respects the global motion setting.
const brandSection=document.querySelector('.brands'),brandPause=document.querySelector('.brand-pause');
if(brandSection&&brandPause){brandPause.addEventListener('click',()=>{
 const paused=brandSection.classList.toggle('brand-paused');
 brandPause.setAttribute('aria-pressed',String(paused));
 brandPause.setAttribute('aria-label',paused?'Resume client logo animation':'Pause client logo animation');
 brandPause.textContent=paused?'Resume animation':'Pause animation';
})}
