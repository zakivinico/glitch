'use strict';
/* GLITCH — motor: gráficos neon, entidades, jogador, diálogo, HUD */
let P,boss,eb=[],pb=[],lasers=[],haz=[],fx=[],floats=[],threads=[],bubbles=[];
const F={state:'dlg',t:0};
let S=null;

/* ---------- gráficos ---------- */
const gc={};
function glowSpr(col){let g=gc[col];if(g)return g;
  g=document.createElement('canvas');g.width=g.height=256;const x=g.getContext('2d');
  // luz de lamparina: miolo claro, halo macio que some sem borda
  const q=x.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,hexA(mixH(col,BONE,.75),1));q.addColorStop(.09,hexA(mixH(col,BONE,.35),.92));q.addColorStop(.2,hexA(col,.5));q.addColorStop(.42,hexA(col,.17));q.addColorStop(.7,hexA(col,.045));q.addColorStop(1,hexA(col,0));x.fillStyle=q;x.fillRect(0,0,256,256);
  return gc[col]=g}
/* goiva: textura de cortes em cunha, repetível, por cor e ângulo */
const PT={};
function pat(col,ang=0,gap=8,w=2.6,len=46){const k=col+ang+'|'+gap+w+len;if(PT[k])return PT[k];
  const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d'),r=mb(gap*97+len);x.fillStyle=col;
  for(let y=gap/2;y<192;y+=gap)for(let q=r()*30;q<192;){const l=len*(.5+r()),h=w*(.5+r()*.6),j=(r()-.5)*2;
    for(const o of[-192,0]){x.beginPath();x.moveTo(q+o,y+j-h/2);x.lineTo(q+o+l,y+j);x.lineTo(q+o,y+j+h/2);x.fill()}q+=l+6+r()*16}
  const p=ctx.createPattern(c,'repeat');p.setTransform(new DOMMatrix().rotate(ang*180/Math.PI));return PT[k]=p}
/* peça recortada: tinta, sulcos claros, contorno */
function cut(path,fill,col,lw,light){ctx.fillStyle=fill;path();ctx.fill();const a0=ctx.globalAlpha;
  ctx.fillStyle=light?pat('#6b5a4c',.9,9,2.2,30):pat(typeof col==='string'&&col[0]==='#'?col:PAPER,-.75,9,2,34);ctx.globalAlpha=a0*(light?.55:.42);ctx.fill();ctx.globalAlpha=a0;neon(col,lw)}
/* raios entalhados: a assinatura visual de todas as pranchas */
function rays(x,cx,cy,r0,r1,n,col,a,seed){const r=mb(seed);x.fillStyle=col;x.globalAlpha=a;
  for(let i=0;i<n;i++){const t=(i+r()*.6)/n*TAU;let q=r0+r()*40;while(q<r1){const l=(30+r()*110)*(q/300+.5),w=1.2+q/170*(0.7+r());x.beginPath();x.moveTo(cx+Math.cos(t)*q,cy+Math.sin(t)*q);const e=q+l,nx=-Math.sin(t)*w,ny=Math.cos(t)*w;x.lineTo(cx+Math.cos(t)*e+nx,cy+Math.sin(t)*e+ny);x.lineTo(cx+Math.cos(t)*e-nx,cy+Math.sin(t)*e-ny);x.fill();q=e+10+r()*50}}
  x.globalAlpha=1}
/* tira de papel cortada à faca */
const PP={};
function paperPath(w,h,seed){const k=(w|0)+'x'+(h|0)+'s'+seed;if(PP[k])return PP[k];const r=mb(seed*31+(w|0)),p=new Path2D(),j=()=>(r()-.5)*4.5,st=46;
  p.moveTo(j(),j());for(let q=st;q<w;q+=st)p.lineTo(q,j());p.lineTo(w+j(),j());for(let q=st;q<h;q+=st)p.lineTo(w+j(),q);p.lineTo(w+j(),h+j());for(let q=w-st;q>0;q-=st)p.lineTo(q,h+j());p.lineTo(j(),h+j());for(let q=h-st;q>0;q-=st)p.lineTo(j(),q);p.closePath();return PP[k]=p}
function paper(x,y,w,h,fill=PAPER,back=INK,off=5,seed=3){const p=paperPath(w,h,seed);ctx.save();ctx.translate(x+off,y+off);ctx.fillStyle=back;ctx.fill(p);ctx.translate(-off,-off);ctx.fillStyle=fill;ctx.fill(p);ctx.restore()}
function onPaper(col){return mixH(col,INK,.38)}
function mixH(a,b,t){const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,'0')).join('')}
function dGlow(x,y,r,col,a=1){const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';if(a!==1)ctx.globalAlpha=clamp(a,0,1);ctx.drawImage(glowSpr(col),x-r,y-r,r*2,r*2);if(a!==1)ctx.globalAlpha=1;ctx.globalCompositeOperation=o}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function neon(col,lw,fn){
  ctx.save();ctx.lineJoin='miter';ctx.miterLimit=3;ctx.lineCap='butt';
  ctx.strokeStyle=INK;ctx.lineWidth=lw*2+3;if(fn)fn();ctx.stroke(); // sem fn: usa o contorno já traçado
  ctx.strokeStyle=col;ctx.lineWidth=lw*1.15;ctx.stroke();ctx.restore()}
function T(s,x,y,size,col,al='left',a=1,w=500,f=FB){ctx.font=font(size,w,f);ctx.textAlign=al;ctx.textBaseline='middle';ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.globalAlpha=1}
function TG(s,x,y,size,col,al='left',w=700,f=FT){const d=Math.max(1.5,size*.045);T(s,x+d,y+d,size,INK,al,1,w,f);T(s,x,y,size,col,al,1,w,f)}

/* ---------- efeitos ---------- */
function burst(x,y,col,n=10,spd=220,life=.6,r=3){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(.2,1)*spd;fx.push({k:0,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.5,1)*life,max:life,col,r:rnd(r*.5,r)})}}
function ringFx(x,y,col,r1=10,r2=90,life=.4){fx.push({k:1,x,y,col,r:r1,r2,life,max:life})}
function floatText(x,y,s,col,z=15,life=.8){floats.push({x:clamp(x,40,W-40),y,s,col,t:0,z,life})}

/* ---------- combo, centelhas, escudo perfeito ---------- */
const motes=[],ACC={v:0,t:0,x:0,y:0,c:false};
const TIERS=[null,{n:'BRASA',c:C.cyan},{n:'LAMPARINA',c:C.green},{n:'LABAREDA',c:C.yellow},{n:'FOGARÉU',c:C.orange},{n:'SOL A PINO',c:C.pink}],TSTEP=14;
const tier=()=>Math.min(5,1+Math.floor(G.combo/TSTEP));
const comboDmg=()=>1+.05*(tier()-1);
function addScore(n){G.score+=Math.round(n*tier())}
function addCombo(n){const a=tier();G.combo=Math.min(TSTEP*5,G.combo+n);G.comboT=3.2;const b=tier();
  if(b>a){G.fs.tier=Math.max(G.fs.tier,b);A.tier(b);floatText(P.x,P.y-34,TIERS[b].n,TIERS[b].c,20,1);ringFx(P.x,P.y,TIERS[b].c,8,70+b*12,.4);G.zoom=Math.max(G.zoom,.25)}}
function dropCombo(){if(G.combo>=TSTEP)floatText(P.x,P.y+26,'apagou-se','#5f8a9c',14,.9);G.combo=G.comboT=0}
function spawnMotes(x,y,n){for(let i=0;i<n&&motes.length<90;i++){const a=rnd(0,TAU),v=rnd(60,300);motes.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:-rnd(0,.25)})}}
let moteN=0,moteT=0;
function updateMotes(dt){moteT-=dt;if(moteT<=0)moteN=0;
  for(let i=motes.length-1;i>=0;i--){const m=motes[i];m.t+=dt;
    if(m.t<.3){m.vx*=1-3*dt;m.vy*=1-3*dt}
    else{const a=Math.atan2(P.y-m.y,P.x-m.x),v=Math.min(1100,220+(m.t-.3)*1500),k=1-Math.exp(-10*dt);m.vx=lerp(m.vx,Math.cos(a)*v,k);m.vy=lerp(m.vy,Math.sin(a)*v,k)}
    m.x+=m.vx*dt;m.y+=m.vy*dt;
    if(m.t>.3&&dist(m.x,m.y,P.x,P.y)<20||m.t>5){motes.splice(i,1);P.en=Math.min(100,P.en+1.5);gainLight(.5);P.glow=1;addScore(20);A.mote(moteN++);moteT=.5}}
}
function drawMotes2(){ctx.globalCompositeOperation='source-over';for(const m of motes){dGlow(m.x-m.vx*.02,m.y-m.vy*.02,9,C.yellow,.4);dGlow(m.x,m.y,12,C.yellow,.95)}ctx.globalCompositeOperation='source-over'}
function perfect(){
  P.parry=0;gainLight(16);G.perf++;G.fs.perf++;P.en=Math.min(100,P.en+14);P.bf=1;addCombo(6);addScore(400);A.perfect();
  G.slowmo=.28;G.zoom=1;G.shake=Math.max(G.shake,7);G.flash=.3;G.flashCol=C.cyan;
  ringFx(P.x,P.y,'#f1e6cd',S.barR,210,.45);ringFx(P.x,P.y,C.cyan,S.barR*.6,150,.6);floatText(P.x,P.y-S.barR-14,'PERFEITO','#f1e6cd',24,1);
  let n=0;for(let i=eb.length-1;i>=0;i--){const b=eb[i];if(b.pierce||dist(b.x,b.y,P.x,P.y)>170)continue;
    burst(b.x,b.y,b.col,2,140,.35,2);if(n++<14&&boss&&!boss.gone){const a=Math.atan2(boss.y+40-b.y,boss.x-b.x);pb.push({x:b.x,y:b.y,vx:Math.cos(a)*820,vy:Math.sin(a)*820,dmg:1.5,rf:1})}
    eb.splice(i,1)}
  spawnMotes(P.x,P.y-20,4);
}
function hitBoss(x,y,z,dmg){if(boss.onHit)boss.onHit(z,dmg);gainLight(z===2?.3:.14);bossStrain(z===2?dmg*.6:dmg*.3);BG.kick=Math.min(9,BG.kick+(z===2?1.5:.7));if(Math.random()<(z===2?.4:.16))chips(x,y,1,[boss.col,BONE,PAPER]);ACC.v+=dmg;ACC.x=x;ACC.y=y;ACC.c=ACC.c||z===2;
  addScore(z===2?12:4);addCombo(z===2?.3:.1);if(z===2){A.crit(Math.floor(G.combo)%10);if(Math.random()<.09)spawnMotes(x,y,1)}else A.bossHit()}
function updateFeel(dt){
  if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)dropCombo()}
  ACC.t+=dt;if(ACC.t>.26&&ACC.v>0){floatText(ACC.x+rnd(-26,26),ACC.y-6,String(Math.max(1,Math.round(ACC.v*10))),ACC.c?C.yellow:'#dad8c5',ACC.c?21:15,.6);ACC.v=0;ACC.t=0;ACC.c=false}
  if(P.hp===1&&S.masks>1){P.beat-=dt;if(P.beat<=0){P.beat=.95;A.beat();P.pulse=1}}
  P.pulse=Math.max(0,(P.pulse||0)-dt*1.6);
}
function updateFx(dt){
  for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;if(f.life<=0){fx.splice(i,1);continue}if(f.k===2){f.vy+=620*dt;f.a+=f.va*dt}if(f.k!==1){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-1.5*dt;f.vy*=1-1.5*dt}}
  for(let i=floats.length-1;i>=0;i--){const f=floats[i];f.t+=dt;f.y-=30*dt;if(f.t>f.life)floats.splice(i,1)}
  G.shake=Math.max(0,G.shake-dt*30);G.zoom=Math.max(0,G.zoom-dt*4);G.flash=Math.max(0,G.flash-dt*2.2);G.glitch=Math.max(0,G.glitch-dt);G.aberr=Math.max(0,G.aberr-dt*2.5);
}
function drawFx(){
  ctx.globalCompositeOperation='source-over';
  for(const f of fx){const a=f.life/f.max;
    if(f.k===2){ctx.save();ctx.globalAlpha=Math.min(1,a*2);ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.fillStyle=f.col;ctx.beginPath();ctx.moveTo(-f.r,0);ctx.quadraticCurveTo(0,-f.r*.9,f.r,0);ctx.quadraticCurveTo(0,-f.r*.2,-f.r,0);ctx.fill();ctx.restore()}
    else if(f.k===0){dGlow(f.x,f.y,f.r*4.2,f.col,a)}
    else{const r=lerp(f.r2,f.r,a);ctx.globalAlpha=a;ctx.strokeStyle=f.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,r,0,TAU);ctx.stroke();ctx.globalAlpha=1}}
  ctx.globalCompositeOperation='source-over';
  for(const f of floats)T(f.s,f.x,f.y,f.z*(1+Math.max(0,.16-f.t)*4),f.col,'center',Math.min(1,2*(1-f.t/f.life)),800,f.z>15?FT:FB);
}
function clearAll(toSparks=true){
  if(toSparks)for(const b of eb)if(Math.random()<.5)burst(b.x,b.y,b.col,2,80,.4,2);
  eb.length=0;FORA.length=0;lasers.length=0;haz.length=0;
}

/* ---------- projéteis inimigos ---------- */
function sp(x,y,ang,spd,o){spd*=G.spdMul;const b={x,y,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,r:6,col:C.pink,k:0,ax:0,ay:0,age:0,gz:0,...o};eb.push(b);return b}
const aim=(x,y)=>Math.atan2(P.y-y,P.x-x);
function ring(x,y,n,spd,off,o,skip){for(let i=0;i<n;i++){if(skip&&skip(i))continue;sp(x,y,off+i/n*TAU,spd,o)}}
/* em tela larga o projétil que sai do jogo (e não fere mais) continua desenhado até sumir da tela, em vez de sumir no meio do cenário */
const FORA=[];
function updateFora(dt){for(let i=FORA.length-1;i>=0;i--){const b=FORA[i];b.age+=dt;b.vx+=b.ax*dt;b.vy+=b.ay*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.fora=(b.fora||0)+dt;
  if(b.fora>3||b.x<-VX-40||b.x>W+VX+40||b.y<-VY-70||b.y>H+VY+70)FORA.splice(i,1)}}
function updateEB(dt,canHit){updateFora(dt);
  let hit=false,perf=false; // hurt() mexe em eb: só pode rodar depois do laço
  for(let i=eb.length-1;i>=0;i--){
    const b=eb[i];b.age+=dt;if(b.upd)b.upd(b,dt);
    b.vx+=b.ax*dt;b.vy+=b.ay*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.dead||(!b.keep&&(b.x<-70||b.x>W+70||b.y<-70||b.y>H+70))){if(!b.dead&&(VX>60||VY>60))FORA.push(b);eb[i]=eb[eb.length-1];eb.pop();continue}
    if(!canHit)continue;
    if(P.barA>.5&&!b.pierce&&dist(b.x,b.y,P.x,P.y)<S.barR+b.r){
      burst(b.x,b.y,C.cyan,3,120,.3,2);P.bf=1;A.absorb();if(P.parry>0)perf=true;
      if(S.devour)P.en=Math.min(100,P.en+S.devour);
      if(S.reflect&&boss&&!boss.gone){const a=Math.atan2(boss.y+40-b.y,boss.x-b.x);pb.push({x:b.x,y:b.y,vx:Math.cos(a)*760,vy:Math.sin(a)*760,dmg:2,rf:1})}
      eb[i]=eb[eb.length-1];eb.pop();continue}
    const d=segDist(b.x,b.y,P.px,P.py,P.x,P.y);
    if(P.inv<=0){
      if(!hit&&d<b.r*.8+HIT){hit=true;eb[i]=eb[eb.length-1];eb.pop();continue}
      if(!b.gz&&d<b.r+15){b.gz=1;G.grazes++;G.fs.graze++;gainLight(2);P.en=Math.min(100,P.en+S.graze);addCombo(1);addScore(30);A.graze();P.glow=1;fx.push({k:0,x:b.x,y:b.y,vx:(P.x-b.x)*3,vy:(P.y-b.y)*3,life:.25,max:.25,col:TIERS[tier()].c,r:4})}
    }
  }
  if(perf&&!P.dead)perfect();
  if(hit)hurt();
}
function drawEB(){
  const todos=FORA.length?eb.concat(FORA):eb;
  if(eb.length<170)for(const b of todos)if(b.k!==3)dGlow(b.x,b.y,b.r*3.6+8,b.col,.55);
  // rastro de brasa atrás de cada projétil
  if(eb.length<230)for(const b of todos)if(b.k===0||b.k===1){const v=Math.hypot(b.vx,b.vy);if(v<30)continue;const ux=b.vx/v,uy=b.vy/v,l=b.r*2.2+v*.045,w=b.r*.8;ctx.globalAlpha=.42;ctx.fillStyle=b.col;ctx.beginPath();ctx.moveTo(b.x-uy*w,b.y+ux*w);ctx.lineTo(b.x-ux*l,b.y-uy*l);ctx.lineTo(b.x+uy*w,b.y-ux*w);ctx.fill()}
  ctx.globalAlpha=1;
  for(const b of todos)if(b.k!==3&&b.k!==5){ctx.fillStyle=INK;ctx.beginPath();ctx.arc(b.x,b.y,b.r*(b.k===1?1.35:1)+4,0,TAU);ctx.fill()}
  for(const b of todos){
    if(b.k===0){ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(b.x,b.y,b.r+1,0,TAU);ctx.fill();ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(b.x,b.y,b.r*.42,0,TAU);ctx.fill()}
    else if(b.k===1){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.fillStyle=b.col;ctx.beginPath();ctx.moveTo(b.r*1.9,0);ctx.lineTo(0,b.r);ctx.lineTo(-b.r*1.4,0);ctx.lineTo(0,-b.r);ctx.closePath();ctx.fill();ctx.fillStyle=BONE;ctx.beginPath();ctx.moveTo(b.r*1.2,0);ctx.lineTo(-b.r*.6,b.r*.3);ctx.lineTo(-b.r*.6,-b.r*.3);ctx.fill();ctx.restore()}
    else if(b.k===5){const f=.35+.65*Math.abs(Math.sin(b.age*13+b.sd));ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx)+Math.PI/2);for(const[g,c]of[[3,INK],[0,b.col]]){ctx.fillStyle=c;for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(0,-4-g);ctx.lineTo(s*(16*f+g),-11-g);ctx.lineTo(s*(12*f+g),3+g*.5);ctx.lineTo(s*(8*f+g),10+g);ctx.lineTo(0,5+g);ctx.fill()}}ctx.fillStyle=BONE;ctx.beginPath();ctx.ellipse(0,0,2.6,7.5,0,0,TAU);ctx.fill();ctx.restore()}
    else if(b.k===4){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.age);ctx.fillStyle=b.col;ctx.beginPath();for(let i=0;i<24;i++){const q=i%2?b.r+9:b.r;ctx.lineTo(Math.cos(i/24*TAU)*q,Math.sin(i/24*TAU)*q)}ctx.fill();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(0,0,b.r*.72,0,TAU);ctx.fill();ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(0,0,b.r*.25,0,TAU);ctx.fill();ctx.restore()}
  }
}

/* ---------- lasers ---------- */
function beam(o){const l={t:0,fired:false,col:C.pink,w:30,warn:.9,on:.35,ang:0,len:1200,rot:0,...o};lasers.push(l);return l}
const beamH=(y,w,warn,on,col,o)=>beam({k:'h',y,w,warn,on,col,...o});
const beamV=(x,w,warn,on,col,o)=>beam({k:'v',x,w,warn,on,col,...o});
function laserHit(l){
  if(l.t<l.warn||l.t>l.warn+l.on)return false;
  if(l.k==='h')return Math.abs(P.y-l.y)<l.w/2+HIT;
  if(l.k==='v')return Math.abs(P.x-l.x)<l.w/2+HIT;
  return segDist(P.x,P.y,l.x,l.y,l.x+Math.cos(l.ang)*l.len,l.y+Math.sin(l.ang)*l.len)<l.w/2+HIT;
}
function updateLasers(dt,canHit){
  let hit=false;
  for(let i=lasers.length-1;i>=0;i--){const l=lasers[i];l.t+=dt;l.ang+=l.rot*dt;
    if(l.upd)l.upd(l,dt);
    if(!l.fired&&l.t>=l.warn){l.fired=true;A.laser();G.shake=Math.max(G.shake,6);if(l.onFire)l.onFire(l)}
    if(l.t>l.warn+l.on+.18){lasers.splice(i,1);continue}
    if(canHit&&P.inv<=0&&laserHit(l))hit=true}
  if(hit)hurt();
}
function drawLasers(){
  for(const l of lasers){
    ctx.save();ctx.globalCompositeOperation='source-over';
    let x=0,y=0,len=0,ang=0;
    if(l.k==='h'){x=-VX;y=l.y;ang=0;len=W+2*VX}else if(l.k==='v'){x=l.x;y=-VY;ang=Math.PI/2;len=H+2*VY}else{x=l.x;y=l.y;ang=l.ang;len=l.len}
    ctx.translate(x,y);ctx.rotate(ang);
    if(l.t<l.warn){const pr=l.t/l.warn;
      ctx.globalAlpha=.07+.1*pr;ctx.fillStyle=l.col;ctx.fillRect(0,-l.w/2,len,l.w);
      ctx.globalAlpha=.3+.5*(Math.sin(l.t*38)>0?1:.25);ctx.strokeStyle=l.col;ctx.lineWidth=2+pr*3;ctx.setLineDash([16,10]);
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(len,0);ctx.stroke();
      ctx.strokeRect(0,-l.w/2,len,l.w);
    }else{
      const f=l.t>l.warn+l.on?1-(l.t-l.warn-l.on)/.18:1,hw=l.w/2*(.25+.75*f),sq=(k,c,o)=>{ctx.fillStyle=c;ctx.beginPath();for(let q=0;q<=len;q+=34)ctx.lineTo(q,-k+((q/34+o)%2?2.5:-2.5));for(let q=len;q>=0;q-=34)ctx.lineTo(q,k+((q/34+o)%2?2.5:-2.5));ctx.fill()},o=Math.floor(l.t*22)%2;
      ctx.globalAlpha=f;sq(hw+6,INK,o);sq(hw,l.col,o+1);sq(hw*.42,BONE,o);ctx.globalCompositeOperation='lighter';for(const[q,a]of[[2.6,.07],[1.9,.09],[1.3,.1]]){ctx.globalAlpha=a*f;ctx.fillStyle=l.col;ctx.fillRect(0,-hw*q,len,hw*q*2)}
    }
    ctx.restore();
  }
}

/* ---------- projéteis do jogador ---------- */
function newPlayer(){return{x:W/2,y:H*.82,px:W/2,py:H*.82,hp:3,inv:0,en:100,lock:false,idle:0,shootT:0,alt:0,barOn:false,barA:0,bf:0,trail:[],dead:false,t:0,shooting:false,cds:{},parry:0,bl:0,beam:0,ch:0,offT:1,wasB:false,beat:0}}
const actives=()=>G.skills.filter(id=>SK[id]&&SK[id].act);
const cdOf=id=>P.cds[id]||0;
function swapActive(){const a=actives();if(a.length<2)return;G.active=a[(a.indexOf(G.active)+1)%a.length];A.pick();floatText(P.x,P.y-26,SK[G.active].n,SK[G.active].col)}
function fire(){const o=(P.alt^=1)?-7:7;pb.push({x:P.x+o,y:P.y-8,vx:rnd(-14,14),vy:-880});if(S.twin){pb.push({x:P.x+o*3.2,y:P.y-4,vx:rnd(-14,14),vy:-880})}A.shoot()}
function updatePlayer(dt,abil){
  const p=P;p.px=p.x;p.py=p.y;
  const k=1-Math.exp(-34*dt);let nx=p.x+(In.mx-p.x)*k,ny=p.y+(In.my-p.y)*k;
  const dx=nx-p.x,dy=ny-p.y,d=Math.hypot(dx,dy),mx=2400*dt;if(d>mx){nx=p.x+dx/d*mx;ny=p.y+dy/d*mx}
  p.x=clamp(nx,6,W-6);p.y=clamp(ny,6,H-6);p.t+=dt;if(p.inv>0)p.inv-=dt;p.bf=Math.max(0,p.bf-dt*4);
  p.trail.push(p.x,p.y);if(p.trail.length>26)p.trail.splice(0,2);
  let used=false;p.shooting=false;p.barOn=false;
  if(abil){
    if(p.lock&&p.en>=20)p.lock=false;
    const wS=In.l||In.kz,wB=In.r||In.kx;
    if(!p.lock&&p.en>0){
      if(wS){p.shooting=true;p.en-=S.costS*dt;used=true;if(p.ch>=1)lance();p.ch=0;p.shootT-=dt;while(p.shootT<=0){fire();p.shootT+=1/S.rate}}
      if(wB){p.barOn=true;p.en-=S.costB*dt;used=true}
    }
    if(!wS){p.shootT=Math.max(0,p.shootT-dt);const c=p.ch;p.ch=Math.min(1,p.ch+dt/.9);if(c<1&&p.ch>=1)A.tone(660,.09,'triangle',.05)}
    if(p.en<=0){p.en=0;if(!p.lock){p.lock=true;A.lock()}p.shooting=false;p.barOn=false}
  }
  if(used)p.idle=0;else{p.idle+=dt;if(p.idle>S.regenDelay)p.en=Math.min(100,p.en+S.regen*dt)}
  if(p.barOn&&!p.wasB&&p.offT>.3)p.parry=.17;else p.parry=Math.max(0,p.parry-dt);
  p.offT=p.barOn?0:p.offT+dt;p.wasB=p.barOn;p.glow=Math.max(0,(p.glow||0)-dt*5);
  p.barA=lerp(p.barA,p.barOn?1:0,1-Math.exp(-22*dt));
  A.setBarrier(p.barOn);
}
function updatePB(dt,live){
  for(let i=pb.length-1;i>=0;i--){const b=pb[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.y<-20||b.y>H+30||b.x<-30||b.x>W+30){pb.splice(i,1);continue}
    if(!live)continue;
    let used=false;
    for(const h of haz){if(h.shot&&h.shot(h,b)){used=true;break}}
    if(!used&&boss){const z=overBody(b)?0:boss.hitTest(b.x,b.y);
      if(z){const op=boss.stun>0,dm=(z===2?2:1)*(op?1.5:1)*(b.dmg||1)*S.dmg*comboDmg();boss.hp-=dm;boss.flash=.09;used=true;hitBoss(b.x,b.y,z,dm);burst(b.x,b.y,z===2?C.yellow:C.white,z===2?4:2,160,.3,2)}}
    if(used){if(b.ln){chips(b.x,b.y,10,[boss?boss.col:BONE,BONE,C.yellow],420);ringFx(b.x,b.y,C.yellow,8,90,.35);G.hitstop=Math.max(G.hitstop||0,.035);G.shake=Math.max(G.shake,7)}pb.splice(i,1)}}
}
function drawPB(){
  ctx.globalCompositeOperation='source-over';
  for(const b of pb){if(b.ln)drawLance(b);else if(b.rf){dGlow(b.x,b.y,14,C.pink,.9);ctx.fillStyle='#f1e6cd';ctx.beginPath();ctx.arc(b.x,b.y,3,0,TAU);ctx.fill()}else{dGlow(b.x,b.y,11,C.cyan,.9);ctx.fillStyle='#f1e6cd';ctx.fillRect(b.x-1.6,b.y-9,3.2,16)}}
  ctx.globalCompositeOperation='source-over';
}
function hurt(){
  if(G.god||P.inv>0||P.dead)return;
  P.hp--;burst(30+P.hp*30,H-28,BONE,10,150,.8,3);G.hits++;G.fs.hits++;dropCombo();P.inv=2;G.shake=12;G.aberr=.7;G.glitch=0;G.hitstop=.09;G.slowmo=.35;G.zoom=1;G.flash=.35;G.flashCol=C.red;P.beat=.5;A.hurt();
  if(P.hp===1)floatText(P.x,P.y-40,'ÚLTIMA MÁSCARA',C.red,18,1.4);
  burst(P.x,P.y,'#f1e6cd',16,260,.6,3);chips(P.x,P.y,14,[BONE,PAPER,C.red],420);ringFx(P.x,P.y,C.red,8,130,.5);
  for(let i=eb.length-1;i>=0;i--)if(dist(eb[i].x,eb[i].y,P.x,P.y)<130){burst(eb[i].x,eb[i].y,eb[i].col,2,100,.3,2);eb.splice(i,1)}
  if(P.hp<=0)playerDie();
}
/* nas falas e legendas a chama se apaga onde passaria por cima das letras */
function almaNaFala(p){if(!D.on)return 1;const x=p.x,y=p.y;let d;
  if(D.mode==='center'){const n=D.lines?D.lines.length:2,meio=(D.icon?H/2+40:H/2)-10,a=meio-n*20-10,b=meio+n*20+10;d=Math.abs(x-W/2)>390?99:Math.max(a-y,y-b)}
  else if(D.w)d=Math.max(H-236-y,y-(H-20));
  else{const n=D.lines?D.lines.length:2,a=H-104-(n-1)*34-26,b=H-88;d=Math.abs(x-W/2)>400?99:Math.max(a-y,y-b)}
  return clamp(d/22,0,1)}
/* fogo vivo: línguas que sobem, e três cacos do vidro da lanterna girando rente (apagados, para não parecer tiro) */
function fogoVivo(t,lean,k,cor=C.cyan){
  const lingua=(esc,col,fase)=>{const r=10.2*esc*k,w=i=>Math.sin(t*(9+i*2.3)+i*2.1+fase);ctx.fillStyle=col;ctx.beginPath();
    ctx.moveTo(-r,2*esc);ctx.bezierCurveTo(-r*1.05,-r*.55,-r*.78-lean*.25,-r*.95+w(1),-r*.72-lean*.5+w(1)*1.4,-r*2.0-w(2)*1.6);
    ctx.quadraticCurveTo(-r*.45-lean*.3,-r*1.55,-r*.32-lean*.4,-r*1.65);ctx.quadraticCurveTo(-r*.2-lean*.6,-r*2.0,-lean*1.1+w(3)*1.8,-r*2.3-w(0)*2.2);
    ctx.quadraticCurveTo(r*.3-lean*.5,-r*1.9,r*.36-lean*.4,-r*1.66);ctx.quadraticCurveTo(r*.55-lean*.3,-r*1.55,r*.8-lean*.55+w(4)*1.3,-r*1.9-w(5)*1.5);
    ctx.bezierCurveTo(r*.82,-r*.9,r*1.08,-r*.45,r,2*esc);ctx.arc(0,2*esc,r,0,Math.PI);ctx.fill()};
  lingua(1.3,INK,0);lingua(1.04,cor,0);lingua(.74,'#a3d6c6',1.7);
  for(let i=0;i<3;i++){const a=t*1.7+i*TAU/3,x=Math.cos(a)*13.5,y=Math.sin(a)*6+3;ctx.save();ctx.translate(x,y);ctx.rotate(a*1.6+i);ctx.beginPath();ctx.moveTo(0,-4.4);ctx.lineTo(2.8,2.6);ctx.lineTo(-2.4,1.6);ctx.closePath();ctx.fillStyle='rgba(143,196,178,.55)';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.2;ctx.stroke();ctx.beginPath();ctx.moveTo(0,-4.4);ctx.lineTo(-2.4,1.6);ctx.strokeStyle='rgba(241,230,205,.8)';ctx.lineWidth=.9;ctx.stroke();ctx.restore()}}
/* a mesma chama fora da luta (mapa, cenas, avisos): k é o tamanho */
function almaViva(x,y,k,t,cor=C.cyan){ctx.save();ctx.translate(x,y);ctx.scale(k,k);fogoVivo(t,0,1,cor);
  ctx.fillStyle=INK;ctx.beginPath();ctx.arc(0,0,6,0,TAU);ctx.fill();ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(0,0,4.6,0,TAU);ctx.fill();
  const p=(VT%3.7)<.13?.2:1;ctx.fillStyle=INK;for(const q of[-1,1]){ctx.beginPath();ctx.ellipse(q*4,-13.5,2.4,3.4*p,0,0,TAU);ctx.fill()}ctx.restore()}
/* o rosto fica acima do miolo e conta o que se passa: corrida, dano, pouca vida, vitória */
function rostoChama(p,fg,v,pouca){
  const x=p.x+clamp((p.x-p.px)*.25,-1.4,1.4),y=p.y-(fg?12.5:14)+clamp((p.y-p.py)*.2,-.8,.8),s=fg?1.25:1.45;
  ctx.strokeStyle=INK;ctx.fillStyle=INK;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=2.1*s;
  const l=q=>{ctx.beginPath();q.forEach((a,i)=>i?ctx.lineTo(x+a[0]*s,y+a[1]*s):ctx.moveTo(x+a[0]*s,y+a[1]*s));ctx.stroke()};
  if(p.inv>1.25&&G.scene==='fight'){for(const q of[-1,1])l([[q*5,-3.4],[q*1.4,0],[q*5,3.4]])} // doeu
  else if(G.scene==='fight'&&(F.state==='win'||F.state==='treinado')){for(const q of[-1,1])l([[q*4.8,1],[q*3,-1.6],[q*1.2,1]])} // venceu
  else if(v>7){for(const q of[-1,1])l([[q*1.4,0],[q*4.6,-.6]])} // corre
  else{const pisca=(VT%3.7)<.13?.2:1;for(const q of[-1,1]){ctx.beginPath();ctx.ellipse(x+q*3.2*s,y,1.9*s,2.7*s*pisca,0,0,TAU);ctx.fill()}
    if(pouca){for(const q of[-1,1])l([[q*1.2,-4.6],[q*4.8,-3]])}}}
function drawPlayer(){
  const p=P;if(p.dead)return;
  const blink=p.inv>0&&Math.floor(p.inv*16)%2===0,some=almaNaFala(p);if(some<=.01)return;
  const a0=ctx.globalAlpha;ctx.globalAlpha=a0*some;
  ctx.globalCompositeOperation='source-over';
  for(let i=0;i<p.trail.length;i+=2){const k=i/p.trail.length;dGlow(p.trail[i],p.trail[i+1],3+k*(6+tier()*1.6),TIERS[tier()].c,k*.5*some)}
  ctx.globalAlpha=a0*some;
  if(p.shooting)dGlow(p.x,p.y-13,9+Math.random()*7,'#f1e6cd',.55*some);
  if(p.glow>0)dGlow(p.x,p.y,18+p.glow*16,TIERS[tier()].c,p.glow*.6*some);
  ctx.globalAlpha=a0*some;
  if(p.parry>0){ctx.strokeStyle='#f1e6cd';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,S.barR*(1+p.parry),0,TAU);ctx.stroke()}
  if(p.barA>.03){
    const low=p.en<25,col=low?C.orange:C.cyan,r=S.barR*p.barA;
    dGlow(p.x,p.y,r*1.7,col,(.35+p.bf*.4)*some);
    ctx.save();ctx.translate(p.x,p.y);
    for(let j=0;j<2;j++){ctx.rotate(j?-p.t*1.1:p.t*.8);ctx.strokeStyle=col;ctx.globalAlpha=(j?.55:.9)*Math.min(1,p.barA)*some;ctx.lineWidth=j?1.5:3;
      ctx.beginPath();const n=6;for(let i=0;i<=n;i++){const a=i/n*TAU,rr2=r*(j?.82:1);ctx.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}ctx.stroke()}
    ctx.globalAlpha=(.1+p.bf*.25)*some;ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.restore();ctx.globalAlpha=a0*some;
  }
  ctx.globalCompositeOperation='source-over';
  if(!blink){const v=Math.hypot(p.x-p.px,p.y-p.py),fg=G.scene==='fight'&&F.state==='play',pouca=p.hp===1&&S&&S.masks>1;
    dGlow(p.x,p.y,64,C.yellow,(.34+Math.sin(p.t*7)*.03)*some*(pouca?.6:1));dGlow(p.x,p.y,24,C.cyan,.5*some);ctx.globalAlpha=a0*some;
    const lean=clamp((p.x-p.px)*1.3,-9,9),st=clamp(v*.012,0,.22);ctx.save();ctx.translate(p.x,p.y);ctx.scale(1-st*.5,1+st);
    fogoVivo(p.t,lean,pouca?.82+Math.sin(p.t*23)*.09:1);ctx.restore();
    // o miolo que se fere: o mesmo ponto e o mesmo anel de sempre
    ctx.fillStyle=INK;ctx.beginPath();ctx.arc(p.x,p.y,fg?5.2:6.6,0,TAU);ctx.fill();
    ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(p.x,p.y,fg?3.8:5.6,0,TAU);ctx.fill();if(fg){ctx.strokeStyle=C.cyan;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(p.x,p.y,7.5,0,TAU);ctx.stroke()}
    rostoChama(p,fg,v,pouca);
    if(fg&&p.bl>0){lightRing(p.x,p.y,17,p.bl/100);if(p.bl>=100&&!TOUCH&&(CFG.clar||0)<3)TG('E',p.x,p.y-42-Math.abs(Math.sin(VT*5))*6,24,C.yellow,'center')}}
  ctx.globalAlpha=a0;

}

