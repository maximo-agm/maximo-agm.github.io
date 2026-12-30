/* Highlight website: every open of a page gets one of eleven colours at random.
   Load it in <head>, without defer or async, so the colour is there before anything is drawn.
   It saves nothing in the visitor's browser. The changelog pages do not load it: they keep
   their browser's colour. To change a colour, edit COLOURS:
   character on the About page, deep, main, light, brightness of the ring and the runes. */
(function(){
  var COLOURS=[
    ['azazel','#FF2E2E','#FF6B62','#FFC2BA',1.15],   /* red */
    ['andras','#FF7A1A','#FF9F52','#FFD9B0',1.2],    /* orange */
    ['belial','#FFB800','#FFD84A','#FFF1B0',1.5],    /* yellow */
    ['furfur','#8FE000','#BDF24A','#E6FFAE',1.45],   /* lime green */
    ['astaroth','#12C95A','#4FE08A','#B9F8CF',1.35], /* green */
    ['vepar','#00C2B8','#3FE0D6','#B5FAF2',1.35],    /* greenish blue */
    ['asmodeus','#1F7BFF','#62A8FF','#C0DEFF',1.1],  /* blue */
    ['ipos','#5B4BFF','#8B80FF','#CFCBFF',1.05],     /* purplish blue */
    ['noctis','#8E5CFF','#B98CFF','#E2C6FF',1],      /* violet */
    ['sitri','#D4003C','#F23A66','#FFB3C4',1.1],     /* crimson */
    ['mammon','#A9AFBA','#F2F4F7','#FFFFFF',1.6]     /* white */
  ];
  var c=COLOURS[Math.floor(Math.random()*COLOURS.length)], root=document.documentElement;
  root.setAttribute('data-character',c[0]);
  root.style.setProperty('--tcd',c[1]);
  root.style.setProperty('--tc',c[2]);
  root.style.setProperty('--tc2',c[3]);
  root.style.setProperty('--ring',c[4]);
})();
