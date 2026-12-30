'use strict';
/* GLITCH — cenas em 3D, com o motor de js/talha.js: a explicação do começo (PRO), a apresentação de cada guardião
   e os planos curtos que mostram o que antes era dito. Tudo sai do relógio da cena: pular em qualquer instante é seguro.
   ART.<nome>.d3=true diz ao motor de cenas que a câmera é da própria cena; ART.<nome>.ev=[[segundo,fn]] são os sons */
const C3={sem:false,inteira:null}; // sem: testes que vão direto à luta · inteira: o guardião cuja apresentação acabou de ser vista até o fim

/* ---------- ferramentas ---------- */
/* a maquete da cena: desenha em passos, como stop-motion, no mesmo quadro que as chamas e brilhos */
function c3(k,cor,fn,fps=24){maquete('c3'+k,fps,x=>{const m=ctx;ctx=x;try{ctx.fillStyle=cor;cheia();fn()}finally{ctx=m}})}
/* câmera por pontos: [segundo,x,y,z,rx,ry] */
function c3Cam(q,t,o={}){let a=q[0],b=q[0];for(const k of q){b=k;if(k[0]>t)break;a=k}const u=b[0]>a[0]?Ez.io(clamp((t-a[0])/(b[0]-a[0]),0,1)):0,v=i=>lerp(a[i]||0,b[i]||0,u);
  return olho({h:.5,x:v(1)+PLX.x*18,y:v(2)+PLX.y*8,z:v(3),rx:v(4),ry:v(5),near:40,far:2600,fc:'#141019',...o})}
const c3Pt=(p,k,fn)=>{const s=tela(p,k);if(s.z>k.near)fn(s)};
const c3Brilho=(p,k,r,cor,a)=>c3Pt(p,k,s=>dGlow(s.x,s.y,r*s.k,cor,a));
/* disco de frente para a câmera; e = brilho próprio */
const c3Disco=(r,h,x,y,z,col,o,n=12)=>poe([torno(n,r,r,h,0,0,0,col,o)],x,y,z,1,0,Math.PI/2);
const c3Face=(p,z,col,o)=>chapa(p.map(q=>[q[0],q[1],z]),col,o);
/* letra gravada numa peça: segue a perspectiva */
function c3Letra(s,p,k,fs,cor,inc=0){const o=tela(p,k);if(o.z<k.near)return;const u=tela([p[0]+10,p[1],p[2]+inc*10],k),v=tela([p[0],p[1]+10,p[2]],k);ctx.save();ctx.transform((u.x-o.x)/10,(u.y-o.y)/10,(v.x-o.x)/10,(v.y-o.y)/10,o.x,o.y);T(s,0,0,fs,cor,'center',1,900,FT);ctx.restore()}
function c3Ceu(k,o={}){const hy=H*k.h-Math.tan(k.rx)*k.f,px=-(k.x*.06)-Math.tan(k.ry)*k.f,g=ctx.createLinearGradient(0,hy-420,0,hy+20);g.addColorStop(0,o.a||'#100d17');g.addColorStop(.6,o.b||'#1c1626');g.addColorStop(1,o.c||'#4a2a24');ctx.fillStyle=g;cheia();
  const r=mb(41);ctx.fillStyle=BONE;for(let i=0;i<90;i++){const x=(r()-.5)*2200+W/2+px,y=hy-20-r()*520;ctx.globalAlpha=.25+.5*r();ctx.fillRect(x,y,2,2)}ctx.globalAlpha=1;
  if(o.lua!==0){const x=W/2+px+(o.lx??250),y=hy-(o.ly??235);dGlow(x,y,150,'#eec463',.12);ctx.fillStyle='#e4d6b8';ctx.beginPath();for(let i=0;i<=30;i++){const a=i/30*TAU,q=44+((i*37)%5);ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.fill()}
  ctx.fillStyle=o.chao||'#1c1412';ctx.fillRect(-VX,hy,W+2*VX,H+VY-hy);
  if(o.trigo){const q=mb(77);for(let j=0;j<7;j++){ctx.fillStyle=['#3a2618','#35231a','#301f19','#2b1c17','#271a16','#241815','#211614'][j];ctx.fillRect(-VX,hy+j*13-2,W+2*VX,60);ctx.strokeStyle=['#5a3c20','#624222','#6b4824','#6b4824','#624222','#5a3c20','#523820'][j];ctx.lineWidth=1.2+j*.5;ctx.beginPath();for(let i=0;i<150;i++){const x=(q()-.5)*2000+W/2+px,y=hy+j*13+4,h=5+j*4+q()*5;ctx.moveTo(x,y);ctx.lineTo(x+(q()-.5)*4,y-h)}ctx.stroke()}}}
/* o escuro das beiradas, que fecha a cena */
function c3Borda(a=.8){const g=ctx.createRadialGradient(W/2,H*.5,230+VX*.6,W/2,H*.5,640+VX);g.addColorStop(0,'rgba(10,8,9,0)');g.addColorStop(1,`rgba(10,8,9,${a})`);ctx.fillStyle=g;cheia()}
const C3L={};const c3Uma=(k,fn)=>C3L[k]||(C3L[k]=fn()); // geometria que não muda: monta uma vez

/* ---------- gente ---------- */
/* q: 0 chapéu, 1 lenço, 2 velho de barba, 3 criança; coroa; br: ângulo dos braços para a frente */
function c3Gente(q,c,o={}){const m=mixH(c,INK,.3),p=o.pele||'#c49a74',l=[torno(7,20,10,56,0,0,0,c),torno(7,9,10.5,9,0,-58,0,p),torno(7,10.5,8,11,0,-67,0,p)],br=o.br||[.15,.15];
  [-1,1].forEach((s,i)=>l.push(...poe([bloco(7.5,32,8,0,14,0,m),bloco(6,7,7,0,32,0,p)],s*14,-53,0,1,0,-br[i],s*-.16)));
  if(o.coroa)l.push(torno(8,11.5,13,7,0,-75,0,'#d9a441'),...[0,1,2,3,4].map(i=>{const a=i/5*TAU;return torno(4,3,.4,9,Math.cos(a)*11,-81,Math.sin(a)*11,'#eec463')}),torno(7,22,12,8,0,-52,0,'#e4dcc8'));
  else if(q===0)l.push(torno(9,19,18,3,0,-75,0,m),torno(8,11,8.5,13,0,-78,0,m));
  else if(q===1)l.push(torno(7,12.5,6,15,0,-68,0,'#c9bb9c'));
  else if(q===2)l.push(c3Face([[-8,-66],[8,-66],[0,-44]],-11,'#d8d0bc'));
  else l.push(torno(7,11.8,5,10,0,-73,0,'#5a3a28'),bloco(4,16,4,-12,-62,0,'#5a3a28'),bloco(4,16,4,12,-62,0,'#5a3a28'));
  for(const s of[-1,1])l.push(bloco(2.6,3.4,2,s*4,-69,-10.4,o.olho||INK,o.olho?{e:1.2}:undefined));return l}
const c3Lant=(x,y,z,s=.5,on=true)=>poe(lanterna(on?1.15:.16),x,y,z,s);

/* ---------- 1 e 3: a rua de Candúrnia, acesa e depois parada ---------- */
function c3Rua(on){return c3Uma('rua'+on,()=>{const l=[],r=mb(23),cor=['#6b4a36','#74503a','#5a4034','#7a5a3e'],tel=['#8a3a26','#94512c','#6b3424'];
  for(let i=0;i<8;i++)for(const s of[-1,1]){const z=60+i*215,h=130+r()*90;l.push(...poe(casa(150+r()*30,h,130,cor[r()*4|0],tel[r()*3|0],(a,b)=>on?r()<.85:r()<.05),s*(290+r()*26),0,z,1,s*Math.PI/2));
    if(i%2===0){l.push(bloco(8,120,8,s*150,-60,z+70,'#4a3828'),bloco(46,6,6,s*132,-120,z+70,'#4a3828'),...c3Lant(s*112,-78,z+70,.62,on))}}
  for(let i=0;i<4;i++)l.push(bloco(320,2.5,2.5,0,-206,180+i*330,'#5a4a3a'),...[-90,0,90].flatMap(x=>c3Lant(x,-160,180+i*330,.42,on)));
  l.push(bloco(260,560,120,0,-280,2050,'#4a3a44'),torno(6,100,4,190,0,-560,2050,'#5a2c26'),bloco(30,60,6,0,-420,1986,on?'#f0c65a':'#2a211c',{e:on?1.1:.2}));
  return{l,ch:piso('#5d4433','#533c2d',150,10,-420,130,19)}})}
/* a padeira varre; os outros param no gesto em que estavam */
function c3Vassoura(t){const a=Math.sin(t*2.6);return[...poe(c3Gente(1,'#8a3a26',{br:[.9+a*.2,.75-a*.2]}),0,0,0,1,a*.16),...poe([bloco(4,92,4,0,-46,0,'#8a6a44'),torno(6,14,4,20,0,0,0,'#d9a84a')],a*20+4,-1,-32,1,0,-.22,a*.34)]}
const C3POVO=[[-88,250,0,'#2f5a52',.4],[96,330,2,'#5a4a6a',-.5],[-70,520,1,'#8a6a2c',.2],[84,610,0,'#6b4a36',3],[-104,760,3,'#a5473a',.3],[60,900,1,'#3f6f7c',2.6]];

/* ---------- 2: o quarto da torre ---------- */
const c3Quarto=()=>c3Uma('quarto',()=>{const l=[bloco(16,440,248,-520,-220,-106,'#43354a',{e:.34}),bloco(16,440,308,-520,-220,316,'#43354a',{e:.34}),bloco(16,178,144,-520,-351,90,'#43354a',{e:.34}),bloco(16,440,700,520,-220,120,'#43354a'),
    bloco(12,170,10,-85,-230,420,'#7a5a3a'),bloco(260,12,10,-85,-230,420,'#7a5a3a'),bloco(280,14,30,-85,-148,414,'#7a5a3a'),
    /* a cama e quem dorme */bloco(130,26,240,300,-26,220,'#7a5b46'),bloco(140,110,12,300,-60,344,'#6b4a3a'),bloco(122,18,150,300,-48,180,'#a5473a'),bloco(80,16,40,300,-48,304,BONE),
    /* a mesinha */bloco(64,70,54,186,-35,316,'#6b4a3a')];
  /* a parede do fundo, com o vão da janela, num tom só */for(const[w,h,x,y]of[[330,440,-385,-220],[500,440,300,-220],[270,130,-85,-375],[270,150,-85,-75]])l.push(bloco(w,h,16,x,y,430,'#4d3d52',{e:.5}));
  return{l,ch:piso('#6b4a3a','#5d4034',110,11,-330,110,8)}});
const c3Porta=(tr=0)=>[bloco(14,250,120,-508,-125,90+tr,'#8a5a34'),bloco(18,262,14,-506,-131,24,'#5a3a28'),bloco(18,262,14,-506,-131,156,'#5a3a28'),bloco(18,14,146,-506,-262,90,'#5a3a28'),torno(6,6,6,6,-498,-116,130+tr,'#d9a441')];
const c3Menina=(t,sent)=>sent?poe(c3Gente(3,'#c9a45a'),300,-52,262,.74,.5):[...poe([torno(7,11,9,12,0,0,0,'#c49a74'),torno(7,12.5,6,10,0,-9,0,'#5a3a28')],300,-58,300,1),bloco(70,16+Math.sin(t*1.6)*2,120,300,-64,196,'#b8564a')];
const C3BAT=[3.5,4,4.5]; // as três batidas
function c3QuartoCena(t,f){ // f: canto (o prólogo), sai ("já volto"), vela (a lanterna vigiada)
  const Q=c3Quarto(),bate=f==='canto'?C3BAT.reduce((s,b)=>s+(t>b&&t<b+.18?Math.sin((t-b)*60)*7:0),0):0,trinca=f==='canto'?clamp((t-5)/1.6,0,1):f==='sai'?1:0,
    k=c3Cam(f==='canto'?[[0,60,-190,-330,.08,.02],[3.4,120,-170,-170,.1,.1],[5,60,-175,-190,.06,-.08],[7,-60,-215,60,.02,-.03]]:f==='sai'?[[0,60,-200,-360,.05,-.05],[2.6,60,-200,-360,.05,-.62],[4.2,60,-200,-340,.05,-.6],[6,130,-165,-60,.12,.45]]:[[0,186,-118,120,.05,0],[1.2,186,-118,120,.05,0],[4.6,160,-215,-190,.14,.14]],t,{far:2200});
  c3('q'+f,'#17131a',()=>{
    /* o céu, pela janela */c3Pt([-85,-235,470],k,s=>{const w=150*s.k,h=115*s.k;ctx.fillStyle=lerpCol('#26344a','#6a2c1e',Math.round(trinca*8)/8*.55);ctx.fillRect(s.x-w,s.y-h,w*2,h*2);ctx.fillStyle=BONE;for(let i=0;i<16;i++)ctx.fillRect(s.x-w+(i*67%100)/50*w,s.y-h+(i*41%100)/50*h,2,2)});
    if(trinca>0)c3Pt([-85,-235,470],k,s=>{const c=CRK.map(p=>[s.x+(p[0]-466)*1.5*s.k,s.y+(p[1]*.5-108)*s.k]);ctx.lineCap='round';crack(c,trinca,C.orange,3.4*s.k);crack(c.map((p,i)=>[p[0]+(i*13-30)*s.k,p[1]]),clamp(trinca*1.4-.4,0,1),C.pink,2.4*s.k);dGlow(s.x,s.y,220*s.k,C.orange,.45*trinca)});
    const l=[...Q.l,...c3Lant(186,-70,316,.62),...c3Menina(t,f==='sai'&&t>4.2)],vira=Ez.io(clamp((t-4.7)/.7,0,1));
    if(f==='canto')l.push(...poe(cadeira('#6b4a3a'),205,0,190,1,-1.4),...poe(c3Gente(0,'#5c3a72',{coroa:1,br:[.7,.7]}),205+vira*-4,-20-vira*4+Math.sin(t*2.4)*(t<3.4?2:0),190,1.12,lerp(-1.25,.95,vira),0,Math.sin(t*1.9)*(t<3.4?.035:0)));
    if(f==='sai'){const p=Ez.io(clamp((t-.4)/2.6,0,1)),x=lerp(120,-560,p),z=lerp(120,92,p),ab=t<3.4?1:1-Ez.in(clamp((t-3.4)/.5,0,1));l.push(...poe([bloco(14,250,120,0,-125,-60,'#8a5a34'),torno(6,6,6,6,8,-116,-104,'#d9a441')],-508,0,150,1,ab*1.35),bloco(18,262,14,-506,-131,24,'#5a3a28'),bloco(18,262,14,-506,-131,156,'#5a3a28'),bloco(18,14,146,-506,-262,90,'#5a3a28'));if(p<1)l.push(...poe(c3Gente(0,'#5c3a72',{coroa:1,br:[Math.sin(t*7)*.4,-Math.sin(t*7)*.4]}),x,-Math.abs(Math.sin(t*7))*4,z,1.12,Math.PI/2))}
    else l.push(...c3Porta(bate));
    const luz=[[186,-120,250,f==='vela'?300:380,1.15+Math.sin(t*9)*.05],[-85,-260,300,330,.35+trinca*.7]];if(f==='canto')luz.push([90,-230,20,260,.6]);if(f==='sai')luz.push([120,-200,-60,300,.3],[-560,-150,60,300,.8*(t<3.4?1:Math.max(0,1-(t-3.4)*2))]);
    entalha(ctx,Q.ch,l,k,luz,.1);c3Brilho([186,-88,300],k,120,C.yellow,.5);c3Borda(.75)});
  if(t>5&&t<5.35&&f==='canto'&&!CFG.red){ctx.fillStyle=`rgba(241,190,120,${.35*(1-(t-5)/.35)})`;cheia()}}

/* ---------- 4: os três selos se fecham ---------- */
const C3SELO=[[1250,'#a984a6'],[800,C.cyan],[350,C.orange]];
function c3Selos(t){const zc=lerp(1390,-330,Ez.io(clamp(t/7.4,0,1))),k=olho({x:PLX.x*18,y:-190,z:zc,rx:.03,h:.5,near:40,far:2900,fc:'#19141f'});
  c3('selos','#141018',()=>{const l=[...c3Uma('selos',()=>{const a=[];for(const[z,c]of C3SELO){for(const s of[-1,1])a.push(bloco(66,440,80,s*205,-220,z,'#5a4660'),bloco(600,560,44,s*540,-280,z+6,'#41344a'),torno(4,46,6,70,s*205,-440,z,'#6b3424'));a.push(bloco(480,120,60,0,-500,z,'#54425e'))}
      for(let i=0;i<8;i++)for(const s of[-1,1])a.push(torno(6,26,20,420,s*420,0,120+i*230,'#3f3348'));
      a.push(bloco(200,30,200,0,-15,1800,'#6b5474'),bloco(170,300,30,0,-180,1860,'#5a3f70'),bloco(26,90,110,-88,-75,1800,'#6f5479'),bloco(26,90,110,88,-75,1800,'#6f5479'));return a})];
    l.push(...poe(c3Rei({olho:.4}),0,-20,1800,.72));
    if(zc<700)l.push(...poe(c3Ozminda({abre:clamp((700-zc)/150,0,1)}),0,-24,960,.62));if(zc<230)l.push(...poe(c3Brag({olho:clamp((230-zc)/200,0,1)}),0,0,520,.86));
    const luz=[[0,-230,1600,420,.62]];
    for(const[z,c]of C3SELO){const f=Ez.io(clamp((z-140-zc)/150,0,1)),x=lerp(236,82,f);for(const s of[-1,1])l.push(bloco(162,400,20,s*x,-200,z-18,'#6e4a38'),bloco(162,12,26,s*x,-90,z-20,'#b8733a'),bloco(162,12,26,s*x,-310,z-20,'#b8733a'));
      if(f>.98)l.push(...c3Disco(48,8,0,-200,z-30,c,{e:1.05}),...c3Disco(34,6,0,-200,z-40,'#1a1319'),bloco(12,58,6,0,-200,z-48,c,{e:1.05}),bloco(58,12,6,0,-200,z-48,c,{e:1.05}));
      luz.push([0,-230,z-190,330,.35+f*.75])}
    entalha(ctx,piso('#3d3146','#352a3d',150,8,-420,150,17),l,k,luz,.12);for(const[z,c]of C3SELO)if(zc<z-300)c3Brilho([0,-200,z-50],k,150,c,.5);
    c3Borda()})}
/* o tranco de cada portão, na hora em que ele fecha */
const c3Tempo=z=>{let a=0,b=7.4;for(let i=0;i<30;i++){const m=(a+b)/2;lerp(1390,-330,Ez.io(m/7.4))>z?a=m:b=m}return a};

/* ---------- 5: a lanterna cai no trigal ---------- */
const C3CAI=1.25;
function c3Queda(t){const X=LN_CHAO[0],Z=LN_CHAO[2],k=c3Cam([[0,X,-250,Z-470,.02],[C3CAI,X,-215,Z-430,.16],[3,X,-120,Z-300,.17],[9,X,-105,Z-265,.12]],t);
  c3('queda','#141019',()=>{c3Ceu(k,{lx:250,ly:120,trigo:1});const u=t-C3CAI,pisca=u<0?0:.45+Math.max(0,1-u*1.4)+Ez.io(clamp((u-1)/2.4,0,1))*.55,lt=u<0?[[X,Z,150,.4*clamp(t/C3CAI,0,1)]]:[[X,Z,190,pisca]],venta=Math.sin(t*1.3)*6;
    entalha(ctx,lnCampo().chao,[],k,[],.14);if(u>0)c3Pt([X,0,Z],k,s=>{ctx.save();ctx.translate(s.x,s.y);ctx.scale(1,.4);dGlow(0,0,300*s.k,C.orange,.55*pisca);ctx.restore()});
    lnTrigo(k,t,venta,lt,Z,1e9);
    if(u<0){const q=t/C3CAI,L={x:X-150*(1-q),y:-10-520*(1-q*q),z:Z,rx:.3,rz:-2.2*(1-q)};entalha(ctx,[],lnLanternaPecas(L),k,[[L.x,L.y,Z-90,240,1.2]],.2);c3Brilho([L.x,L.y-30,Z],k,130,C.yellow,.6)}
    else{const l=[...poe(lanterna(.35+pisca*.5).filter((_,i)=>i!==1),X-26,-12,Z+14,1.1,.6,.2,1.25)];LN_CACOS.forEach((q,i)=>{const c=lnCacoEm(q,Math.min(u,1.4)*.8),s=q.s;l.push(...poe([chapa([[-s,0,0],[s*.8,-s*.25,0],[s*.1,s*.7,0]],q.c,{e:i%4?.6+.4*pisca:0})],c.x,c.y-2,c.z,1,q.ry+c.a,c.y>=-3?-1.45:c.a*.6,c.a*.4))});
      entalha(ctx,[],l,k,[[X,-60,Z-60,230,.6+pisca*.6]],.16)}
    lnTrigo(k,t,venta,lt,-1e9,Z);c3Borda(.8)});
  const u=t-C3CAI;if(u>0){const s=tela([X,-20-34*Ez.io(clamp((u-1)/2,0,1)),Z],k),v=Ez.io(clamp((u-1)/2,0,1));dGlow(s.x,s.y,60+120*v,C.yellow,.3+.3*v);if(v<.55)flame(s.x,s.y,(9+Math.sin(t*23)*1.6+v*22),lerpCol(C.yellow,C.cyan,v),t);else almaViva(s.x,s.y,.95+v*.75,t,C.cyan)}}

/* ---------- os guardiões, inteiros, em 3D: x=0, pés em y=0, de frente para -z ---------- */
const C3FE='#46627c',C3FE2='#2f465a',C3OU='#c9993f';
/* olho 0..1: acende o crânio e a lâmpada do peito; prego 0..1: ergue o braço */
function c3Brag(o={}){const a=o.olho??1,g=o.prego||0,l=[bloco(210,200,10,0,-118,58,'#6b1f1a'),bloco(116,74,70,0,-52,0,C3FE2),...[-44,-15,15,44].map(x=>c3Face([[x-15,-22],[x+15,-22],[x,8]],-38,C3FE)),bloco(56,40,50,-34,-14,6,C3FE2),bloco(56,40,50,34,-14,6,C3FE2),
    bloco(156,118,92,0,-146,0,C3FE),bloco(70,88,6,0,-140,-48,C3OU),bloco(58,76,6,0,-140,-51,'#120d10'),bloco(18,30,6,0,-136,-54,a>.3?'#f0b84a':'#4a3420',{e:a>.3?.5+a*.7:.25}),...[-18,0,18].map(x=>bloco(5,76,5,x,-140,-58,C3OU)),bloco(58,5,5,0,-150,-60,C3OU)];
  for(const s of[-1,1]){l.push(torno(6,48,30,34,s*104,-176,0,C3FE),torno(6,52,48,12,s*104,-164,0,C3OU),torno(4,10,.5,46,s*92,-206,0,BONE),torno(4,9,.5,34,s*122,-200,0,BONE));
    if(!(s>0&&g))l.push(bloco(36,84,36,s*122,-122,0,C3FE2),bloco(50,48,46,s*126,-66,-8,C3FE),...[-15,0,15].map(x=>torno(4,7,.5,-24,s*126+x,-42,-22,BONE)))}
  if(g){const r=-g*2.3;l.push(...poe([bloco(36,84,36,0,38,0,C3FE2),bloco(50,48,46,0,94,0,C3FE),...poe([torno(5,9,3,330,0,120,0,'#8a95a0'),torno(6,24,24,16,0,136,0,'#6b7680')],0,96,-26,1,0,0,1.5)],122,-164,0,1,0,0,r))}else l.push(torno(5,9,2,-300,176,-320,-26,'#8a95a0'),torno(6,24,24,16,176,-318,-26,'#6b7680'),bloco(60,12,30,152,-72,-20,C3FE));
  l.push(bloco(84,70,70,0,-250,0,C3FE),bloco(58,52,8,0,-242,-37,BONE),bloco(46,14,8,0,-214,-38,'#d8ccb0'),...[-1,1].flatMap(s=>[bloco(17,13,5,s*14,-248,-42,INK),bloco(9,8,5,s*14,-248,-45,a>.05?'#ffb52e':'#241a16',{e:a>.05?.3+a:.15})]),bloco(7,10,5,0,-232,-42,INK),...[-16,-8,0,8,16].map(x=>bloco(2.5,11,4,x,-214,-43,INK)),bloco(96,13,82,0,-280,0,C3FE2),bloco(10,44,8,0,-262,-42,C3OU),...[-34,-11,11,34].map(x=>bloco(15,18,70,x,-295,0,C3FE)),
    torno(7,24,18,10,18,-303,0,'#a8793a'));
  for(const s of[-1,1])l.push(...poe([torno(6,14,10,46,0,0,0,BONE),...poe([torno(6,10,1,52,0,0,0,BONE)],0,-44,0,1,0,0,s*-.95)],s*40,-262,0,1,0,0,s*1.15));
  l.push(...[-8,0,8].map(x=>poe([bloco(4,34,4,0,17,0,C3OU),bloco(11,8,4,4,32,0,C3OU)],-64+x,-92,-52,1,0,0,x*.03)).flat());return l}
/* abre 0..1: a pálpebra; cego 0..1: a íris perde a cor */
function c3Ozminda(o={}){const a=o.abre??1,g=o.cego||0,l=[],iris=mixH('#58c4b4','#dfe4d8',g),t=o.t||0;
  for(const s of[-1,1]){const b=Math.sin(t*1.7)*.09,v=[[60,-190],[150,-330],[262,-318],[238,-236],[300,-176],[236,-128],[268,-54],[150,-70],[70,-60]];for(let i=0;i<v.length-1;i++){const p=[v[i],v[i+1]].map(q=>[s*(q[0]*Math.cos(b)),q[1],44+q[0]*Math.sin(b)*.8]);l.push(chapa([[s*50,-150,40],...p],VIDRO[(i*2+(s>0?1:0))%6],{e:.34+.2*a}))}}
  l.push(torno(8,140,84,130,0,0,0,'#28524a'),torno(8,96,72,60,0,-122,0,'#2f5f56'),...c3Disco(116,70,0,-196,34,'#28524a',undefined,10),...c3Disco(98,16,0,-196,-34,'#3f7a6e',undefined,10),...c3Disco(86,10,0,-196,-48,'#93a59b',undefined,10));
  const O=[];for(let i=0;i<=8;i++){const u=i/8*2-1;O.push([u*74,-202-(1-u*u)*40])}for(let i=8;i>=0;i--){const u=i/8*2-1;O.push([u*74,-202+(1-u*u)*34])}l.push(c3Face(O,-62,'#e8efe2',{e:.24+.5*a}));
  l.push(...c3Disco(31,3,0,-204,-64,'#1c3a38'),...c3Disco(27,3,0,-204,-68,iris,{e:.35+.75*a}),c3Face([[0,-219],[11,-204],[0,-189],[-11,-204]],-74,'#0c1414',{e:.05}));
  const f=1-a;if(f>.01){const P=[];for(let i=0;i<=8;i++){const u=i/8*2-1;P.push([u*76,-204-(1-u*u)*42])}for(let i=8;i>=0;i--){const u=i/8*2-1;P.push([u*76,-204-(1-u*u)*42+(1-u*u)*76*f])}l.push(c3Face(P,-79,'#7d9087'))}
  l.push(bloco(30,6,5,0,-140,-60,'#5a4a50'),torno(9,104,92,22,0,-94,0,'#4a3a66'),...c3Disco(17,10,0,-104,-98,C3OU),...c3Disco(10,4,0,-104,-107,'#171316'));
  for(const s of[-1,1])l.push(...poe([bloco(26,90,26,0,36,0,'#2f5f56'),bloco(24,28,18,0,90,-4,'#dfe4d8'),...[-9,0,9].map(x=>torno(4,3.6,.4,-34,x,102,-8,'#dfe4d8'))],s*112,-128,-46,1,0,-.5,s*-.55));
  if(o.lant!==0)l.push(...poe(lanterna(1.15*(.3+.7*(o.luz??1))),-160,-40,-96,.9));return l}
/* olho 0..1: a Teima acende por dentro */
function c3Rei(o={}){const a=o.olho??1,R='#4d2a63',R2='#6b3f86',l=[torno(9,150,70,170,0,0,6,R),...[-100,-60,-20,20,60,100].map((x,i)=>c3Face([[x*.45-9,-160],[x*.45+9,-160],[x+24,-2],[x-24,-2]],-60-Math.abs(60-Math.abs(x))*.5,i%2?R2:R)),
    bloco(50,96,10,0,-62,-104,C3OU),bloco(36,82,8,0,-60,-110,a>.4?'#8a2f6a':'#1a0f1c',{e:.15+a*.8}),torno(10,104,62,40,0,-150,0,'#e4dcc8'),...[-54,-30,30,54].map(x=>c3Face([[x-4,-176],[x+4,-176],[x,-160]],-90+Math.abs(x)*.5,INK)),
    bloco(58,76,56,0,-232,0,'#d9ceb4'),bloco(62,10,60,0,-262,0,'#c2b69c'),...[-1,1].flatMap(s=>[bloco(18,11,5,s*14,-240,-30,INK),bloco(9,7,5,s*14,-239,-33,a>.05?'#c98aff':'#2a1c30',{e:.2+a}),...poe([bloco(22,6,6,0,0,0,'#efe8d6')],s*14,-251,-32,1,0,0,s*.3),...poe([bloco(28,9,8,0,0,0,'#efe8d6')],s*13,-214,-33,1,0,0,s*.35)]),bloco(9,20,9,0,-228,-32,'#c2b69c'),c3Face([[-24,-208],[24,-208],[13,-168],[0,-140],[-13,-168]],-36,'#efe8d6'),
    torno(8,36,43,22,0,-270,0,'#d9a441'),...[0,1,2,3,4,5,6].map(i=>{const q=i/7*TAU-Math.PI/2;return torno(4,8,.6,30,Math.cos(q)*39,-291,Math.sin(q)*39,'#eec463')}),...c3Disco(6,5,0,-281,-40,'#b5303a',{e:.7},6)];
  for(const s of[-1,1])l.push(torno(6,44,28,30,s*96,-140,0,R2),...poe([bloco(34,80,34,0,38,0,R),bloco(44,12,40,0,80,0,'#e4dcc8'),bloco(32,22,20,0,96,0,'#d9ceb4'),...[-13,-4.5,4.5,13].map(x=>torno(4,4,.5,-36,x,106,-4,'#d9ceb4'))],s*118,-140,-16,1,0,-.45,s*-.22));return l}
/* GLITCH 2: metal escuro com as duas cores do sinal */
const C3A='#27e8ff',C3M='#ff34d2',C3Z='#39415c',C3Z2='#262c42';
function c3Interfone(o={}){const a=o.olho??1,s=o.toca||0,l=[bloco(190,210,70,0,-150,0,'#8a6a34'),bloco(170,190,16,0,-150,-36,C3Z),bloco(6,196,20,-92,-150,-34,C3A,{e:.9*a+.1}),bloco(6,196,20,92,-150,-34,C3M,{e:.9*a+.1}),
    ...[-1,1].flatMap(q=>[...c3Disco(31,8,q*42,-192,-44,'#171c30'),...c3Disco(23,5,q*42,-192,-52,'#dfe8f0',{e:.12+.6*a}),...c3Disco(12,4,q*42+(o.mira||0)*8,-190,-58,C3A,{e:.15+a}),...c3Disco(5,3,q*42+(o.mira||0)*8,-190,-63,'#05070f'),...poe([bloco(56,11,8,0,0,0,'#8a6a34')],q*42,-226,-56,1,0,0,q*.24)]),
    bloco(108,62,6,0,-122,-47,'#0c0f1a'),...[0,1,2,3,4].map(i=>bloco(100,5,6,0,-146+i*12,-51,'#c9993f',{e:.25+.5*a*(s?Math.abs(Math.sin((o.t||0)*30+i)):.4)})),bloco(74,18,8,0,-72,-46,'#c9993f'),
    torno(8,94,104,34,0,-262,0,'#232a4c'),torno(8,104,70,24,0,-294,0,'#2b3358'),bloco(200,10,24,0,-262,-64,'#c9993f'),c3Face([[-46,-256],[46,-256],[56,-244],[-56,-244]],-100,'#171c30'),...c3Disco(18,6,0,-288,-94,'#d9b45a',{e:.6},6)];
  l.push(...poe([bloco(26,120,26,0,0,0,'#2b3350'),bloco(38,34,40,0,-52,-10,'#2b3350'),bloco(38,34,40,0,52,-10,'#2b3350'),...[-18,0,18].map(y=>bloco(30,8,30,0,y,0,'#dfe8f0'))],-140,-140,-20,1,0,0,.12+s*Math.sin((o.t||0)*46)*.12));
  for(let i=0;i<7;i++)l.push(torno(5,6,6,7,-128+i*9,-66+Math.sin(i/6*Math.PI)*22,-24,'#171c30'));
  l.push(...c3Disco(16,5,134,-176,-26,'#c9993f',undefined,8),...[-14,0,14].flatMap(x=>poe([bloco(6,56,5,0,30,0,'#c9993f'),bloco(16,9,5,5,54,0,'#c9993f')],134,-170,-32,1,0,0,x*.02+Math.sin((o.t||0)*2+x)*.05)));return l}
function c3Camera(o={}){const a=o.olho??1,l=[...poe([bloco(20,150,20,0,-70,0,C3Z2)],30,-262,30,1,0,0,.3),torno(7,20,20,26,24,-256,24,C3Z)],n=[[66,70],[104,42],[118,6],[108,-34]];
  n.forEach(([r,z],i)=>l.push(...c3Disco(r,38,0,-150,z+18,i%2?C3Z:'#4b546f',undefined,12)));l.push(...c3Disco(86,12,0,-150,-50,'#5a637e',undefined,14),...c3Disco(72,8,0,-150,-62,'#0a0d18',undefined,14),...c3Disco(56,5,0,-150,-70,mixH('#0a2a38',C3A,.25+.45*a),{e:.2+.5*a},14),...c3Disco(36,5,0,-150,-76,C3A,{e:.2+.9*a},12),...c3Disco(20*(1-.35*(o.foca||0)),5,0,-150,-82,'#04060c',{e:.03},10),...c3Disco(5,4,-9,-160,-88,'#ffffff',{e:.3+a},6),
    bloco(150,10,40,0,-252,-20,C3M,{e:.15+.8*a}),bloco(62,24,20,62,-236,-44,'#171c30'),...c3Disco(7,4,80,-236,-56,'#ff3b3b',{e:o.rec?1.2:.15},8));
  for(const s of[-1,1])l.push(bloco(20,84,50,s*122,-150,10,C3Z2),bloco(5,76,54,s*134,-150,10,s<0?C3A:C3M,{e:.2+.7*a}),...[0,1,2].map(i=>poe([torno(4,3,1.4,-96,0,0,0,C3Z)],s*(56+i*26),-66+i*6,10,1,0,0,s*-(.2+i*.22)+Math.sin((o.t||0)*2+i)*.06)).flat());return l}
/* gav 0..1: as gavetas dos olhos abrem */
function c3Arquivo(o={}){const a=o.olho??1,g=o.gav??1,l=[bloco(270,250,90,0,-155,10,C3Z),bloco(286,14,104,0,-286,10,C3M,{e:.2+.6*a}),bloco(276,8,96,0,-272,10,'#4b546f'),bloco(6,244,96,-138,-155,8,C3A,{e:.2+.6*a}),bloco(6,244,96,138,-155,8,C3A,{e:.2+.6*a}),bloco(30,34,40,-104,-15,10,C3Z2),bloco(30,34,40,104,-15,10,C3Z2)];
  for(const s of[-1,1]){const x=s*64,z=-38-g*26;l.push(bloco(116,66,g*40+8,x,-232,-36-g*12,'#4b546f'),bloco(92,38,6,x,-236,z-2,C3OU),bloco(80,26,6,x,-236,z-6,'#0c0f1a'),...(g>.4?[...c3Disco(12,3,x,-236,z-9,C3M,{e:.3+.9*a},9),bloco(5,20,4,x,-236,z-14,'#05070f')]:[]),bloco(36,7,8,x,-208,z-4,'#dfe8f0'))}
  l.push(bloco(220,48,10,0,-168,-40,'#0c0f1a'));for(let i=0;i<13;i++){const x=-96+i*16;l.push(c3Face([[x-7,-190],[x+7,-190],[x,-174+(o.morde||0)*8]],-47,'#eef2f6',{e:.5+.3*a}),c3Face([[x+1,-146],[x+15,-146],[x+8,-162-(o.morde||0)*8]],-47,'#eef2f6',{e:.45+.3*a}))}
  l.push(bloco(224,16,14,0,-138,-42,'#4b546f'),bloco(76,14,8,0,-138,-50,C3OU));for(const x of[-82,0,82])l.push(bloco(74,62,10,x,-84,-38,'#4b546f'),bloco(34,14,6,x,-94,-44,'#dfd6bc'),bloco(28,7,8,x,-72,-46,'#dfe8f0'));
  l.push(torno(8,46,20,26,0,-318,-10,'#2f8a5a',{e:.35+.4*a}),bloco(8,30,8,0,-306,0,C3OU));for(const s of[-1,1])for(let i=0;i<4;i++)l.push(bloco(70-(i%2)*8,11,52,s*108+(i%2)*5,-299-i*12,8,['#8a7a52','#c9bb9c','#6a5f48','#a89a72'][i]));
  l.push(...poe([bloco(20,86,20,0,0,0,C3Z2)],-164,-190,-6,1,0,0,.7),bloco(74,58,10,-196,-150,-36,'#b89a5c'),bloco(52,20,4,-196,-148,-43,'#e4d6b8'),...poe([bloco(20,86,20,0,0,0,C3Z2)],166,-196,-6,1,0,0,-.7-(o.bate||0)*.5),...poe([torno(6,14,14,34,0,0,0,'#c98a4a'),bloco(62,24,26,0,8,0,'#7a4a26')],198,-206+(o.bate||0)*60,-34,1));return l}

/* ---------- onde cada guardião espera ---------- */
/* do lado de fora: o trigal, o muro e o portão */
const c3Muro=()=>c3Uma('muro',()=>{const l=[];for(const s of[-1,1]){l.push(bloco(120,560,150,s*250,-280,1150,'#6e4730'),torno(4,104,6,150,s*250,-560,1150,'#8a3a26'));for(let i=0;i<6;i++)l.push(bloco(180,330,90,s*(395+i*180),-165,1160,i%2?'#5e4030':'#6b4a36'),bloco(60,44,90,s*(350+i*180),-352,1160,'#7a5640'),bloco(60,44,90,s*(440+i*180),-352,1160,'#7a5640'))}
  l.push(bloco(400,90,110,0,-505,1150,'#5e4030'));for(let i=-3;i<=3;i++)l.push(bloco(14,470,14,i*54,-235,1150,'#8a5a34'));for(let i=0;i<4;i++)l.push(bloco(390,14,18,0,-70-i*120,1140,'#8a5a34'));return l});
function c3BragCena(t,f){
  if(f==='lugar'||f==='cartao'){const c=f==='cartao',k=c3Cam(c?[[0,-110,-200,370,-.02,.12],[5,-60,-205,330,-.02,.06]]:[[0,-60,-90,-250,.0,.02],[6.5,0,-150,330,-.04,0]],t,{fc:'#1d1512'}),a=c?1:0,g=c?Ez.back(clamp((t-.5)/.7,0,1)):0;
    c3('brag'+f,'#1d1512',()=>{c3Ceu(k,{a:'#1a1114',b:'#4a2418',c:'#a8552c',ly:150,lx:c?-280:190,trigo:1});const luz=[[0,-300,760,620,c?1.1:.42],[-500,-700,200,1200,.32]];if(c)luz.push([0,-140,860,260,.9]);
      entalha(ctx,lnCampo().chao,[],k,[],.17);entalha(ctx,[],[...c3Muro(),...poe(c3Brag({olho:a,prego:g}),0,0,960,1.25)],k,luz,.13);
      if(c){c3Brilho([0,-170,890],k,150,C.orange,.5);for(const s of[-1,1])c3Brilho([s*17,-310,900],k,26,C.yellow,.7)}
      lnTrigo(k,t,Math.sin(t*1.3)*6,[[0,700,420,.55]],-1e9,900);c3Borda(.78)});return}
  if(f==='gesto'){const a=seg(t,1.1,1.2),k=c3Cam([[0,0,-250,430,-.06,0],[1.4,0,-280,470,-.06,0],[6,0,-200,540,-.1,0]],t,{fc:'#1d1512'}); // o rosto; as luzes se acendem; os braços empurram as folhas
    c3('braggesto','#1d1512',()=>{c3Ceu(k,{a:'#1a1114',b:'#3a1e18',c:'#7a3a22',lua:0,trigo:1});const e=Math.sin(t*1.1)*3;entalha(ctx,lnCampo().chao,[...c3Muro(),...poe(c3Brag({olho:a}),e,0,960,1.25,Math.sin(t*.7)*.05)],k,[[0,-260,700,420,.3+.7*a],[0,-170,850,200,a*.9]],.1);if(a){c3Brilho([e,-170,890],k,170,C.orange,.6*a);for(const s of[-1,1])c3Brilho([e+s*17,-310,900],k,30,C.yellow,.8*a)}c3Borda(.85)});return}
  /* a noite da trinca: quarenta e duas pessoas do lado de fora, e as folhas que se fecham */
  const fe=Ez.io(clamp((t-.9)/2.1,0,1)),ba=[3.7,4.25,4.8,5.6,6.1,6.6].reduce((s,b)=>s+(t>b&&t<b+.2?Math.sin((t-b)*55)*(1-(t-b)*5):0),0),k=c3Cam([[0,40,-230,-430,.05,-.03],[3,10,-215,-390,.04,0],[7,20,-205,-340,.03,0]],t,{fc:'#1d1512'});
  c3('bragfora','#1d1512',()=>{c3Ceu(k,{a:'#1a1016',b:'#4a1f1a',c:'#b5542c',lx:-90,ly:210,trigo:1});entalha(ctx,piso('#5a4030','#4e3829',150,14,-420,130,16),[],k,[[0,-160,560,420,.7*(1-fe*.7)],[0,-200,-60,320,.5]],.12);
    if(fe<1){const p=[];C3FORA.forEach((q,i)=>{const s=Math.sin(t*3+i)*.5;p.push(...poe(c3Gente(q.q,q.c,{br:i%3?[1.6+s*.3,1.6-s*.3]:[.4,.9]}),q.x,-Math.abs(Math.sin(t*5+i))*3,q.z-fe*40,q.q===3?.76:1.02,0));if(i%4===0)p.push(...c3Lant(q.x+22,-26,q.z-34-fe*40,.4))});entalha(ctx,[],p,k,[[0,-120,330,360,.9],[-200,-120,620,300,.6],[200,-120,620,300,.6]],.16)}
    const l=[];for(const s of[-1,1]){l.push(bloco(130,560,120,s*285,-280,210,'#6e4730'),bloco(700,560,80,s*690,-280,230,'#54382a'),...poe([bloco(214,430,24,s*-107,-215,0,'#7a4f30'),...[-90,-215,-340].map(y=>bloco(214,16,32,s*-107,y,-2,'#b8733a')),bloco(16,430,30,s*-8,-215,-2,'#b8733a'),bloco(16,430,30,s*-206,-215,-2,'#5e3c26')],s*216,0,178+ba*6,1,s*(1-fe)*1.5))}
    l.push(bloco(470,150,120,0,-505,210,'#5e4030'),bloco(30,170,30,-330,-85,60,'#5a4a3a'),...c3Lant(-330,-172,60,.9));if(fe>=1)l.push(bloco(330,24,26,0,-215+(1-Ez.out(clamp((t-3)/.25,0,1)))*-70,140,'#8a5a34'));
    l.push(...poe(c3Brag({olho:.6}),lerp(-235,-185,fe),0,50,.95,Math.PI+.5));entalha(ctx,[],l,k,[[-300,-190,-60,420,.9],[0,-160,420,300,.5*(1-fe)]],.12);c3Brilho([-330,-196,50],k,130,C.yellow,.5);c3Borda(.8)})}
const C3FORA=(()=>{const r=mb(42),v=[];for(let i=0;i<42;i++){const z=330+(i/7|0)*92+r()*40;v.push({x:-186+(i%7)*62+(r()-.5)*36,z,q:i%9===4?3:r()*3|0,c:['#2f5a52','#5a4a6a','#8a6a2c','#6b4a36','#a5473a','#3f6f7c','#7a3a26'][r()*7|0]})}return v})();

function c3OzCena(t,f){const S=palco(1),mem=f==='rei',a=f==='lugar'?0:f==='gesto'?seg(t,.9,.7):1,ry=f==='lugar'?lerp(2.5,.0,Ez.io(clamp((t-1.6)/3,0,1))):0,noite=mem?t:0;
  const k=c3Cam(f==='lugar'?[[0,0,-150,-260,-.02,0],[6.5,0,-200,120,-.03,0]]:f==='gesto'?[[0,0,-300,380,-.02,0],[.9,0,-300,380,-.02,0],[6,0,-330,190,.0,0]]:mem?[[0,-230,-180,90,.02,.3],[2.6,-200,-180,120,.02,.26],[7,-100,-240,90,.02,.06]]:[[0,150,-210,170,-.08,-.17],[5,90,-220,230,-.07,-.1]],t,{fc:'#101a1a',far:2300});
  c3('oz'+f,'#0e1515',()=>{const dia=mem&&t>2.6?.5+.5*Math.sin((t-2.6)*5.2):0;for(const p of S.l)if(p.tag!==undefined)p.e=f==='lugar'?.13:mem?.16+dia*.5:.2+.35*a*Math.max(.2,Math.sin(t*1.6-p.tag*.45));
    const l=[...S.l,...poe(c3Ozminda({abre:a*(t%4.4<.13&&f==='cartao'?.1:1),cego:mem?clamp((t-2.6)/4,0,1):1,t,lant:mem?0:1,luz:f==='lugar'?.35:1}),0,-10,900,1.42,ry)],luz=[[-200,-90,760,f==='lugar'?210:420,f==='lugar'?.55:1],[0,-420,560,520,f==='lugar'?.16:.75]];
    if(mem){const e=clamp(t/1.4,0,1),v=Ez.io(clamp((t-1.8)/1.6,0,1)),px=lerp(lerp(-420,-215,Ez.out(e)),-560,v);l.push(bloco(70,76,70,-150,-38,610,'#5d7f74'),...(t<1.7?poe(lanterna(),px+34,-62+Math.abs(Math.sin(t*6))*(e<1?-4:0),572,.8):poe(lanterna(),-150,-76,610,.95)));if(v<1)l.push(...poe(c3Gente(0,'#5c3a72',{coroa:1,br:t<1.7?[1.35,1.35]:[.2,.2]}),px,-Math.abs(Math.sin(t*6))*(e<1||v>0?4:0),596,1.35,v>0?Math.PI/2+.1:-Math.PI/2));luz[0]=[-150,-150,540,380,1.15]}
    entalha(ctx,S.ch,l,k,luz,.1);const L=mem?(t<1.7?null:[-150,-110,600]):[-227,-105,764];if(L&&ry<1)c3Brilho(L,k,150,C.yellow,f==='lugar'?.28:.6);if(a>0)c3Brilho([0,-300,800],k,190,mem?'#dfe4d8':C.cyan,.42*a);c3Borda(.8)})}

function c3ReiCena(t,f){if(f==='volta'){c3QuartoCena(t,'sai');return}const S=palco(2),a=f==='lugar'?0:f==='gesto'?seg(t,1,1.4):1,
  k=c3Cam(f==='lugar'?[[0,0,-820,-260,.42,0],[6.5,0,-330,250,.06,0]]:f==='gesto'?[[0,-60,-420,640,.02,.05],[6,30,-430,560,.03,-.03]]:[[0,-160,-300,470,-.07,.16],[5,-90,-310,530,-.06,.09]],t,{fc:'#19141f',far:2400});
  c3('rei'+f,'#141018',()=>{const l=[...S.l,...c3Uma('trono',()=>[bloco(330,60,260,0,-30,1240,'#5a4564'),bloco(290,420,40,0,-300,1340,'#5e3f2c'),bloco(60,180,190,-168,-120,1240,'#6b4a34'),bloco(60,180,190,168,-120,1240,'#6b4a34'),torno(4,40,5,120,-140,-510,1340,'#c9993f'),torno(4,40,5,120,140,-510,1340,'#c9993f'),torno(4,54,5,150,0,-510,1340,'#c9993f')])];
    l.push(...poe(c3Rei({olho:a}),0,-52,1190,1.22,Math.sin(t*.6)*.03,f==='lugar'?.12:0));
    for(let q=0;q<9;q++){const b=t*(.12+.3*a)+q/9*TAU,sobe=.35+.65*a;l.push(...poe(q%3===1?MES:CAD,Math.cos(b)*560,-40-(280+Math.sin(b*2+q)*110)*sobe,1180+Math.sin(b)*430,1.1,b,Math.sin(t*.5+q)*.3*sobe,Math.sin(t*.4+q*2)*.4*sobe))}
    if(a)for(let q=0;q<14;q++){const u=(t*.35+q/14)%1,b=q*2.4+t*.7;l.push(...poe([torno(4,9,0,20,0,0,0,'#b86ae0',{e:1.05}),torno(4,9,0,-20,0,0,0,'#b86ae0',{e:.8})],Math.cos(b)*(90+u*120),-90-u*420,1120+Math.sin(b)*120,(1-u)*a,t+q))}
    entalha(ctx,S.ch,l,k,[[0,-560,820,640,f==='lugar'?.62:.75],[0,-150,1000,330,a*1.1]],.12);if(a){c3Brilho([0,-128,1050],k,190,'#a984a6',.5*a);for(const s of[-1,1])c3Brilho([s*17,-343,1145],k,34,'#c98aff',.8*a)}c3Borda(.78)})}

/* GLITCH 2: três lugares do prédio, com a luz do sinal */
const c3Corredor=(id,fn)=>c3Uma(id,()=>{const l=[];for(const s of[-1,1])for(let i=0;i<6;i++){const z=20+i*220;l.push(bloco(20,430,218,s*330,-215,z,i%2?'#1c2238':'#20273f'),bloco(6,6,218,s*318,-10,z,s<0?C3A:C3M,{e:.55}));fn(l,s,i,z)}return l});
const c3PisoN=()=>c3Uma('pisoN',()=>piso('#141a2e','#101526',110,8,-330,120,15));
function c3NeonCena(t,q,f){const a=f==='lugar'?0:f==='gesto'?seg(t,.8,.8):1,fc='#070a14';let k,l,luz,bri=[];
  if(q==='porteiro'){k=c3Cam(f==='lugar'?[[0,-150,-200,-220,.04,.16],[6,-20,-210,60,.03,.02]]:f==='gesto'?[[0,0,-290,150,.02,0],[5,0,-300,230,.02,0]]:[[0,120,-250,60,-.03,-.2],[5,70,-250,120,-.03,-.12]],t,{fc,far:1900});
    const toca=f==='lugar'?(t%1.6<.8?1:0):f==='gesto'&&t<.8?1:0;l=[...c3Uma('portaria',()=>{const v=[bloco(760,470,20,0,-235,760,'#20273f'),bloco(20,470,900,-390,-235,320,'#1c2238'),bloco(20,470,900,390,-235,320,'#1c2238'),bloco(560,100,90,0,-50,470,'#3a2f2a'),bloco(590,12,110,0,-104,470,'#5a4636'),bloco(150,110,8,-250,-280,744,'#5a4636'),
        /* o rádio e a caneca */bloco(96,54,34,196,-138,462,'#6b3a2a'),bloco(40,30,4,178,-138,443,'#171c30'),torno(6,3,2,60,236,-164,462,'#8a95a0'),torno(8,12,12,22,-190,-110,452,'#dfe8f0'),bloco(740,6,6,0,-462,744,C3A,{e:.8})];for(let i=0;i<8;i++)v.push(bloco(5,26,4,-304+i%4*36,-300+(i/4|0)*46,736,'#c9993f'));return v}),...poe(c3Interfone({olho:Math.max(a,toca*.35),toca,t,mira:Math.sin(t*.9)}),0,-86,600,1.02)];
    luz=[[196,-190,380,230,.5],[0,-330,360,430,.35+a*.7],[0,-420,120,500,.3]];bri=a?[[[-43,-282,540],60,C3A,.6*a],[[43,-282,540],60,C3A,.6*a]]:[[[0,-240,560],150,C3A,.3*toca]]}
  else if(q==='olho'){k=c3Cam(f==='lugar'?[[0,0,-170,-260,-.02,0],[6,0,-185,180,-.05,0]]:f==='gesto'?[[0,0,-290,360,-.03,0],[5,0,-300,470,-.02,0]]:[[0,-130,-240,310,-.07,.17],[5,-80,-250,350,-.07,.1]],t,{fc,far:1900});
    l=[...c3Corredor('corredor',(v,s,i,z)=>{v.push(bloco(8,270,104,s*316,-135,z,'#5a3a2c'),bloco(10,282,8,s*315,-141,z-56,'#7a5a3a'),bloco(10,282,8,s*315,-141,z+56,'#7a5a3a'),...poe([torno(6,6,6,5,0,0,0,'#c9993f')],s*310,-130,z-38,1),...poe([torno(8,7,7,4,0,0,0,'#dfe8f0',{e:.6})],s*309,-196,z,1,0,0,Math.PI/2))}),bloco(700,440,20,0,-220,1260,'#1c2238'),bloco(640,8,1300,0,-432,600,'#161b2e')];
    for(let i=0;i<4;i++)l.push(bloco(130,8,22,0,-424,120+i*300,'#dfe8f0',{e:Math.sin(t*13+i*7)>-.86?.9:.1}));l.push(...poe(c3Camera({olho:Math.max(.25,a),rec:t%1<.55,foca:f==='gesto'?seg(t,1.8,.5):.2,t}),0,-120,900,1.05,f==='lugar'?Math.sin(t*.8)*.95:f==='gesto'?lerp(.8,0,Ez.io(clamp(t/1,0,1))):0));
    luz=[[0,-390,420,380,.6],[0,-300,650,420,.35+.6*a]];bri=a?[[[0,-278,800],170,C3A,.5*a]]:[]}
  else{k=c3Cam(f==='lugar'?[[0,0,-210,-260,.0,0],[6,0,-220,170,-.02,0]]:f==='gesto'?[[0,0,-260,300,.0,0],[5,0,-270,390,.0,0]]:[[0,140,-230,250,-.05,-.18],[5,90,-240,300,-.05,-.1]],t,{fc,far:1900});
    l=[...c3Corredor('registros',(v,s,i,z)=>{for(let b=0;b<4;b++){v.push(bloco(70,8,200,s*285,-60-b*96,z,'#4b546f'));for(let c=0;c<5;c++)v.push(bloco(56,58+((i*7+b*3+c)%3)*8,24,s*282,-98-b*96,z-76+c*36,['#8a7a52','#6a5f48','#a89a72','#5a5a6a'][(i+b+c*3)%4]))}}),bloco(700,440,20,0,-220,1260,'#1c2238')];
    const bate=f==='cartao'?(t<.8?1-Ez.in(clamp((t-.45)/.2,0,1))*2:-1+Ez.io(clamp((t-1)/1,0,1))):0;for(let i=0;i<10;i++){const u=(t*.14+i*.37)%1;l.push(...poe([bloco(34,2,46,0,0,0,'#dfd6bc')],Math.sin(i*2.3)*210,-420+u*420,420+(i*83)%420,1,t+i,t*.9+i,.4))}
    l.push(...poe(c3Arquivo({olho:a,gav:f==='lugar'?0:a,morde:Math.abs(Math.sin(t*3))*a,bate}),0,-4,860,1.16));luz=[[0,-420,640,420,.5],[0,-250,560,430,.3+.75*a]];bri=a?[-1,1].map(s=>[[s*74,-278,780],70,C3M,.6*a]):[[[0,-370,820],130,'#3fae78',.3]]}
  c3('n'+q+f,fc,()=>{entalha(ctx,c3PisoN(),l,k,luz,.17);for(const b of bri)c3Brilho(b[0],k,b[1],b[2],b[3]);c3Borda(.75)});
  if(!CFG.red&&f!=='cartao'&&t%2.3<.09){ctx.fillStyle='rgba(39,232,255,.07)';for(let i=0;i<4;i++)faixa(90+((i*137+t*900)%460),7)}}

/* ---------- planos curtos: mostram o que antes era dito ---------- */
/* a chave do portão: entra pelo lado de dentro, gira, e o portão se abre para o trigal */
function c3Chave(t){const p=Ez.io(clamp((t-.3)/1.3,0,1)),g=Ez.io(clamp((t-1.8)/.6,0,1)),tr=Ez.io(clamp((t-2.5)/.6,0,1)),ab=Ez.io(clamp((t-3.3)/2,0,1)),k=c3Cam([[0,34,-222,-60,.02,-.1],[1.6,20,-214,-20,.02,-.04],[3.1,10,-215,-60,.02,0],[5.6,0,-200,-190,.03,0]],t,{fc:'#1a1416'});
  c3('chave','#151013',()=>{c3Ceu(k,{lx:60,ly:190,b:'#2a2a44',c:'#6a5a68',trigo:1});if(ab>0){entalha(ctx,lnCampo().chao,[],k,[],.2);lnTrigo(k,t,Math.sin(t*1.3)*7,[[0,620,460,.8*ab]],430,1500)}
    entalha(ctx,piso('#5a4030','#4e3829',130,12,-300,110,6),[],k,[[60,-200,60,330,.8]],.13);
    const l=[bloco(470,150,120,0,-505,250,'#5e4030')];for(const s of[-1,1])l.push(bloco(130,560,130,s*285,-280,250,'#6e4730'),bloco(700,560,80,s*690,-280,270,'#54382a'),...poe([bloco(214,430,24,s*-107,-215,0,'#7a4f30'),...[-90,-340].map(y=>bloco(214,16,32,s*-107,y,-2,'#b8733a')),bloco(16,430,30,s*-8,-215,-2,'#b8733a'),bloco(16,430,30,s*-206,-215,-2,'#5e3c26'),...(s<0?[bloco(56,84,12,190,-215,-18,'#8a7040'),...c3Disco(9,3,190,-215,-24,'#0c0808',undefined,8),...poe(poe(c3ChaveP(),0,0,0,1,g*1.57),190,-215,-34-(1-p)*120,.34,0,Math.PI/2)]:[])],s*216,0,214,1,s*-ab*1.25));
    if(tr<1)for(const s of[-1,1])l.push(bloco(26,60,34,s*130,-300-tr*0,196,'#5e3c26'));l.push(bloco(330,22,20,0,-300-tr*130,186,'#8a5a34'));
    entalha(ctx,[],l,k,[[70,-280,0,330,1.05],[0,-200,520,330,ab*.9]],.12);c3Brilho([-26,-215,100],k,90,C.yellow,.35*(1-ab));if(ab)c3Brilho([0,-190,520],k,330,'#b8c4e0',.22*ab);c3Borda(.78)})}
const c3ChaveP=()=>c3Uma('chaveP',()=>REL3[0]());
/* a caixa do rei: sete dentes tocam; o último está quebrado */
const C3PASSO=.42;
function c3Caixa(t){const n=(t-.8)/C3PASSO,k=c3Cam([[0,-70,-165,-200,.54,.16],[4,50,-155,-180,.54,-.02],[5.4,80,-130,-140,.56,0]],t,{fc:'#19141f',near:20,f:700});
  c3('caixa','#141018',()=>{const g=Math.min(n,7.2)*.5,l=[bloco(340,26,190,0,26,20,'#5e4668'),bloco(16,46,190,-162,-6,20,'#6f5479'),bloco(16,46,190,162,-6,20,'#6f5479'),bloco(340,46,14,0,-6,112,'#6f5479'),...poe([torno(14,34,34,290,0,145,0,'#c9993f')],0,-14,50,1,0,g,Math.PI/2)];
    for(let i=0;i<8;i++){const x=-119+i*34,q=n-i,on=i<7&&q>0&&q<1.3,v=on?Math.sin(t*90)*(1.3-q)*3:0;l.push(bloco(24,6,i<7?70:22,x,-22+v,i<7?-22:-46,on?'#ffe08a':'#d9ceb4',on?{e:1.2}:undefined));const b=(i-n)*.5;if(i<8)l.push(...poe([bloco(8,14,8,0,-39,0,on?'#ffe08a':BONE,on?{e:1.1}:undefined)],x,-14,50,1,0,clamp(b,-3,3)-.95))}
    l.push(bloco(290,10,24,0,-14,-66,'#8a7040'));entalha(ctx,[],l,k,[[-60,-190,-90,330,1.15],[160,-120,-60,160,n>7?.8:.2]],.16);c3Borda(.8);const i=Math.floor(n);if(i>=0&&i<7)c3Brilho([-119+i*34,-26,-10],k,46,C.yellow,.6);if(n>7.2)c3Brilho([119,-26,-30],k,40,C.pink,.35+.15*Math.sin(t*3))})}
/* a última porta da escada: mãos pequenas de um lado, a tranca do outro */
function c3Tranca(t){const a=Math.PI*.93*Ez.io(clamp((t-1.7)/2.6,0,1)),R=430-90*Math.sin(clamp(t/5.5,0,1)*Math.PI*.5),k=olho({x:Math.sin(a)*R,y:-150,z:-Math.cos(a)*R,ry:-a,rx:.02,h:.5,near:40,far:1700,fc:'#17131a'});
  c3('tranca','#121015',()=>{const l=[];for(const s of[-1,1])l.push(bloco(70,330,56,s*130,-165,0,'#5a4a64'),torno(6,16,12,250,s*250,0,s*60,'#3f3348'),...c3Lant(s*250,-250,s*60,.7));l.push(bloco(330,60,56,0,-330,0,'#6b5474'),bloco(186,300,18,0,-150,0,'#7a5236'),...[-60,-240].map(y=>bloco(186,14,24,0,y,0,'#a07a50')),torno(6,8,8,10,66,-138,-16,C3OU),bloco(10,10,16,66,-143,-12,C3OU));
    /* do lado de fora, as mãos na altura da maçaneta */
    if(k.z<10)for(const[x,y,r]of[[20,-128,.2],[44,-104,-.25],[-6,-98,.05],[34,-150,.4]])l.push(...poe([c3Face([[-6,-5],[6,-5],[5,7],[-5,7]],0,'#d9c9a4',{e:.62}),...[-5,-1.6,1.8,5].map((q,i)=>c3Face([[q-1.4,-6],[q+1.4,-6],[q+1.4,-14-(i%3)],[q-1.4,-14-(i%3)]],0,'#d9c9a4',{e:.62})),c3Face([[6,0],[12,-4],[12,-1],[6,4]],0,'#d9c9a4',{e:.62})],x,y,-10.5,1,0,0,r));
    /* do lado de dentro, a tranca passada */
    if(k.z>-10)l.push(bloco(250,26,18,0,-150,28,'#5a3a24'),bloco(20,56,34,-72,-150,24,'#8a8f94'),bloco(20,56,34,72,-150,24,'#8a8f94'),bloco(30,44,12,30,-96,16,'#8a8f94'));
    entalha(ctx,piso('#3d3146','#352a3d',90,14,-620,90,14),l,k,[[k.x*.5,-230,k.z*.55,320,1.1],[-250,-230,-60,240,.5],[250,-230,60,240,.5]],.13);for(const s of[-1,1])c3Brilho([s*250,-270,s*60],k,90,C.yellow,.35);c3Borda(.8)})}

/* ---------- as artes ---------- */
const c3Toca=(n,v=.1)=>A.tone(392*Math.pow(2,NOTAS[n]/12),.6,'triangle',v),c3Bate=()=>{A.nz(.09,.16,0,0,0,500);A.tone(96,.16,'sine',.24,0,.6)},c3Fecha=()=>{A.boom();G.shake=8},c3Olha=()=>{A.nz(.5,.09,0,0,0,700);A.tone(82,.9,'sine',.16,0,1.5)},c3Carta=()=>{A.stamp();G.shake=10};
const c3Art=(n,fn,ev)=>{ART[n]=Object.assign(fn,{d3:true,ev:ev||[]})};
c3Art('lumen',t=>{const S=c3Rua(true),k=c3Cam([[0,20,-165,-330,.0,.03],[9,-8,-175,-250,0,0]],t,{fc:'#201820'});
  c3('rua1','#1a141c',()=>{c3Ceu(k,{lx:210,ly:220,b:'#2a2233',c:'#6a3d28'});const l=[...S.l];C3POVO.forEach(([x,z,q,c,ry],i)=>{const s=Math.sin(t*1.6+i*2);l.push(...poe(c3Gente(q,c,{br:[.3+s*.2,i%2?1.3:.3]}),x,0,z,q===3?.78:1.02,ry+s*.1));if(i%2)l.push(...c3Lant(x+Math.sin(ry)*-18+(i>2?-14:14),-30,z-30,.36))});
    /* a lanterna de perto: o nome gravado */l.push(...poe(lanterna(),-150,-132,40,.95,.2),bloco(3,210,3,-150,-320,40,'#5a4a3a'),...poe([bloco(92,24,5,0,0,0,'#8a5a34')],-150,-112,4,1,.2));
    entalha(ctx,S.ch,l,k,[[-150,-160,0,220,.85],[0,-190,330,380,.95],[0,-190,900,520,.9]],.16);c3Letra('TRIGÚRCIA',[-150,-112,0],k,15,'#f7e2a8',-.2);c3Brilho([-150,-158,20],k,100,C.yellow,.5);for(let i=0;i<8;i++)if(i%2===0)for(const s of[-1,1])c3Brilho([s*112,-98,130+i*215],k,90,C.orange,.4);c3Borda(.7)})});
c3Art('glitch',t=>c3QuartoCena(t,'canto'),[...NOTAS.map((_,i)=>[.35+i*.42,()=>c3Toca(i)]),...C3BAT.map(b=>[b,c3Bate]),[5,()=>{A.crack();G.shake=9}]]);
c3Art('hollow',t=>{const S=c3Rua(false),a=-.3+t*.06,R=330,k=olho({x:Math.sin(a)*-R,y:-150,z:240-Math.cos(a)*R,ry:a,rx:.08,h:.5,near:40,far:2600,fc:'#241812'});
  c3('rua2','#1d1410',()=>{c3Ceu(k,{a:'#1a1012',b:'#4a2418',c:'#9a4a26',lua:0});const l=[...S.l,...poe(c3Vassoura(t),0,0,240,1.25,.25)];C3POVO.forEach(([x,z,q,c,ry],i)=>{const v=Math.floor(t*1.2+i*.3)%2?.12:0;l.push(...poe(c3Gente(q,mixH(c,'#4a3a34',.45),{br:[.3,i%2?1.3+v:.5+v],olho:'#e08a3a'}),x*1.25,0,z+(i<2?60:0),q===3?.78:1.02,ry))});
    entalha(ctx,S.ch,l,k,[[60,-200,120,330,.95],[-200,-320,700,700,.35]],.13);
    /* a calçada gasta e a poeira que sobe sempre no mesmo lugar */for(let i=0;i<7;i++){const u=(t*.8+i/7)%1;c3Brilho([Math.sin(t*2.6)*22+(i-3)*9,-6-u*34,196],k,13*(1-u),'#c9a06a',.35)}c3Borda(.78)});motesUp(t,C.orange,.3,16)},Array.from({length:7},(_,i)=>[.5+i*1.21,()=>A.nz(.3,.035,1800)]));
c3Art('gate',c3Selos,C3SELO.map(([z])=>[c3Tempo(z-290),c3Fecha]));
c3Art('eco',c3Queda,[[C3CAI,()=>{A.nz(.45,.18,3200);A.tone(72,.6,'sine',.2,0,.5);if(A.ctx)[2093,2794,3322,2489].forEach((f,i)=>A.tone(f,.45,'sine',.045,A.ctx.currentTime+i*.035,.86))}],[C3CAI+2,()=>{A.tone(392,1.6,'triangle',.11);A.tone(196,1.8,'sine',.05)}]]);
c3Art('gBrag',(t,p)=>c3BragCena(t,p.f));c3Art('gOz',(t,p)=>c3OzCena(t,p.f));c3Art('gRei',(t,p)=>c3ReiCena(t,p.f));c3Art('gNeon',(t,p)=>c3NeonCena(t,p.q,p.f));
c3Art('pChave',c3Chave,[[1.55,()=>A.nz(.08,.12,2600)],[1.95,()=>{A.nz(.12,.16,1500);A.tone(170,.2,'square',.04)}],[2.6,()=>A.nz(.3,.09,0,0,0,900)],[3.35,()=>{A.nz(1.6,.1,0,0,0,420);A.tone(74,1.3,'sine',.12,0,1.3)}]]);
c3Art('pVela',t=>c3QuartoCena(t,'vela'));
c3Art('pCaixa',c3Caixa,NOTAS.map((_,i)=>[.8+i*C3PASSO,()=>c3Toca(i,.12)]).concat([[.8+7*C3PASSO,()=>A.nz(.05,.05,900)]]));
c3Art('pTranca',c3Tranca,[[.5,c3Bate],[.95,c3Bate],[4.3,()=>{A.nz(.12,.12,1500);A.tone(120,.3,'sine',.14)}]]);

/* um plano curto no meio de outra cena: pausa o que estava, mostra e volta. Um clique pula */
function c3Plano(art,text,dur,cb){const s=G.scene;if(C3.sem){cb();return}playCut([{art,text,dur,hold:.9}],()=>{G.scene=s;clearIn();cb()});CUT.pula=true}

/* ---------- a apresentação dos guardiões ----------
   Sempre o mesmo desenho: o lugar, quem é, (no GLITCH 1) o que aconteceu, e o nome. O texto é o que já existia nas falas e nos relatórios */
const c3Som=(f,q)=>f==='gesto'?[[.9,c3Olha]]:f==='cartao'?[[.45,c3Carta]]:f==='lugar'&&q==='porteiro'?[0,1.6,3.2,4.8].map(s=>[s+.1,()=>{A.tone(620,.7,'square',.025);A.tone(780,.7,'square',.02)}]):f==='fora'?[[2.9,c3Fecha],...[3.7,4.25,4.8,5.6,6.1,6.6].map(b=>[b,c3Bate])]:f==='volta'?[[3.8,c3Fecha]]:[];
const c3Quadro=(art,p,text,o={})=>({art,p,text,hold:1.5,dur:4.6,ev:c3Som(p.f,p.q),...o});
const C3G={
  b0:()=>{const b=mkOrd();return[c3Quadro('gBrag',{f:'lugar'},b.intro[0].t),c3Quadro('gBrag',{f:'gesto'},b.intro[1].t),c3Quadro('gBrag',{f:'fora'},b.intro[4].t,{dur:7,acc:b.col}),c3Cartao('gBrag',{f:'cartao'},b.name,b.sub,b.col)]},
  b1:()=>{const b=mkAlva();return[c3Quadro('gOz',{f:'lugar'},b.intro[0].t),c3Quadro('gOz',{f:'gesto'},b.intro[1].t),c3Quadro('gOz',{f:'rei'},b.intro[3].t,{dur:7,acc:b.col}),c3Cartao('gOz',{f:'cartao'},b.name,b.sub,b.col)]},
  b2:()=>{const b=mkRei();return[c3Quadro('gRei',{f:'lugar'},b.intro[0].t),c3Quadro('gRei',{f:'gesto'},b.intro[1].t),c3Quadro('gRei',{f:'volta'},b.intro[4].t,{dur:7,acc:b.col}),c3Cartao('gRei',{f:'cartao'},b.name,b.sub,b.col)]},
  'g2-porteiro':()=>c3G2('porteiro','Três sistemas do prédio guardaram o resto.','Quem não abriu.',0),
  'g2-olho':()=>c3G2('olho','Registro seguinte: câmera do corredor, 6º piso.','Quem viu e se calou.',0),
  'g2-arquivo':()=>c3G2('arquivo','Registro seguinte: o arquivo do caso.','Quem arquivou o caso.',1)};
function c3Cartao(art,p,nome,sub,cor){return c3Quadro(art,p,sub,{title:nome,tcol:cor,ty:440,ts:66,dur:3.6,hold:2})}
function c3G2(q,a,b,c){const g=G2CH[q],cor=N2.cor[c];return[c3Quadro('gNeon',{q,f:'lugar'},a,{acc:cor}),c3Quadro('gNeon',{q,f:'gesto'},b,{acc:cor,dur:4}),c3Cartao('gNeon',{q,f:'cartao'},g.nome,g.sub,cor)]}
/* devolve true se a apresentação começou; volta() continua de onde o jogo estava */
function c3Chefe(id,volta){if(C3.sem||!C3G[id]||(SAGA.marca.chefes||{})[id])return false;
  playCut(C3G[id](),()=>{(SAGA.marca.chefes=SAGA.marca.chefes||{})[id]=1;saveSaga();C3.inteira=CUT.inteira?id:null;clearIn();volta()});CUT.pula=true;return true}
ouvir('zerou',()=>{C3.inteira=null});ouvir('titulo',()=>{C3.inteira=null});
