'use strict';
/* GLITCH — movimento: curvas de tween, transições entre cenas, letras que caem no lugar e brilho */

/* ---------- curvas ---------- */
const Ez={
  out:k=>1-(1-k)**3,
  in:k=>k*k*k,
  io:k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,
  back:k=>1+2.4*(k-1)**3+1.4*(k-1)**2,
  elastic:k=>k<=0?0:k>=1?1:2**(-10*k)*Math.sin((k*10-.75)*TAU/3)+1
};
/* progresso 0..1 de um trecho que começa em a e dura d segundos */
const seg=(t,a,d,e=Ez.out)=>e(clamp((t-a)/d,0,1));

/* ---------- brilho: a cena é reduzida, só o claro sobrevive, e volta por cima como luz ---------- */
const BLM={a:document.createElement('canvas'),b:document.createElement('canvas'),ms:0,off:false};
BLM.a.width=BLM.b.width=192;BLM.a.height=BLM.b.height=128;BLM.x=BLM.a.getContext('2d');BLM.y=BLM.b.getContext('2d');
function bloom(k=.3){if(BLM.off)return;const{x,y,a,b}=BLM;
  x.globalCompositeOperation='copy';x.drawImage(cv,0,0,192,128);
  x.globalCompositeOperation='multiply';x.drawImage(a,0,0);
  y.globalCompositeOperation='copy';y.filter='blur(3px)';y.drawImage(a,0,0);y.filter='none';
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=k;ctx.imageSmoothingQuality='high';ctx.drawImage(b,0,0,W,H);ctx.restore()}
/* aparelho lento: primeiro cai a resolução, depois sai o brilho de tela */
function watchSpeed(dt){if(document.hidden||dt>.4)return;BLM.ms=lerp(BLM.ms||.016,dt,.03);BLM.slow=BLM.ms>.0215?(BLM.slow||0)+dt:0;
  if(BLM.slow>2){BLM.slow=0;BLM.ms=.016;if(QS>.8)QS=.8,resize();else if(!BLM.off)BLM.off=true;else if(QS>.6)QS=.6,resize()}}

/* ---------- a chama: a alma, o pavio e os lampiões usam o mesmo desenho ---------- */
function flame(x,y,r,col,t,lean=0,ink=true){
  const f=(q,k,c)=>{ctx.fillStyle=c;ctx.beginPath();const ty=y-q*2.1-Math.sin(t*17)*q*.18,tx=x-lean;ctx.moveTo(tx,ty);ctx.quadraticCurveTo(x+q*k,y-q*.5,x+q*.95,y+q*.2);ctx.arc(x,y+q*.2,q*.95,0,Math.PI);ctx.quadraticCurveTo(x-q*k,y-q*.5,tx,ty);ctx.fill()};
  if(ink)f(r*1.35,1.1,INK);f(r,1.1,col);f(r*.5,1.1,BONE)}

/* ---------- letras que caem, uma a uma ---------- */
function titleIn(s,x,y,size,col,t,o={}){
  const w=o.w||700,gap=o.gap??.045,chars=[...s];ctx.font=font(size,w,FT);const tot=ctx.measureText(s).width;let cx=x-(o.al==='left'?0:tot/2);
  chars.forEach((c,i)=>{ctx.font=font(size,w,FT);const cw=ctx.measureText(c).width,k=clamp((t-i*gap)/.42,0,1);
    if(k>0&&c!==' '){const e=Ez.back(k),a=Math.min(1,k*3)*(o.a??1);ctx.save();ctx.translate(cx+cw/2,y-(1-e)*size*.8+Math.sin(VT*2.1+i*.75)*size*.035*k);ctx.rotate((1-e)*(i%2?.35:-.35)+Math.sin(VT*1.7+i*1.3)*.022*k);
      const d=Math.max(1.5,size*.045);T(c,d,d,size,INK,'center',a,w,FT);T(c,0,0,size,col,'center',a,w,FT);ctx.restore()}
    cx+=cw})}

/* ---------- transições: a cena velha é uma gravura que sai da frente da nova ---------- */
const TR={c:document.createElement('canvas'),scene:null,t0:-9,kind:'',x:W/2,y:H/2,on:false,d:.8};
const TKIND={fight:'luz',cut:'corte',cross:'corte',skill:'folha',result:'folha',test:'folha',intro:'luz',final:'luz',title:'folha',end:'luz',relic:'folha',mapa:'luz',canto:'luz'};
function trBegin(kind){TR.c.width=cv.width;TR.c.height=cv.height;TR.c.getContext('2d').drawImage(cv,0,0);TR.kind=CFG.red?'some':kind;TR.t0=G.t;TR.on=true;TR.x=P?P.x:W/2;TR.y=P?P.y:H/2;TR.d=kind==='luz'?1:.8;if(kind==='folha')A.nz(.22,.05,2500);else if(kind==='corte')A.nz(.3,.06,1400);else A.nz(.5,.05,0,0,0,900)}
function trWatch(){if(TR.scene===G.scene)return;const first=TR.scene===null;TR.scene=G.scene;if(!first&&TKIND[G.scene])trBegin(TKIND[G.scene])}
function trDraw(){if(!TR.on)return;const k=(G.t-TR.t0)/TR.d;if(k>=1||k<0){TR.on=false;return}
  ctx.save();
  if(TR.kind==='some'){ctx.globalAlpha=1-k;ctx.drawImage(TR.c,0,0,W,H)}
  else if(TR.kind==='folha'){const e=Ez.in(k);ctx.translate(W/2,H*1.2);ctx.rotate(-e*.5);ctx.translate(-W/2-e*180,-H*1.2-e*H*1.25);ctx.fillStyle='rgba(12,9,8,.5)';ctx.fillRect(12,12,W,H);ctx.drawImage(TR.c,0,0,W,H)}
  else if(TR.kind==='corte'){const n=11,h=H/n,sx=TR.c.width/W;for(let i=0;i<n;i++){const q=Ez.in(clamp((k*1.5-i*.045),0,1));if(q>=1)continue;const dx=(i%2?1:-1)*q*(W+40);
      ctx.save();ctx.translate(dx,0);ctx.beginPath();const y=i*h;ctx.moveTo(0,y+Math.sin(i*9)*3);ctx.lineTo(W,y-Math.sin(i*7)*3);ctx.lineTo(W,y+h+.6-Math.sin(i*7+7)*3);ctx.lineTo(0,y+h+.6+Math.sin(i*9+9)*3);ctx.clip();ctx.drawImage(TR.c,0,0,W,H);ctx.restore()}}
  else{const e=Ez.io(k),R=e*1220,hole=(q)=>{for(let i=0;i<=44;i++){const a=i/44*TAU,r=q*(1+Math.sin(i*5.3)*.05+Math.sin(i*2.1+k*9)*.03);i?ctx.lineTo(TR.x+Math.cos(a)*r,TR.y+Math.sin(a)*r):ctx.moveTo(TR.x+Math.cos(a)*r,TR.y+Math.sin(a)*r)}};
    ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);hole(R);ctx.clip('evenodd');ctx.drawImage(TR.c,0,0,W,H);ctx.fillStyle=`rgba(12,9,8,${.75*e})`;ctx.fillRect(0,0,W,H);ctx.restore();
    ctx.globalAlpha=1-k;ctx.strokeStyle=INK;ctx.lineWidth=16;ctx.beginPath();hole(R);ctx.stroke();ctx.strokeStyle=C.yellow;ctx.lineWidth=5;ctx.stroke();ctx.globalAlpha=.6*(1-k);dGlow(TR.x,TR.y,R*1.25+40,C.orange)}
  ctx.restore();ctx.globalAlpha=1}
