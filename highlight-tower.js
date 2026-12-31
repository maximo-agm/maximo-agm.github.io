(function(){
var RELEASED={firefox:true,edge:true,chrome:false},HERE=(document.currentScript||{}).src||'';HERE=HERE.slice(0,HERE.lastIndexOf('/')+1);
var T=window.THREE,q=function(s){return document.querySelector(s)},inst=q('.install'),stage=q('.stage');
var UA=navigator.userAgent,OPEN=RELEASED[/Edg/.test(UA)?'edge':/Firefox/.test(UA)?'firefox':'chrome']||document.body.hasAttribute('data-open'),STILL=matchMedia('(prefers-reduced-motion: reduce)').matches;
var B='https://sites.google.com/view/highlight-mxm/changelogs/',ua=navigator.userAgent,ff=/Firefox/.test(ua),ed=/Edg/.test(ua);
var NEXT=B+(ed?'edge-changelogs/300Edge-Ln5RzC7d':ff?'firefox-changelogs/300Firefox-Xq6NvT4m':'chrome-changelogs/300Chrome-Pw8JhS3k');
var BOOKS=[
['Inkfall','2.1.0','#DDB3FF','#4a0f78','','','210Chrome-A7K29Xm4'],
['The Hollow Covenant','2.3.0','#FFFFFF','#020203','230Firefox-F4h6T2z9'],
['The Starbound Exodus','2.3.1','#7DB8FF','#0b2350','231Firefox-M1x8R5v3','231Edge-EsufWHwz'],
['The Alchemist’s Spectrum','2.3.2','#5FE896','#073a22','232Firefox-hOVRhSBP','232Edge-pc73FLTV'],
['The Ember Rite','2.3.3','#FF7A70','#4a0d12','233Firefox-Xs5Tc3Hb','233Edge-Dq2Vn8Lw'],
['The Imp Errand','2.3.4','#A59CFF','#201760','234Firefox-yedkCB5l','234Edge-yAa5h3j5'],
['The Stopped Hour','2.4.0','#FF6F92','#480824','240Firefox-L8AC5DJ8','240Edge-Vb4bFpIu'],
['The Siege of Sealed Tomes','2.4.1','#FFAC66','#4a2208','241Firefox-A4UnIWts','241Edge-kimVrxWV','241Chrome-Wqc6WhuR'],
['The Undertow','2.5.0','#55E6DC','#053a42','250Firefox-vh2EqsNC','','250Chrome-NuvHsrUP'],
['The Overgrowth','2.5.1','#C6F55C','#263d08','251Firefox-Rw7LqK3d','','251Chrome-Hn4TzB9c'],
['The Gilded Audit','2.5.2','#FFDC5E','#453005','252Firefox-Jt5QwN8r','252Edge-Zg4HvB6s','252Chrome-Kd7RmX2p']];
var href=function(b){return !b[4]||(!ff&&!ed&&b[6])?B+'chrome-changelogs/'+b[6]:ed&&b[5]?B+'edge-changelogs/'+b[5]:B+'firefox-changelogs/'+b[4]};
var say=document.createElement('p');say.className='vigil-say';
say.innerHTML=OPEN?'The next chapter is open. <a href="'+NEXT+'" target="_blank" rel="noopener">Read The Violet Vigil</a>':'Eleven chapters are written. The next one is coming soon. <a href="'+NEXT+'" target="_blank" rel="noopener">Look inside the last book</a>';
inst.append(say);
if(!T)return;
var box=document.createElement('div');box.className='vigil';box.setAttribute('role','group');box.setAttribute('aria-label','The chapters so far');
var R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
document.body.classList.add('has-vigil');box.append(R.domElement);R.domElement.setAttribute('aria-hidden','true');
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;R.localClippingEnabled=true;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
var ground=new T.Plane(new T.Vector3(0,1,0),0),scene=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,100),tower=new T.Group();scene.add(tower);
scene.add(new T.HemisphereLight('#b79cff','#3a1590',.95));
var key=new T.DirectionalLight('#f1e6ff',3);key.position.set(-4,8,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=6;key.shadow.camera.bottom=-6;key.shadow.radius=5;key.shadow.bias=-.0006;key.target.position.set(0,2.4,0);scene.add(key,key.target);
var rim=new T.DirectionalLight('#7a3dff',4);rim.position.set(6,2,-1);scene.add(rim);
var seed=5,rnd=function(){return (seed=seed*16807%2147483647)/2147483647},cv=function(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c},tex=function(c){var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
var clip=[ground],grain=cv(256,256);(function(){var g=grain.getContext('2d'),d=g.createImageData(256,256);for(var i=0;i<d.data.length;i+=4){var v=95+rnd()*120;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);g.globalAlpha=.5;g.filter='blur(1.5px)';g.drawImage(grain,0,0)})();
var bump=new T.CanvasTexture(grain);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(5,1.5);var flat=new T.CanvasTexture(grain),lin=function(c){return new T.Color(c).convertSRGBToLinear()};
var pages=(function(){var c=cv(512,128),g=c.getContext('2d');g.fillStyle='#d9c9f2';g.fillRect(0,0,512,128);for(var y=0;y<128;y+=2){g.fillStyle='rgba(58,28,110,'+(.15+rnd()*.45)+')';g.fillRect(0,y,512,1)}return new T.MeshStandardMaterial({map:tex(c),roughness:.95,clippingPlanes:clip})})();
var leather=function(c){return new T.MeshStandardMaterial({color:lin(c),roughness:.46,metalness:.1,bumpMap:bump,bumpScale:.0025,clippingPlanes:clip})};
function slab(w,h,d,m){var r=Math.min(h*.45,.045),s=new T.Shape(),x=w/2-r,z=d/2-r,k=.06;s.moveTo(-x+k,-z);s.lineTo(x-k,-z);s.quadraticCurveTo(x,-z,x,-z+k);s.lineTo(x,z-k);s.quadraticCurveTo(x,z,x-k,z);s.lineTo(-x+k,z);s.quadraticCurveTo(-x,z,-x,z-k);s.lineTo(-x,-z+k);s.quadraticCurveTo(-x,-z,-x+k,-z);
var g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,h-2*r),bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:5});g.rotateX(-Math.PI/2);g.translate(0,-(h-2*r)/2,0);var e=new T.Mesh(g,m);e.castShadow=e.receiveShadow=true;return e}
function spine(w,h,z,mats){var a=.62,r=h/2/Math.sin(a),g=new T.CylinderGeometry(r,r,w,24,1,true,Math.PI/2-a,2*a);g.rotateZ(Math.PI/2);var p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
var cz=Math.cos(a)*r;g.computeBoundingBox();for(var i=0;i<p.count;i++){var t=uv.getX(i),x=(uv.getY(i)-.5)*w,o=-a+2*a*t;p.setXYZ(i,x,Math.sin(o)*r,Math.cos(o)*r-cz);n.setXYZ(i,0,Math.sin(o),Math.cos(o));uv.setXY(i,x/w+.5,t)}
var m=new T.Mesh(g,mats);m.material.side=T.DoubleSide;m.position.z=z;m.castShadow=m.receiveShadow=true;return m}
function label(name,w,h,ink){var c=cv(1536,Math.round(1536*h/w)),g=c.getContext('2d'),H=c.height;g.fillStyle='#000';g.fillRect(0,0,1536,H);g.fillStyle=g.strokeStyle=ink;
[70,1466].forEach(function(x){g.fillRect(x-14,0,8,H);g.fillRect(x+6,0,8,H)});[130,1406].forEach(function(x){g.beginPath();g.moveTo(x,H*.28);g.lineTo(x+20,H/2);g.lineTo(x,H*.72);g.lineTo(x-20,H/2);g.fill()});
var s=H*.44;g.textAlign='center';g.textBaseline='middle';do{g.font='900 '+s+'px "Hidden Level",Orbitron';s-=2}while(g.measureText(name.toUpperCase()).width>1160);g.fillText(name.toUpperCase(),768,H*.53);return c}
function book(name,ink,skin,w,h,d){var g=new T.Group(),m=leather(skin),t=.055,zf=d/2;
var low=slab(w,t,d,m);low.position.y=t/2;var top=new T.Group(),lid=slab(w,t,d,m);lid.position.set(0,0,-d/2);top.position.set(0,h-t/2,zf);top.add(lid);
var pg=new T.Mesh(new T.BoxGeometry(w-.13,h-2*t,d-.09),pages);pg.position.set(0,h/2,-.02);pg.castShadow=pg.receiveShadow=true;
var L=tex(label(name,w,h,ink)),sm=leather(skin);sm.bumpMap=flat;sm.bumpScale=.002;sm.emissive=new T.Color('#fff');sm.emissiveMap=L;sm.emissiveIntensity=.5;var sp=spine(w,h,zf-.012,sm);sp.position.y=h/2;g.add(low,top,pg,sp);g.userData={top:top,lid:lid,sm:sm,L:L,w:w,h:h,d:d,out:0,want:0};return g}
var N=BOOKS.length,list=[],Y=0,tw=[-.06,.05,-.09,.07,-.04,.1,-.07,.04,-.1,.08,-.04],ws=[2.78,2.86,2.72,2.8,2.6,2.68,2.58,2.72,2.52,2.6,2.5];
var last,beam,glow,crack,dust,mote,lamp=new T.PointLight('#b98cff',0,7,1.6),floorLamp=new T.PointLight('#8e5cff',0,5,1.6);
var soft=function(stops,w,h,fn){var c=cv(w,h),g=c.getContext('2d');fn(g,stops);return tex(c)};
function build(){
BOOKS.forEach(function(b,i){var h=.4+(i%3)*.025,e=book(b[0],b[2],b[3],ws[i],h,1.95-(i%2)*.1);e.position.y=Y;e.rotation.y=tw[i];Y+=h+.004;tower.add(e);list.push(e)});
last=book('',"#fff",'#3c14a0',2.62,.6,1.9);last.position.y=Y;last.rotation.y=.03;tower.add(last);
var c=last.userData.c=cv(1536,352);last.userData.tx=tex(c);last.children[3].material=new T.MeshBasicMaterial({map:last.userData.tx,toneMapped:false,side:T.DoubleSide,clippingPlanes:clip});last.userData.p=-1;
new T.TextureLoader().load(getComputedStyle(document.body).getPropertyValue('--art-ring').trim().slice(5,-2),function(t){t.encoding=T.sRGBEncoding;var e=new T.Mesh(new T.PlaneGeometry(1.62,1.62),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,clippingPlanes:clip}));e.rotation.x=-Math.PI/2;e.position.set(0,.031,-.95);last.userData.top.add(e);kick()});
var inner=new T.Mesh(new T.PlaneGeometry(2.4,1.76),new T.MeshBasicMaterial({color:lin('#f3e6ff'),transparent:true,opacity:0}));inner.rotation.x=-Math.PI/2;inner.position.set(0,.551,-.02);last.add(inner);last.userData.inner=inner;
var bt=soft(0,256,512,function(g){for(var y=0;y<512;y++){var k=y/512,half=(42+(1-k)*84),gr=g.createLinearGradient(128-half,0,128+half,0),al=Math.pow(k,1.5)*.95;gr.addColorStop(0,'rgba(142,92,255,0)');gr.addColorStop(.5,'rgba(178,126,255,'+al+')');gr.addColorStop(1,'rgba(142,92,255,0)');g.fillStyle=gr;g.fillRect(0,y,256,1)}});
beam=new T.Mesh(new T.PlaneGeometry(4.9,3.3),new T.MeshBasicMaterial({map:bt,transparent:true,blending:T.AdditiveBlending,toneMapped:false,depthWrite:false,opacity:0}));beam.position.set(0,Y+2,-.9);scene.add(beam);
var gt=soft(0,512,512,function(g){var r=g.createRadialGradient(256,256,20,256,256,256);r.addColorStop(0,'rgba(150,76,255,.95)');r.addColorStop(.42,'rgba(120,60,255,.5)');r.addColorStop(1,'rgba(90,30,220,0)');g.fillStyle=r;g.fillRect(0,0,512,512);g.strokeStyle='#f0e2ff';g.shadowColor='#b98cff';g.shadowBlur=12;for(var i=0;i<18;i++){var a=i/18*6.283+rnd()*.2,x=256+Math.cos(a)*118,y=256+Math.sin(a)*118;g.lineWidth=3.2;g.beginPath();g.moveTo(x,y);for(var j=1;j<6;j++){a+=(rnd()-.5)*.3;var k=118+j*(12+rnd()*13);g.lineWidth=3.2-j*.4;g.lineTo(256+Math.cos(a)*k,256+Math.sin(a)*k)}g.stroke()}});
crack=new T.Mesh(new T.PlaneGeometry(5.4,4.6),new T.MeshBasicMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,toneMapped:false,depthWrite:false,opacity:0}));crack.rotation.x=-Math.PI/2;crack.position.y=-.01;scene.add(crack);
var dot=soft(0,64,64,function(g){var r=g.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.3,'rgba(210,175,255,.9)');r.addColorStop(1,'rgba(142,92,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
var pts=function(n,s){var g=new T.BufferGeometry(),a=new Float32Array(n*3),r=[];for(var i=0;i<n;i++)r.push([rnd(),rnd(),rnd(),rnd()]);g.setAttribute('position',new T.BufferAttribute(a,3));var m=new T.Points(g,new T.PointsMaterial({map:dot,size:s,transparent:true,blending:T.AdditiveBlending,toneMapped:false,depthWrite:false,opacity:0}));m.frustumCulled=false;m.r=r;scene.add(m);return m};
dust=pts(110,.1);mote=pts(26,.085);lamp.position.set(0,Y+1,-1.5);floorLamp.position.set(0,.35,1.9);scene.add(lamp,floorLamp)}
function title(p){var u=last.userData;p=Math.round(p*60)/60;if(u.p===p)return;u.p=p;var c=u.c,g=c.getContext('2d'),H=c.height,x=60+1416*p;g.fillStyle='#1b0d3c';g.fillRect(0,0,1536,H);
if(p>0){var l=g.createLinearGradient(60,0,1476,0);l.addColorStop(0,'#8E5CFF');l.addColorStop(.6,'#B98CFF');l.addColorStop(1,'#E2C6FF');g.fillStyle=l;g.fillRect(60,H*.17,x-60,H*.66);g.save();g.beginPath();g.rect(60,0,x-60,H);g.clip();g.fillStyle='#0b0713';var s=H*.46,n=OPEN?'THE VIOLET VIGIL':'COMING SOON';g.textAlign='center';g.textBaseline='middle';do{g.font='900 '+s+'px "Hidden Level",Orbitron';s-=2}while(g.measureText(n).width>1300);g.fillText(n,768,H*.53);g.restore()}u.tx.needsUpdate=true}
var cl=function(x){return x<0?0:x>1?1:x},out=function(x){return 1-Math.pow(1-cl(x),4)},io=function(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
var END=4.6,now=0,prev=0,live=false,seen=true,raf=0,links=[],settled=false,hold=false;
function rise(x){x=cl(x);return x<.25?4.5714*x*x:.2857+.7143*(1-Math.pow(1-(x-.25)/.75,2.4))}
function draw(t,dt){
var r=rise((t-.15)/2.85),h=Y+.6;tower.position.y=-(1-r)*(h+.15);tower.rotation.y=-(1-r)*2.1;
var op=cl((t-.05)/.5);crack.material.opacity=op*(1-.62*io((t-2.8)/1));crack.rotation.z=r*.5;floorLamp.intensity=op*(5-3.2*io((t-2.8)/1));
list.forEach(function(b,i){var u=b.userData,k=(t-2.35-i*.064)/.3,w=k>0&&k<2.4?Math.sin(cl(k/2.4)*Math.PI):0;u.out+=(u.want-u.out)*Math.min(1,(dt||.016)*11);b.position.z=Math.cos(b.rotation.y)*u.out*.42;b.position.x=Math.sin(b.rotation.y)*u.out*.42;u.sm.emissiveIntensity=.5+.45*cl(k)+w*1.6+u.out*.9});
var lu=last.userData;lu.out+=(lu.want-lu.out)*Math.min(1,(dt||.016)*11);last.position.z=lu.out*.42;
if(OPEN)document.body.style.setProperty('--ring-on',1-io((t-3.2)/.5));
title(io((t-3)/.6));
var o=io((t-3.35)/1.15),breath=STILL?0:Math.sin(t*1.25)*.025*o,a=(OPEN?1.5:.42)*o+breath;last.userData.top.rotation.x=a;last.userData.inner.material.opacity=o;
lamp.intensity=o*(OPEN?3.4:2.6)*(1+breath*4);lamp.position.y=Y+(OPEN?1.5:1.1);beam.material.opacity=o*(OPEN?1:.85)*(1+breath*5);beam.scale.set(OPEN?1.45:1,.3+.7*o,1);beam.position.y=Y+.5+1.55*beam.scale.y;
var p=dust.geometry.attributes.position,q1=cl((t-.3)*2)*(1-io((t-2.6)/1));dust.material.opacity=q1;if(q1>0){dust.r.forEach(function(s,i){var c=(t*(.35+s[2]*.5)+s[3])%1,an=s[0]*6.283,ra=1.35+s[1]*.9+c*.5;p.setXYZ(i,Math.cos(an)*ra,c*(1+s[1]*2.2),Math.sin(an)*ra*.8)});p.needsUpdate=true}
p=mote.geometry.attributes.position;mote.material.opacity=o*.9;if(o>0){mote.r.forEach(function(s,i){var c=(t*(.07+s[2]*.07)+s[3])%1;p.setXYZ(i,(s[0]-.5)*(1.9+c*1.3)+Math.sin(t*.6+s[1]*9)*.09,Y+.62+c*2.1,(s[1]-.5)*1.4)});p.needsUpdate=true}
R.shadowMap.autoUpdate=t<END||!!list.some(function(b){return b.userData.out>.002&&b.userData.out<.998});R.render(scene,cam)}
function tick(n){raf=0;if(!live)return;var dt=Math.min(.05,(n-prev)/1000||0);prev=n;now+=dt;draw(now,dt);if(now>3.02&&!settled){settled=true;place()}raf=requestAnimationFrame(tick)}
function kick(){if(STILL||hold)draw(hold||END+2,1);if(!STILL&&!hold&&seen&&!document.hidden){if(!live||!raf){live=true;prev=performance.now();raf=raf||requestAnimationFrame(tick)}}else{live=false;if(raf)cancelAnimationFrame(raf);raf=0}}
function rect(b){var u=b.userData,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,w=box.clientWidth,h=box.clientHeight;tower.updateMatrixWorld(true);[-1,1].forEach(function(sx){[0,1].forEach(function(sy){var v=new T.Vector3(sx*u.w/2,sy*u.h,u.d/2);b.localToWorld(v);v.project(cam);var X=(v.x+1)/2*w,Yy=(1-v.y)/2*h;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Yy);y1=Math.max(y1,Yy)})});return[x0,y0,x1-x0,y1-y0]}
function place(){links.forEach(function(a,i){var r=rect(i<N?list[i]:last);a.style.cssText='left:'+r[0]+'px;top:'+r[1]+'px;width:'+r[2]+'px;height:'+r[3]+'px'})}
function size(){var wide=innerWidth>1080;if(wide){if(box.parentNode!==stage)stage.append(box);var b=inst.getBoundingClientRect().bottom+scrollY-stage.getBoundingClientRect().top-scrollY,h=Math.min(790,b+34-Math.max(104,q('.topbar').getBoundingClientRect().bottom+scrollY+10));box.style.top=b+34-h+'px';box.style.height=h+'px'}else{if(box.previousElementSibling!==inst)inst.after(box);box.style.top='';box.style.height=(OPEN?680:610)+'px'}
var w=box.clientWidth,H=box.clientHeight,u=Math.min(102,w/(wide?4.3:3.45),wide?(H-(OPEN?0:216))/(OPEN?7.95:6.65):H/(OPEN?8.65:8.05)),vis=H/u;R.setPixelRatio(Math.min(3,Math.max(2,devicePixelRatio*1.5)));R.setSize(w,H,false);cam.aspect=w/H;var d=vis/2/Math.tan(12*Math.PI/180),cy=vis/2-(wide?.52:.8),el=.17;cam.position.set(0,cy+Math.sin(el)*d,Math.cos(el)*d);cam.lookAt(0,cy,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
if(wide)document.body.style.setProperty('--ring-top',box.offsetTop+4+'px');
if(settled||STILL)place();if(!live)kick()}
Promise.all([document.fonts.load('900 60px "Hidden Level",Orbitron'),document.fonts.load('900 60px "Hidden Level",Orbitron','COMING SOON')]).then(function(){
build();BOOKS.concat([[OPEN?'The Violet Vigil':'The next chapter, coming soon','3.0.0']]).forEach(function(b,i){var a=document.createElement('a');a.href=i<N?href(b):NEXT;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',b[0]+', version '+b[1]);var s=function(v){return function(){(i<N?list[i]:last).userData.want=v;if(STILL)draw(END+2,1)}};a.onmouseenter=a.onfocus=s(1);a.onmouseleave=a.onblur=s(0);links.push(a)});links.slice().reverse().forEach(function(a){box.append(a)});
size();addEventListener('resize',size);new ResizeObserver(size).observe(inst);new IntersectionObserver(function(e){seen=e[0].isIntersecting;kick()}).observe(box);document.addEventListener('visibilitychange',kick);
window.vigil={play:function(){hold=false;now=0;settled=false;live=false;kick()},seek:function(t){hold=t;live=false;settled=true;list.forEach(function(b){b.userData.out=b.userData.want});draw(t,1);place()},end:END,fps:function(){return now}};kick()});
})();
