(function(){
  function setupToggles(){
    [].forEach.call(document.querySelectorAll('.ch-toggle'),function(btn){
      btn.addEventListener('click',function(){
        var panel=document.getElementById(btn.getAttribute('aria-controls'));
        var open=btn.getAttribute('aria-expanded')==='true';
        btn.setAttribute('aria-expanded',String(!open));
        if(panel)panel.classList.toggle('open',!open);
        var label=btn.querySelector('.ch-toggle-text');
        if(label)label.textContent=open?btn.getAttribute('data-label-more'):btn.getAttribute('data-label-less');
      });
    });
  }

  var reduce=false;
  try{reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}

  /* Contents shortcuts. Google Sites injects its own script into every embed that
     handles ANY a[href^="#"] click by calling scrollIntoView on the target, which
     also scrolls the Google Sites page around the embed and leaves blank space
     under it (measured 20 Dec 2026). So the links lose their href here: that
     script then ignores them, and we scroll only this page's own viewport. They
     stay real links for readers (role, focusable, Enter/Space). */
  function setupToc(){
    [].forEach.call(document.querySelectorAll('.toc a[href^="#"]'),function(a){
      var id=a.getAttribute('href').slice(1);
      function go(e){
        var target=document.getElementById(id);
        if(!target)return;
        e.preventDefault();
        var y=target.getBoundingClientRect().top+window.pageYOffset-20;
        window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'});
      }
      a.removeAttribute('href');
      a.setAttribute('role','link');
      a.setAttribute('tabindex','0');
      a.style.cursor='pointer';
      a.addEventListener('click',go);
      a.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go(e);});
    });
  }

  setupToggles();
  setupToc();

  if(reduce||!window.requestAnimationFrame)return;

  document.documentElement.classList.add('hlx-armed');

  [].forEach.call(document.querySelectorAll('.kicker'),function(k){
    k.style.setProperty('--chars',Math.max(1,k.textContent.length));
    k.classList.add('is-typing');
  });

  [].forEach.call(document.querySelectorAll('.h1-a'),function(h){
    var text=h.textContent;
    for(var i=0;i<2;i++){
      var s=document.createElement('span');
      s.className='glx';
      s.setAttribute('aria-hidden','true');
      s.textContent=text;
      h.appendChild(s);
    }
    h.classList.add('is-glitch');
  });

  var SEL='[data-reveal],h1,.ch-num,.chapter-num,.srule,.next,.rail,.ident,.toc,.form-embed,.chapter-top';
  var STEP=45,LONGEST=180,CROSSING=700,PLAYS=1100;
  var waiting=[],line=[],playing=[],nextAt=0,timer=0,asked=false,speed=0,lastY=window.pageYOffset,lastT=0;

  function show(n){n.classList.add('in');}

  function showNow(list){
    list.forEach(show);
    list.forEach(function(n){
      if(!n.getAnimations)return;
      n.getAnimations({subtree:true}).forEach(function(a){try{a.finish();}catch(e){}});
    });
  }

  function next(){
    clearTimeout(timer);
    var now=Date.now();
    while(line.length&&line[0].at<=now){
      playing.push({n:line[0].n,at:now});
      show(line.shift().n);
    }
    if(line.length)timer=setTimeout(next,line[0].at-now);
  }

  function reveal(){
    asked=false;
    var tall=window.innerHeight,fast=speed>tall/CROSSING,limit=fast?tall*2.5:tall,now=Date.now(),slow=[],quick=[];
    waiting=waiting.filter(function(n){
      var r=n.getBoundingClientRect();
      if(!r.width&&!r.height)return document.contains(n);
      if(r.top>limit-(fast?0:Math.min(r.height*.12,60)))return true;
      (fast||r.bottom<0?quick:slow).push(n);
      return false;
    });
    playing=playing.filter(function(x){return now-x.at<PLAYS;});
    if(fast){
      quick=playing.concat(line).map(function(x){return x.n;}).concat(quick);
      playing=[];
      line=[];
    }
    if(quick.length)showNow(quick);
    slow.forEach(function(n){
      var at=Math.min(Math.max(now,nextAt),now+LONGEST);
      line.push({n:n,at:at});
      nextAt=at+STEP;
    });
    if(slow.length)next();
  }

  function ask(){
    if(asked)return;
    asked=true;
    requestAnimationFrame(reveal);
  }

  window.addEventListener('scroll',function(){
    var y=window.pageYOffset,t=performance.now(),far=Math.abs(y-lastY),gap=t-lastT;
    if(far>window.innerHeight*.9)speed=window.innerHeight;
    else if(gap>150)speed=0;
    else speed=speed*.6+far/Math.max(gap,8)*.4;
    lastY=y;
    lastT=t;
    ask();
  },{passive:true});
  window.addEventListener('resize',ask);
  window.addEventListener('load',ask);
  if('ResizeObserver' in window)new ResizeObserver(ask).observe(document.body);

  function handle(n){
    if(n.hlxSeen)return;
    n.hlxSeen=true;
    waiting.push(n);
  }

  function scan(root){
    if(root.nodeType!==1)return;
    if(root.matches&&root.matches(SEL))handle(root);
    [].forEach.call(root.querySelectorAll(SEL),handle);
  }

  scan(document.body);
  ask();

  var queued=false;
  var pending=[];
  if('MutationObserver' in window){
    new MutationObserver(function(ms){
      ms.forEach(function(m){[].push.apply(pending,m.addedNodes);});
      if(queued)return;
      queued=true;
      requestAnimationFrame(function(){
        queued=false;
        var list=pending;
        pending=[];
        list.forEach(scan);
        waiting.sort(function(a,b){return a.compareDocumentPosition(b)&4?-1:1;});
        ask();
      });
    }).observe(document.body,{childList:true,subtree:true});
  }

  /* six runes (N O C T I S) that drift around the top of the page (styled in highlight-home.css) */
  var stage=document.querySelector('.stage');
  if(stage&&!stage.querySelector('.hlx-runes')){
    var runes=document.createElement('div');
    runes.className='hlx-runes';
    runes.setAttribute('aria-hidden','true');
    runes.innerHTML='<i></i><i></i><i></i><i></i><i></i><i></i>';
    stage.appendChild(runes);
  }
})();
