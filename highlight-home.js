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

  var SEL='[data-reveal],h1,.ch-num,.chapter-num,.srule,.next,.rail,.ident,.toc,.form-embed,.chapter-top';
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
