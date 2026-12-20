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

  function setupToc(){
    [].forEach.call(document.querySelectorAll('.toc a[href^="#"]'),function(a){
      a.addEventListener('click',function(e){
        var target=document.getElementById(a.getAttribute('href').slice(1));
        if(!target)return;
        e.preventDefault();
        /* Scroll only this page's own viewport. scrollIntoView also scrolls the
           Google Sites page around the embed, which leaves blank space under it. */
        var y=target.getBoundingClientRect().top+window.pageYOffset-20;
        window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'});
      });
    });
  }

  setupToggles();
  setupToc();

  if(reduce||!('IntersectionObserver' in window))return;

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

  var SEL='[data-reveal],.ch-num,.chapter-num,.srule,.next,.rail,.ident,.toc,.form-embed,.chapter-top';
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  },{threshold:.12});

  function clearDelay(e){
    if(e.target!==this||e.propertyName!=='opacity')return;
    this.style.transitionDelay='';
    this.removeEventListener('transitionend',clearDelay);
  }

  function handle(n){
    if(n.hlxSeen)return;
    n.hlxSeen=true;
    if(n.hasAttribute('data-reveal')){
      var sibs=n.parentNode?[].filter.call(n.parentNode.children,function(c){return c.hasAttribute('data-reveal');}):[n];
      var i=Math.max(0,sibs.indexOf(n));
      n.style.transitionDelay=((i%8)*90)+'ms';
      n.addEventListener('transitionend',clearDelay);
    }
    io.observe(n);
  }

  function scan(root){
    if(root.nodeType!==1)return;
    if(root.matches&&root.matches(SEL))handle(root);
    [].forEach.call(root.querySelectorAll(SEL),handle);
  }

  scan(document.body);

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
      });
    }).observe(document.body,{childList:true,subtree:true});
  }
})();
/* TEMP DIAGNOSTIC v3 - passive, remove */
(function(){
  function send(o){try{window.top.postMessage({hlxdiag3:o},'*');}catch(e){}}
  window.addEventListener('load',function(){
    var inl=[].filter.call(document.scripts,function(s){return !s.src&&s.textContent.length>1000&&s.textContent.indexOf('hlxdiag3')<0&&s.textContent.indexOf('hlxdiag')<0&&s.textContent.indexOf('hlxSeen')<0;});
    inl.forEach(function(s,i){
      var t=s.textContent;
      if(t.length<4000){for(var p=0;p<t.length;p+=1800)send({k:'full',i:i,p:p,s:t.slice(p,p+1800)});}
      var re=/scrollTo|scrollIntoView|scrollBy|\.scroll\(|postMessage|scrollTop|focus\(/g,m,n=0,last=-999;
      while((m=re.exec(t))&&n<40){if(m.index-last<150)continue;last=m.index;n++;send({k:'hit',i:i,at:m.index,len:t.length,s:t.slice(Math.max(0,m.index-140),m.index+220)});}
    });
    send({k:'done',n:inl.length});
  });
})();
