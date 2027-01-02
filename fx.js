/* Smirnov Programs — shared visuals: glass cards, floating S/P glyphs behind the UI, marble theme. One file for every app. */
(function(){
'use strict';
var K='sp_fx',D={m:'auto',n:3,d:'down',g:1,t:50,b:6,v:2},C=Object.assign({},D);
try{Object.assign(C,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
if(C.v!==2){C.t=D.t;C.b=D.b;C.v=2}
var base=(document.currentScript&&document.currentScript.src)||location.href;
var MARBLE=new URL('marble-tile.jpg',base).href;
function save(){try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}}
function theme(){return document.documentElement.getAttribute('data-theme')||''}
function mode(){return C.m!=='auto'?C.m:(theme()==='marble'?'pair':'off')}

/* ---------- CSS ---------- */
var css=`
:root[data-theme="marble"]{--bg:#f3f0ea;--card:#ffffff;--text:#1b1813;--muted:#766b56;--line:#e4d8b8;--o:#9a6f1a;--os:#f7edd2;--ok:#5b7a3a;--bad:#a3352b;--on:#fff;--wbg:#f8e3df;--r:16px;--rs:10px;--font:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;--hf:var(--font);--shadow:0 6px 22px rgba(120,95,40,.10);--sheet:#faf7f0;color-scheme:light}
:root[data-theme="marble"] body{background:var(--bg) url("${MARBLE}") center/cover fixed no-repeat}
:root[data-theme="marble"] .brand{letter-spacing:.32em;color:#b08a3a;font-weight:600}
:root[data-theme="marble"] h1{font-weight:700;letter-spacing:.01em}
:root[data-theme="marble"] header img{filter:hue-rotate(22deg) saturate(.8) brightness(1.08)}
:root[data-theme="marble"] .big{color:#9a6f1a}
html:not([data-glass="0"]) .card,html:not([data-glass="0"]) .dayb,html:not([data-glass="0"]) .hb{background:color-mix(in srgb,var(--card) var(--gf,56%),transparent)!important;-webkit-backdrop-filter:blur(var(--gb,8px)) saturate(1.7);backdrop-filter:blur(var(--gb,8px)) saturate(1.7);border:1px solid color-mix(in srgb,#fff 55%,transparent)!important;box-shadow:0 8px 28px rgba(0,0,0,.10),inset 0 1px 0 rgba(255,255,255,.55)!important}
html:not([data-glass="0"]):is([data-theme="neon"],[data-theme="ocean"],[data-theme="cyber"]) .card,html:not([data-glass="0"]):is([data-theme="neon"],[data-theme="ocean"],[data-theme="cyber"]) .dayb{border-color:color-mix(in srgb,#fff 16%,transparent)!important;box-shadow:0 8px 28px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.12)!important}
@media (prefers-color-scheme:dark){html:not([data-glass="0"]):not([data-theme]) .card,html:not([data-glass="0"])[data-theme="orange"] .card{border-color:color-mix(in srgb,#fff 14%,transparent)!important}}
html:not([data-glass="0"]) .card{text-shadow:var(--gts,none)}
html[data-theme="marble"] #fxl::after{content:"";position:absolute;inset:-20%;background:linear-gradient(115deg,transparent 42%,rgba(255,231,150,.55) 50%,transparent 58%);background-size:260% 100%;mix-blend-mode:soft-light;animation:fxs 13s ease-in-out infinite}
@keyframes fxs{0%{background-position:130% 0}100%{background-position:-130% 0}}
html:not([data-glass="0"]) nav{background:color-mix(in srgb,var(--card) var(--gn,62%),transparent)!important;-webkit-backdrop-filter:blur(20px) saturate(1.7);backdrop-filter:blur(20px) saturate(1.7)}
html:not([data-glass="0"]) header{background:color-mix(in srgb,var(--bg) var(--gh,55%),transparent)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5)}
html:not([data-glass="0"]) .sh-box,html:not([data-glass="0"]) .mbox{background:color-mix(in srgb,var(--sheet,var(--card)) var(--gs,78%),transparent)!important;-webkit-backdrop-filter:blur(26px) saturate(1.8);backdrop-filter:blur(26px) saturate(1.8)}
#fxl{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.fg{position:absolute;left:0;top:0;color:var(--o);opacity:0;will-change:transform,opacity;filter:blur(var(--b,0px))}
.fg svg{display:block;width:100%;height:100%;overflow:visible}
.fg text{font-family:Georgia,"Times New Roman",serif;font-weight:900;font-size:96px;fill:currentColor;stroke:currentColor;stroke-width:3;stroke-linejoin:round}
html[data-theme="marble"] .fg{color:#c9a24a}
html[data-theme="marble"] .fg text{fill:url(#fxg);stroke:#a87a20;stroke-width:2.2}
@keyframes fxm{0%{transform:translate3d(var(--x0),var(--y0),0) rotate(var(--r0));opacity:0}10%{opacity:var(--op)}90%{opacity:var(--op)}100%{transform:translate3d(var(--x1),var(--y1),0) rotate(var(--r1));opacity:0}}
@keyframes fxt{0%,100%{opacity:0;transform:translate3d(var(--x0),var(--y0),0) rotate(var(--r0)) scale(.85)}50%{opacity:var(--op);transform:translate3d(var(--x0),var(--y0),0) rotate(var(--r1)) scale(1.1)}}
.fxp .fxr{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}
.fxp button{border:2px solid var(--line);background:transparent;color:var(--text);border-radius:999px;padding:8px 12px;font:600 13px/1.15 var(--font);cursor:pointer}
.fxp button.on{background:var(--o);border-color:var(--o);color:var(--on)}
.fxp .fl2{font-size:13px;color:var(--muted);margin:10px 0 2px;display:block}
.fxp input[type=range]{width:100%;accent-color:var(--o)}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- glyph layer ---------- */
var L=null,T=null,MAXN=[4,7,11,16,24];
function ensure(){
  if(L)return;
  L=document.createElement('div');L.id='fxl';
  L.innerHTML='<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="fxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a87a20"/><stop offset=".5" stop-color="#f2d98e"/><stop offset="1" stop-color="#a87a20"/></linearGradient></defs></svg>';
  document.body.appendChild(L);
}
function rnd(a,b){return a+Math.random()*(b-a)}
function glyphHTML(pair){
  return pair?'<svg viewBox="0 0 150 100"><text x="4" y="86">S</text><text x="50" y="86">P</text></svg>'
    :'<svg viewBox="0 0 75 100"><text x="6" y="86">'+(Math.random()<.5?'S':'P')+'</text></svg>';
}
function place(e,first){
  var d=C.d,w=parseFloat(e.dataset.w),h=parseFloat(e.dataset.h),vw=innerWidth,vh=innerHeight,s=e.style;
  var x0,y0,x1,y1,pad=60,dr=rnd(-25,25);
  if(d==='still'){x0=rnd(0,vw-w);y0=rnd(0,vh-h);x1=x0;y1=y0}
  else if(d==='up'){x0=rnd(0,vw-w);y0=vh+pad;x1=x0+rnd(-60,60);y1=-h-pad}
  else if(d==='left'){x0=vw+pad;y0=rnd(0,vh-h);x1=-w-pad;y1=y0+rnd(-60,60)}
  else if(d==='right'){x0=-w-pad;y0=rnd(0,vh-h);x1=vw+pad;y1=y0+rnd(-60,60)}
  else{x0=rnd(0,vw-w);y0=-h-pad;x1=x0+rnd(-60,60);y1=vh+pad}
  s.setProperty('--x0',x0+'px');s.setProperty('--y0',y0+'px');s.setProperty('--x1',x1+'px');s.setProperty('--y1',y1+'px');
  s.setProperty('--r0',dr+'deg');s.setProperty('--r1',(dr+rnd(-70,70))+'deg');
  if(d==='still'&&first)s.animationDelay=(-rnd(0,5))+'s';
}
function spawn(still){
  if(document.hidden)return;
  var n=Math.max(1,Math.min(5,C.n)),pair=mode()==='pair',w=rnd(34,80)*(pair?1.5:1),h=w*(pair?.66:1.33);
  var e=document.createElement('div');e.className='fg';e.innerHTML=glyphHTML(pair);
  e.dataset.w=w;e.dataset.h=h;var s=e.style;s.width=w+'px';s.height=h+'px';
  s.setProperty('--b',rnd(0,w>60?2.2:1.2).toFixed(1)+'px');s.setProperty('--op',rnd(.3,.6).toFixed(2));
  place(e,true);
  if(still){var du=rnd(3.5,7);s.animation='fxt '+du+'s ease-in-out infinite';e.addEventListener('animationiteration',function(){place(e)})}
  else{s.animation='fxm '+rnd(9,16)+'s linear forwards';e.addEventListener('animationend',function(){e.remove()})}
  L.appendChild(e);
}
function run(){
  clearInterval(T);T=null;if(L)L.innerHTML=L.firstChild?L.firstChild.outerHTML:'';
  if(mode()==='off')return;ensure();
  var n=Math.max(1,Math.min(5,C.n)),max=MAXN[n-1];
  if(C.d==='still'){for(var i=0;i<max;i++)spawn(true);return}
  for(var j=0;j<Math.ceil(max/2);j++){spawn(false);var q=L.lastChild;if(q)q.style.animationDelay=(-rnd(0,8))+'s'}
  T=setInterval(function(){if(L.querySelectorAll('.fg').length<max)spawn(false)},Math.max(500,11000/max));
}
function glass(){
  var r=document.documentElement,t=Math.max(0,Math.min(100,C.t))/100,f=Math.round(100*Math.pow(1-t,2.2));
  r.setAttribute('data-glass',C.g?'1':'0');
  r.style.setProperty('--gf',f+'%');r.style.setProperty('--gn',Math.max(28,Math.min(95,f+10))+'%');r.style.setProperty('--gh',Math.max(10,f)+'%');r.style.setProperty('--gs',Math.max(62,Math.min(96,f+45))+'%');
  r.style.setProperty('--gb',C.b+'px');
  r.style.setProperty('--gts',f<40?'0 0 6px color-mix(in srgb,var(--card) 90%,transparent),0 0 2px color-mix(in srgb,var(--card) 90%,transparent)':'none');
}

/* ---------- settings panel ---------- */
var TX={
 t:{uk:'✨ Скло і плаваючі значки',ru:'✨ Стекло и плавающие значки',en:'✨ Glass and floating marks'},
 gl:{uk:'Напівпрозоре скло на картках',ru:'Полупрозрачное стекло на карточках',en:'Translucent glass on cards'},
 on:{uk:'Увімкнено',ru:'Включено',en:'On'},off:{uk:'Вимкнено',ru:'Выкл',en:'Off'},
 sh:{uk:'Значки на фоні',ru:'Значки на фоне',en:'Background marks'},
 pair:{uk:'SP разом',ru:'SP вместе',en:'SP together'},apart:{uk:'S і P окремо',ru:'S и P отдельно',en:'S and P apart'},
 gt:{uk:'Прозорість скла',ru:'Прозрачность стекла',en:'Glass transparency'},gb:{uk:'Розмиття скла',ru:'Размытие стекла',en:'Glass blur'},
 int:{uk:'Кількість і інтенсивність',ru:'Количество и интенсивность',en:'Amount and intensity'},
 dir:{uk:'Напрямок',ru:'Направление',en:'Direction'},
 down:{uk:'⬇ вниз',ru:'⬇ вниз',en:'⬇ down'},up:{uk:'⬆ вгору',ru:'⬆ вверх',en:'⬆ up'},left:{uk:'⬅ вліво',ru:'⬅ влево',en:'⬅ left'},right:{uk:'➡ вправо',ru:'➡ вправо',en:'➡ right'},still:{uk:'✦ на місці, мигають',ru:'✦ на месте, мигают',en:'✦ in place, twinkling'}
};
function panel(langFn){
  var box=document.createElement('div');box.className='fxp';
  function tr(k){var l=(langFn&&langFn())||'uk';return TX[k][l]||TX[k].uk}
  function draw(){
    var m=mode(),h='';
    h+='<span class="fl2">'+tr('gl')+'</span><div class="fxr"><button data-k="g" data-v="1" class="'+(C.g?'on':'')+'">'+tr('on')+'</button><button data-k="g" data-v="0" class="'+(C.g?'':'on')+'">'+tr('off')+'</button></div>';
    if(C.g)h+='<span class="fl2" id="fxt">'+tr('gt')+': '+C.t+'%</span><input type="range" min="0" max="100" step="5" value="'+C.t+'" data-k="t">';
    h+='<span class="fl2">'+tr('sh')+'</span><div class="fxr">'+[['off',tr('off')],['pair',tr('pair')],['apart',tr('apart')]].map(function(x){return '<button data-k="m" data-v="'+x[0]+'" class="'+(m===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>';
    h+='<span class="fl2">'+tr('int')+': '+C.n+'/5</span><input type="range" min="1" max="5" step="1" value="'+C.n+'" data-k="n">';
    h+='<span class="fl2">'+tr('dir')+'</span><div class="fxr">'+['down','up','left','right','still'].map(function(x){return '<button data-k="d" data-v="'+x+'" class="'+(C.d===x?'on':'')+'">'+tr(x)+'</button>'}).join('')+'</div>';
    box.innerHTML=h;
    box.querySelectorAll('button').forEach(function(b){b.onclick=function(){var k=b.dataset.k,v=b.dataset.v;C[k]=(k==='g')?+v:v;save();glass();run();draw()}});
    var rs=box.querySelectorAll('input[type=range]');
    rs.forEach(function(r){
      r.oninput=function(){
        if(r.dataset.k==='t'){C.t=+r.value;save();glass();box.querySelector('#fxt').textContent=tr('gt')+': '+C.t+'%'}
        else if(r.dataset.k==='b'){C.b=+r.value;save();glass();box.querySelector('#fxb').textContent=tr('gb')+': '+C.b+' px'}
        else{C.n=+r.value;save();r.previousElementSibling.textContent=tr('int')+': '+C.n+'/5'}};
      r.onchange=function(){if(r.dataset.k==='n'){run()}};
    });
  }
  draw();return box;
}

function init(){
  ensure();glass();run();
  new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)run()});
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(run,300)});
}
window.SPFX={panel:panel,titles:TX.t,refresh:run};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
