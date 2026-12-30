(function(){
const root=document.querySelector('[data-tour]');if(!root)return;
const v=root.querySelector('video'),play=root.querySelector('.tour-play'),bar=root.querySelector('input'),clock=root.querySelector('.tour-clock'),parts=root.querySelector('.tour-parts');
const BASE=root.dataset.video,P=JSON.parse(root.dataset.parts),DUR=+root.dataset.length,still=matchMedia('(prefers-reduced-motion: reduce)').matches,phone=matchMedia('(max-width:700px)');
let held=still,drag=false,want=0;
async function seek(t,on){
  const s=v.seekable,can=!v.readyState?false:s.length&&s.end(s.length-1)>1;
  if(can||t<.05){v.currentTime=t;if(on)go();return}
  const me=++want,n=v.dataset.n;v.removeAttribute('src');v.load();play.textContent='Loading';
  const b=await fetch(BASE+n+'.mp4').then(r=>r.blob()).catch(()=>null);
  if(!b||me!==want||n!==v.dataset.n){show();return}
  v.src=URL.createObjectURL(b);v.addEventListener('loadedmetadata',()=>{v.currentTime=t;if(on)go();else show()},{once:true})}
const mm=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
parts.innerHTML=P.map(p=>'<button type="button">'+p[0]+'</button>').join('');
function show(){const t=v.currentTime;if(!drag)bar.value=t;bar.setAttribute('aria-valuetext',mm(t));clock.textContent=mm(t)+' / '+mm(DUR);let k=0;P.forEach((p,i)=>{if(p[1]<=t+.05)k=i});[...parts.children].forEach((b,i)=>b.setAttribute('aria-current',i===k));play.textContent=v.ended?'Replay':v.paused?'Play':'Pause'}
function source(){const n=phone.matches?'tall':'wide';if(v.dataset.n===n)return;const t=v.currentTime,on=!v.paused;v.dataset.n=n;v.poster=BASE+n+'.webp';v.src=BASE+n+'.mp4';if(t)v.addEventListener('loadedmetadata',()=>seek(t,on),{once:true})}
source();phone.addEventListener('change',source);
const go=()=>v.play().catch(()=>{}),toggle=()=>{held=!v.paused;if(v.paused)go();else v.pause()};
play.onclick=toggle;v.onclick=toggle;bar.max=DUR;bar.oninput=()=>{seek(+bar.value,!v.paused)};
parts.onclick=e=>{const i=[...parts.children].indexOf(e.target);if(i<0)return;held=false;seek(P[i][1],true)};
['timeupdate','play','pause','ended','seeked'].forEach(e=>v.addEventListener(e,show));
new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();else if(!held&&!v.ended)go()},{threshold:.35}).observe(v);
show();
})();
