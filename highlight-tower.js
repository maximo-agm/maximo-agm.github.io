(function(){
var RELEASED={firefox:true,edge:true,chrome:false},HERE=(document.currentScript||{}).src||'';HERE=HERE.slice(0,HERE.lastIndexOf('/')+1);
var q=function(s){return document.querySelector(s)},inst=q('.install'),stage=q('.stage'),ua=navigator.userAgent,ff=/Firefox/.test(ua),ed=/Edg/.test(ua);
var OPEN=RELEASED[ed?'edge':ff?'firefox':'chrome']||document.body.hasAttribute('data-open'),STILL=matchMedia('(prefers-reduced-motion: reduce)').matches,NAME=HERE+'highlight-tower-'+(OPEN?'open':'soon');
var B='https://sites.google.com/view/highlight-mxm/changelogs/',NEXT=B+(ed?'edge-changelogs/300Edge-Ln5RzC7d':ff?'firefox-changelogs/300Firefox-Xq6NvT4m':'chrome-changelogs/300Chrome-Pw8JhS3k');
var BOOKS=[
['Inkfall','2.1.0','','','210Chrome-A7K29Xm4'],
['The Hollow Covenant','2.3.0','230Firefox-F4h6T2z9'],
['The Starbound Exodus','2.3.1','231Firefox-M1x8R5v3','231Edge-EsufWHwz'],
['The Alchemist’s Spectrum','2.3.2','232Firefox-hOVRhSBP','232Edge-pc73FLTV'],
['The Ember Rite','2.3.3','233Firefox-Xs5Tc3Hb','233Edge-Dq2Vn8Lw'],
['The Imp Errand','2.3.4','234Firefox-yedkCB5l','234Edge-yAa5h3j5'],
['The Stopped Hour','2.4.0','240Firefox-L8AC5DJ8','240Edge-Vb4bFpIu'],
['The Siege of Sealed Tomes','2.4.1','241Firefox-A4UnIWts','241Edge-kimVrxWV','241Chrome-Wqc6WhuR'],
['The Undertow','2.5.0','250Firefox-vh2EqsNC','','250Chrome-NuvHsrUP'],
['The Overgrowth','2.5.1','251Firefox-Rw7LqK3d','','251Chrome-Hn4TzB9c'],
['The Gilded Audit','2.5.2','252Firefox-Jt5QwN8r','252Edge-Zg4HvB6s','252Chrome-Kd7RmX2p']];
var href=function(b){return !b[2]||(!ff&&!ed&&b[4])?B+'chrome-changelogs/'+b[4]:ed&&b[3]?B+'edge-changelogs/'+b[3]:B+'firefox-changelogs/'+b[2]};
var G={"soon":{"w":4.907,"h":14.48,"p":[[0.319,7.083,4.887,1.505,0.0,3.338],[1.324,7.069,2.838,1.034,0.0,4.853],[1.377,6.701,2.931,0.985,0.0,6.936],[1.314,6.265,2.843,1.029,0.0,5.897],[1.412,5.917,2.892,0.907,0.0,7.931],[1.412,5.52,2.696,0.902,0.0,8.848],[1.436,5.098,2.843,0.902,0.0,9.76],[1.382,4.721,2.711,0.819,0.0,10.672],[1.412,4.333,2.848,0.775,0.0,12.314],[1.377,3.887,2.721,0.804,0.0,11.5],[1.475,3.515,2.765,0.691,0.0,13.098],[1.431,3.103,2.657,0.681,0.0,13.799],[1.088,0.0,3.422,3.328,0.0,0.0]]},"r":[[1.329,7.661,2.834,0.448],[1.382,7.229,2.92,0.463],[1.325,6.782,2.786,0.52],[1.422,6.375,2.876,0.454],[1.417,5.972,2.692,0.454],[1.504,5.483,2.766,0.519],[1.392,5.095,2.686,0.448],[1.414,4.654,2.841,0.457],[1.388,4.183,2.636,0.511],[1.507,3.761,2.728,0.449],[1.439,3.328,2.647,0.46],[1.434,2.688,2.786,0.643]],"o":[[1.272,7.804,2.893,0.458],[1.374,7.364,2.982,0.473],[1.255,6.907,2.845,0.532],[1.423,6.492,2.937,0.464],[1.37,6.082,2.75,0.464],[1.521,5.581,2.824,0.531],[1.33,5.186,2.744,0.458],[1.402,4.737,2.902,0.467],[1.313,4.255,2.693,0.523],[1.515,3.824,2.787,0.459],[1.391,3.382,2.705,0.47],[1.404,2.729,2.848,0.657]],"g":[2.8,2.606],"open":{"w":5.127,"h":14.48,"p":[[0.319,7.083,4.887,1.505,0.0,3.338],[1.324,7.069,2.838,1.034,0.0,4.853],[1.377,6.701,2.931,0.985,0.0,6.936],[1.314,6.265,2.843,1.029,0.0,5.897],[1.412,5.917,2.892,0.907,0.0,7.931],[1.412,5.52,2.696,0.902,0.0,8.848],[1.436,5.098,2.843,0.902,0.0,9.76],[1.382,4.721,2.711,0.819,0.0,10.672],[1.412,4.333,2.848,0.775,0.0,12.314],[1.377,3.887,2.721,0.804,0.0,11.5],[1.475,3.515,2.765,0.691,0.0,13.098],[1.431,3.103,2.657,0.681,0.0,13.799],[0.245,0.0,5.108,3.328,0.0,0.0]]}};
var say=document.createElement('p');say.className='vigil-say';
say.innerHTML=OPEN?'The next chapter is open. <a href="'+NEXT+'" target="_blank" rel="noopener">Read The Violet Vigil</a>':'Eleven chapters are written. The next one is coming soon. <a href="'+NEXT+'" target="_blank" rel="noopener">Look inside the last book</a>';
inst.append(say);
var box=document.createElement('div'),pile=document.createElement('div');box.className='vigil';box.setAttribute('role','group');box.setAttribute('aria-label','The chapters so far');pile.className='vigil-pile';
var U=function(v){return 'calc(var(--gu)*'+v+')'},A=G[OPEN?'open':'soon'],layers=[];
A.p.forEach(function(p,i){var e=document.createElement('i');e.className='vigil-book';e.style.cssText='left:'+U(p[0])+';top:'+U(p[1])+';width:'+U(p[2])+';height:'+U(p[3])+';background-size:'+U(A.w)+' '+U(A.h)+';background-position:'+U(-p[4])+' '+U(-p[5]);
if(i){var a=G.r[i-1],b=G.o[i-1];e.style.transformOrigin=U(+(a[0]-p[0]).toFixed(3))+' '+U(+(a[1]-p[1]).toFixed(3));e.style.setProperty('--out','translate('+U(+(b[0]-a[0]).toFixed(3))+','+U(+(b[1]-a[1]).toFixed(3))+') scale('+(b[2]/a[2]).toFixed(3)+')')}
pile.append(e);layers.push(e)});
var lights=document.createElement('div');lights.className='vigil-glow';lights.innerHTML='<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>';lights.style.left=U(G.g[0]);lights.style.top=U(G.g[1]);pile.append(lights);pile.setAttribute('aria-hidden','true');box.append(pile);
var links=document.createElement('div');links.className='vigil-links';BOOKS.concat([[OPEN?'The Violet Vigil':'The next chapter, coming soon','3.0.0']]).forEach(function(b,i){var a=document.createElement('a'),r=G.r[i],e=layers[i+1];a.href=i<BOOKS.length?href(b):NEXT;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',b[0]+', version '+b[1]);a.style.cssText='left:'+U(r[0])+';top:'+U(r[1])+';width:'+U(r[2])+';height:'+U(r[3]);
a.onmouseenter=a.onfocus=function(){e.classList.add('is-out')};a.onmouseleave=a.onblur=function(){e.classList.remove('is-out')};links.prepend(a)});box.append(links);
document.body.classList.add('has-vigil');
function size(){var wide=innerWidth>1080;if(wide){if(box.parentNode!==stage)stage.append(box);var b=inst.getBoundingClientRect().bottom+scrollY-stage.getBoundingClientRect().top-scrollY,h=Math.min(790,b+34-Math.max(104,q('.topbar').getBoundingClientRect().bottom+scrollY+10));box.style.top=b+34-h+'px';box.style.height=h+'px'}else{if(box.previousElementSibling!==inst)inst.after(box);box.style.top='';box.style.height=(OPEN?680:610)+'px'}
var w=box.clientWidth,H=box.clientHeight,u=Math.min(102,w/(wide?4.3:3.45),wide?(H-(OPEN?0:216))/(OPEN?7.95:6.65):H/(OPEN?8.65:8.05));box.style.setProperty('--gu',u.toFixed(2)+'px');box.style.setProperty('--gb',wide?-.28:0);
if(wide)document.body.style.setProperty('--ring-top',box.offsetTop+4+'px')}
size();addEventListener('resize',size);new ResizeObserver(size).observe(inst);
var clip=null,begun=false,c=navigator.connection||{},PLAY=!STILL&&!c.saveData&&(/Chrom|Firefox/.test(ua))&&!!document.createElement('video').canPlayType('video/webm; codecs="vp9"');
function art(){layers.forEach(function(e){e.style.backgroundImage='url("'+NAME+'.webp")'})}
function up(){if(box.classList.contains('is-up'))return;box.classList.add('is-up');if(OPEN)document.body.style.setProperty('--ring-on',0);var v=clip;clip=null;if(v)setTimeout(function(){v.remove()},400)}
function begin(){if(begun)return;begun=true;var im=new Image();im.src=NAME+'.webp';var ready=im.decode().then(art,art);
if(!PLAY){if(!STILL)box.classList.add('is-soft');ready.then(up);return}
var v=clip=document.createElement('video'),seen=0;v.muted=true;v.playsInline=true;v.preload='auto';v.tabIndex=-1;v.className='vigil-clip';v.src=NAME+'.webm';pile.prepend(v);
var end=function(){ready.then(up)};v.onended=v.onerror=end;v.ontimeupdate=function(){seen=v.currentTime;if(OPEN&&seen>3.2)document.body.style.setProperty('--ring-on',0)};
var last=-1,t=setInterval(function(){if(!clip)return clearInterval(t);if(document.hidden)return;if(seen===last){clearInterval(t);end()}last=seen},4000);
var p=v.play();if(p)p.catch(end)}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();if(document.readyState==='complete')begin();else addEventListener('load',begin)}},{threshold:.12}).observe(box);
window.vigil={up:function(){begun=true;art();up()}};
})();
