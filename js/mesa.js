'use strict';
/* GLITCH — o computador em 3D: sair do jogo.
   A tela do jogo era um monitor numa mesa, num quarto escuro. Nele roda o FRESTA, um sistema de janelas inventado */
const MESA_SAIDA='mercy'; // a escolha da última batalha que faz sair do jogo: 'mercy' (poupar), 'devour' ou 'kill'. O autor ainda vai confirmar

/* modo: 'saida' (o jogo trava e fecha) · 'sala' (olhar o quarto) · 'indo' e 'voltando' (aproximar e afastar) · 'usar' (a tela) */
const MS={modo:'sala',t:0,a:0,olha:{ry:0,rx:0},jan:[],foco:0,teclas:[],baixo:false,gesto:null,arrasta:null,foto:null,clique:0,n:0,player:null,
  camadas:{},tex:null,miniaturas:{},desenho:null,lapis:'#2a2622',pena:null,seta:null,zum:null,visto:0};
const TUBO_L=128,TUBO_A=96,TUBO_Z=-62,TUBO_Y=-150; // a tela do monitor no mundo: largura, altura, fundo e centro
const DW=832,DH=624;               // a área de trabalho, sempre 4:3
const mTam=()=>MINF?{barra:80,titulo:76,bt:76}:{barra:44,titulo:34,bt:44};
const mRet=()=>MINF?{x:64,y:8,w:832,h:624}:{x:112,y:44,w:736,h:552}; // onde a tela fica quando se está usando
const mEsc=()=>mRet().w/DW;

/* ---------- o quarto ---------- */
const mCai=(w,h,d,x,y,z,c,o)=>bloco(w,h,d,x,y,z,c,o);
const mPainel=(x,y,w,h,z,c,o)=>chapa([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],c,o);
let QUARTO=null;
function quarto(){if(QUARTO)return QUARTO;const parede=[],mesa_=[],coisas=[],frente=[],r=mb(98);
  for(let i=0;i<48;i++)for(let j=0;j<3;j++)parede.push(mPainel(-1200+i*50,-960+j*320,50,320,170,i%2?'#6c6176':'#655a6f'));
  for(let i=0;i<20;i++)for(let j=0;j<6;j++){const a=-900+i*90,z=-310+j*80;parede.push(chapa([[a,0,z],[a+90,0,z],[a+90,0,z+80],[a,0,z+80]],['#6b4630','#5c3b28','#734d34'][(i*7+j*3)%3]))}
  parede.push(mPainel(-1200,-18,2400,18,168,'#3a2a24'));
  /* janela com chuva */
  parede.push(mPainel(-318,-352,188,206,168,'#8a6a4e'),mPainel(-306,-340,164,182,167,'#2c4468',{e:.62}));
  for(const[x,y,w,h]of[[-228,-340,9,182],[-306,-254,164,9],[-326,-160,204,14]])parede.push(mPainel(x,y,w,h,164,'#8a6a4e'));
  parede.push(mPainel(-352,-374,42,250,160,'#7a3a3e'),mPainel(-138,-374,42,250,160,'#7a3a3e'),mPainel(-366,-384,284,12,159,'#4a2c22'));
  /* calendário de novembro, com o 14 marcado */
  parede.push(mPainel(128,-338,82,94,166,'#e4d6b8'),mPainel(128,-338,82,20,165,'#a5402f'));
  for(let d=0;d<30;d++){const cx=136+(d%7)*10,cy=-308+(d/7|0)*12;parede.push(mPainel(cx,cy,6,7,165,d===13?'#c23a2c':'#8b7d6c',d===13?{e:.9}:{}))}
  /* prateleira com fitas e um porta-retrato virado */
  parede.push(mPainel(150,-216,210,10,150,'#8a5a34'));for(let i=0;i<9;i++)parede.push(mCai(12,44-r()*8,30,168+i*14,-236,152,['#2a2a30','#3a2a28','#24333a'][i%3]),mPainel(163+i*14,-246,10,12,136,'#d9c9a4'));
  parede.push(mCai(44,54,8,322,-242,150,'#8a6a3a'),mPainel(303,-266,38,48,145,'#4a3a2e'));
  /* mesa */
  mesa_.push(mCai(372,11,142,0,-72.5,-2,'#8a5a34'),...[[-176,-62],[176,-62],[-176,58],[176,58]].map(([a,b])=>mCai(12,68,12,a,-34,b,'#6b4430')),mCai(360,26,6,0,-55,60,'#6b4430'),mCai(92,5,44,0,-80.5,-47,'#c9bd9a'),mCai(52,3,46,100,-79.5,-45,'#3f5560'));
  /* monitor de tubo */
  coisas.push(mCai(78,7,58,0,-81.5,-16,'#b4a886'),mCai(40,10,34,0,-90,-10,'#a89c7c'),mCai(154,122,56,0,-146,-30,'#cfc3a0'),mCai(120,96,32,0,-148,14,'#b8ac8a'),mCai(82,70,20,0,-148,40,'#a09478'),
    mCai(154,13,6,0,-204.5,-61,'#d8ccaa'),mCai(154,11,6,0,-96.5,-61,'#d8ccaa'),mCai(13,98,6,-70.5,-150,-61,'#d8ccaa'),mCai(13,98,6,70.5,-150,-61,'#d8ccaa'),
    mCai(5,4,3,52,-96,-65,'#6fd47a',{e:1.2}),mCai(9,5,3,34,-96,-65,'#8a8068'),mCai(9,5,3,20,-96,-65,'#8a8068'));
  /* teclado */
  for(let f=0;f<4;f++)for(let i=0;i<(f===3?7:12);i++){const esp=f===3&&i===3;coisas.push(mCai(esp?30:5.8,3,7,-40+(f===3?i*9+(i>3?24:0)+(esp?12:0):i*6.9+f*2),-84.6,-61+(3-f)*9,'#e6dcc0'))}
  coisas.push(torno(8,10,9,6,100,-81,-45,'#cfc3a0'),mCai(2,2,22,100,-82,-24,'#3a302a'));
  /* gabinete */
  coisas.push(mCai(50,128,84,128,-142,4,'#cfc3a0'),mCai(40,9,3,128,-190,-39,'#8a8068'),mCai(40,9,3,128,-176,-39,'#8a8068'),mCai(30,4,3,128,-160,-39,'#3a302a'),mCai(7,7,3,128,-140,-39,'#a09478'),mCai(4,4,3,140,-140,-39,'#e8b44a',{e:1.2}),...[0,1,2,3].map(i=>mCai(36,2.4,3,128,-118+i*7,-39,'#8a8068')));
  /* luminária */
  coisas.push(torno(10,24,20,7,-132,-78,8,'#3f5f57'),...poe([mCai(5,70,5,0,-35,0,'#6b7a70')],-132,-84,8,1,0,0,-.18),...poe([mCai(5,60,5,0,-30,0,'#6b7a70')],-144,-150,8,1,0,-.35,.55),
    ...poe([torno(10,30,12,30,0,0,0,'#4f7a6c')],-112,-184,-14,1,0,-.35,.4),torno(8,9,8,7,-112,-179,-16,'#ffe2a0',{e:1.3}));
  /* caneca, disquetes e fitas soltas */
  coisas.push(torno(10,12,13,27,-96,-78,-48,'#a5402f'),torno(10,11,11,1,-96,-104,-48,'#2a1a14'),mCai(4,15,4,-80,-92,-48,'#a5402f'),mCai(9,4,4,-83,-99,-48,'#a5402f'),mCai(9,4,4,-83,-85,-48,'#a5402f'));
  for(let i=0;i<3;i++)coisas.push(...poe([mCai(52,11,32,0,0,0,['#2a2a30','#24333a','#3a2a28'][i]),mCai(32,11.6,2,0,0,-16,'#d9c9a4')],-150+i*3,-83.5-i*11.5,-34,1,[.2,-.15,.08][i]));
  coisas.push(mCai(34,3,34,158,-79,-48,'#3a4a7a'),mCai(20,3.6,10,158,-79,-56,'#c9c4b4'));
  /* a cadeira vazia, empurrada para trás */
  frente.push(...poe(cadeira('#6e4a36'),176,8,-172,1.14,-.55));
  return QUARTO={parede,mesa_,coisas,frente}}

/* câmera da sala e da tela: sem giro, a tela é um retângulo exato */
function mCamUso(){const R=mRet(),f=620,d=f*TUBO_L/R.w;return{x:-(R.x+R.w/2-W/2)*d/f,y:TUBO_Y-(R.y+R.h/2-H*.4)*d/f,z:TUBO_Z-d,ry:0,rx:0}}
function mCam(){const u=mCamUso(),a=Ez.io(clamp(MS.a,0,1)),q=1-a,sala={x:PLX.x*26+MS.olha.ry*90,y:-236+PLX.y*10+MS.olha.rx*60,z:-428,ry:-MS.olha.ry*.62+PLX.x*-.02,rx:.012+MS.olha.rx*.4};
  /* a distância encolhe em proporção, para a aproximação parecer constante */
  const zs=TUBO_Z-sala.z,zu=TUBO_Z-u.z,d=zs*Math.pow(zu/zs,a),k=(d-zu)/(zs-zu);
  return olho({x:lerp(u.x,sala.x,k),y:lerp(u.y,sala.y,k),z:TUBO_Z-d,ry:sala.ry*q,rx:sala.rx*q,near:28,far:2400,fc:'#14121c'})}
/* cantos da tela já projetados */
const mCantos=k=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>tela([a*TUBO_L/2,TUBO_Y+b*TUBO_A/2,TUBO_Z],k));
const mLuz=()=>[[-112,-186,-24,185,1.3],[0,-150,-108,130,.75],[-230,-280,96,170,.75],[260,-330,-60,260,.4]];
function mCamada(nome,k,chave,pinta){let c=MS.camadas[nome];if(!c)c=MS.camadas[nome]={c:document.createElement('canvas'),k:''};
  const w=Math.min(cv.width,BLM.off?840:1200),h=Math.round(w*(H+2*VY)/(W+2*VX)),ch=chave+'|'+w+'x'+h+'|'+VX;
  if(c.k!==ch){c.k=ch;if(c.c.width!==w||c.c.height!==h){c.c.width=w;c.c.height=h}const x=c.c.getContext('2d'),s=w/(W+2*VX);x.setTransform(s,0,0,s,VX*s,VY*s);x.clearRect(-VX,-VY,W+2*VX,H+2*VY);
    const main=ctx;ctx=x;try{pinta(x)}finally{ctx=main}}
  telaToda(c.c)}
/* a sombra das bordas, pronta uma vez só */
function mSombra(){let c=MS.sombra;if(!c||c.vx!==VX){c=MS.sombra=document.createElement('canvas');c.vx=VX;c.width=240;c.height=160;const x=c.getContext('2d'),s=240/(W+2*VX);x.setTransform(s,0,0,160/(H+2*VY),VX*s,VY*160/(H+2*VY));
  const g=x.createRadialGradient(W/2,H*.55,H*.34,W/2,H*.55,H*.95+VX);g.addColorStop(0,'rgba(6,5,10,0)');g.addColorStop(1,'rgba(6,5,10,.62)');x.fillStyle=g;x.fillRect(-VX,-VY,W+2*VX,H+2*VY)}return c}
function mBrilho(k,lista,cor,r,al){const q=tela(lista,k);if(q.z>k.near)dGlow(q.x,q.y,r*q.k,cor,al)}
function mChuva(k){const p=[[-306,-340],[-142,-340],[-142,-158],[-306,-158]].map(([a,b])=>tela([a,b,163],k));
  ctx.save();ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.clip();
  const x0=p[0].x,y0=p[0].y,w=p[1].x-x0,h=p[3].y-y0;ctx.strokeStyle='rgba(190,214,240,.5)';ctx.lineWidth=1.3;ctx.beginPath();
  for(let i=0;i<70;i++){const x=x0+((i*71+VT*26)%(w+40))-20,y=y0+((i*137+VT*(300+i%5*40))%(h+60))-30,l=9+i%4*4;ctx.moveTo(x,y);ctx.lineTo(x-l*.22,y+l)}ctx.stroke();
  ctx.fillStyle='rgba(200,220,245,.45)';for(let i=0;i<22;i++){const u=(i*.618+Math.floor(VT*.3+i*.37)*.21)%1,v=(i*.377)%1;ctx.fillRect(x0+u*w,y0+v*h+((VT*(4+i%3*3)+i*19)%26),1.8,3.2)}
  ctx.restore()}
/* a tela projetada em tiras: acompanha a perspectiva quando se olha de lado */
function mTelaNoQuarto(k,tex){const N=26,sw=tex.width/N,th=tex.height;
  const P3=(u,v)=>tela([-TUBO_L/2+u*TUBO_L,TUBO_Y-TUBO_A/2+v*TUBO_A,TUBO_Z],k);
  for(let i=0;i<N;i++){const a=P3(i/N,0),b=P3((i+1)/N,0),c=P3(i/N,1);ctx.save();ctx.transform((b.x-a.x)/sw,(b.y-a.y)/sw,(c.x-a.x)/th,(c.y-a.y)/th,a.x,a.y);ctx.drawImage(tex,i*sw,0,Math.min(sw+1.5,tex.width-i*sw),th,0,0,Math.min(sw+1.5,tex.width-i*sw),th);ctx.restore()}}
function mTextura(){let c=MS.tex;if(!c){c=MS.tex=document.createElement('canvas');c.width=DW/2;c.height=DH/2}
  if(VT-c.t<.1&&VT>=c.t)return c;c.t=VT;
  const x=c.getContext('2d'),main=ctx;x.setTransform(.5,0,0,.5,0,0);ctx=x;try{mDesktop();mVidro()}finally{ctx=main}return c}
/* o vidro do tubo: varredura, cantos escuros e um reflexo */
function mVidro(){let c=MS.vidro;if(!c){c=MS.vidro=document.createElement('canvas');c.width=DW;c.height=DH;const x=c.getContext('2d');x.fillStyle='rgba(0,0,0,.09)';for(let y=0;y<DH;y+=4)x.fillRect(0,y,DW,1.4);
  const g=x.createRadialGradient(DW/2,DH/2,DH*.42,DW/2,DH/2,DH*.86);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.42)');x.fillStyle=g;x.fillRect(0,0,DW,DH);
  x.fillStyle='rgba(230,240,255,.028)';x.beginPath();x.moveTo(40,0);x.lineTo(300,0);x.lineTo(90,DH);x.lineTo(0,DH);x.lineTo(0,120);x.fill()}ctx.drawImage(c,0,0)}

/* parado na sala, a maquete é refeita 30 vezes por segundo; aproximando ou afastando, a cada quadro */
function mCamSala(){const d=VT-(MS.camT??-9);if(MS.a>0||!MS.cam||d<0||d>=1/30||MS.camV!==VX){MS.cam=mCam();MS.camT=VT;MS.camV=VX}return MS.cam}
function mSala(comTela=true){const Q=quarto(),k=mCamSala(),ch=[k.x,k.y,k.z,k.ry*400,k.rx*400].map(v=>Math.round(v*2)).join(),L=mLuz();
  ctx.fillStyle='#0b0a10';cheia();
  mCamada('parede',k,ch,x=>entalha(x,Q.parede,[],k,L,.19));
  mChuva(k);
  /* a cadeira vai na mesma chapa: ela nunca passa na frente da tela, e uma chapa a menos pesa bem menos */
  mCamada('mesa',k,ch,x=>{entalha(x,Q.mesa_,Q.coisas,k,L,.2);if(MS.a<1)entalha(x,[],Q.frente,k,L,.2)});
  mBrilho(k,[-112,-176,-18],'#f0b45a',150,.5);mBrilho(k,[0,-150,-80],'#4f9aa8',190,.3);
  if(MS.a>0){ctx.fillStyle=`rgba(8,6,12,${.66*Ez.io(clamp(MS.a,0,1))})`;cheia()} // quem usa a tela deixa o quarto no escuro
  if(comTela){const uso=MS.a>=1;if(uso){const R=mRet(),s=mEsc();ctx.save();ctx.translate(R.x,R.y);ctx.scale(s,s);ctx.beginPath();ctx.rect(0,0,DW,DH);ctx.clip();mDesktop();mCursor();mVidro();ctx.restore()}
    else mTelaNoQuarto(k,mTextura());
    const p=mCantos(k);ctx.save();ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.lineJoin='round';ctx.strokeStyle='#14100f';ctx.lineWidth=2+p[0].k*.7;ctx.stroke();ctx.restore()}
  if(MS.a<1){ctx.globalAlpha=1-MS.a;telaToda(mSombra());ctx.globalAlpha=1;
    for(let i=0;i<26;i++){const u=(i*.381+VT*.006*(1+i%3))%1,v=(i*.713+VT*.011)%1;ctx.globalAlpha=(.1+.2*Math.sin(VT+i))*(1-MS.a);ctx.fillStyle='#f0c67a';ctx.fillRect(250+u*260+Math.sin(VT*.5+i)*14,200+v*260,2,2)}ctx.globalAlpha=1}}

/* ---------- som: ventoinha, chuva, chiado e os cliques. Tudo por A.sfx, que já respeita volume e mudo ---------- */
function mZum(liga){const c=A.ctx;if(!liga){if(MS.zum){for(const n of MS.zum.n)try{n.stop()}catch(_){}MS.zum.g.disconnect();MS.zum=null}return}
  if(!c||MS.zum)return;const g=c.createGain();g.connect(A.sfx);
  const ruido=(tipo,f,v)=>{const s=c.createBufferSource(),q=c.createBiquadFilter(),a=c.createGain();s.buffer=A.noise;s.loop=true;q.type=tipo;q.frequency.value=f;a.gain.value=v;s.connect(q);q.connect(a);a.connect(g);s.start();return[s,a]};
  const vent=ruido('lowpass',240,.11),chuva=ruido('bandpass',2600,.014),chiado=ruido('highpass',5200,0),o=c.createOscillator(),og=c.createGain();o.type='sine';o.frequency.value=57;og.gain.value=.03;o.connect(og);og.connect(g);o.start();
  MS.zum={g,n:[vent[0],chuva[0],chiado[0],o],chiado:chiado[1]}}
function mClique(){A.tone(1500,.025,'square',.03);A.nz(.025,.06,3500)}
function mLigar(){if(!A.ctx)return;A.nz(.12,.16,0,0,0,500);A.tone(62,.35,'sine',.3,0,.7);A.tone(900,1.1,'sine',.012,A.ctx.currentTime+.08,3.2)}

/* ---------- janelas ---------- */
const mFinais=()=>fitaFinais();
const mTopo=()=>MS.jan[MS.jan.length-1];
const JAN={glitch:{n:'GLITCH',w:560,h:400},videos:{n:'VÍDEOS',w:792,h:510},notas:{n:'PASTA DO IVO',w:560,h:420},texto:{n:'BLOCO DE NOTAS',w:640,h:460},desenho:{n:'RABISCO',w:600,h:500},lixo:{n:'LIXEIRA',w:600,h:320},aviso:{n:'FRESTA',w:520,h:270},player:{n:'FITA',w:DW,h:DH}};
function mAbrir(tipo,arg){const d=JAN[tipo],t=mTam();let w=MS.jan.find(j=>j.tipo===tipo);
  if(!w){const i=MS.n++%3,cheio=tipo==='player',L=cheio?DW:Math.min(DW-12,d.w),A_=cheio?DH-t.barra:Math.min(DH-t.barra-8,d.h+(t.titulo-34));
    w={tipo,w:L,h:A_,x:cheio?0:clamp(Math.round((DW-L)/2)+(i-1)*26,0,DW-L),y:cheio?0:clamp(Math.round((DH-t.barra-A_)/2)+(i-1)*18,0,DH-t.barra-A_),t:VT,abriu:VT};MS.jan.push(w)}else mFrente(w);
  w.arg=arg;MS.foco=0;if(tipo==='player'){MS.player={f:arg,t:0,toca:true,leg:-1,fim:false};MS.foco=1}return w}
function mFrente(w){MS.jan.splice(MS.jan.indexOf(w),1);MS.jan.push(w);MS.foco=0}
function mFechar(w){const i=MS.jan.indexOf(w);if(i<0)return;MS.jan.splice(i,1);if(w.tipo==='player')MS.player=null;if(w.tipo==='desenho')MS.pena=null;MS.foco=0;A.tone(300,.07,'sine',.05,0,.6)}
const mAviso=m=>{mAbrir('aviso',m);A.tone(523,.14,'triangle',.08);A.tone(392,.22,'triangle',.08,A.ctx?A.ctx.currentTime+.14:0)};
function mIrTitulo(){mZum(false);toTitle()}
function mPrograma(i){
  if(i==='glitch2'){if(!SAGA.g1)return mAviso('GLITCH 2 só abre para quem terminou o primeiro.');if(!CENAS.glitch2)return mAviso('GLITCH 2 ainda está sendo instalado neste computador. Volte depois.');mZum(false);return irCena('glitch2')}
  if(i==='glitch3'){if(!CENAS.glitch3)return mAviso('GLITCH 3 ainda está sendo instalado neste computador. Volte depois.');mZum(false);return irCena('glitch3')}
  mAbrir(i)}
const MICONES=()=>[{id:'glitch',n:'GLITCH'},{id:'videos',n:'VÍDEOS'},{id:'notas',n:'IVO'},{id:'desenho',n:'RABISCO'},{id:'lixo',n:'LIXEIRA'},{id:'glitch2',n:'GLITCH 2'},...(SAGA.g2?[{id:'glitch3',n:'GLITCH 3'}]:[])];

/* ---------- arquivos do Ivo ---------- */
const MTEXTOS=[
  {id:'leia',n:'leia-me.txt',t:'Se você está lendo isto, saiu do jogo.\n\nEra para acontecer. Só sai quem não quis acabar com ninguém.\n\nO computador fica ligado. Mexa onde quiser.\n— Ivo'},
  {id:'gente',n:'candurnia.txt',t:'Inventei uma cidade para não usar os nomes.\n\nUsei gente de verdade. Mudei os nomes. Não mudei o que cada um fez.\n\nO número seis não é por acaso.'},
  {id:'tarefas',n:'tarefas.txt',t:'- consertar a tecla que prende (não consigo)\n- a canção para sempre na mesma nota (deixar)\n- guardar as fitas\n- não colocar a visita no jogo\n- devolver a chave ao Brás'},
  {id:'noite',n:'14-11.txt',t:'21:10  Saí. Disse que já voltava.\n22:40  Voltei.\n\nA porta estava aberta. Uma tecla não parava.\n\nO que foi no meio, só as fitas sabem.'}];
const MCARTA={id:'carta',n:'carta_que_nao_mandei.txt',t:'Não acabou no primeiro.\n\nO prédio também viu: o interfone, a câmera do corredor, o arquivo. Fiz outro jogo por dentro dos fios.\n\nÉ o GLITCH 2. Está aqui, neste computador. Só abre para quem saiu do primeiro.'};
PAPEIS.push({id:'mesa-carta',jogo:1,n:'CARTA DA LIXEIRA',tipo:'carta',t:MCARTA.t.replace(/\n+/g,' ')});
function mAbrirTexto(a){if(a===MCARTA)acharPapel('mesa-carta');mAbrir('texto',a)}

/* ---------- o que se pode clicar: a mesma lista serve para desenhar, tocar e andar com o teclado ---------- */
function mItens(w){const t=mTam(),it=[],cx=w.x+12,cy=w.y+t.titulo+10,cw=w.w-24,ch=w.h-t.titulo-20,bt=t.bt;
  const b=(id,x,y,wd,h,label,cb,o={})=>it.push({id,x,y,w:wd,h,label,cb,...o});
  b('fechar',w.x+w.w-t.titulo-10,w.y,t.titulo+10,t.titulo,'×',()=>mFechar(w),{fechar:true});
  if(w.tipo==='glitch'){const l=(cw-12)/2;b('denovo',cx,cy+ch-bt,l,bt,'JOGAR DE NOVO',()=>{mZum(false);G.scene='title';newRun()},{forte:true});b('titulo',cx+l+12,cy+ch-bt,l,bt,'TELA INICIAL',mIrTitulo)}
  else if(w.tipo==='videos'){const l=(cw-24)/3,h=(ch-12)/2;FITAS.forEach((f,i)=>{const livre=f.abre();b('fita-'+f.id,cx+(i%3)*(l+12),cy+(i/3|0)*(h+12),l,h,f.nome,()=>livre?mAbrir('player',f):mAviso('Arquivo danificado. '+f.dica),{fita:f,livre})})}
  else if(w.tipo==='notas'){const h=Math.max(bt,Math.min(72,ch/4-8));MTEXTOS.forEach((a,i)=>b('txt-'+a.id,cx,cy+i*(h+8),cw,h,a.n,()=>mAbrirTexto(a),{linha:true}))}
  else if(w.tipo==='lixo')b('txt-carta',cx,cy+44,cw,Math.max(bt,72),MCARTA.n,()=>mAbrirTexto(MCARTA),{linha:true,apagado:true});
  else if(w.tipo==='aviso')b('ok',w.x+w.w/2-90,w.y+w.h-bt-14,180,bt,'ENTENDI',()=>mFechar(w),{forte:true});
  else if(w.tipo==='desenho'){const n=6,l=(cw-(n-1)*8)/n,y=cy+ch-bt;['#2a2622','#a5402f','#2f6f8a','#c9932f'].forEach((c,i)=>b('cor'+i,cx+i*(l+8),y,l,bt,'',()=>MS.lapis=c,{cor:c}));
    b('setas',cx+4*(l+8),y,l,bt,MS.pena?'PARAR':'SETAS',()=>{MS.pena=MS.pena?null:{x:240,y:150}});b('limpar',cx+5*(l+8),y,l,bt,'APAGAR',()=>mFolha(true))}
  else if(w.tipo==='player'){const p=MS.player,y=w.y+w.h-bt-8,l=(cw-24)/3;
    b('volta',cx,y,l,bt,'« 5 s',()=>mPula(-5));b('toca',cx+l+12,y,l,bt,p.fim?'VER DE NOVO':p.toca?'PAUSAR':'TOCAR',()=>{if(p.fim){p.t=0;p.fim=false;p.leg=-1;p.toca=true}else p.toca=!p.toca},{forte:true});b('adianta',cx+2*(l+12),y,l,bt,'5 s »',()=>mPula(5))}
  return it}
function mBase(){const t=mTam(),it=[],y=DH-t.barra;
  MICONES().forEach((a,i)=>it.push({id:'ic-'+a.id,x:14+(i/4|0)*138,y:12+(i%4)*132,w:128,h:122,label:a.n,cb:()=>mPrograma(a.id),icone:a.id}));
  it.push({id:'sair',x:4,y:y+2,w:MINF?176:132,h:t.barra-4,label:'TELA INICIAL',cb:mIrTitulo,barra:true},{id:'afastar',x:(MINF?176:132)+8,y:y+2,w:MINF?118:92,h:t.barra-4,label:'AFASTAR',cb:mAfastar,barra:true});
  const x0=(MINF?176+118:132+92)+16,fim=DW-(MINF?150:124),n=MS.jan.length;if(n){const l=Math.min(150,(fim-x0)/n-6);
    [...MS.jan].sort((a,b)=>a.t-b.t).forEach((w,i)=>it.push({id:'aba-'+w.tipo,x:x0+i*(l+6),y:y+2,w:l,h:t.barra-4,label:w.tipo==='player'?'FITA':JAN[w.tipo].n.replace(/^(PASTA DO |BLOCO DE )/,''),cb:()=>mFrente(w),barra:true,aba:w}))}
  return it}
/* o que o teclado percorre agora */
const mFocaveis=()=>{const w=mTopo();return w?mItens(w).filter(i=>!i.fechar).concat(mItens(w).filter(i=>i.fechar)):mBase()};
const mDentro=(i,x,y)=>x>=i.x&&x<i.x+i.w&&y>=i.y&&y<i.y+i.h;
/* clique na área de trabalho: barra, janelas de cima para baixo, ícones */
function mClica(x,y){const t=mTam(),base=mBase(),ativa=i=>{mClique();i.cb()};
  if(y>=DH-t.barra){const i=base.find(i=>i.barra&&mDentro(i,x,y));if(i)ativa(i);return}
  for(let n=MS.jan.length-1;n>=0;n--){const w=MS.jan[n];if(!mDentro(w,x,y))continue;const topo=n===MS.jan.length-1;if(!topo)mFrente(w);
    const i=mItens(w).find(i=>mDentro(i,x,y));if(i){ativa(i);return}
    if(y<w.y+t.titulo&&w.tipo!=='player')MS.arrasta={w,dx:x-w.x,dy:y-w.y};
    else if(w.tipo==='desenho'){const q=mFolhaRet(w);if(mDentro(q,x,y))MS.risco={x:(x-q.x)*480/q.w,y:(y-q.y)*300/q.h}}
    else if(w.tipo==='player'){const q=mVideoRet(w);if(mDentro({x:q.x,y:q.y+q.h-6,w:q.w,h:22},x,y)){const p=MS.player;p.t=clamp((x-q.x)/q.w*p.f.dur,0,p.f.dur-.05);p.fim=false;p.leg=-1}else if(mDentro(q,x,y)){const p=MS.player;if(!p.fim)p.toca=!p.toca}}
    return}
  const i=base.find(i=>i.icone&&mDentro(i,x,y));if(i)ativa(i)}

/* ---------- desenho do sistema ---------- */
const MC={tinta:'#14100f',papel:'#e7dcc0',claro:'#f4ecd8',ambar:'#e0a43a',ferrugem:'#a5402f',fundo:'#1d3a44',cinza:'#6a5f52'};
const mT=(s,x,y,tam,c,al='left',w=500,f=FB)=>T(s,x,y,tam,c,al,1,w,f);
const mMono='"Courier New",monospace';
function mLinhas(s,larg,tam){const o=[];for(const p of s.split('\n'))o.push(...(p?wrapChars(parseAcc(p),larg,tam).map(l=>l.map(c=>c.ch).join('')):['']));return o}
function mCabe(s,larg,tam,w=700,f=FB){ctx.font=font(tam,w,f);if(ctx.measureText(s).width<=larg)return s;while(s.length>3&&ctx.measureText(s+'…').width>larg)s=s.slice(0,-1);return s+'…'}
function mFundo(){const g=ctx.createLinearGradient(0,0,0,DH);g.addColorStop(0,'#14222f');g.addColorStop(.62,'#1f4550');g.addColorStop(1,'#3a3a52');ctx.fillStyle=g;ctx.fillRect(0,0,DW,DH);
  fc(ctx,'rgba(240,220,170,.9)',648,108,34);fc(ctx,'#1a2e3b',662,98,31);const r=mb(3);ctx.fillStyle='rgba(240,230,200,.5)';for(let i=0;i<60;i++)ctx.fillRect(r()*DW,r()*260,1.6,1.6);
  /* o prédio do outro lado, com uma janela acesa */
  let x=250;ctx.fillStyle='#132430';while(x<DW){const w=50+r()*80,h=90+r()*150;ctx.fillRect(x,DH-h,w,h);x+=w+4}
  ctx.fillStyle='#0e1a24';ctx.fillRect(470,DH-300,150,300);for(let j=0;j<6;j++)for(let i=0;i<3;i++){ctx.fillStyle=i===1&&j===1?'#f0c65a':'#1b3040';ctx.fillRect(490+i*42,DH-278+j*38,22,24)}
  mT('FRESTA',DW-22,26,22,'rgba(231,220,192,.55)','right',900,FT)}
function mIcone(id,x,y){ctx.save();ctx.translate(x,y);ctx.lineJoin='round';const folha=(c,a,b,w,h)=>{fr(ctx,MC.tinta,a-2,b-2,w+4,h+4);fr(ctx,c,a,b,w,h)};
  if(id==='glitch'){folha('#241a22',-28,-28,56,56);flame(0,4,11,C.yellow,VT)}
  else if(id==='videos'){folha('#c9932f',-30,-22,26,8);folha('#e0a43a',-30,-16,60,42);folha('#2a2a30',-20,-6,40,24);fc(ctx,'#e7dcc0',-9,6,6);fc(ctx,'#e7dcc0',9,6,6)}
  else if(id==='notas'){folha('#f4ecd8',-23,-30,46,60);fr(ctx,MC.ferrugem,-23,-30,46,9);for(let i=0;i<6;i++)fr(ctx,MC.cinza,-16,-14+i*7,i%3?32:24,2)}
  else if(id==='desenho'){folha('#f4ecd8',-30,-24,60,48);ctx.strokeStyle=MC.ferrugem;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-20,12);ctx.bezierCurveTo(-6,-20,4,22,20,-12);ctx.stroke();fp(ctx,MC.ambar,14,-6,28,-30,36,-24,22,0)}
  else if(id==='lixo'){fp(ctx,MC.tinta,-22,-18,22,-18,17,30,-17,30);fp(ctx,'#8fa3a8',-20,-16,20,-16,15,28,-15,28);fr(ctx,'#b9c9cc',-26,-24,52,7);fr(ctx,'#b9c9cc',-8,-30,16,6);for(const a of[-9,0,9])fr(ctx,'#4a5a60',a-1.5,-9,3,30)}
  else{const n=id==='glitch2',c=n?'#ff4fa0':'#e8c48a',f=CFG.red?0:Math.sin(VT*3)*(n?2:0);folha(n?'#120b22':'#2a1c16',-28,-28,56,56);ctx.font='900 40px '+FT;ctx.textAlign='center';ctx.textBaseline='middle';if(n){ctx.fillStyle='#4fe0ff';ctx.fillText('2',2+f,3)}ctx.fillStyle=c;ctx.fillText(n?'2':'3',-1,1)}
  ctx.restore()}
function mAnel(i){ctx.save();ctx.strokeStyle=MC.ambar;ctx.lineWidth=3.5;ctx.setLineDash([9,5]);ctx.strokeRect(i.x+1.5,i.y+1.5,i.w-3,i.h-3);ctx.restore()}
function mBotao(i,sobre){if(i.cor){fr(ctx,MC.tinta,i.x,i.y,i.w,i.h);fr(ctx,i.cor,i.x+3,i.y+3,i.w-6,i.h-6);if(MS.lapis===i.cor){fc(ctx,MC.claro,i.x+i.w/2,i.y+i.h/2,7)}return}
  fr(ctx,MC.tinta,i.x+3,i.y+3,i.w,i.h);fr(ctx,sobre?MC.ambar:i.forte?'#d8b36a':MC.claro,i.x,i.y,i.w,i.h);ctx.strokeStyle=MC.tinta;ctx.lineWidth=2;ctx.strokeRect(i.x,i.y,i.w,i.h);
  mT(mCabe(i.label,i.w-8,17,900,FT),i.x+i.w/2,i.y+i.h/2+1,17,MC.tinta,'center',900,FT)}
function mMiniatura(f){let c=MS.miniaturas[f.id];if(!c){c=MS.miniaturas[f.id]=document.createElement('canvas');c.width=FITA_W;c.height=FITA_H;fitaQuadro(c.getContext('2d'),f,f.id==='vinteduas'?13:f.id==='tomada7'?8:6)}return c}
const mVideoRet=w=>{const t=mTam(),h=w.h-t.titulo-t.bt-34,L=Math.min(w.w-24,h*4/3);return{x:w.x+(w.w-L)/2,y:w.y+t.titulo+6,w:L,h:L*3/4}};
const mFolhaRet=w=>{const t=mTam(),h=w.h-t.titulo-t.bt-30,L=Math.min(w.w-24,h*1.6);return{x:w.x+(w.w-L)/2,y:w.y+t.titulo+8,w:L,h:L/1.6}};
/* o desenho que já estava na máquina: um piano, uma porta com o 6 e alguém pequeno */
function mFolha(limpa){let c=MS.desenho;if(c&&!limpa)return c;if(!c){c=MS.desenho=document.createElement('canvas');c.width=480;c.height=300}const x=c.getContext('2d');fr(x,'#f4ecd8',0,0,480,300);
  if(limpa)return c;x.lineCap='round';x.lineJoin='round';const l=(cor,w,...p)=>{x.strokeStyle=cor;x.lineWidth=w;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i]+(i%4?2:-2),p[i+1]);x.stroke()};
  l('#2a2622',5,40,150,190,148,192,240,42,244,40,150);for(let i=0;i<11;i++)l('#2a2622',3,54+i*12,190,54+i*12,222);l('#2a2622',3,45,190,188,190);l('#c9932f',5,110,150,112,112,95,112,130,112,120,90,95,112);
  l('#a5402f',5,330,262,330,70,428,68,430,262);l('#a5402f',4,388,120,372,126,366,150,372,166,386,164,388,150,370,148);l('#2f6f8a',5,268,190,268,238,254,268);l('#2f6f8a',5,268,238,282,268);l('#2f6f8a',5,246,206,290,204);x.beginPath();x.arc(268,172,17,0,TAU);x.stroke();
  for(const[a,b]of[[230,70],[252,52],[282,66]]){fc(x,'#2a2622',a,b,8,6);l('#2a2622',3,a+7,b,a+7,b-30)}x.fillStyle='#6a5f52';x.font='bold 22px '+mMono;x.fillText('pra mamãe',24,40);return c}
function mRiscar(a,b){const x=mFolha().getContext('2d');x.strokeStyle=MS.lapis;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x+.1,b.y+.1);x.stroke()}
function mJanela(w,topo){const t=mTam(),d=JAN[w.tipo],itens=mItens(w),k=Ez.out(clamp((VT-w.abriu)/.18,0,1));
  ctx.save();if(k<1){ctx.translate(w.x+w.w/2,w.y+w.h/2);ctx.scale(.86+.14*k,.86+.14*k);ctx.translate(-w.x-w.w/2,-w.y-w.h/2);ctx.globalAlpha=k}
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(w.x+10,w.y+12,w.w,w.h);fr(ctx,MC.tinta,w.x-3,w.y-3,w.w+6,w.h+6);fr(ctx,w.tipo==='player'?'#0b0a0d':MC.papel,w.x,w.y,w.w,w.h);
  fr(ctx,topo?'#2b2026':'#5a5058',w.x,w.y,w.w,t.titulo);fr(ctx,topo?MC.ambar:MC.cinza,w.x,w.y+t.titulo-4,w.w,4);
  const nome=w.tipo==='texto'?w.arg.n:w.tipo==='player'?'FITA · '+w.arg.nome+' · '+w.arg.data:d.n;fp(ctx,topo?MC.ambar:MC.cinza,w.x+12,w.y+t.titulo/2-9,w.x+22,w.y+t.titulo/2,w.x+12,w.y+t.titulo/2+9);
  mT(mCabe(nome,w.w-t.titulo-60,18,900,FT),w.x+34,w.y+t.titulo/2-1,18,MC.claro,'left',900,FT);
  const cx=w.x+12,cy=w.y+t.titulo+10,cw=w.w-24,ch=w.h-t.titulo-20;
  if(w.tipo==='glitch'){const v=mFinais(),n={luz:'A CANÇÃO',selo:'A VIGÍLIA',vazio:'A COROA'},passo=Math.min(46,(ch-t.bt-70)/3);
    flame(cx+30,cy+30,13,C.orange,VT);mT('Finais vistos: '+v.length+'/3',cx+62,cy+22,24,MC.tinta,'left',900,FT);
    ['luz','selo','vazio'].forEach((e,i)=>{const y=cy+68+i*passo,tem=v.includes(e);fr(ctx,tem?MC.ferrugem:'#b9ad92',cx+14,y-8,15,15);mT(tem?n[e]:'? ? ?',cx+42,y,19,tem?MC.tinta:MC.cinza,'left',700)})}
  else if(w.tipo==='notas'){}
  else if(w.tipo==='lixo'){mT('1 arquivo apagado',cx+4,cy+18,18,MC.cinza,'left',700);if(ch>150)mT(mCabe('Apagado em 03/12/1998',cw,16,500),cx+4,cy+44+Math.max(t.bt,72)+30,16,MC.cinza)}
  else if(w.tipo==='texto'){const tam=18,lin=mLinhas(w.arg.t,cw-36,tam),lh=Math.min(Math.max(26,MINF*1.16),(ch-20)/lin.length);fr(ctx,MC.claro,cx,cy,cw,ch);fr(ctx,'#d9a0a0',cx+14,cy,2,ch);lin.forEach((l,i)=>mT(l,cx+26,cy+18+i*lh,tam,MC.tinta,'left',500,FB))}
  else if(w.tipo==='aviso'){fp(ctx,MC.tinta,cx+40,cy+8,cx+70,cy+62,cx+10,cy+62);fp(ctx,MC.ambar,cx+40,cy+16,cx+63,cy+58,cx+17,cy+58);mT('!',cx+40,cy+42,22,MC.tinta,'center',900,FT);mLinhas(w.arg,cw-100,18).forEach((l,i)=>mT(l,cx+88,cy+22+i*Math.max(27,MINF*1.1),18,MC.tinta,'left',700))}
  else if(w.tipo==='desenho'){const q=mFolhaRet(w);fr(ctx,MC.tinta,q.x-3,q.y-3,q.w+6,q.h+6);ctx.drawImage(mFolha(),q.x,q.y,q.w,q.h);if(MS.pena){const a=q.x+MS.pena.x*q.w/480,b=q.y+MS.pena.y*q.h/300;ctx.strokeStyle=MC.tinta;ctx.lineWidth=2;ctx.beginPath();ctx.arc(a,b,8,0,TAU);ctx.stroke();fc(ctx,MS.lapis,a,b,3)}}
  else if(w.tipo==='player'){const p=MS.player,q=mVideoRet(w);let c=MS.video;if(!c){c=MS.video=document.createElement('canvas');c.width=640;c.height=480}const x=c.getContext('2d');
    const q20=Math.floor(p.t*20);if(c.f!==p.f||c.q!==q20){c.f=p.f;c.q=q20;const m=MS.videoBase||(MS.videoBase=document.createElement('canvas'));m.width=FITA_W;m.height=FITA_H;fitaQuadro(m.getContext('2d'),p.f,p.t);x.imageSmoothingEnabled=true;x.drawImage(m,0,0,640,480)}
    ctx.drawImage(c,q.x,q.y,q.w,q.h);
    const leg=p.f.leg.find(l=>p.t>=l[0]&&p.t<l[1]);if(leg){const ls=mLinhas(leg[2],q.w-40,18),lh=Math.max(25,MINF*1.1),y=q.y+q.h*.85-ls.length*lh;ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(q.x+10,y-4,q.w-20,ls.length*lh+8);ls.forEach((l,i)=>mT(l,q.x+q.w/2,y+lh*(i+.5),18,'#fdf6dc','center',700))}
    if(!p.toca&&!p.fim){fr(ctx,'#fdf6dc',q.x+q.w/2-24,q.y+q.h/2-28,16,56);fr(ctx,'#fdf6dc',q.x+q.w/2+8,q.y+q.h/2-28,16,56)}
    if(p.fim){ctx.fillStyle='rgba(8,6,10,.78)';ctx.fillRect(q.x,q.y,q.w,q.h);mT('FIM DA FITA',q.x+q.w/2,q.y+q.h/2-26,34,MC.claro,'center',900,FT);mT('Um papel novo no diário.',q.x+q.w/2,q.y+q.h/2+24,18,MC.ambar,'center',700)}
    fr(ctx,'#3a333a',q.x,q.y+q.h+4,q.w,8);fr(ctx,MC.ambar,q.x,q.y+q.h+4,q.w*p.t/p.f.dur,8);fc(ctx,MC.claro,q.x+q.w*p.t/p.f.dur,q.y+q.h+8,8)}
  const px=MS.px,py=MS.py;
  for(const i of itens){const sobre=topo&&!TOUCH&&mDentro(i,px,py);
    if(i.fechar){fr(ctx,sobre?MC.ferrugem:'#4a343a',i.x+4,i.y+4,i.w-8,i.h-12);const a=i.x+i.w/2,b=i.y+i.h/2-2,q=MINF?10:6;ctx.strokeStyle=MC.claro;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(a-q,b-q);ctx.lineTo(a+q,b+q);ctx.moveTo(a+q,b-q);ctx.lineTo(a-q,b+q);ctx.stroke()}
    else if(i.fita){const f=i.fita,hr=Math.max(34,MINF*2.2),ih=i.h-hr-10,iw=Math.min(i.w-12,ih*4/3);fr(ctx,MC.tinta,i.x+3,i.y+3,i.w,i.h);fr(ctx,sobre?'#f8e2ae':MC.claro,i.x,i.y,i.w,i.h);const a=i.x+(i.w-iw)/2,b=i.y+6;
      if(i.livre){ctx.drawImage(mMiniatura(f),a,b,iw,iw*.75);if(temPapel('fita-'+f.id)){fc(ctx,MC.ambar,a+iw-12,b+12,12);mT('✓',a+iw-12,b+13,15,MC.tinta,'center',900,FT)}mT(f.nome,i.x+i.w/2,i.y+i.h-hr*.66,17,MC.tinta,'center',900,FT);mT(f.hora.slice(0,5),i.x+i.w/2,i.y+i.h-hr*.2,13,MC.cinza,'center',700,mMono)}
      else{fr(ctx,'#3a353c',a,b,iw,iw*.75);const r=mb(i.x+i.y);for(let n=0;n<90;n++)fr(ctx,r()<.5?'#5a545c':'#252228',a+r()*(iw-12),b+r()*(iw*.75-4),3+r()*10,3);
        const ls=mLinhas(f.dica,iw-8,13).slice(0,4),lh=Math.max(19,MINF*1.05);ctx.fillStyle='rgba(20,16,15,.8)';ctx.fillRect(a,b+iw*.375-ls.length*lh/2-3,iw,ls.length*lh+6);ls.forEach((l,n)=>mT(l,a+iw/2,b+iw*.375+(n-(ls.length-1)/2)*lh,13,MC.claro,'center',700));
        mT('arquivo',i.x+i.w/2,i.y+i.h-hr*.66,14,MC.ferrugem,'center',700);mT('danificado',i.x+i.w/2,i.y+i.h-hr*.2,14,MC.ferrugem,'center',700)}}
    else if(i.linha){fr(ctx,sobre?'#f8e2ae':MC.claro,i.x,i.y,i.w,i.h);ctx.strokeStyle=MC.tinta;ctx.lineWidth=2;ctx.strokeRect(i.x,i.y,i.w,i.h);fr(ctx,i.apagado?'#b9ad92':MC.ferrugem,i.x+14,i.y+i.h/2-15,22,30);fr(ctx,MC.claro,i.x+18,i.y+i.h/2-8,14,2);fr(ctx,MC.claro,i.x+18,i.y+i.h/2-2,14,2);mT(mCabe(i.label,i.w-66,18,700,mMono),i.x+50,i.y+i.h/2,18,MC.tinta,'left',700,mMono)}
    else mBotao(i,sobre)}
  if(topo&&MS.teclado){const i=mFocaveis()[MS.foco];if(i)mAnel(i)}
  ctx.restore()}
function mDesktop(){const t=mTam(),base=mBase(),tapado=MS.jan.some(w=>w.tipo==='player'); // a fita cobre tudo: nada a desenhar atrás
  if(!tapado)mFundo();
  for(const i of base)if(i.icone&&!tapado){const sobre=!TOUCH&&MS.a>=1&&!MS.jan.some(w=>mDentro(w,MS.px,MS.py))&&mDentro(i,MS.px,MS.py);if(sobre){ctx.fillStyle='rgba(231,220,192,.16)';ctx.fillRect(i.x,i.y,i.w,i.h)}
    mIcone(i.icone,i.x+i.w/2,i.y+46);const y=i.y+i.h-22;ctx.font=font(15,900,FT);const l=ctx.measureText(i.label).width+14;ctx.fillStyle='rgba(12,9,8,.7)';const h=Math.max(22,MINF*1.15);ctx.fillRect(i.x+i.w/2-l/2,y-h/2,l,h);mT(i.label,i.x+i.w/2,y+1,15,MC.claro,'center',900,FT)}
  if(!MS.jan.length&&MS.teclado){const i=base[MS.foco];if(i&&!i.barra)mAnel(i)}
  MS.jan.forEach((w,n)=>{if(!tapado||n>=MS.jan.findIndex(j=>j.tipo==='player'))mJanela(w,n===MS.jan.length-1)});
  const y=DH-t.barra;fr(ctx,'#241a1c',0,y,DW,t.barra);fr(ctx,MC.ambar,0,y,DW,3);
  for(const i of base)if(i.barra){const sobre=!TOUCH&&mDentro(i,MS.px,MS.py),ativa=i.aba&&i.aba===mTopo();fr(ctx,sobre?MC.ambar:ativa?'#e7dcc0':i.id==='sair'?'#a5402f':'#4a3a3c',i.x,i.y+3,i.w,i.h-5);
    mT(mCabe(i.label,i.w-8,15,900,FT),i.x+i.w/2,i.y+i.h/2+1,15,sobre||ativa?MC.tinta:MC.claro,'center',900,FT)}
  if(!MS.jan.length&&MS.teclado){const i=base[MS.foco];if(i&&i.barra)mAnel(i)}
  /* o relógio do computador nunca passou de 14/11/1998 */
  const s=Math.floor(MS.visto),m=54+Math.floor(s/60),hh=String(21+Math.floor(m/60)).padStart(2,'0'),mm=String(m%60).padStart(2,'0');
  mT(hh+(s%2?' ':':')+mm,DW-12,y+t.barra*.36,18,MC.claro,'right',700,mMono);mT('14/11/98',DW-12,y+t.barra*.74,13,'#c9b990','right',500,mMono)}
function mCursor(){if(TOUCH)return;const x=MS.px,y=MS.py;if(x<0||y<0||x>DW||y>DH)return;fp(ctx,MC.tinta,x-2,y-3,x+19,y+16,x+9,y+17,x+14,y+28,x+8,y+31,x+3,y+19,x-2,y+25);fp(ctx,MC.claro,x,y+1,x+14,y+14,x+6,y+15,x+11,y+26,x+9,y+27,x+4,y+16,x,y+20)}

/* ---------- a saída: o jogo trava, fecha, e a câmera recua ---------- */
const MS_FIM=9.2;
function mFoto(){let c=MS.foto||(MS.foto=document.createElement('canvas'));c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);c.campo=[VX*EP,VY*EP,W*EP,H*EP];c.ep=EP;c.vy=VY} // guarda a medida: o aparelho pode virar no meio
function mSaindo(){const t=MS.t,R=mRet(),s=mEsc(),calma=CFG.red;
  if(t<3.6){telaToda(MS.foto);
    if(t<2.2&&!calma){const passo=Math.floor(t*9),r=mb(passo+4),n=1+Math.min(7,t*4|0);for(let i=0;i<n;i++){const y=r()*H,h=8+r()*50,dx=(r()-.5)*(26+t*50);ctx.drawImage(MS.foto,0,(y+MS.foto.vy)*MS.foto.ep,MS.foto.width,h*MS.foto.ep,-VX+dx,y,W+2*VX,h)}}
    ctx.fillStyle=`rgba(12,9,8,${clamp((t-1)*.3,0,.45)})`;cheia();
    if(t>1.8){const w=520,h=230,x=(W-w)/2,y=(H-h)/2,k=Ez.back(clamp((t-1.8)*3,0,1));ctx.save();ctx.translate(W/2,H/2);ctx.scale(k,k);ctx.translate(-W/2,-H/2);
      fr(ctx,MC.tinta,x-3,y-3,w+6,h+6);fr(ctx,MC.papel,x,y,w,h);fr(ctx,'#2b2026',x,y,w,44);mT('FRESTA',x+18,y+22,18,MC.claro,'left',900,FT);
      mT('GLITCH não está respondendo.',W/2,y+90,21,MC.tinta,'center',700);mT('Ele pediu para não ser fechado.',W/2,y+124,16,MC.cinza,'center');
      const aperta=t>3.25;fr(ctx,MC.tinta,W/2-107,y+h-66,220,48);fr(ctx,aperta?MC.ambar:MC.claro,W/2-110+(aperta?3:0),y+h-69+(aperta?3:0),220,48);mT('ENCERRAR',W/2,y+h-44,20,MC.tinta,'center',900,FT);
      const q=Ez.io(clamp((t-2.4)/.8,0,1)),mx=lerp(W/2+220,W/2+34,q),my=lerp(H-70,y+h-40,q);ctx.translate(mx,my);ctx.scale(1.4,1.4);fp(ctx,MC.tinta,-2,-3,19,16,9,17,14,28,8,31,3,19,-2,25);fp(ctx,MC.claro,0,1,14,14,6,15,11,26,9,27,4,16,0,20);ctx.restore()}
    return}
  if(t<=5.7)MS.a=1;mSala(t>=5);
  if(t<5.6){/* a janela do jogo encolhe até o tamanho do monitor: era um programa. Depois fecha */
    const q=Ez.io(clamp((t-3.6)/1.1,0,1)),f=Ez.in(clamp((t-5)/.55,0,1)),tb=34*q,x0=lerp(-VX,R.x,q),y0=lerp(-VY,R.y,q),w0=lerp(W+2*VX,R.w,q),h0=lerp(H+2*VY,R.h-44*s,q);
    const w=w0*(1-f),h=h0*(1-f),x=lerp(x0,R.x+R.w*.4,f),y=lerp(y0,R.y+R.h-30,f);if(t<5){fr(ctx,'#0b0a0d',R.x,R.y,R.w,R.h)}
    if(w>2){fr(ctx,MC.tinta,x-2,y-2,w+4,h+4);ctx.drawImage(MS.foto,...MS.foto.campo,x,y+tb,w,Math.max(1,h-tb));
      if(tb>1){fr(ctx,'#2b2026',x,y,w,tb);if(w>200){ctx.globalAlpha=q;mT('GLITCH.exe',x+14,y+tb/2,16,MC.claro,'left',900,FT);mT('×',x+w-20,y+tb/2-1,24,MC.claro,'center',900,FT);ctx.globalAlpha=1}}}}
  if(t>5.7){const al=clamp((t-7.3)*1.6,0,1)*clamp((MS_FIM-t)*2.5,0,1);if(al>0){const y=H-44;ctx.globalAlpha=al;ctx.fillStyle='rgba(8,6,10,.66)';faixa(y-30,60);ctx.globalAlpha=1;T('Você não estava dentro do jogo.',W/2,y,24,MC.claro,'center',al,700)}}}
function mFimSaida(){MS.modo='sala';MS.a=0;MS.t=0;MS.dica=VT;mZum(true)}
function mUsar(){if(MS.modo==='usar'||MS.modo==='indo')return;MS.modo='indo';mClique();A.tone(180,.5,'sine',.04,0,1.8)}
function mAfastar(){MS.modo='voltando';MS.jan=[];MS.player=null;MS.pena=null;A.tone(330,.5,'sine',.04,0,.55)}

/* ---------- teclado e ponteiro (o resto do jogo não tem setas nem ESC livres) ---------- */
addEventListener('keydown',e=>{if(G.scene!=='mesa'||G.paused||OV.kind||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
  if(/^(Arrow|Escape|Enter| $)/.test(k)){e.preventDefault();MS.teclas.push(k)}});
addEventListener('pointerdown',()=>{MS.baixo=true});
for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>{MS.baixo=false});
function mTecla(k){const seta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k],ok=k==='Enter'||k===' ';
  if(MS.modo==='saida'){if(MS.t>.8&&(ok||k==='Escape'))mFimSaida();return}
  if(MS.modo==='sala'){if(seta){MS.olha.ry=clamp(MS.olha.ry+seta[0]*.14,-.6,.6);MS.olha.rx=clamp(MS.olha.rx+seta[1]*.1,-.3,.34)}else if(ok){MS.teclado=true;MS.foco=0;mUsar()}return}
  if(MS.modo!=='usar')return;MS.teclado=true;const w=mTopo();
  if(MS.pena){if(seta){const p=MS.pena,a={x:p.x,y:p.y};p.x=clamp(p.x+seta[0]*14,0,480);p.y=clamp(p.y+seta[1]*14,0,300);mRiscar(a,p);return}if(k==='Escape'){MS.pena=null;return}}
  if(k==='Escape'){if(w)mFechar(w);else mAfastar();return}
  if(w&&w.tipo==='player'&&seta&&seta[0]){mPula(seta[0]*5);return}
  const f=mFocaveis();if(seta){MS.foco=(MS.foco+(seta[0]+seta[1]>0?1:-1)+f.length)%f.length;A.tick();return}
  if(ok&&f[MS.foco]){mClique();f[MS.foco].cb()}}
function mPula(d){const p=MS.player;if(!p)return;p.t=clamp(p.t+d,0,p.f.dur);p.fim=false;p.leg=-1;if(d<0)p.toca=true;mClique()}
function mVideoPasso(dt){const p=MS.player;if(MS.zum)MS.zum.chiado.gain.value=p&&p.toca&&!p.fim?.05:0;
  if(!p||p.fim||!p.toca)return;const a=p.t;p.t+=dt;
  for(const c of p.f.som)if(c[0]>=a&&c[0]<p.t)fitaToca(c);
  const i=p.f.leg.findIndex(l=>p.t>=l[0]&&p.t<l[1]);if(i>=0&&i!==p.leg){p.leg=i;fitaFala(p.f.leg[i][2])}
  if(p.t>=p.f.dur){p.t=p.f.dur;p.fim=true;acharPapel('fita-'+p.f.id);A.nz(.3,.1,900)}}

/* ---------- a cena ---------- */
CENAS.mesa={
  get pausa(){return MS.modo==='sala'}, // fora da sala, ESC é do computador
  go(arg){Object.assign(MS,{jan:[],foco:0,teclas:[],gesto:null,arrasta:null,risco:null,player:null,pena:null,n:0,a:0,t:0,visto:0,teclado:false,px:-99,py:-99,olha:{ry:0,rx:0}});
    A.setBarrier(false);Music.play(null);PLX.x=PLX.y=0;MS.cam=null;if(MS.tex)MS.tex.t=-9;
    if(arg&&arg.saida){MS.modo='saida';mFoto();SAGA.saiu++;SAGA.g1=true;saveSaga();wipeSave();mZum(false)}
    else{MS.modo='sala';MS.dica=VT;mZum(true);mLigar()}},
  update(dt){const t0=MS.t;MS.t+=dt;
    for(const k of MS.teclas.splice(0))if(G.scene==='mesa')mTecla(k);
    if(G.scene!=='mesa')return;
    const R=mRet(),s=mEsc();MS.px=(In.mx-R.x)/s;MS.py=(In.my-R.y)/s;
    if(MS.modo==='saida'){const em=q=>t0<q&&MS.t>=q;
      if(t0<1.8&&MS.t<1.8&&Math.floor(t0*11)!==Math.floor(MS.t*11))A.tone(118,.07,'square',.045);
      if(em(1.82)){A.tone(440,.18,'triangle',.1);A.tone(311,.3,'triangle',.1,A.ctx?A.ctx.currentTime+.16:0)}
      if(em(3.27))mClique();if(em(5)){A.nz(.3,.15,0,0,0,800);A.tone(520,.5,'sine',.07,0,.1)}
      if(em(5.6))mZum(true);
      if(t0>.8&&(In.click||In.key||In.skip))return mFimSaida();
      if(MS.t>5.7){MS.a=1-clamp((MS.t-5.7)/(MS_FIM-6.1),0,1)}
      if(MS.t>=MS_FIM)mFimSaida();return}
    if(MS.modo!=='sala')MS.visto+=dt;else MS.visto+=dt*.5;
    if(MS.modo==='indo'){MS.a=clamp(MS.a+dt/(CFG.red?.5:1.1),0,1);if(MS.a>=1){MS.modo='usar';mLigar()}return}
    if(MS.modo==='voltando'){MS.a=clamp(MS.a-dt/(CFG.red?.5:1),0,1);if(MS.a<=0){MS.modo='sala';MS.dica=VT}return}
    if(In.click){MS.gesto={x:In.mx,y:In.my,ox:In.mx,oy:In.my,andou:0};MS.teclado=false;
      if(MS.modo==='usar')mClica(MS.px,MS.py)}
    if(G.scene!=='mesa')return;
    const g=MS.gesto;
    if(MS.modo==='sala'&&g){g.andou=Math.max(g.andou,dist(g.ox,g.oy,In.mx,In.my));if(g.andou>14){MS.olha.ry=clamp(MS.olha.ry-(In.mx-g.x)/520,-.6,.6);MS.olha.rx=clamp(MS.olha.rx-(In.my-g.y)/520,-.3,.34)}g.x=In.mx;g.y=In.my;
      if(!MS.baixo){MS.gesto=null;if(g.andou<=14)mToqueSala(In.mx,In.my)}}
    if(MS.arrasta){const{w,dx,dy}=MS.arrasta,t=mTam();w.x=clamp(MS.px-dx,60-w.w,DW-60);w.y=clamp(MS.py-dy,0,DH-t.barra-t.titulo);if(!MS.baixo)MS.arrasta=null}
    if(MS.risco){const w=MS.jan.find(j=>j.tipo==='desenho');if(w){const q=mFolhaRet(w),b={x:clamp((MS.px-q.x)*480/q.w,0,480),y:clamp((MS.py-q.y)*300/q.h,0,300)};mRiscar(MS.risco,b);MS.risco=MS.baixo?b:null}else MS.risco=null}
    mVideoPasso(dt)},
  draw(){if(MS.modo==='saida')return mSaindo();mSala();if(MS.modo!=='sala')return;
    const al=clamp((VT-MS.dica)*1.5,0,1)*(1-clamp((VT-MS.dica-7)*.7,0,.55));
    const s=TOUCH?'Toque na tela do computador  ·  arraste para olhar':'Clique na tela (ou Enter)  ·  arraste ou use as setas para olhar';
    ctx.globalAlpha=al;ctx.fillStyle='rgba(8,6,10,.6)';faixa(H-46,46);ctx.globalAlpha=1;T(s,W/2,H-23,16,MC.claro,'center',al,700);
    const p=mCantos(mCam());if(!TOUCH&&mNaTela(In.mx,In.my,p)){ctx.save();ctx.strokeStyle=MC.ambar;ctx.lineWidth=3;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.stroke();ctx.restore()}
    else if(!TOUCH){fc(ctx,'rgba(241,230,205,.85)',In.mx,In.my,4)}}};
function mNaTela(x,y,p){let d=false;for(let i=0,j=3;i<4;j=i++){const a=p[i],b=p[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)d=!d}return d}
/* na sala, um toque no monitor (ou bem perto dele) aproxima */
function mToqueSala(x,y){const p=mCantos(mCam()),m=26;const x0=Math.min(p[0].x,p[3].x)-m,x1=Math.max(p[1].x,p[2].x)+m,y0=Math.min(p[0].y,p[1].y)-m,y1=Math.max(p[2].y,p[3].y)+m;if(mNaTela(x,y,p)||(x>x0&&x<x1&&y>y0&&y<y1))mUsar()}
/* saiu da cena por qualquer caminho: a ventoinha para */
ouvir('quadro',()=>{if(MS.zum&&G.scene!=='mesa')mZum(false)});
ouvir('porcima',()=>{if(MS.zum)MS.zum.g.gain.value=G.paused?0:1});
