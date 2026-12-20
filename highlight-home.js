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
/* TEMP DIAGNOSTIC v2 - passive, remove */
(function(){
  function send(tag,extra){
    try{
      var d=document.documentElement,o={tag:tag,t:Date.now()%100000,iH:innerHeight,sY:Math.round(scrollY),dH:d.scrollHeight};
      for(var k in extra)o[k]=extra[k];
      window.top.postMessage({hlxdiag:o},'*');
    }catch(e){}
  }
  window.addEventListener('load',function(){
    var sc=[].map.call(document.scripts,function(s){return s.src?('SRC '+s.src.slice(0,80)):('INLINE '+s.textContent.length+' '+s.textContent.replace(/\s+/g,' ').slice(0,160));});
    var a=document.querySelector('.toc a[href="#website"]');
    send('load2',{scripts:sc,toc:a?a.outerHTML.slice(0,160):'none',tocParent:a?a.parentNode.className:'',hlxArmed:document.documentElement.className,hasWebsiteId:!!document.getElementById('website')});
  });
  ['pointerdown','mousedown','mouseup','click','hashchange','focusin'].forEach(function(n){
    window.addEventListener(n,function(e){
      var t=e.target&&e.target.tagName?(e.target.tagName+'.'+(e.target.className||'').toString().slice(0,20)):'';
      send('ev-'+n,{tgt:t,dp:e.defaultPrevented,href:(e.target&&e.target.getAttribute)?e.target.getAttribute('href'):''});
    },true);
  });
  window.addEventListener('scroll',function(){send('scroll');},true);
})();
