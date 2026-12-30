'use strict';
/* GLITCH — a abertura: uma mão joga a lanterna, ela gira sobre o trigal, quebra, o fogo quase apaga e os cacos viram a chama
   com que se joga. A câmera sobe e a mesma chama talha o nome na tela inicial (js/abertura.js). Nunca se vê quem jogou.
   Tudo sai do relógio LN.t: nada guarda estado, pular em qualquer instante é seguro */
const LN={t:0,porta:false,ev:{},vento:null,brasa:0};
/* os instantes: soltar, bater, quase apagar, juntar, abrir os olhos, subir, fim */
const LNT={solta:2.6,bate:7.4,fogo:8.2,quase:10.4,junta:11.9,olhos:13.9,sobe:14.7,fim:16.8};
const LN_MAO=[-140,-214,70],LN_CHAO=[30,-6,470]; // de onde a lanterna sai e onde quebra
const lnMarca=()=>SAGA.marca.abertura||(SAGA.marca.abertura={});
/* primeira vez que o jogo abre: passa a cena. Devolve true se passou */
function lnNoInicio(){if(lnMarca().vista)return false;irCena('lanterna');return true}

/* ---------- o trigal: cada pé é desenhado à mão (haste, espiga e arestas), já projetado, e acende perto da luz ---------- */
let LNC=null;
function lnCampo(){if(LNC)return LNC;const r=mb(1998),pes=[],chao=piso('#2c211d','#271e1b',150,16,-300,130,17);for(const c of chao)c.e=.3;
  for(let i=0;i<620;i++){let x=(r()-.5)*1700,z=-90+r()*1500;if(Math.hypot(x-LN_CHAO[0],(z-LN_CHAO[2])*1.3)<80)x+=x<LN_CHAO[0]?-120:120;pes.push({x,z,h:34+r()*50,f:r()*6,l:(r()-.5)*14})}
  return LNC={pes:pes.sort((a,b)=>b.z-a.z),chao}}
const LN_PALHA=['#3b2d1e','#5a431f','#7f5d28','#a87c31','#d3a443','#f4cd68'];
/* desenha os pés com z entre z0 e z1. luz: [x,z,alcance,força] */
function lnTrigo(k,t,vento,luz,z0,z1){ctx.lineCap='round';ctx.lineJoin='round';
  for(const p of lnCampo().pes){if(p.z<z0||p.z>=z1)continue;const dx=Math.sin(t*2.2+p.f+p.x*.01)*3+vento*p.h/80+p.l,a=tela([p.x,0,p.z],k);if(a.z<k.near+20||a.x<-VX-60||a.x>W+VX+60)continue;
    const b=tela([p.x+dx,-p.h,p.z],k),m=tela([p.x+dx*.25,-p.h*.55,p.z],k);if(b.y>H+VY+40||a.y<-VY-40)continue;
    let v=.22;for(const l of luz)v+=l[3]/(1+((p.x-l[0])**2+(p.z-l[1])**2)/(l[2]*l[2]));v*=1-clamp((a.z-600)/1500,0,.55);
    const c=LN_PALHA[clamp(v*4.2|0,0,5)],q=b.k;ctx.strokeStyle=c;ctx.lineWidth=Math.max(.7,1.7*q);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(m.x,m.y,b.x,b.y);ctx.stroke();
    const ux=b.x-m.x,uy=b.y-m.y,n=Math.hypot(ux,uy)||1,ex=ux/n,ey=uy/n,L=17*q,G_=3.6*q; // a espiga
    ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.quadraticCurveTo(b.x+ex*L*.5-ey*G_*1.6,b.y+ey*L*.5+ex*G_*1.6,b.x+ex*L,b.y+ey*L);ctx.quadraticCurveTo(b.x+ex*L*.5+ey*G_*1.6,b.y+ey*L*.5-ex*G_*1.6,b.x,b.y);ctx.fill();
    if(a.z<900){ctx.lineWidth=Math.max(.5,.7*q);ctx.beginPath();for(const s of[-1,0,1]){const bx=b.x+ex*L*.7,by=b.y+ey*L*.7;ctx.moveTo(bx,by);ctx.lineTo(bx+(ex-ey*s*.5)*L*.9,by+(ey+ex*s*.5)*L*.9)}ctx.stroke()}}}
/* uma língua de fogo, torta e viva */
function lnLingua(x,y,r,t,cor){const a=Math.sin(t*11)*r*.45,b=Math.sin(t*17+2)*r*.3;ctx.fillStyle=cor;ctx.beginPath();ctx.moveTo(x-r*.8,y);ctx.quadraticCurveTo(x-r*.95,y-r*1.2,x-r*.3+b,y-r*1.6);ctx.quadraticCurveTo(x-r*.1,y-r*1.9,x+a,y-r*3.3);ctx.quadraticCurveTo(x+r*.1,y-r*1.9,x+r*.45+b,y-r*1.9);ctx.quadraticCurveTo(x+r*1.1,y-r*1.1,x+r*.8,y);ctx.quadraticCurveTo(x,y+r*.45,x-r*.8,y);ctx.fill()}
/* o fogo: onde nasce e quando */
const LN_FOGOS=(()=>{const r=mb(214),f=[];for(let i=0;i<46;i++){const a=r()*TAU,d=18+r()*r()*330;f.push({x:LN_CHAO[0]+Math.cos(a)*d*1.25,z:LN_CHAO[2]+Math.sin(a)*d*.8,d,s:.55+r()*.7,f:r()*6})}return f.sort((a,b)=>b.z-a.z)})();
/* os cacos: direção, giro e cor */
const LN_CACOS=(()=>{const r=mb(6),v=[];for(let i=0;i<26;i++){const a=r()*TAU,h=60+r()*230;v.push({vx:Math.cos(a)*h,vz:Math.sin(a)*h*.7,vy:-(120+r()*400),giro:(r()-.5)*11,ry:r()*6,s:9+r()*17,c:i%4?['#f0c65a','#e8a23a','#f7e2a8'][i%3]:'#6b4a2e',fase:r()*6})}return v})();

/* posição da lanterna (e inclinação) no instante t */
function lnMaoEm(t){ // a mão entra, recua, arremessa e some
  const entra=Ez.out(clamp((t-.2)/1.2,0,1)),recua=Ez.io(clamp((t-1.45)/.75,0,1)),joga=Ez.in(clamp((t-2.2)/.4,0,1)),sai=Ez.io(clamp((t-2.75)/1.1,0,1));
  return{x:lerp(-520,-245,entra)-recua*75+joga*180-sai*360,y:-118+recua*42-joga*150+sai*150+Math.sin(t*2.1)*3*(1-joga),z:70,rz:recua*.42-joga*.95+sai*.5}}
function lnLanternaEm(t){
  if(t<LNT.solta){const m=lnMaoEm(t),c=Math.cos(m.rz),s=Math.sin(m.rz);return{x:m.x+105*c-18*s,y:m.y+105*s+18*c+62,z:m.z,rz:m.rz*.6+Math.sin(t*2.4)*.05,rx:0}}
  const a=lnLanternaEm(LNT.solta-.001),k=clamp((t-LNT.solta)/(LNT.bate-LNT.solta),0,1),u=t-LNT.solta;
  return{x:lerp(a.x,LN_CHAO[0],k),y:lerp(a.y,LN_CHAO[1],k)-1150*k*(1-k),z:lerp(a.z,LN_CHAO[2],k),rz:a.rz+u*2.3,rx:Math.sin(u*1.4)*.7}}
/* o tempo dos cacos: câmera lenta curta no impacto */
const lnCaco=t=>{const u=Math.max(0,t-LNT.bate);return u<1.25?u*.24:.3+(u-1.25)*.95};
function lnCacoEm(q,tp){const y=LN_CHAO[1]-10+q.vy*tp+520*tp*tp,chega=y>=-3,tc=chega?(-q.vy+Math.sqrt(q.vy*q.vy+2080*(-3-LN_CHAO[1]+10)))/1040:tp;
  return{x:LN_CHAO[0]+q.vx*tc,y:Math.min(-3,y),z:LN_CHAO[2]+q.vz*tc,a:chega?0:tp*q.giro}}

/* ---------- câmera ---------- */
function lnCam(t){const L=lnLanternaEm(Math.min(t,LNT.bate)),seg_=(a,d)=>Ez.io(clamp((t-a)/d,0,1));
  const base={x:0,y:-235,z:-430,rx:.04,ry:0},voo={x:L.x*.75,y:Math.min(-235,L.y-20),z:-430+Math.max(0,L.z-70)*.45,rx:.02,ry:0},perto={x:LN_CHAO[0],y:-235,z:LN_CHAO[2]-430,rx:.34,ry:0},junta={x:LN_CHAO[0],y:-150,z:LN_CHAO[2]-330,rx:.18,ry:0},alto={x:LN_CHAO[0],y:-520,z:LN_CHAO[2]-430,rx:-.42,ry:0};
  const mis=(a,b,k)=>{const o={};for(const n in a)o[n]=lerp(a[n],b[n],k);return o};
  let c=mis(base,voo,seg_(LNT.solta,1));c=mis(c,perto,seg_(LNT.bate-1.1,1.4));c=mis(c,junta,seg_(LNT.junta-.4,2));c=mis(c,alto,seg_(LNT.sobe,LNT.fim-LNT.sobe));
  const treme=CFG.red?0:Math.max(0,1-(t-LNT.bate)*3)*(t>LNT.bate?6:0);
  return olho({...c,x:c.x+Math.sin(t*70)*treme,y:c.y+Math.cos(t*83)*treme,h:.45,f:620,near:40,far:2600,fc:'#141019'})}

/* ---------- peças ---------- */
function lnMaoPecas(){const pele='#a8765a',l=[bloco(62,24,54,28,0,0,pele),bloco(22,40,58,-12,2,0,'#7a2a22'),bloco(180,38,52,-112,8,0,'#33263a')];
  for(let i=0;i<4;i++){const z=-20+i*13.5;l.push(bloco(40,13,11,76,-3,z,pele),...poe([bloco(13,28,11,0,12,0,mixH(pele,INK,.14))],96,-6,z,1,0,0,.25))}
  l.push(...poe([bloco(40,14,14,18,0,0,pele)],30,-12,-30,1,0,0,-.5));return l}
/* a lanterna, com alça, girando em volta do próprio meio */
function lnLanternaPecas(L){const alca=[bloco(5,26,5,-17,-86,0,'#8a6a3a'),bloco(5,26,5,17,-86,0,'#8a6a3a'),bloco(39,5,5,0,-100,0,'#c9993f')];
  return poe(poe(lanterna().concat(alca),0,40,0),L.x,L.y-40,L.z,1.18,.5,L.rx,L.rz)}

/* ---------- o céu (chapa presa ao horizonte) ---------- */
function lnCeu(k){const hy=H*k.h-Math.tan(k.rx)*k.f,d=hy-288,px=-k.x*.06;
  ctx.fillStyle='#141019';cheia();
  ctx.save();ctx.translate(px,d);
  const g=ctx.createLinearGradient(0,-420,0,300);g.addColorStop(0,'#100d17');g.addColorStop(.62,'#1c1626');g.addColorStop(1,'#4a2a24');ctx.fillStyle=g;ctx.fillRect(-VX-80,-700,W+2*VX+160,990);
  const r=mb(41);for(let i=0;i<110;i++){const x=r()*(W+400)-200,y=r()*740-460,a=.25+.6*r();ctx.globalAlpha=a*(.7+.3*Math.sin(LN.t*2+i));ctx.fillStyle=BONE;ctx.fillRect(x,y,1.6+r()*1.6,1.6+r()*1.6)}ctx.globalAlpha=1;
  ctx.fillStyle='#e4d6b8';ctx.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,q=46+((i*37)%5);ctx.lineTo(742+Math.cos(a)*q,86+Math.sin(a)*q)}ctx.fill();ctx.fillStyle='#1a1523';ctx.beginPath();ctx.arc(724,74,42,0,TAU);ctx.fill();
  // Candúrnia ao longe, atrás do muro: a lanterna cai do lado de fora
  plate('lncid',x=>{town(x,262,23,'#181219','#3a2a30','#c9883a',.16,.5);x.fillStyle='#120e13';x.fillRect(-VX-80,262,W+2*VX+160,44);for(let q=-VX-80;q<W+VX+80;q+=26)x.fillRect(q,252,15,12)},false);
  if(VX){ctx.fillStyle='#120e13';ctx.fillRect(-VX-80,262,VX+80,44);ctx.fillRect(W,262,VX+80,44)}
  ctx.fillStyle='#1c1412';ctx.fillRect(-VX-80,292,W+2*VX+160,600);ctx.restore()}

/* ---------- desenho ---------- */
function lnDesenha(){const t=LN.t,k=lnCam(t),campo_=lnCampo();
  lnCeu(k);
  const quase=Ez.io(clamp((t-LNT.quase)/.9,0,1)),arde=t<LNT.fogo?0:Ez.out(clamp((t-LNT.fogo)/1.7,0,1))*(1-quase*.95),junta=Ez.io(clamp((t-LNT.junta)/(LNT.olhos-LNT.junta),0,1)),
    L=lnLanternaEm(Math.min(t,LNT.bate)),inteira=t<LNT.bate;
  const luz=[[-700,-900,-100,1300,.5]],clarao=inteira?0:Math.max(0,1-(t-LNT.bate)/1.2);
  if(inteira)luz.push([L.x,L.y-45,L.z-50,330,1.35]);else luz.push([LN_CHAO[0],-90,LN_CHAO[2]-40,210+arde*420+junta*120,.55+clarao*1.1+arde*1.1+junta*.6+Math.sin(t*17)*.08*arde]);
  const vento=Math.sin(t*1.3)*5+Math.min(10,Math.max(0,t-LNT.solta)*3)*(t<LNT.quase?1:1+Math.max(0,1-Math.abs(t-LNT.quase-.5)*2)*3),l=[];
  entalha(ctx,campo_.chao,[],k,[],.14);
  // a poça de luz no chão
  const perto=inteira?clamp(1+L.y/320,0,1):1,px=inteira?L.x:LN_CHAO[0],pz=inteira?L.z:LN_CHAO[2],forca=inteira?perto*.8:.35+clarao*.5+arde*.7+junta*.3,
    q0=tela([px,0,pz],k),q1=tela([px+1,0,pz],k),R=(150+arde*330+junta*80)*(q1.x-q0.x);
  if(q0.z>k.near&&forca>.02){ctx.save();ctx.translate(q0.x,q0.y);ctx.scale(1,.42);dGlow(0,0,R*1.5,C.orange,clamp(forca*.6,0,.8));ctx.restore()}
  const lt=[[px,pz,inteira?170:170+arde*260,forca*1.1]],corte=inteira?Math.max(L.z,90):LN_CHAO[2];
  lnTrigo(k,t,vento,lt,corte,1e9);
  if(t<LNT.solta+1.5){const m=lnMaoEm(t);l.push(...poe(lnMaoPecas(),m.x,m.y,m.z,1,0,0,m.rz))}
  if(inteira)l.push(...lnLanternaPecas(L));
  else{const tp=lnCaco(t),alvo=[LN_CHAO[0],-62,LN_CHAO[2]];
    LN_CACOS.forEach((q,i)=>{if(junta>=.995)return;const c=lnCacoEm(q,tp),gira=junta*(1-junta)*150,x=lerp(c.x,alvo[0],junta)+Math.cos(q.fase+t*5)*gira,y=lerp(c.y,alvo[1],junta)-junta*(1-junta)*90,z=lerp(c.z,alvo[2],junta)+Math.sin(q.fase+t*5)*gira,s=q.s*(1-junta*.85),a=c.a+junta*q.giro;
      l.push(...poe([chapa([[-s,0,0],[s*.8,-s*.25,0],[s*.1,s*.7,0]],q.c,{e:i%4?.75+.45*(arde+junta):0})],x,y-2,z,1,q.ry+a,c.y>=-3&&!junta?-1.45:a*.6,a*.4))})}
  entalha(ctx,[],l,k,luz,.14);
  lnTrigo(k,t,vento,lt,-1e9,corte);
  if(inteira){const q=tela([L.x,L.y-32,L.z],k);dGlow(q.x,q.y,120*q.k,C.yellow,.5);dGlow(q.x,q.y,44*q.k,C.orange,.7)}
  else lnFogo(t,k,arde,quase,junta);
  drawMotes(C.yellow,.3+.3*arde,1,1.2,t);
  const g=ctx.createRadialGradient(W/2,H*.52,200+VX*.6,W/2,H*.52,640+VX);g.addColorStop(0,'rgba(10,8,9,0)');g.addColorStop(1,'rgba(10,8,9,.82)');ctx.fillStyle=g;cheia();
  if(!inteira)lnAlma(t,k,quase,junta);
  if(t<.9){ctx.fillStyle=`rgba(12,10,9,${1-t/.9})`;cheia()}}
/* o trigo pegando fogo: chamas em anel, que o vento quase apaga e depois puxa para o meio */
function lnFogo(t,k,arde,quase,junta){const alvo=tela([LN_CHAO[0],-62,LN_CHAO[2]],k),u=t-LNT.bate;
  if(u<.9){dGlow(alvo.x,alvo.y+30,90+u*360,C.yellow,(1-u/.9)*(CFG.red?.25:.7))}
  for(const f of LN_FOGOS){const nasce=Ez.out(clamp((t-LNT.bate-.35-f.d/190)/.6,0,1));if(!nasce)continue;
    const some=clamp(quase*1.7-(1-f.d/360),0,1),s=f.s*nasce*(1-some*(.75+.25*Math.min(1,junta*4)));if(s<.04&&!junta)continue;
    const q=tela([f.x,-4,f.z],k);let x=q.x,y=q.y,r=12*s*q.k*(1+Math.sin(t*13+f.f)*.12);
    if(junta){const e=Ez.in(clamp(junta*1.35-f.s*.25,0,1));x=lerp(x,alvo.x,e)+Math.sin(e*Math.PI)*Math.sin(f.f)*70;y=lerp(y,alvo.y,e)-Math.sin(e*Math.PI)*60;r=lerp(Math.max(r,2.5),3,e);if(e>=.99)continue}
    if(r<.8)continue;const tt=t+f.f,deita=quase*(1-junta)*r*1.4;dGlow(x,y-r,r*4.6,C.orange,.3);ctx.save();ctx.translate(x,y);ctx.transform(1,0,-deita/(r*3),1,0,0);lnLingua(0,0,r,tt,'#c2461f');lnLingua(r*.15,0,r*.72,tt*1.3+1,C.orange);lnLingua(-r*.05,0,r*.42,tt*1.7+3,C.yellow);ctx.restore()}}
/* a chama que fica: uma brasa, depois a chama de jogar, que abre os olhos */
function lnAlma(t,k,quase,junta){if(t<LNT.quase)return;const q=tela([LN_CHAO[0],-62,LN_CHAO[2]],k),brasa=tela([LN_CHAO[0],-8,LN_CHAO[2]],k);
  const sobe=Ez.io(clamp((t-LNT.sobe)/(LNT.fim-LNT.sobe),0,1)),x=lerp(lerp(brasa.x,q.x,junta),214,sobe),y=lerp(lerp(brasa.y,q.y,junta),205,sobe)-Math.sin(sobe*Math.PI)*40;
  if(sobe>0){ // o escuro da tela inicial se fecha em volta dela
    ctx.fillStyle=`rgba(23,21,22,${Ez.io(clamp(sobe*1.25-.2,0,1))})`;cheia();const R=lerp(900,211,Ez.out(sobe)),g=ctx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'rgba(10,8,7,0)');g.addColorStop(.45,`rgba(10,8,7,${.3*sobe})`);g.addColorStop(1,`rgba(10,8,7,${.985*sobe})`);ctx.fillStyle=g;cheia()}
  const pisca=1-Math.max(0,1-Math.abs(t-LNT.quase-1.15)*3)*.7,r=t<LNT.junta?(3.6+Math.sin(t*23)*1.2)*pisca:lerp(4,23,junta)*(1-sobe)+11*sobe;
  dGlow(x,y-6,lerp(40+junta*150,120,sobe),C.yellow,.35+junta*.35);
  const vira=Ez.io(clamp((t-LNT.junta-.9)/1.1,0,1));flame(x,y,r,lerpCol(C.yellow,C.cyan,vira),t,t<LNT.junta?quase*5*Math.sin(t*4):0);
  const abre=clamp((t-LNT.olhos)/.45,0,1);if(abre>0){ctx.save();ctx.translate(x,y+r*.12);ctx.scale(1,Ez.back(abre));ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(0,0,r*.66,0,TAU);ctx.fill();eyes(0,0,r*.15,0,t<LNT.olhos+.9?0:-Math.min(1,(t-LNT.olhos-.9)*3)*sobe);ctx.restore()}}

/* ---------- som ---------- */
function lnVento(vol,freq){const c=A.ctx;if(!c)return;if(!LN.vento){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=A.noise;s.loop=true;f.type='bandpass';f.Q.value=.8;g.gain.value=0;s.connect(f);f.connect(g);g.connect(A.sfx);s.start();LN.vento={s,f,g}}
  LN.vento.g.gain.setTargetAtTime(vol,c.currentTime,.12);LN.vento.f.frequency.setTargetAtTime(freq,c.currentTime,.15)}
function lnCala(){const v=LN.vento;if(!v||!A.ctx)return;v.g.gain.setTargetAtTime(0,A.ctx.currentTime,.08);try{v.s.stop(A.ctx.currentTime+.4)}catch(_){}LN.vento=null}
function lnSons(dt){const t=LN.t,um=(k,a,fn)=>{if(t>=a&&!LN.ev[k]){LN.ev[k]=1;fn()}},em=()=>A.ctx.currentTime;
  const voo=clamp((t-LNT.solta)/(LNT.bate-LNT.solta),0,1),sopro=Math.max(0,1-Math.abs(t-LNT.quase-.5)*1.4);
  lnVento(t>LNT.sobe?.02:t<LNT.bate?.05+voo*.1+Math.sin(t*3)*.012:.03+sopro*.2,t<LNT.bate?380+voo*700+Math.sin(t*7.5)*90*voo:420+sopro*500);
  um('joga',LNT.solta-.1,()=>A.nz(.55,.12,0,0,0,1100));
  um('bate',LNT.bate,()=>{A.nz(.5,.2,3200);A.tone(72,.7,'sine',.22,0,.5);if(A.ctx)[2093,2794,3322,4186,2489].forEach((f,i)=>A.tone(f,.5-i*.05,'sine',.05,em()+i*.035,.86))});
  um('tinir',LNT.bate+.55,()=>{if(A.ctx)[3136,2637,3951,2349].forEach((f,i)=>A.tone(f,.7,'sine',.025,em()+i*.2,.94))});
  um('pega',LNT.fogo,()=>A.nz(.8,.1,0,0,0,800));
  if(t>LNT.fogo&&t<LNT.quase+.4&&Math.random()<dt*22)A.nz(.035,.06,rnd(1400,4200));
  um('sopro',LNT.quase,()=>A.nz(1.3,.13,0,0,0,650));
  um('junta',LNT.junta,()=>{A.tone(130,1.9,'sine',.07,0,3);A.nz(1.2,.05,2500)});
  um('nota',LNT.olhos,()=>{A.tone(392,1.9,'triangle',.14);A.tone(784,1.3,'sine',.05);A.tone(196,2,'sine',.05)})}

/* ---------- a cena ---------- */
/* acaba: inteira, a mesma chama segue e talha o nome; pulada, cai direto na tela inicial */
function lnFim(inteira){lnCala();lnMarca().vista=true;saveSaga();toTitle.seen=true;toTitle();TR.scene=G.scene;TR.on=false;
  if(inteira){introStart(true);G.introT=1.2;IN.did={s:1,r:1};IN.col=C.cyan}}
CENAS.lanterna={pausa:false,
  go(){lnCala();LN.t=0;LN.ev={};LN.porta=!(A.ctx&&A.ctx.state==='running');Music.play(null)},
  update(dt){const quer=In.click||In.key||In.skip;In.click=In.key=In.skip=false;
    if(LN.porta){LN.pt=(LN.pt||0)+dt;if(quer){A.init();LN.porta=false}return} // o navegador só solta o som depois de um toque: ele é o começo
    if(quer&&LN.t>.35){lnFim(false);return}
    LN.t+=dt;lnSons(dt);if(LN.t>=LNT.fim)lnFim(true)},
  draw(){lnDesenha();
    if(LN.porta){const p=.6+.4*Math.sin((LN.pt||0)*2.6);ctx.fillStyle='rgba(12,10,9,.55)';cheia();dGlow(W/2,H/2-30,90,C.yellow,.35+p*.25);flame(W/2,H/2-20,13,C.yellow,VT);
      TG((TOUCH?'toque':'clique')+' para ouvir a noite',W/2,H/2+44,30,BONE,'center')}
    else{const a=clamp((LN.t-.6)*2,0,1)*(1-clamp((LN.t-4)/1,0,1));if(a)T((TOUCH?'toque':'clique ou tecla')+' para pular',W-24,H-24,14,BONE,'right',a*.6)}}};
/* qualquer tecla pula (menos som e tela cheia) */
addEventListener('keydown',e=>{if(G.scene!=='lanterna'||e.ctrlKey||e.metaKey||e.altKey||/^(f|m|f\d+|tab|shift)$/i.test(e.key))return;In.key=true;e.preventDefault()});
