(() => {
const tabs=[...document.querySelectorAll('.roadmap-tabs [role=tab]')],panels=[...document.querySelectorAll('.roadmap-panels [role=tabpanel]')],track=document.querySelector('.roadmap-track');
if(!tabs.length)return;
function activate(i,focus=false){tabs.forEach((tab,j)=>{tab.setAttribute('aria-selected',String(i===j));tab.tabIndex=i===j?0:-1});panels.forEach((p,j)=>{p.hidden=i!==j;p.classList.toggle('stage-change',i===j)});track.style.setProperty('--journey-progress',i/(tabs.length-1)*100+'%');if(focus)tabs[i].focus()}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(i));tab.addEventListener('keydown',e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();activate(j,true)})});
activate(0);
})();
