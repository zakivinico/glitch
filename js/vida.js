'use strict';
/* GLITCH — vida: o que se mexe o tempo todo (rodas de raios, vento, luz, prancha que respira) e as mecânicas de clarão e atordoamento */
let VT=0; // relógio que não para nem na pausa
const BG={a:0,kick:0};
function vidaUpdate(dt){VT+=dt;BG.a+=dt*(G.scene==='fight'&&boss?(boss.stun>0?.004:.022+.03*boss.phase):.014);BG.kick*=Math.exp(-11*dt);
  if(!['title','cut','cross'].includes(G.scene))parUpdate(dt)}

/* ---------- roda de raios: prancha redonda que gira devagar ---------- */
const WH={};
function wheel(k,cx,cy,ang,fn,a=1,sc=1){let c=WH[k];if(!c){c=WH[k]=document.createElement('canvas');c.width=c.height=1200;const x=c.getContext('2d');x.scale(1/1.3,1/1.3);x.translate(780,780);fn(x)}
  if(VX||VY)sc*=1+Math.max(VX,VY)/600;ctx.save();ctx.globalAlpha=a;ctx.translate(cx,cy);ctx.rotate(ang);ctx.scale(sc,sc);ctx.drawImage(c,-780,-780,1560,1560);ctx.restore()}
/* monta as pranchas e as cores de um guardião antes da luta, para nada engasgar no meio dela */
function warm(){const go=()=>{drawBg(boss.theme);boss.draw()},main=ctx,c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;ctx=c.getContext('2d');campo(ctx);try{go();if(boss.id===2){boss.bsod=true;boss.phase=2;go();boss.bsod=false;boss.phase=0}else{boss.phase=2;go();boss.phase=0}for(const c of[C.yellow,C.orange,C.pink,C.cyan,C.red,C.green,C.blue,C.violet,BONE,PAPER,'#a984a6'])dGlow(0,0,4,c);dusk(.4)}finally{ctx=main}}
/* camada com paralaxe: sobra um pouco em cada borda para poder correr */
function layer(k,fn,am,rot=0){ctx.save();ctx.translate(W/2-PLX.x*am,H/2-PLX.y*am*.5);if(rot)ctx.rotate(rot);ctx.scale(1.05,1.05);ctx.translate(-W/2,-H/2);plate(k,fn);ctx.restore()}

/* ---------- o que o vento traz ---------- */
const LEAF=Array.from({length:26},(_,i)=>({x:rnd(0,W+80),y:rnd(0,H+80),s:rnd(.6,1.3),v:rnd(26,64),p:rnd(0,6),r:rnd(-1.6,1.6),c:i%3}));
function wind(kind,cols,a=.5,sp=1){const t=G.rainT;
  for(const l of LEAF){const lw=W+80+2*VX,x=((l.x*lw/(W+80)+t*l.v*.7*sp+Math.sin(t*.9+l.p)*34)%lw)-40-VX,y=((l.y+t*l.v*sp)%(H+80+2*VY))-40-VY;ctx.save();ctx.translate(x,y);ctx.rotate(t*l.r+l.p);ctx.scale(l.s*Math.cos(t*2.1+l.p),l.s);ctx.globalAlpha=a;ctx.fillStyle=cols[l.c];ctx.beginPath();
    if(kind==='folha'){ctx.moveTo(-9,0);ctx.quadraticCurveTo(0,-7,10,0);ctx.quadraticCurveTo(0,7,-9,0)}
    else if(kind==='caco'){ctx.moveTo(0,-9);ctx.lineTo(7,5);ctx.lineTo(-6,8)}
    else{ctx.moveTo(-7,-5);ctx.lineTo(7,-6);ctx.lineTo(6,6);ctx.lineTo(-6,5)}
    ctx.fill();ctx.restore()}ctx.globalAlpha=1}

/* ---------- luz: o cenário fica na penumbra e só aparece onde alguma coisa arde ---------- */
const LM={c:document.createElement('canvas')};LM.c.width=240;LM.c.height=160;LM.x=LM.c.getContext('2d');
LM.s=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,255,255,.8)');g.addColorStop(.7,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return c})();
function dusk(amb){if(BLM.off)return;const x=LM.x,k=.25,s=LM.s,hole=(a,b,r,al)=>{x.globalAlpha=al;x.drawImage(s,(a+VX-r)*k,(b+VY-r)*k,r*2*k,r*2*k)};
  const lw=Math.round((W+2*VX)*k),lh=Math.round((H+2*VY)*k);if(LM.c.width!==lw||LM.c.height!==lh){LM.c.width=lw;LM.c.height=lh}
  x.globalCompositeOperation='copy';x.globalAlpha=1;x.fillStyle=`rgba(9,7,8,${amb})`;x.fillRect(0,0,lw,lh);x.globalCompositeOperation='destination-out';
  if(!P.dead)hole(P.x,P.y,300+Math.sin(G.t*7)*8+(P.beam>0?260:0),1);
  if(boss&&!boss.gone){hole(boss.x,boss.y+40,430+Math.sin(G.t*2.3)*14,.9)}
  for(const l of lasers)if(l.t>l.warn){if(l.k==='h')for(let q=-Math.ceil(VX/120)*120;q<=W+VX;q+=120)hole(q,l.y,170,.5);else if(l.k==='v')for(let q=0;q<=H;q+=120)hole(l.x,q,170,.5);else for(let q=0;q<l.len;q+=130)hole(l.x+Math.cos(l.ang)*q,l.y+Math.sin(l.ang)*q,170,.5)}
  for(let i=0;i<eb.length;i+=eb.length>60?4:2)hole(eb[i].x,eb[i].y,70,.45);
  for(const f of fx)if(f.k===1)hole(f.x,f.y,f.r2*1.6,f.life/f.max*.8);
  x.globalAlpha=1;ctx.save();ctx.imageSmoothingQuality='high';telaToda(LM.c);ctx.restore()}

/* ---------- a prancha respira: o veio da madeira muda de lugar, como em desenho feito à mão ---------- */
function grain(){const tk=VX+'x'+VY;if(tk!==OVLk){OVLk=tk;OVL=fazOvl()}const b=CFG.red?0:Math.floor(VT*5)%4;ctx.save();if(b){ctx.translate(b&1?W:0,b&2?H:0);ctx.scale(b&1?-1:1,b&2?-1:1)}telaToda(OVL);ctx.restore()}

/* ---------- lascas ---------- */
function chips(x,y,n,cols,spd=260){if(fx.length>240)return;for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(.3,1)*spd;fx.push({k:2,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,life:rnd(.4,.8),max:.8,col:pick(cols),r:rnd(2.5,6.5),a:rnd(0,6),va:rnd(-12,12)})}}

/* ---------- clarão: acertos e raspões fecham um anel de luz; cheio, ele sai de uma vez ---------- */
const BEAM=1.15;
function lightRing(x,y,r,k){ctx.save();ctx.lineCap='round';ctx.globalAlpha=.22;ctx.strokeStyle=BONE;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();const full=k>=1,a0=-Math.PI/2;
  ctx.globalAlpha=1;ctx.strokeStyle=INK;ctx.lineWidth=5.5;ctx.beginPath();ctx.arc(x,y,r,a0,a0+TAU*k);ctx.stroke();ctx.strokeStyle=C.yellow;ctx.lineWidth=2.8;ctx.stroke();
  if(full){dGlow(x,y,r*2.6,C.yellow,.45+.2*Math.sin(VT*9));for(let i=0;i<8;i++){const a=VT*1.4+i/8*TAU,q=r+7+Math.sin(VT*8+i)*2;ctx.fillStyle=C.yellow;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(q+7),y+Math.sin(a)*(q+7));ctx.lineTo(x+Math.cos(a+.14)*q,y+Math.sin(a+.14)*q);ctx.lineTo(x+Math.cos(a-.14)*q,y+Math.sin(a-.14)*q);ctx.fill()}}
  ctx.restore()}
function gainLight(n){if(P.beam>0||P.dead)return;const a=P.bl;P.bl=Math.min(100,P.bl+n);if(a<100&&P.bl>=100){A.ready();ringFx(P.x,P.y,C.yellow,12,90,.5)}}
function sweepBullets(max){let n=0;for(const b of eb){if(n++<max)spawnMotes(b.x,b.y,1);else burst(b.x,b.y,b.col,1,70,.3,2)}eb.length=0}
function clarao(){if(P.bl<100||P.dead||!boss||boss.gone)return;P.bl=0;P.beam=BEAM;CFG.clar=(CFG.clar||0)+1;P.inv=Math.max(P.inv,BEAM+.35);sweepBullets(36);lasers.length=0;
  A.burst();G.slowmo=.22;G.zoom=2;G.shake=16;G.flash=.45;G.flashCol=C.yellow;ringFx(P.x,P.y,BONE,10,420,.6);ringFx(P.x,P.y,C.yellow,10,260,.5);addScore(500)}
const beamAng=()=>Math.atan2(boss.y+45-P.y,boss.x-P.x);
function beamUpdate(dt){if(!(P.beam>0))return;P.beam-=dt;G.shake=Math.max(G.shake,6);const dm=88*S.dmg*dt*comboDmg();boss.hp-=dm;boss.flash=.09;BG.kick=Math.min(14,BG.kick+90*dt);ACC.v+=dm;ACC.x=boss.x;ACC.y=boss.y+40;ACC.c=true;addCombo(dt*4);bossStrain(dm*.35);
  const a=beamAng();for(let i=eb.length-1;i>=0;i--)if(segDist(eb[i].x,eb[i].y,P.x,P.y,P.x+Math.cos(a)*1200,P.y+Math.sin(a)*1200)<50){burst(eb[i].x,eb[i].y,C.yellow,1,90,.3,2);eb.splice(i,1)}
  if(Math.random()<dt*40)chips(boss.x+rnd(-60,60),boss.y+rnd(0,90),2,[boss.col,BONE,C.yellow],420)}
function drawBeam(){if(!(P.beam>0)||!boss)return;const a=beamAng(),L=dist(P.x,P.y,boss.x,boss.y+45),k=Math.min(1,(BEAM-P.beam)*12,P.beam*5),o=Math.floor(VT*24)%2;
  ctx.save();ctx.translate(P.x,P.y);ctx.rotate(a);const sq=(w,c,j)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(6,0);for(let q=24;q<=L;q+=26)ctx.lineTo(q,-w*Math.min(1,q/110)+((q/26+j|0)%2?3:-3));ctx.lineTo(L+20,0);for(let q=L;q>=24;q-=26)ctx.lineTo(q,w*Math.min(1,q/110)+((q/26+j|0)%2?3:-3));ctx.fill()};
  sq(33*k,INK,o);sq(27*k,C.orange,o+1);sq(19*k,C.yellow,o);sq(9*k,'#fff6dc',o+1);ctx.restore();
  ctx.save();for(let i=0;i<=6;i++){const q=i/6;dGlow(lerp(P.x,boss.x,q),lerp(P.y,boss.y+45,q),110*k,C.orange,.32)}dGlow(boss.x,boss.y+45,230*k,C.yellow,.7);ctx.restore()}

/* ---------- atordoamento: golpes no ponto fraco cansam o guardião até ele abrir a guarda ---------- */
function bossStrain(d){if(!boss||boss.stun>0||boss.climax||F.state!=='play')return;boss.strain=(boss.strain||0)+d/(boss.max*(boss.tough||.24));if(boss.strain>=1)stagger()}
function stagger(){boss.strain=0;boss.tough=(boss.tough||.24)*1.25;boss.stun=2.7;threads.length=0;lasers.length=0;haz.length=0;sweepBullets(40);
  A.crack();G.slowmo=.45;G.zoom=1.8;G.shake=18;G.flash=.3;G.flashCol=boss.col;ringFx(boss.x,boss.y+40,BONE,20,380,.7);chips(boss.x,boss.y+40,26,[boss.col,BONE,INK],520);floatText(boss.x,boss.y+150,'AGORA!',C.yellow,34,1.1);addCombo(6);addScore(600)}
function stunUpdate(dt){if(boss.strain>0&&!(boss.stun>0))boss.strain=Math.max(0,boss.strain-dt*.018);
  if(boss.stun>0){boss.stun-=dt;if(Math.random()<dt*8)spawnMotes(boss.x+rnd(-90,90),boss.y+60,1);if(boss.stun<=0){boss.stun=0;ringFx(boss.x,boss.y+40,boss.col,30,300,.5);A.warn();if(F.state==='play'&&!threads.length)threads.push({gen:director(boss,.7),wait:0})}}}
/* o corpo inteiro reage: recua com os tiros, desaba quando atordoado */
function bodyPose(){const st=boss.stun>0?Math.min(1,boss.stun*3,(2.7-boss.stun)*6):0,k=BG.kick,cx=boss.x,cy=boss.y+40;ctx.translate(cx+(st?Math.sin(VT*31)*1.6*st:0),cy-k*.55+st*20);ctx.rotate(st*(.045+Math.sin(VT*2.4)*.025));ctx.scale(1+k*.0016,1-k*.0022-st*.02);ctx.translate(-cx,-cy);return st}
function drawDizzy(){if(!(boss.stun>0))return;for(let i=0;i<5;i++){const a=VT*3.4+i/5*TAU,x=boss.x+Math.cos(a)*92,y=boss.y-74+Math.sin(a)*20;dGlow(x,y,26,C.yellow,.7);flame(x,y,5,C.yellow,VT+i)}}

/* ---------- ponto fraco: o tiro alinhado passa por cima do corpo e só para nele ---------- */
function overBody(b){if(!boss||!boss.weak||boss.gone)return false;const w=boss.weak(),dx=w.x-b.x,dy=w.y-b.y,v=b.vx*b.vx+b.vy*b.vy,t=(dx*b.vx+dy*b.vy)/(v||1);return t>0&&dx*dx+dy*dy>w.r*w.r&&Math.hypot(dx-b.vx*t,dy-b.vy*t)<w.r-5}
function drawWeak(){if(!boss||!boss.weak||boss.gone||F.state!=='play'||P.dead)return;const w=boss.weak(),on=Math.abs(P.x-w.x)<w.r&&P.y>w.y;boss.aim=lerp(boss.aim||0,on?1:0,.18);const k=boss.aim,r=w.r+10-k*7+Math.sin(VT*4)*1.5;
  ctx.save();ctx.translate(w.x,w.y);ctx.rotate(VT*.35);for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);for(const[c,l]of[[INK,6],[k>.5?C.yellow:BONE,2.2]]){ctx.globalAlpha=.3+.7*k;ctx.strokeStyle=c;ctx.lineWidth=l;ctx.beginPath();ctx.arc(0,0,r,-.32,.32);ctx.stroke()}}ctx.restore()}
/* ---------- lança: o dedo que descansa carrega a próxima fagulha ---------- */
function lance(){pb.push({x:P.x,y:P.y-14,vx:0,vy:-1150,dmg:11,ln:1});G.shake=Math.max(G.shake,4);ringFx(P.x,P.y-10,C.yellow,6,50,.25);A.nz(.12,.1,1400)}
function drawLance(b){dGlow(b.x,b.y,42,C.yellow,.8);for(const[c,w,l]of[[INK,10,40],[C.orange,7,34],[BONE,3.5,24]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(b.x,b.y-l*.6);ctx.lineTo(b.x+w,b.y-l*.05);ctx.lineTo(b.x,b.y+l);ctx.lineTo(b.x-w,b.y-l*.05);ctx.fill()}}
function drawCharge(){if(P.dead||F.state!=='play'||P.ch<.35)return;const k=(P.ch-.35)/.65,y=P.y-24-Math.sin(VT*6)*1.5;ctx.save();ctx.globalAlpha=k;if(P.ch>=1)dGlow(P.x,y,22,C.yellow,.7);for(const[c,w,l]of[[INK,6.5,13],[P.ch>=1?C.yellow:BONE,3.6,9]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(P.x,y-l*k);ctx.lineTo(P.x+w*k,y);ctx.lineTo(P.x,y+l*.5*k);ctx.lineTo(P.x-w*k,y);ctx.fill()}ctx.restore()}
/* ---------- caco de máscara: cai quando um selo racha; quem busca recupera um rosto ---------- */
let SHARD=null;
function shardUpdate(dt){const s=SHARD;if(!s)return;s.t+=dt;s.y+=62*dt;s.x=clamp(s.x+Math.cos(s.t*1.7)*70*dt,40,W-40);if(Math.random()<dt*9)fx.push({k:0,x:s.x+rnd(-8,8),y:s.y,vx:0,vy:-30,life:.6,max:.6,col:C.cyan,r:2.5});
  if(!P.dead&&dist(s.x,s.y,P.x,P.y)<36){SHARD=null;const h=P.hp<S.masks;if(h)P.hp++;else gainLight(35);floatText(P.x,P.y-34,h?'+1 MÁSCARA':'+LUZ',h?C.cyan:C.yellow,20,1);ringFx(P.x,P.y,h?C.cyan:C.yellow,10,130,.5);spawnMotes(P.x,P.y,8);A.ready()}else if(s.y>H+30)SHARD=null}
function drawShard(){const s=SHARD;if(!s)return;dGlow(s.x,s.y,52,C.cyan,.5+.2*Math.sin(VT*5));ctx.save();ctx.translate(s.x,s.y);ctx.rotate(Math.sin(s.t*2)*.3);ctx.scale(1.15,1.15);maskPath();ctx.fillStyle=INK;ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.fillStyle=BONE;ctx.fill();ctx.fillStyle=INK;for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*2,-1);ctx.lineTo(q*8,-4);ctx.lineTo(q*7,1);ctx.fill()}ctx.restore()}

/* ---------- vaga-lumes do caminho: o que você junta na travessia vira luz na próxima luta ---------- */
function fliesUpdate(dt,vel){const f=CR.fl||(CR.fl=[]);CR.fs=(CR.fs||0)-dt;if(CR.st==='walk'&&CR.t<5.2&&CR.fs<=0){CR.fs=.26;f.push({x:W+20,y:rnd(110,450),p:rnd(0,6),t:0})}
  for(let i=f.length-1;i>=0;i--){const m=f[i],d=dist(m.x,m.y,P.x,P.y);m.t+=dt;m.x-=(120+vel)*dt;m.y+=Math.cos(m.t*3+m.p)*50*dt;if(d<95){const k=1-Math.exp(-9*dt);m.x=lerp(m.x,P.x,k);m.y=lerp(m.y,P.y,k)}
    if(d<20){f.splice(i,1);CR.got=(CR.got||0)+1;G.gift=Math.min(60,CR.got*4);G.score+=50;A.mote(CR.got);P.glow=1;burst(m.x,m.y,C.yellow,5,130,.4,3);if(CR.got%5===0)floatText(P.x,P.y-30,CR.got+' luzes',C.yellow,18)}
    else if(m.x<-30)f.splice(i,1)}}
function drawFlies(){for(const m of CR.fl||[]){const b=.6+.4*Math.sin(m.t*7+m.p);dGlow(m.x,m.y,30,C.yellow,.75*b);ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(m.x,m.y,2.6,0,TAU);ctx.fill();const w=Math.sin(m.t*40)*4;ctx.fillStyle='rgba(241,230,205,.45)';ctx.beginPath();ctx.ellipse(m.x-4,m.y-4-w*.3,4,2,.6,0,TAU);ctx.ellipse(m.x+4,m.y-4-w*.3,4,2,-.6,0,TAU);ctx.fill()}}

/* ---------- olhos da faísca ---------- */
function eyes(x,y,s,lx=0,ly=0){const bl=(VT%3.7)<.13?.15:1;ctx.fillStyle=INK;for(const q of[-1,1]){ctx.beginPath();ctx.ellipse(x+q*1.9*s+lx*s,y+ly*s,.95*s,1.5*s*bl,0,0,TAU);ctx.fill()}}

/* ---------- ataques novos ---------- */
/* Bragamonte: paredes de pregos que cruzam o pátio, com uma fresta */
function* a1_wall(b){const n=3+b.phase;let g=clamp(P.y,350,560);
  for(let i=0;i<n;i++){const d=i%2?-1:1;g=clamp(g+rnd(-110,110),340,570);b.swing=1;A.warn();floatGap(d>0?26:W-26,g);yield .55;
    for(let y=285;y<H+10;y+=31)if(Math.abs(y-g)>62)sp(d>0?-16:W+16,y,d>0?0:Math.PI,235+b.phase*12,{k:1,r:7,col:Math.abs(y-g)<95?C.yellow:C.orange});
    A.nz(.2,.06,900);yield 1.35}
  yield 1.6}
function floatGap(x,y){for(let i=0;i<3;i++)fx.push({k:1,x,y,col:C.cyan,r:4,r2:26+i*16,life:.6+i*.12,max:.6+i*.12})}
/* Ozminda: filhotes de mariposa atraídos pela sua luz */
function* a2_moths(b){const n=9+b.phase*4;
  for(let i=0;i<n;i++){const s=i%2?1:-1;sp(b.x+s*rnd(150,330),b.y+rnd(-20,70),Math.PI/2+rnd(-.5,.5),120,{k:5,r:8,col:i%3?C.cyan:PAPER,sd:rnd(0,6),upd(q,dt){if(q.age<2.6){const a=Math.atan2(P.y-q.y,P.x-q.x),k=dt*1.5;q.vx=lerp(q.vx,Math.cos(a)*175,k);q.vy=lerp(q.vy,Math.sin(a)*175,k)}q.x+=Math.sin(q.age*7+q.sd)*46*dt}});yield .3}
  yield 2.2}
/* Rei: a roda de cadeiras fecha em volta de você; saia pela falha */
function* a3_roda(b){const n=2+b.phase;
  for(let w=0;w<n;w++){const cx=clamp(P.x,190,W-190),cy=clamp(P.y,300,H-150),a0=rnd(0,TAU),dir=w%2?1:-1,N=20;A.warn();
    for(let i=0;i<N;i++){if(i<5)continue;const a=a0+i/N*TAU;sp(cx+Math.cos(a)*300,cy+Math.sin(a)*300,0,0,{keep:1,r:7,col:i===5||i===N-1?C.yellow:'#a984a6',upd(q){const u=q.age/2.7,R=300*(1-Ez.in(clamp(u,0,1))*.97),an=a+dir*q.age*.62;if(u>=1){q.dead=1;return}q.x=cx+Math.cos(an)*R;q.y=cy+Math.sin(an)*R}})}
    yield 2.1}
  yield 1.4}
