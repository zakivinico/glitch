'use strict';
/* GLITCH — núcleo: constantes, entrada, áudio sintetizado, música */
const W=960,H=640,TAU=Math.PI*2,HIT=3.5,BR=46;
const cv=document.getElementById('c');let ctx=cv.getContext('2d');
const rnd=(a,b)=>a+Math.random()*(b-a),rndi=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const dist=(ax,ay,bx,by)=>Math.hypot(ax-bx,ay-by);
const C={pink:'#d24b2e',cyan:'#8fc4b2',lime:'#a3a04e',yellow:'#eec463',orange:'#db8f32',violet:'#a984a6',red:'#c23a2c',blue:'#5f8a9c',green:'#a3a04e',white:'#f1e6cd'};
const INK='#120e0d',BONE='#f1e6cd',PAPER='#e4d6b8';
const FT='"Londrina Solid","Arial Narrow",Arial,sans-serif',FB='"Alegreya",Georgia,serif';
let MINF=0; // menor letra, em unidades do jogo: só no celular deitado, para nunca passar de 12 px para baixo na tela
const font=(s,w=500,f=FB)=>f===FT?`${w>=700?900:400} ${Math.max(s*1.2,MINF)}px ${f}`:`${w} ${Math.max(s*1.1,MINF)}px ${f}`;
function hexA(h,a){if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`}
function mb(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=clamp(t,0,1);return Math.hypot(px-(ax+dx*t),py-(ay+dy*t))}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

const G={scene:'title',t:0,rainT:0,rs:1,slowmo:0,zoom:0,score:0,scoreBase:0,combo:0,comboT:0,perf:0,ranks:[null,null,null],fs:{hits:0,graze:0,perf:0,tier:1,t:0},talked:false,graceT:-9,paused:false,shake:0,flash:0,flashCol:'#f1e6cd',glitch:0,aberr:0,hitstop:0,
  bi:0,deaths:0,hits:0,grazes:0,time:0,frags:[false,false,false],god:false,muted:false,
  soul:{type:'eco',diff:'normal'},karma:0,skills:[],active:null,extraMasks:0,outcomes:[null,null,null],deathsBoss:[0,0,0],slow:0,spdMul:1,ending:null};
const In={mx:W/2,my:H*.8,l:false,r:false,kz:false,kx:false,click:false,key:false,skip:false,num:0,credits:false,swap:false,burst:false};
function clearIn(){In.click=In.key=In.skip=In.credits=In.swap=In.burst=false;In.num=0}
/* preferências (persistem entre visitas) */
const CFG={mus:1,sfx:1,red:false};
try{const o=JSON.parse(localStorage.getItem('glitch_cfg')||'{}');for(const k of['mus','sfx'])if(o[k]>=0&&o[k]<=1)CFG[k]=o[k];CFG.red=!!o.red;G.muted=!!o.muted}catch(_){}
function saveCfg(){try{localStorage.setItem('glitch_cfg',JSON.stringify({...CFG,muted:G.muted}))}catch(_){}}
let TOUCH=false;

/* ---------- tela ---------- */
let QS=1; // escala de resolução: cai sozinha em aparelho lento
const CEL=matchMedia('(pointer:coarse)'),GIRE=matchMedia('(orientation:portrait) and (pointer:coarse)'); // aparelho de toque; em pé, o jogo espera
/* celular deitado: o canvas cobre a tela toda. O campo de jogo segue 960x640, inteiro e no centro; VX e VY são o que sobra de cada lado, em unidades do jogo, e ali só entra cenário (no computador valem 0) */
let VX=0,VY=0,EP=1,medida=''; // EP: pixels do canvas por unidade do jogo
function resize(){
  const iw=innerWidth,ih=innerHeight,dpr=Math.min(window.devicePixelRatio||1,2)*QS,deitado=CEL.matches&&iw>ih,k=[iw,ih,dpr,deitado,TOUCH].join();
  if(k===medida)return;medida=k;
  const sc=Math.min(iw/W,ih/H),cw=deitado?iw:Math.floor(W*sc),ch=deitado?ih:Math.floor(H*sc);
  VX=deitado?Math.max(0,(iw/sc-W)/2):0;VY=deitado?Math.max(0,(ih/sc-H)/2):0;
  cv.style.width=cw+'px';cv.style.height=ch+'px';cv.style.left=((iw-cw)/2)+'px';cv.style.top=((ih-ch)/(TOUCH&&ih>iw?4:2))+'px';
  cv.width=Math.floor(cw*dpr);cv.height=Math.floor(ch*dpr);EP=cv.width/(W+2*VX);
  MINF=(TOUCH||CEL.matches)&&iw>ih?12*W/Math.floor(W*sc):0;
}
/* a tela inteira, em coordenadas do campo */
const campo=x=>x.setTransform(EP,0,0,EP,VX*EP,VY*EP);
const cheia=(x=ctx)=>x.fillRect(-VX,-VY,W+2*VX,H+2*VY);
const faixa=(y,h,x=ctx)=>x.fillRect(-VX,y,W+2*VX,h);
const telaToda=(img,x=ctx)=>x.drawImage(img,-VX,-VY,W+2*VX,H+2*VY);
/* logo depois de girar, muito celular ainda informa o tamanho antigo: confere de novo um pouco depois */
let conf=[];
function remedir(){resize();conf.forEach(clearTimeout);conf=[150,500,1200].map(t=>setTimeout(resize,t))}
for(const n of['resize','orientationchange'])addEventListener(n,remedir);
document.addEventListener('fullscreenchange',remedir);
if(window.visualViewport)visualViewport.addEventListener('resize',remedir);
resize();

/* ---------- entrada ---------- */
const pxU=r=>r.width/(W+2*VX); // pixels de tela por unidade do jogo
function mapMouse(e){const r=cv.getBoundingClientRect(),u=pxU(r);In.mx=clamp((e.clientX-r.left)/u-VX,0,W);In.my=clamp((e.clientY-r.top)/u-VY,0,H)}
function btns(e){In.l=(e.buttons&1)!==0;In.r=(e.buttons&2)!==0}
addEventListener('pointermove',e=>{if(e.pointerType==='touch'){touchMove(e);return}mapMouse(e);btns(e)});
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;setTouch(false);mapMouse(e);btns(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(e.button===0)In.click=true;if(e.button===1)In.burst=true;A.init();e.preventDefault()});
addEventListener('pointerup',e=>{if(e.pointerType==='touch'){if(e.pointerId===TP.id)TP.id=null;return}btns(e)});
addEventListener('pointercancel',e=>{if(e.pointerId===TP.id)TP.id=null;In.l=In.r=false});
addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>4&&performance.now()-TP.wh>220){TP.wh=performance.now();In.swap=true}},{passive:true});
/* toque: fora do combate o dedo é o cursor; em combate, arrastar move a alma de forma relativa */
const TP={id:null,x:0,y:0,wh:0};
const inCombat=()=>G.scene==='fight'&&(F.state==='play'||F.state==='enter')&&!G.paused&&!OV.kind;
function setTouch(v){if(TOUCH===v)return;TOUCH=v;resize()}
function touchMove(e){if(e.pointerId!==TP.id||GIRE.matches)return;
  if(inCombat()){const k=1.35/pxU(cv.getBoundingClientRect());In.mx=clamp(In.mx+(e.clientX-TP.x)*k,0,W);In.my=clamp(In.my+(e.clientY-TP.y)*k,0,H);TP.x=e.clientX;TP.y=e.clientY}
  else{TP.x=e.clientX;TP.y=e.clientY;mapMouse(e)}}
addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;setTouch(true);A.init();
  if(GIRE.matches||e.target.closest&&e.target.closest('#pad'))return;
  if(TP.id!==null&&inCombat())return;
  TP.id=e.pointerId;TP.x=e.clientX;TP.y=e.clientY;
  if(!inCombat()){mapMouse(e);In.click=true}});
/* aparelho de toque: o primeiro toque pede tela cheia e tenta travar deitado. Uma vez só: quem sair não é puxado de volta. Onde o navegador não deixa (iPhone), nada acontece.
   É no soltar do dedo porque, no toque, é o que o navegador aceita como gesto */
let pediuTela=false;
addEventListener('pointerup',e=>{if(e.pointerType!=='touch'||pediuTela||!CEL.matches)return;pediuTela=true;
  const el=document.documentElement;if(document.fullscreenElement||!el.requestFullscreen)return;
  try{const p=el.requestFullscreen({navigationUI:'hide'});if(p&&p.then)p.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}catch(_){}});
const pad=document.getElementById('pad'),PB={};
for(const id of['bP','bQ','bA','bS','bF','bK','bE'])PB[id]=document.getElementById(id);
function hold(b,dn,up){b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('d');dn()});
  for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>{b.classList.remove('d');if(up)up()})}
hold(PB.bF,()=>{In.kz=true},()=>{In.kz=false});hold(PB.bS,()=>{In.kx=true},()=>{In.kx=false});
hold(PB.bA,()=>{In.key=true});hold(PB.bE,()=>{In.burst=true});hold(PB.bQ,()=>{In.swap=true});hold(PB.bK,()=>{In.skip=true});hold(PB.bP,()=>togglePause());
let padK='';
function syncPad(){const live=TOUCH&&!G.paused&&!OV.kind,c=live&&inCombat(),tut=false,pul=live&&(['cut','cross','mapa','relic','canto'].includes(G.scene)||(G.scene==='fight'&&TT.on&&F.state==='dlg')),n=c?actives().length:0;
  const st={bP:live&&canPause(),bQ:n>1,bA:n>0,bS:c||tut,bF:c||tut,bE:c&&P.bl>=100,bK:pul},k=JSON.stringify(st)+TOUCH;
  if(k===padK)return;padK=k;pad.classList.toggle('on',TOUCH);for(const i in st)PB[i].classList.toggle('v',!!st[i]);
  if(!st.bF)In.kz=false;if(!st.bS)In.kx=false}
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('blur',()=>{In.l=In.r=In.kz=In.kx=false;autoPause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoPause()});
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();
  if(e.repeat){if(k===' '||k==='enter')e.preventDefault();return}
  if(k==='q')In.swap=true;if(k==='e')In.burst=true;
  if(k==='f')toggleFull();
  if(k==='z')In.kz=true;if(k==='x')In.kx=true;
  if(k===' '||k==='enter'){In.key=true;e.preventDefault()}
  if(k==='p'||k==='escape')togglePause();
  if(k==='s')In.skip=true;
  if(k==='c')In.credits=true;
  if(/^[1-9]$/.test(k))In.num=+k;
  if(k==='m')toggleMute();
  A.init();
});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='z')In.kz=false;if(k==='x')In.kx=false});
function toggleMute(){G.muted=!G.muted;A.setMute();saveCfg()}
function toggleFull(){try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>{})}catch(_){}}

