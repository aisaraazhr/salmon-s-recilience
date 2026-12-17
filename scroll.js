/* Scroll and pointer choreography. Original artwork and the Unity game are separate assets. */
const root=document.documentElement;
const header=document.querySelector('.header');
const opening=document.querySelector('.opening');
const word=document.querySelector('.salmon-word');
const trigger=document.querySelector('.hero-trigger');
const photos=document.querySelector('.hero-photos');
const introLines=[...document.querySelectorAll('.intro-words .line')];
const introArt=document.querySelector('.intro-art'),introCopy=document.querySelector('.intro-copy');
const heroDetails=[...document.querySelectorAll('.hero-side,.hero-bottom,.scroll-cue')];
const cycles=document.querySelector('.cycles'),scene=document.querySelector('.cycle-scene');
const stages=[...document.querySelectorAll('.stage')];
const blocks=[...document.querySelectorAll('.profile-block')];
const chapterLinks=[...document.querySelectorAll('[data-chapter]')];
const cursor=document.querySelector('.cursor');
const compact=matchMedia('(max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
let scheduled=false,openingProgress=0,stageIndex=-1,mouse={x:-100,y:-100},tapped=false;
const canvas=document.querySelector('.wave'),ctx=canvas.getContext('2d');
let cw=0,ch=0;
function resizeWave(){cw=scene.clientWidth;ch=scene.clientHeight;canvas.width=cw;canvas.height=ch;}
function wave(cover,direction){ctx.clearRect(0,0,cw,ch);if(cover<=0)return;const cell=compact.matches?14:20;ctx.fillStyle='#111';
 for(let x=0;x<cw;x+=cell){const col=Math.floor(x/cell),noise=(Math.sin(col*12.9898)*43758.5453)%1;const edge=(direction==='up'?ch*(1-cover):ch*cover)+Math.sin(col*.24+cover*5)*50+noise*40;
  for(let y=0;y<ch;y+=cell){const edgeDelta=direction==='up'?y-edge:edge-y;const random=Math.abs(Math.sin(col*73.19+Math.floor(y/cell)*29.17));if(edgeDelta>50||edgeDelta>-75&&random<clamp((edgeDelta+75)/125)){ctx.fillRect(x,y,cell+.5,cell+.5);}}
 }}
function heroNear(){if(!fine.matches||openingProgress>.16)return false;const r=word.getBoundingClientRect();return mouse.x>r.left-130&&mouse.x<r.right+130&&mouse.y>r.top-100&&mouse.y<r.bottom+100;}
function renderPointer(){const near=heroNear();photos.classList.toggle('visible',(near||tapped)&&openingProgress<.16);trigger.setAttribute('aria-expanded',String((near||tapped)&&openingProgress<.16));cursor.classList.toggle('fish',near&&!header.matches(':hover'));}
function render(){scheduled=false;const viewport=innerHeight;
 header.classList.toggle('scrolled',scrollY>60);
 if(!reduced.matches){
  const bounds=opening.getBoundingClientRect(),travel=Math.max(1,opening.offsetHeight-viewport);openingProgress=clamp(-bounds.top/travel);
  const move=ease(openingProgress/.63),mobile=compact.matches;
  word.style.left=((mobile?9:29.583)+((mobile?5:5.1)-(mobile?9:29.583))*move)+'%';
  word.style.top=((mobile?37:37.593)+((mobile?42:46.48)-(mobile?37:37.593))*move)+'%';
  word.style.fontSize=((mobile?24:13.0208)+((mobile?11.5:7.292)-(mobile?24:13.0208))*move)+'cqw';
  heroDetails.forEach(n=>{n.style.opacity=String(1-ease(openingProgress/.25));n.style.pointerEvents=openingProgress>.2?'none':'';});
  introLines.forEach((line,i)=>{const amount=ease((openingProgress-(.25+i*.075))/.23);line.style.opacity=String(amount);line.style.transform=`translateY(${(1-amount)*60}px)`;});
  const art=ease((openingProgress-.49)/.31);introArt.style.opacity=String(art);introArt.style.transform=`translateX(${(1-art)*80}px)`;introCopy.style.opacity=String(ease((openingProgress-.66)/.24));
  const cycleProgress=clamp(-cycles.getBoundingClientRect().top/Math.max(1,cycles.offsetHeight-viewport))*4;
  const index=Math.min(3,Math.floor(cycleProgress)),fraction=cycleProgress-Math.floor(cycleProgress);
  if(index!==stageIndex){stageIndex=index;stages.forEach((s,i)=>{s.classList.toggle('active',i===index);s.setAttribute('aria-hidden',String(i!==index));});document.getElementById('stage-number').textContent=String(index+1).padStart(2,'0');document.getElementById('stage-status').textContent=stages[index].querySelector('h3').textContent;}
  stages[index].querySelector('img').style.transform=`translateY(${(fraction-.5)*-22}px)`;
  if(fraction<.18)wave(1-ease(fraction/.18),'down');else if(index<3&&fraction>.78)wave(ease((fraction-.78)/.22),'up');else wave(0,'up');
 }else{stages.forEach(s=>s.removeAttribute('aria-hidden'));wave(0,'up');}
 let current=0;blocks.forEach((b,i)=>{if(b.getBoundingClientRect().top<viewport*.48)current=i;});
 chapterLinks.forEach(link=>{const i=Number(link.dataset.chapter);link.classList.toggle('revealed',i<=current);link.classList.toggle('active',i===current);if(i===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});document.querySelector('.profile-titles h2').classList.toggle('inactive',current>0);
 let navTarget=scrollY<opening.offsetHeight-viewport*.1?'#about':scrollY<cycles.offsetTop+cycles.offsetHeight?'#cycles':'#archives';if(scrollY>=document.getElementById('minigame').offsetTop-viewport*.4)navTarget='';
 header.querySelectorAll('.navigation a').forEach(a=>{if(a.hash===navTarget)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
 renderPointer();
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(render);}}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{rootMargin:'0px 0px -7% 0px',threshold:.1});document.querySelectorAll('.reveal').forEach(n=>observer.observe(n));
trigger.addEventListener('click',()=>{tapped=!tapped;renderPointer();});trigger.addEventListener('focus',()=>{if(fine.matches){tapped=true;renderPointer();}});trigger.addEventListener('blur',()=>{tapped=false;renderPointer();});
document.addEventListener('pointermove',e=>{mouse={x:e.clientX,y:e.clientY};if(fine.matches&&!reduced.matches){root.classList.add('custom-cursor');cursor.style.opacity='1';cursor.style.transform=`translate3d(${mouse.x}px,${mouse.y}px,0)`;cursor.classList.toggle('nav-zone',e.clientY<header.clientHeight);const links=[...header.querySelectorAll('.navigation a')];let nearest=null,best=105;for(const a of links){const r=a.getBoundingClientRect(),distance=Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2);if(distance<best){best=distance;nearest=a;}}links.forEach(a=>a.classList.toggle('near',a===nearest));header.classList.toggle('nav-near',!!nearest);}renderPointer();},{passive:true});
document.addEventListener('pointerleave',()=>{cursor.style.opacity='0';photos.classList.remove('visible');});
header.querySelectorAll('.navigation a').forEach(a=>{a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();a.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.18}px)`;});a.addEventListener('pointerleave',()=>a.style.transform='');});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id==='#about'){e.preventDefault();window.scrollTo({top:reduced.matches?word.offsetHeight:opening.offsetTop+(opening.offsetHeight-innerHeight)*.95,behavior:reduced.matches?'instant':'smooth'});}const menu=document.querySelector('.mobile-menu');menu.open=false;}));
document.addEventListener('keydown',e=>{root.classList.remove('custom-cursor');cursor.style.opacity='0';if(e.key==='Escape')document.querySelector('.mobile-menu').open=false;});
const game=document.getElementById('salmon-game'),cover=document.querySelector('.game-cover'),play=document.querySelector('.game-launch');
game.addEventListener('pointerenter',()=>{cursor.style.opacity='0';});
play.addEventListener('click',()=>{if(game.getAttribute('src'))return;game.hidden=false;game.src=game.dataset.src;cover.hidden=true;game.focus();});
document.getElementById('game-fullscreen').addEventListener('click',()=>{if(!game.getAttribute('src'))play.click();const shell=document.querySelector('.game-shell');if(shell.requestFullscreen)shell.requestFullscreen().catch(()=>window.open(game.dataset.src,'_blank','noopener'));else window.open(game.dataset.src,'_blank','noopener');});
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',()=>{resizeWave();schedule();});reduced.addEventListener('change',()=>{root.classList.remove('custom-cursor');schedule();});compact.addEventListener('change',schedule);resizeWave();render();
