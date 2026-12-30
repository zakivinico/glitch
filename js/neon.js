'use strict';
/* GLITCH — o visual do Glitch 2 (NEON): cidade à noite, chuva, fios, o sinal, inimigos e guardiões.
   Cor e forma andam juntas: ciano é redondo, magenta é losango, âmbar é pontudo (e fere sempre). */
const N2={cor:['#27e8ff','#ff34d2','#ffb52e'],ink:'#03050c',claro:'#eaf6ff',apagado:'#6f86b8',mono:'ui-monospace,"Cascadia Mono",Consolas,"DejaVu Sans Mono",monospace',fundos:{},spr:{},chuva:[]};
for(let i=0;i<110;i++)N2.chuva.push({x:Math.random(),y:Math.random(),v:.7+Math.random()*.7,l:10+Math.random()*22});

/* ---------- letras ---------- */
const n2Fs=s=>Math.max(s,MINF);
function n2T(s,x,y,size,col,al='center',peso=600,a=1){ctx.font=`${peso} ${n2Fs(size)}px ${N2.mono}`;ctx.textAlign=al;ctx.textBaseline='middle';ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.globalAlpha=1}
/* título com o desencontro ciano/magenta */
function n2Titulo(s,x,y,size,al='center',desvio=1){const d=size*.045*desvio*(1+(Math.sin(VT*13)>.96?2:0));n2T(s,x-d,y,size,N2.cor[0],al,900,.85);n2T(s,x+d,y+d*.4,size,N2.cor[1],al,900,.85);n2T(s,x,y,size,N2.claro,al,900)}
function n2Quebra(s,larg,size,peso=500){ctx.font=`${peso} ${n2Fs(size)}px ${N2.mono}`;const out=[];for(const par of s.split('\n')){let l='';for(const p of par.split(' ')){const t=l?l+' '+p:p;if(l&&ctx.measureText(t).width>larg){out.push(l);l=p}else l=t}out.push(l)}return out}
/* painel de vidro com cantos cortados */
function n2Painel(x,y,w,h,col,fundo='rgba(5,9,22,.88)',c=14){ctx.beginPath();ctx.moveTo(x+c,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h-c);ctx.lineTo(x+w-c,y+h);ctx.lineTo(x,y+h);ctx.lineTo(x,y+c);ctx.closePath();ctx.fillStyle=fundo;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=col;ctx.fillRect(x+w-46,y-1,30,4);ctx.fillRect(x+16,y+h-3,30,4)}
function n2Botao(b,sel){n2Painel(b.x,b.y,b.w,b.h,b.col,sel?hexA(b.col,.26):'rgba(5,9,22,.86)');if(sel){dGlow(b.x+10,b.y+b.h/2,b.h*.8,b.col,.55);dGlow(b.x+b.w-10,b.y+b.h/2,b.h*.8,b.col,.55)}
  if(b.sub){n2T(b.label,b.x+b.w/2,b.y+b.h*.34,22,N2.claro,'center',800);n2T(b.sub,b.x+b.w/2,b.y+b.h*.72,15,'#a9bde6','center',500)}else n2T(b.label,b.x+b.w/2,b.y+b.h/2+1,22,N2.claro,'center',800)}

/* ---------- fundo pronto (uma vez por tema e tamanho de tela) ---------- */
function n2Fundo(tema){
  const k=tema+'|'+cv.width+'x'+cv.height;if(N2.fundos[k])return N2.fundos[k];
  if(N2.tam!==cv.width+'x'+cv.height){N2.tam=cv.width+'x'+cv.height;N2.fundos={}}
  const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d');campo(x);
  const r=mb({titulo:7,f1:11,b1:13,f2:17,b2:19,f3:23,b3:29,fim:31}[tema]||5),x0=-VX,x1=W+VX,y0=-VY,y1=H+VY,hz=236;
  const acc={titulo:['#27e8ff','#ff34d2'],f1:['#27e8ff','#2a63ff'],b1:['#ffb52e','#ff34d2'],f2:['#ff34d2','#7a3cff'],b2:['#27e8ff','#7a3cff'],f3:['#7a3cff','#27e8ff'],b3:['#ffb52e','#27e8ff'],fim:['#2a63ff','#ff34d2']}[tema]||['#27e8ff','#ff34d2'];
  let g=x.createLinearGradient(0,y0,0,hz);g.addColorStop(0,'#03040d');g.addColorStop(.7,'#0b0f2a');g.addColorStop(1,hexA(acc[1],.5));x.fillStyle=g;x.fillRect(x0,y0,x1-x0,hz-y0);
  /* lua partida em faixas */
  const lx=tema==='titulo'?480:720,ly=tema==='titulo'?150:96;g=x.createLinearGradient(0,ly-80,0,ly+80);g.addColorStop(0,hexA(acc[0],.5));g.addColorStop(1,hexA(acc[1],.5));x.fillStyle=g;x.beginPath();x.arc(lx,ly,80,0,TAU);x.fill();x.fillStyle='#090c22';for(let i=0;i<7;i++)x.fillRect(lx-90,ly+8+i*11,180,2+i*.8);
  /* três planos de prédios */
  for(const[cor,alt,larg,jan,luz]of[['#0d1234',150,54,.10,.35],['#090d26',118,76,.14,.55],['#050818',78,110,.17,.8]]){
    for(let px=x0-20;px<x1;){const w=larg*(.55+r()*.8),h=alt*(.35+r()*.75),ty=hz-h;x.fillStyle=cor;x.fillRect(px,ty,w,h+1);
      if(r()<.4){x.fillRect(px+w*.45,ty-16-r()*26,2,30)}
      x.fillStyle=hexA(acc[r()<.5?0:1],.5*luz);x.fillRect(px,ty,w,1.4);
      for(let yy=ty+8;yy<hz-8;yy+=11)for(let xx=px+6;xx<px+w-8;xx+=10)if(r()<jan){x.fillStyle=hexA(r()<.62?'#9fdcff':r()<.5?'#ffcf7a':'#ff7ad9',luz*(.4+r()*.6));x.fillRect(xx,yy,4,5)}
      if(r()<.16&&w>44){const col=acc[r()<.5?0:1],nx=px+6,ny=ty+12+r()*h*.3;x.strokeStyle=col;x.lineWidth=2;x.strokeRect(nx,ny,w-12,14);x.fillStyle=hexA(col,.18);x.fillRect(nx,ny,w-12,14);for(let q=nx+5;q<nx+w-16;q+=7){x.fillStyle=col;x.fillRect(q,ny+4,3+r()*3,6)}}
      px+=w+r()*14}}
  /* chão molhado: o reflexo da cidade, esticado e quebrado */
  g=x.createLinearGradient(0,hz,0,y1);g.addColorStop(0,'#0a0f2c');g.addColorStop(.35,'#060a1c');g.addColorStop(1,'#03050e');x.fillStyle=g;x.fillRect(x0,hz,x1-x0,y1-hz);
  const esc=c.width/(W+2*VX),src=document.createElement('canvas');src.width=c.width;src.height=c.height;src.getContext('2d').drawImage(c,0,0);
  x.save();x.globalAlpha=.3;x.setTransform(1,0,0,1,0,0);const h0=(hz+VY)*esc;for(let i=0;i<52;i++){const sh=Math.max(2,3*esc),sy=h0-i*sh*.9,dy=h0+i*sh*1.5;if(sy<0||dy>c.height)break;x.globalAlpha=.34*(1-i/52);x.drawImage(src,0,sy,c.width,sh,Math.sin(i*2.3)*(2+i*.16)*esc,dy,c.width,sh*.8)}x.restore();
  for(let i=0;i<30;i++){const px=x0+r()*(x1-x0),w=2+r()*5,col=acc[r()<.5?0:1];g=x.createLinearGradient(0,hz,0,hz+80+r()*300);g.addColorStop(0,hexA(col,.3));g.addColorStop(1,hexA(col,0));x.fillStyle=g;x.fillRect(px,hz,w,400)}
  /* o que cada lugar tem */
  if(tema==='f1'||tema==='b1'){ /* portaria: caixas de correio e a grade de apartamentos nas bordas */
    for(const sx of[x0+14,x1-134]){x.fillStyle='rgba(4,7,18,.82)';x.fillRect(sx,150,120,190);x.strokeStyle=hexA(acc[0],.55);x.lineWidth=1.5;for(let i=0;i<3;i++)for(let j=0;j<5;j++){x.strokeRect(sx+8+i*36,158+j*35,30,28);x.fillStyle=hexA(acc[1],.5);x.fillRect(sx+14+i*36,166+j*35,18,2)}}}
  if(tema==='f2'||tema==='b2'){ /* corredor: portas em fila e o número do apartamento */
    for(const d of[-1,1])for(let i=0;i<3;i++){const w=70-i*16,h=210-i*44,px=d<0?x0+16+i*92:x1-16-w-i*92,py=hz+70-h;x.fillStyle='rgba(3,5,14,.9)';x.fillRect(px,py,w,h);x.strokeStyle=hexA(acc[i%2],.7-i*.18);x.lineWidth=2;x.strokeRect(px,py,w,h);x.beginPath();x.arc(px+w/2,py+h*.3,3,0,TAU);x.stroke();x.fillStyle=hexA(acc[0],.8-i*.2);x.font=`700 ${18-i*4}px ${N2.mono}`;x.textAlign='center';x.fillText(String(d<0?5-i:6+i),px+w/2,py+22)}}
  if(tema==='f3'||tema==='b3'){ /* arquivo: estantes de gavetas subindo pelo escuro */
    for(const d of[-1,1])for(let i=0;i<2;i++){const px=d<0?x0+8+i*84:x1-84-i*84,w=76;x.fillStyle='rgba(3,6,16,.9)';x.fillRect(px,70+i*30,w,300-i*30);for(let yy=76+i*30;yy<360;yy+=30){x.strokeStyle=hexA(acc[1],.4-i*.15);x.lineWidth=1.2;x.strokeRect(px+5,yy,w-10,24);x.fillStyle=hexA(acc[0],.6-i*.2);x.fillRect(px+w/2-10,yy+10,20,3)}}}
  /* linha do horizonte e um véu escuro onde se joga, para nada competir com o perigo */
  x.fillStyle=hexA(acc[0],.9);x.fillRect(x0,hz-1,x1-x0,2);g=x.createLinearGradient(0,hz-14,0,hz+22);g.addColorStop(0,hexA(acc[0],0));g.addColorStop(.45,hexA(acc[0],.3));g.addColorStop(1,hexA(acc[0],0));x.fillStyle=g;x.fillRect(x0,hz-14,x1-x0,36);
  x.fillStyle='rgba(3,5,14,.34)';x.fillRect(x0,hz+2,x1-x0,y1-hz);
  g=x.createRadialGradient(480,320,300,480,320,720);g.addColorStop(0,'rgba(2,3,10,0)');g.addColorStop(1,'rgba(2,3,10,.62)');x.fillStyle=g;x.fillRect(x0,y0,x1-x0,y1-y0);
  c.acc=acc;return N2.fundos[k]=c}

/* grade em perspectiva que vem na direção de quem joga */
function n2Grade(col,t){const hz=236,y1=H+VY;ctx.strokeStyle=col;ctx.lineWidth=1.2;ctx.globalAlpha=.2;ctx.beginPath();
  for(let i=-14;i<=14;i++){ctx.moveTo(480+i*14,hz);ctx.lineTo(480+i*14*11,hz+440)}ctx.stroke();
  for(let i=0;i<11;i++){const q=((i+(t*.45)%1)/11),y=hz+q*q*(y1-hz);ctx.globalAlpha=.07+q*.26;ctx.beginPath();ctx.moveTo(-VX,y);ctx.lineTo(W+VX,y);ctx.stroke()}
  ctx.globalAlpha=1}
function n2Chuva(t){ctx.strokeStyle='#9fc6ff';ctx.lineWidth=1.1;ctx.globalAlpha=.22;ctx.beginPath();const w=W+2*VX,h=H+2*VY;
  for(const g of N2.chuva){const y=((g.y+t*g.v)%1)*h-VY,x=((g.x-t*g.v*.12)%1+1)%1*w-VX;ctx.moveTo(x,y);ctx.lineTo(x-g.l*.2,y+g.l)}ctx.stroke();ctx.globalAlpha=1}
function n2Cena(tema,t,menos){const f=n2Fundo(tema);telaToda(f);n2Grade(f.acc[0],menos?0:t);if(!menos)n2Chuva(t)}

/* ---------- fios: trilhos onde o sinal encaixa ---------- */
function n2Fios(fios,p,t,alerta){
  for(const f of fios){const a=f.h?[-VX,f.p,W+VX,f.p]:[f.p,200,f.p,H+VY],mine=p.fio===f;
    ctx.lineCap='butt';ctx.strokeStyle='rgba(3,5,12,.8)';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[2],a[3]);ctx.stroke();
    ctx.strokeStyle=mine?'#ffffff':'#8fb4ff';ctx.lineWidth=alerta?3.4:2.2;ctx.stroke();
    ctx.strokeStyle='#eaf6ff';ctx.lineWidth=5;ctx.setLineDash([18,110]);ctx.lineDashOffset=-t*(mine?520:240);ctx.stroke();ctx.setLineDash([]);
    if(alerta||mine){const pz=alerta?.3+.25*Math.sin(t*14):.35;ctx.strokeStyle=hexA('#ffffff',pz);ctx.lineWidth=alerta?14:10;ctx.stroke()}
    for(let q=f.h?80:260;q<(f.h?W:H);q+=200){const x=f.h?q:f.p,y=f.h?f.p:q;ctx.fillStyle=N2.ink;ctx.fillRect(x-7,y-7,14,14);ctx.strokeStyle='#8fb4ff';ctx.lineWidth=1.6;ctx.strokeRect(x-7,y-7,14,14)}}}

/* ---------- tiros: desenhados uma vez, depois só carimbados ---------- */
function n2Forma(x,cor,r){x.beginPath();if(cor===0)x.arc(0,0,r,0,TAU);else if(cor===1){x.moveTo(0,-r*1.35);x.lineTo(r*1.1,0);x.lineTo(0,r*1.35);x.lineTo(-r*1.1,0);x.closePath()}else{for(let i=0;i<8;i++){const a=i/8*TAU,q=i%2?r*.55:r*1.45;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath()}}
function n2Spr(cor){if(N2.spr[cor])return N2.spr[cor];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),col=N2.cor[cor];x.translate(32,32);
  const g=x.createRadialGradient(0,0,4,0,0,30);g.addColorStop(0,hexA(col,.75));g.addColorStop(1,hexA(col,0));x.fillStyle=g;x.beginPath();x.arc(0,0,30,0,TAU);x.fill();
  n2Forma(x,cor,12);x.fillStyle=N2.ink;x.fill();x.lineWidth=5;x.strokeStyle=col;x.stroke();
  if(cor===2){x.fillStyle=col;x.fill()}n2Forma(x,cor,cor===2?5:4.5);x.fillStyle='#fff';x.fill();return N2.spr[cor]=c}
function n2Tiros(tiros,pol){for(const b of tiros){const s=b.r*5.4,mesma=b.cor===pol;if(mesma)ctx.globalAlpha=.55;ctx.drawImage(n2Spr(b.cor),b.x-s/2,b.y-s/2,s,s);if(mesma)ctx.globalAlpha=1}}
function n2Meus(meus){ctx.lineCap='round';for(const cor of[0,1]){ctx.strokeStyle=N2.cor[cor];ctx.lineWidth=5;ctx.globalAlpha=.45;ctx.beginPath();let n=0;for(const b of meus)if(b.cor===cor){ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.02,b.y-b.vy*.02);n++}if(n){ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1.8;ctx.globalAlpha=.9;ctx.stroke()}}ctx.globalAlpha=1;ctx.lineCap='butt'}

/* ---------- perigos: primeiro o aviso (contorno tracejado que enche), depois o golpe ---------- */
function n2Listras(x,y,w,h,col,t){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.strokeStyle=col;ctx.lineWidth=7;ctx.globalAlpha*=.34;ctx.beginPath();const o=(t*60)%28;for(let q=x-h+o;q<x+w;q+=28){ctx.moveTo(q,y+h);ctx.lineTo(q+h,y)}ctx.stroke();ctx.restore()}
function n2Perigo(h,pol,t,fios){
  const col=N2.cor[h.cor],pre=h.t<h.aviso,pr=clamp(h.t/h.aviso,0,1),mesma=h.cor===pol,fim=h.t-h.aviso-h.dura;if(fim>.25)return;
  const fade=fim>0?1-fim*4:1,pisca=Math.sin(h.t*22)>0?1:.55;ctx.save();ctx.globalAlpha=fade*(mesma&&!pre?.4:1);
  if(h.k==='rect'){const[x,y]=g2Pos(h,h.t);
    if(pre){ctx.fillStyle=hexA(col,.07+.14*pr);ctx.fillRect(x,y,h.w,h.h);ctx.fillStyle=hexA(col,.3);ctx.fillRect(x,y+h.h*(1-pr),h.w,3);ctx.strokeStyle=col;ctx.globalAlpha=pisca;ctx.lineWidth=2.5;ctx.setLineDash([10,7]);ctx.strokeRect(x+1,y+1,h.w-2,h.h-2);ctx.setLineDash([]);
      if(h.vx||h.vy)n2T(h.vx>0?'»»':h.vx<0?'««':'▼▼',clamp(x+h.w/2,40,W-40),clamp(y+h.h/2,30,H-30),26,col,'center',900,pisca)}
    else{ctx.fillStyle=hexA(col,.3);ctx.fillRect(x,y,h.w,h.h);n2Listras(x,y,h.w,h.h,col,t);ctx.strokeStyle=col;ctx.lineWidth=4;ctx.strokeRect(x+2,y+2,h.w-4,h.h-4);ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.strokeRect(x+5,y+5,h.w-10,h.h-10)}
    if(h.rot&&(h.w>=90&&h.h>=40))n2T(h.rot,x+h.w/2,y+h.h/2,18,pre?col:'#fff','center',800,pre?.7:1)}
  else if(h.k==='circ'){
    if(pre){ctx.fillStyle=hexA(col,.06+.14*pr);ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.setLineDash([9,7]);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=pisca;ctx.beginPath();ctx.arc(h.x,h.y,h.r*(2-pr),0,TAU);ctx.lineWidth=1.6;ctx.stroke();ctx.beginPath();for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){ctx.moveTo(h.x+a*8,h.y+b*8);ctx.lineTo(h.x+a*20,h.y+b*20)}ctx.stroke()}
    else{ctx.fillStyle=hexA(col,.34);ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();ctx.beginPath();for(let i=0;i<12;i++){const a=i/12*TAU+t*2,q=h.r*(i%2?.5:.88);ctx.lineTo(h.x+Math.cos(a)*q,h.y+Math.sin(a)*q)}ctx.closePath();ctx.strokeStyle='#fff';ctx.lineWidth=1.6;ctx.stroke()}
    if(h.rot){ctx.translate(h.x,h.y);ctx.rotate(-.18);n2T(h.rot,0,0,18,pre?col:'#fff','center',900,pre?.75:1)}}
  else if(h.k==='linha'){const a=h.ang+h.vr*Math.max(0,h.t-h.aviso),ex=h.x+Math.cos(a)*1300,ey=h.y+Math.sin(a)*1300;ctx.beginPath();ctx.moveTo(h.x,h.y);ctx.lineTo(ex,ey);
    if(pre){ctx.strokeStyle=hexA(col,.18);ctx.lineWidth=h.w;ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.setLineDash([14,10]);ctx.lineDashOffset=-t*80;ctx.globalAlpha=pisca;ctx.stroke();ctx.setLineDash([]);
      if(h.vr){const s=Math.sign(h.vr);for(const q of[190,330]){const b=a+s*(.1),x=h.x+Math.cos(b)*q,y=h.y+Math.sin(b)*q;n2T(s>0?'↻':'↺',x,y,26,col,'center',900,pisca)}}}
    else{ctx.strokeStyle=hexA(col,.35);ctx.lineWidth=h.w+10;ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=h.w*.7;ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.setLineDash(h.cor===1?[16,6]:[2,0]);ctx.stroke();ctx.setLineDash([])}}
  else if(h.k==='parede'){const y=g2Pos(h,h.t)[1],partes=h.vao!=null?[[-VX,h.vao-h.larg/2],[h.vao+h.larg/2,W+VX]]:[[-VX,W+VX]];
    for(const[a,b]of partes){if(pre){ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.globalAlpha=pisca;ctx.setLineDash([12,9]);ctx.beginPath();ctx.moveTo(a,y+h.h/2);ctx.lineTo(b,y+h.h/2);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=hexA(col,.12);ctx.fillRect(a,y,b-a,h.h)}
      else{ctx.fillStyle=hexA(col,.42);ctx.fillRect(a,y,b-a,h.h);ctx.fillStyle=col;ctx.fillRect(a,y,b-a,3);ctx.fillRect(a,y+h.h-3,b-a,3);ctx.fillStyle='#fff';for(let q=a+((t*90)%34);q<b-10;q+=34){ctx.save();ctx.translate(q+5,y+h.h/2);n2Forma(ctx,h.cor,6);ctx.fill();ctx.restore()}}}
    if(pre&&h.vao!=null){ctx.globalAlpha=1;n2T('▼ vão ▼',h.vao,y+h.h+22,17,'#fff','center',800,pisca)}}
  else if(h.k==='piso'){
    if(pre){ctx.fillStyle=hexA(col,.05+.15*pr);ctx.fillRect(-VX,-VY,W+2*VX,H+2*VY);ctx.strokeStyle=col;ctx.lineWidth=8;ctx.globalAlpha=pisca;ctx.strokeRect(-VX+4,-VY+4,(W+2*VX-8),(H+2*VY-8));n2T('PISO VAI CARREGAR  ·  ENCAIXE NUM FIO',480,150,24,col,'center',900);ctx.globalAlpha=1;ctx.fillStyle=col;ctx.fillRect(320,172,320*(1-pr),6)}
    else{ctx.fillStyle=hexA(col,.3);ctx.fillRect(-VX,-VY,W+2*VX,H+2*VY);ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<16;i++){let x=-VX+Math.random()*(W+2*VX),y=200+Math.random()*(H-200);ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=rnd(-34,34);y+=rnd(-22,22);ctx.lineTo(x,y)}}ctx.stroke()}}
  ctx.restore()}

/* ---------- personagens: cada peça é pintada uma vez (volume, material, detalhe) e depois só se move ---------- */
const N2P={};
function n2Peca(k,w,h,fn){const esc=Math.min(4,Math.max(1,Math.round(EP*N2.zoom*4)/4)),id=k+'@'+esc;let c=N2P[id];
  if(!c){c=N2P[id]=document.createElement('canvas');c.width=Math.ceil(w*esc);c.height=Math.ceil(h*esc);const x=c.getContext('2d');x.scale(esc,esc);x.translate(w/2,h/2);x.lineJoin='round';x.lineCap='round';fn(x);c.w=w;c.h=h}return c}
N2.zoom=1;
/* carimba a peça no centro atual; levando dano, ela estoura em branco */
function n2Poe(c,flash){ctx.drawImage(c,-c.w/2,-c.h/2,c.w,c.h);if(flash>0){if(!c.br){const b=c.br=document.createElement('canvas');b.width=c.width;b.height=c.height;const x=b.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#fff';x.fillRect(0,0,b.width,b.height)}const a=ctx.globalAlpha;ctx.globalAlpha=a*Math.min(.65,+flash);ctx.drawImage(c.br,-c.w/2,-c.h/2,c.w,c.h);ctx.globalAlpha=a}}
const n2Grad=(x,x0,y0,x1,y1,...c)=>{const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g};
const n2Bola=(x,cx,cy,r,...c)=>{const g=x.createRadialGradient(cx-r*.38,cy-r*.42,r*.06,cx,cy,r);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g};
/* um volume: luz de cima à esquerda, borda acesa pela rua do outro lado, sombra e contorno */
function n2Vol(x,traco,claro,escuro,luz,raio=60){
  x.beginPath();traco(x);x.fillStyle=n2Grad(x,-raio*.6,-raio,raio*.5,raio,claro,escuro);x.fill();
  x.save();x.clip();x.lineWidth=5;x.strokeStyle='rgba(220,235,255,.34)';x.translate(2.4,2.8);x.beginPath();traco(x);x.stroke();
  if(luz){x.translate(-5,-5.6);x.strokeStyle=hexA(luz,.85);x.beginPath();traco(x);x.stroke()}x.restore();
  x.beginPath();traco(x);x.lineWidth=1.6;x.strokeStyle='#02040a';x.stroke()}
const n2Rr=(px,py,w,h,r)=>x=>{x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()};
const n2Pts=(...p)=>x=>{x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath()};
const n2Circ=(cx,cy,r)=>x=>{x.moveTo(cx+r,cy);x.arc(cx,cy,r,0,TAU)};
function n2Parafuso(x,px,py,r=3){x.fillStyle=n2Bola(x,px,py,r,'#e8eefc','#3a4466','#0b0f1f');x.beginPath();x.arc(px,py,r,0,TAU);x.fill();x.strokeStyle='#070a16';x.lineWidth=.9;x.beginPath();x.moveTo(px-r*.6,py-r*.3);x.lineTo(px+r*.6,py+r*.3);x.stroke()}
function n2Riscos(x,seed,w,h,n){const r=mb(seed);x.lineWidth=.7;for(let i=0;i<n;i++){const px=(r()-.5)*w,py=(r()-.5)*h,l=3+r()*9;x.strokeStyle=r()<.6?'rgba(200,215,255,.22)':'rgba(0,0,0,.45)';x.beginPath();x.moveTo(px,py);x.lineTo(px+l,py-l*(.3+r()*.4));x.stroke()}}
/* cabo grosso com brilho */
function n2Cabo(x0,y0,cx,cy,x1,y1,w,col){ctx.lineCap='round';for(const[c,l]of[['#04060f',w+3],['#2a3354',w],['rgba(190,210,255,.35)',w*.25]]){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(cx,cy,x1,y1);ctx.stroke()}if(col){ctx.strokeStyle=col;ctx.lineWidth=w*.5;ctx.setLineDash([4,22]);ctx.lineDashOffset=-VT*60;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(cx,cy,x1,y1);ctx.stroke();ctx.setLineDash([])}}
/* um olho: esclera de vidro, íris da cor, pupila que segue, pálpebra */
function n2Olho(ox,oy,r,col,lx,ly,aberto=1,bravo=0){
  ctx.save();ctx.translate(ox,oy);ctx.beginPath();ctx.ellipse(0,0,r,r*Math.max(.08,aberto),0,0,TAU);ctx.fillStyle='#050713';ctx.fill();ctx.clip();
  const d=Math.hypot(lx,ly)||1,px=lx/d*r*.34,py=ly/d*r*.34;dGlow(px,py,r*1.7,col,.9);ctx.fillStyle=col;ctx.beginPath();ctx.arc(px,py,r*.62,0,TAU);ctx.fill();ctx.fillStyle='#04060f';ctx.beginPath();ctx.ellipse(px,py,r*(bravo?.14:.27),r*.3,0,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px-r*.24,py-r*.26,r*.17,0,TAU);ctx.fill();
  if(bravo){ctx.fillStyle='#0a0e20';ctx.beginPath();ctx.moveTo(-r*1.2,-r*1.2);ctx.lineTo(r*1.2,-r*1.2);ctx.lineTo(r*1.2,-r*.75+bravo*r*.5);ctx.lineTo(-r*1.2,-r*.05*bravo-r*.75);ctx.fill()}
  ctx.restore();ctx.strokeStyle='#8fa0d0';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(ox,oy,r,r*Math.max(.08,aberto),0,0,TAU);ctx.stroke()}
const n2Pisca=(t,f)=>((t*.7+f)%3.1)<.13?.1:1;

/* ---------- o sinal: um bichinho de luz, com o plugue do cabo na cauda ---------- */
function n2Sinal(p,t,cor,a=1){
  const col=N2.cor[cor],tr=p.rastro,dor=p.dor||0,lx=p.ux||0,ly=p.uy||-.6;ctx.save();ctx.globalAlpha=a;ctx.lineCap='round';ctx.lineJoin='round';
  if(tr&&tr.length>4){for(const[lw,c,al,am]of[[9,col,.2,1],[3.2,col,.85,1],[1.2,'#fff',.75,-.7]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.globalAlpha=al*a;ctx.beginPath();const n=tr.length/2;
      for(let i=0;i<n;i++){const k=i/n,x=tr[i*2],y=tr[i*2+1]+(1-k)*(n-i)*1.4,w=Math.sin(i*1.9-t*26)*8*Math.sin(k*Math.PI)*am;i?ctx.lineTo(x+w,y):ctx.moveTo(x+w,y)}ctx.stroke()}
    ctx.globalAlpha=a;const n=tr.length/2;ctx.save();ctx.translate(tr[0],tr[1]+n*1.4);ctx.rotate(Math.atan2(tr[3]-tr[1]-1.4,tr[2]-tr[0]));ctx.fillStyle='#c9d4f5';ctx.fillRect(-9,-2,8,4);ctx.fillStyle='#232b4a';ctx.fillRect(-2,-4,9,8);ctx.fillStyle=col;ctx.fillRect(1,-4,2,8);ctx.restore()}
  dGlow(p.x,p.y,48,col,.7);ctx.translate(p.x+(dor>0?rnd(-3,3):0),p.y+(dor>0?rnd(-2,2):0));
  const resp=1+Math.sin(t*4.2)*.05,vel=Math.min(1,Math.hypot(p.x-(p.px??p.x),p.y-(p.py??p.y))/9),an=Math.atan2(ly,lx);
  ctx.rotate(an);ctx.scale(resp*(1+vel*.2),resp*(1-vel*.14));ctx.rotate(-an);
  /* membrana: redonda no ciano, lapidada no magenta (a forma diz o que ele atravessa) */
  const casca=n2Peca('casca'+cor,44,44,x=>{const forma=cor?n2Pts(0,-19,9,-11,17,0,10,11,0,18,-10,11,-17,0,-9,-11):n2Circ(0,0,16.5);
    x.beginPath();forma(x);x.fillStyle=n2Bola(x,0,0,19,'rgba(255,255,255,.95)',hexA(col,.92),hexA(col,.5),'rgba(8,12,34,.92)');x.fill();x.lineWidth=2.6;x.strokeStyle=col;x.stroke();
    x.save();x.clip();x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=.8;if(cor){for(const[q,w]of[[0,-19],[17,0],[0,18],[-17,0]]){x.beginPath();x.moveTo(q,w);x.lineTo(0,0);x.stroke()}}else for(const r of[11,13.5]){x.beginPath();x.arc(0,0,r,.3,1.9);x.stroke()}x.restore();
    x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(-6.5,-8,4.6,2.6,-.7,0,TAU);x.fill()});
  /* duas antenas que balançam */
  for(const q of[-1,1]){const ox=q*7-lx*6,oy=-21-ly*4+Math.sin(t*5+q)*2;ctx.strokeStyle=col;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(q*5,-13);ctx.quadraticCurveTo(q*6,-21,ox,oy);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ox,oy,2,0,TAU);ctx.fill()}
  n2Poe(casca,dor>0&&Math.floor(dor*24)%2);
  const ab=dor>0?.3:n2Pisca(t,.3);for(const q of[-1,1]){const ex=q*5.2+lx*3.4,ey=-1+ly*3;ctx.fillStyle='#050716';ctx.beginPath();ctx.ellipse(ex,ey,2.9,3.9*ab,q*.1,0,TAU);ctx.fill();if(ab>.5){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-.8,ey-1.4,1.1,0,TAU);ctx.fill()}}
  /* a voz que ele carrega: a onda no peito é o ponto que se fere */
  ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.beginPath();for(let i=-5;i<=5;i+=2.5){const h=(1+Math.abs(Math.sin(i*.9+t*11))*3)*(1-Math.abs(i)/8);ctx.moveTo(i,8.5-h);ctx.lineTo(i,8.5+h)}ctx.stroke();
  ctx.restore()}

/* ---------- inimigos comuns ---------- */
const N2NOME={ronda:'RONDA',torre:'TORRE',elo:'ELO',corta:'CORTE',semea:'SEMEADOR'};
function n2CorpoInimigo(e,t,p){
  const col=N2.cor[e.cor],c=e.cor,fl=e.flash>0,dx=p.x-e.x,dy=p.y-e.y,dist_=Math.hypot(dx,dy),an=Math.atan2(dy,dx),f=(e.max||1)*.37;
  if(e.k==='ronda'){ /* cão de guarda voador: carapaça em gomos, asas que batem, um olho em fenda */
    const bote=dist_<130;ctx.rotate(an);ctx.translate(fl?-4:0,Math.sin(t*9+f)*1.5);
    const chama=9+Math.random()*9;for(const q of[-6,6]){dGlow(-19,q,10,col,.9);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-15,q-2.4);ctx.lineTo(-15-chama,q);ctx.lineTo(-15,q+2.4);ctx.fill()}
    for(const q of[-1,1]){ctx.save();ctx.translate(-1,q*7);ctx.scale(1,q);ctx.rotate((bote?-.35:0)+Math.sin(t*14+f)*.18);ctx.translate(-6,11);
      n2Poe(n2Peca('asa'+c,36,30,x=>{n2Vol(x,n2Pts(9,-11,2,3,-15,13,-9,1,-6,-9),'#55618c','#10152a',col,16);x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=1;for(const[a,b]of[[-9,1],[-12,9],[-3,3]]){x.beginPath();x.moveTo(5,-9);x.lineTo(a,b);x.stroke()}x.fillStyle=col;x.beginPath();x.arc(-13,11,1.8,0,TAU);x.fill()}),fl);ctx.restore()}
    n2Poe(n2Peca('ronda'+c,52,40,x=>{n2Vol(x,q=>{q.moveTo(22,0);q.bezierCurveTo(16,-13,0,-15,-12,-10);q.quadraticCurveTo(-18,0,-12,10);q.bezierCurveTo(0,15,16,13,22,0);q.closePath()},'#6a77a6','#141a33',col,16);
      x.lineWidth=1.2;for(const q of[-7,-1]){x.strokeStyle='#05081a';x.beginPath();x.moveTo(q,-12);x.quadraticCurveTo(q+5,0,q,12);x.stroke();x.strokeStyle='rgba(215,230,255,.3)';x.beginPath();x.moveTo(q+1.4,-11);x.quadraticCurveTo(q+6.4,0,q+1.4,11);x.stroke()}
      n2Vol(x,n2Pts(7,-9,19,-4,20,4,7,9,11,0),'#232b4d','#070a18',null,10);n2Parafuso(x,-10,-5,1.8);n2Parafuso(x,-10,5,1.8);n2Riscos(x,c+3,24,18,9);
      x.strokeStyle='#8b98c4';x.lineWidth=1.2;for(const q of[-1,1]){x.beginPath();x.moveTo(8,q*11);x.quadraticCurveTo(14,q*19,22,q*15);x.stroke()}}),fl);
    ctx.fillStyle='#04060f';ctx.fillRect(9,-6.5,6,13);dGlow(13,0,bote?20:13,col,1);ctx.fillStyle=bote?'#fff':col;ctx.beginPath();ctx.ellipse(12.5,Math.sin(an*3+t*2)*.8,2.2,bote?6.5:4.2,0,0,TAU);ctx.fill();ctx.fillStyle='#04060f';ctx.fillRect(11.6,-1.6,1.8,3.2);
    if(bote){ctx.strokeStyle='#dfe8ff';ctx.lineWidth=2;for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(18,q*5);ctx.quadraticCurveTo(27,q*8,26,q*(2+Math.abs(Math.sin(t*16))*2));ctx.stroke()}}}
  else if(e.k==='torre'){ /* câmera-lampião: tambor com viseira, lente que mira, cabo pendurado */
    const carga=e.mira>0?clamp(1-e.cd/1.1,0,1):0,ang=e.mira>0?e.ma:an,esq=Math.cos(ang)<0;
    n2Cabo(0,14,Math.sin(t*2+f)*14,32,Math.sin(t*1.5+f)*10,44,3.2,col);
    n2Poe(n2Peca('torrebase'+c,56,30,x=>{x.translate(0,0);n2Vol(x,q=>{q.ellipse(0,3,22,8,0,0,TAU)},'#4a5478','#0d1124',col,10);x.fillStyle=col;for(const q of[-14,0,14]){x.beginPath();x.arc(q,6,1.8,0,TAU);x.fill()}n2Vol(x,n2Rr(-7,-10,14,12,3),'#6b769f','#1a2040',null,8)}),fl);
    ctx.translate(fl?rnd(-3,3):0,-4+Math.sin(t*2.4+f)*1.6);ctx.rotate(ang);if(esq)ctx.scale(1,-1);ctx.translate(-carga*3,0);
    n2Poe(n2Peca('torre'+c,60,48,x=>{n2Vol(x,n2Rr(-20,-13,34,27,10),'#737fac','#151b35',col,18);x.strokeStyle='#05081a';x.lineWidth=1.6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-15+i*4,-6);x.lineTo(-17+i*4,8);x.stroke()}
      n2Vol(x,n2Circ(14,1,11),'#9aa6cf','#1c2342',null,11);x.fillStyle='#04060f';x.beginPath();x.arc(15,1,7.4,0,TAU);x.fill();n2Parafuso(x,0,-8,2);n2Parafuso(x,0,9,2);n2Riscos(x,c+9,30,20,8);
      n2Vol(x,n2Pts(-18,-12,-12,-19,22,-15,26,-9,4,-10),'#3b4568','#0c1022',col,16);x.fillStyle=col;x.fillRect(-12,-16,9,2)}),fl);
    const r=5.6-carga*2.6;dGlow(16,1,10+carga*16,col,.7+carga*.3);ctx.fillStyle=col;ctx.beginPath();ctx.arc(16.5,1,r,0,TAU);ctx.fill();ctx.fillStyle=carga>.6?'#fff':'#04060f';ctx.beginPath();ctx.arc(17,1,r*.42,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(13.6,-2.6,1.5,0,TAU);ctx.fill();
    ctx.fillStyle='#2a3254';ctx.fillRect(9,-13+carga*-4+(n2Pisca(t,f)<1?9:0),17,3.4);
    if(carga>0){ctx.fillStyle=col;for(let i=0;i<7;i++){const q=(t*2.6+i/7)%1,b=i*.9+t,d=(1-q)*30;ctx.globalAlpha=q*carga;ctx.fillRect(28+Math.cos(b)*d,1+Math.sin(b)*d,2.6,2.6)}ctx.globalAlpha=1}}
  else if(e.k==='elo'){ /* algema viva: duas garras e um olho no meio */
    const ab=.5+Math.sin(t*3.4+e.ang*3)*.2;ctx.rotate(Math.atan2((e.cy??p.y)-e.y,(e.cx??p.x)-e.x));ctx.translate(fl?-3:0,0);
    for(const q of[-1,1]){ctx.save();ctx.scale(1,q);ctx.translate(-4,6);ctx.rotate(ab);ctx.scale(1.3,1.3);
      n2Poe(n2Peca('garra'+c,56,40,x=>{n2Vol(x,z=>{z.moveTo(-6,-2);z.bezierCurveTo(-4,12,12,16,23,4);z.lineTo(18,4);z.lineTo(17,0);z.bezierCurveTo(12,8,4,8,3,-1);z.closePath()},'#8792bd','#171d38',col,14);x.fillStyle='#e6ecff';x.beginPath();x.moveTo(23,4);x.lineTo(20,-3);x.lineTo(16,3);x.fill();n2Parafuso(x,-1,1,2.4);x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=1;for(const i of[4,9]){x.beginPath();x.moveTo(i,6);x.lineTo(i+2,11);x.stroke()}}),fl);ctx.restore()}
    n2Poe(n2Peca('elo'+c,30,30,x=>{n2Vol(x,n2Circ(0,0,11),'#7d89b4','#10152c',col,11);x.strokeStyle='#05081a';x.lineWidth=1.3;x.beginPath();x.arc(0,0,8.6,0,TAU);x.stroke();for(let i=0;i<6;i++)n2Parafuso(x,Math.cos(i/6*TAU+.5)*9.8,Math.sin(i/6*TAU+.5)*9.8,1.1)}),fl);
    ctx.rotate(-Math.atan2((e.cy??p.y)-e.y,(e.cx??p.x)-e.x));n2Olho(0,0,8,col,dx,dy,n2Pisca(t,e.ang),fl?0:.5)}
  else if(e.k==='corta'){ /* tesoura de cabos: abre antes de cortar */
    const pre=clamp(1-(e.cd-.1)/1,0,1),ab=e.cd>2.9?.05:.32+pre*.55+Math.sin(t*3+f)*.05;ctx.translate(fl?rnd(-3,3):0,Math.sin(t*3+f)*2);ctx.rotate(an);
    for(const q of[-1,1]){ctx.save();ctx.scale(1,q);ctx.rotate(ab);
      n2Poe(n2Peca('lamina'+c,84,30,x=>{n2Vol(x,n2Pts(-4,-4,38,-1,12,6,-4,5),'#eef2ff','#4a567e',null,10);x.strokeStyle=col;x.lineWidth=1.8;x.beginPath();x.moveTo(6,-3);x.lineTo(37,-1);x.stroke();x.strokeStyle='rgba(10,14,34,.7)';x.lineWidth=1;x.beginPath();x.moveTo(2,1);x.lineTo(24,1.4);x.stroke();
        n2Vol(x,z=>{z.ellipse(-26,7,11,8,.35,0,TAU)},'#5c6895','#12172e',col,9);x.fillStyle='#070a18';x.beginPath();x.ellipse(-26,7,5.6,3.6,.35,0,TAU);x.fill();n2Vol(x,n2Pts(-18,1,-2,-4,0,4,-18,8),'#4a547c','#141a33',null,8)}),fl);ctx.restore()}
    n2Poe(n2Peca('corta'+c,32,32,x=>{n2Vol(x,n2Circ(0,0,12.5),'#7f8bb8','#121833',col,12);for(let i=0;i<8;i++){const a=i/8*TAU;x.strokeStyle='#05081a';x.lineWidth=1.5;x.beginPath();x.moveTo(Math.cos(a)*9,Math.sin(a)*9);x.lineTo(Math.cos(a)*12,Math.sin(a)*12);x.stroke()}}),fl);
    ctx.rotate(-an);n2Olho(0,0,7.8,pre>.7?N2.cor[2]:col,dx,dy,n2Pisca(t,f),fl?0:.4+pre*.6)}
  else{ /* semeador: água-viva de cabos, sonolenta, carregando minas */
    const incha=1+Math.max(0,.45-(e.cd??9))*.55+Math.sin(t*2.6+f)*.05;ctx.translate(fl?rnd(-3,3):0,Math.sin(t*2+f)*2.4);
    for(let i=0;i<5;i++){const q=(i-2)*8,fim=q*1.5+Math.sin(t*2.6+i*1.4)*7,y1=28+(i%2)*7;n2Cabo(q,7,q+Math.sin(t*3+i)*9,18,fim,y1,2.6,i%2?null:col);
      if(!(i%2)){ctx.save();ctx.translate(fim,y1+3);ctx.rotate(t+i);dGlow(0,0,11,N2.cor[2],.7);ctx.fillStyle=N2.cor[2];n2Forma(ctx,2,4);ctx.fill();ctx.fillStyle='#2a1600';ctx.beginPath();ctx.arc(0,0,1.7,0,TAU);ctx.fill();ctx.restore()}}
    ctx.scale(incha,2-incha);
    n2Poe(n2Peca('semea'+c,60,48,x=>{const sino=z=>{z.moveTo(-23,8);z.bezierCurveTo(-27,-27,27,-27,23,8);z.quadraticCurveTo(17,14,11,9);z.quadraticCurveTo(5,15,0,9);z.quadraticCurveTo(-5,15,-11,9);z.quadraticCurveTo(-17,14,-23,8);z.closePath()};
      x.beginPath();sino(x);x.fillStyle=n2Bola(x,0,-2,27,hexA(col,.85),'rgba(48,60,110,.95)','rgba(10,14,36,.96)');x.fill();x.save();x.clip();x.strokeStyle=hexA(col,.45);x.lineWidth=1;for(const q of[-12,0,12]){x.beginPath();x.moveTo(0,-20);x.quadraticCurveTo(q*1.8,-6,q*1.5,12);x.stroke()}
      x.fillStyle=n2Bola(x,0,-9,9,'#fff0c0',N2.cor[2],'rgba(120,60,0,0)');x.beginPath();x.arc(0,-9,9,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-12,-11,6,3,-.8,0,TAU);x.fill();x.restore();x.beginPath();sino(x);x.strokeStyle=col;x.lineWidth=1.8;x.stroke();
      n2Vol(x,n2Rr(-20,5,40,6,3),'#4c577e','#141a33',null,6);for(const q of[-14,-5,5,14])n2Parafuso(x,q,8,1.3)}),fl);
    const sono=e.cd<.45?1:.42*n2Pisca(t,f);for(const q of[-1,1]){n2Olho(q*8,-1,4.6,col,dx,dy,sono);ctx.strokeStyle='#0a0e22';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(q*13,-4+sono*-2);ctx.lineTo(q*3,-5+sono*-3);ctx.stroke()}}}
function n2Inimigo(e,t,p){
  const col=N2.cor[e.cor],nasce=e.t<e.aviso;ctx.save();ctx.translate(e.x,e.y);
  if(nasce){const k=e.t/e.aviso;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(0,0,e.r*(3-2*k),t*3,t*3+TAU);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=.2+.5*k;ctx.fillStyle=col;for(let i=0;i<5;i++)ctx.fillRect(rnd(-e.r,e.r),rnd(-e.r,e.r),rnd(4,16),2);ctx.globalAlpha=k*.6;const q=.5+.5*k;ctx.scale(q,q)}
  dGlow(0,0,e.r*2.4,col,.3);ctx.scale(1.12,1.12);n2CorpoInimigo(e,t,p);ctx.restore();
  if(e.mira>0){ctx.strokeStyle=col;ctx.lineWidth=2;ctx.setLineDash([3,9]);ctx.lineDashOffset=-t*60;ctx.globalAlpha=clamp(e.mira*2,0,1);ctx.beginPath();ctx.moveTo(e.x+Math.cos(e.ma)*34,e.y-4+Math.sin(e.ma)*34);ctx.lineTo(e.x+Math.cos(e.ma)*900,e.y+Math.sin(e.ma)*900);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
  if(!nasce&&e.hp<e.max&&e.k!=='elo'){ctx.fillStyle='rgba(3,5,12,.8)';ctx.fillRect(e.x-18,e.y-e.r-14,36,5);ctx.fillStyle=col;ctx.fillRect(e.x-17,e.y-e.r-13,34*clamp(e.hp/e.max,0,1),3)}}
/* o que cai: o corpo se parte em fatias que escorregam, giram e somem */
function n2Restos(restos,t){for(const r of restos){const k=r.t/r.dur,cai=r.t*r.t*420;ctx.save();ctx.globalAlpha=clamp(1.6-k*1.6,0,1);
    for(let i=0;i<4;i++){const d=(i%2?1:-1)*(k*34+i*3);ctx.save();ctx.translate(r.e.x+d+r.vx*r.t,r.e.y+cai*(.5+i*.22)+r.vy*r.t);ctx.rotate(d*.012);ctx.beginPath();ctx.rect(-60,-40+i*20,120,20);ctx.clip();if(r.sinal)n2Sinal({x:0,y:0},t,r.e.cor,ctx.globalAlpha);else n2CorpoInimigo({...r.e,flash:r.t<.12?.1:0,x:r.e.x,y:r.e.y},t,{x:r.e.x,y:r.e.y+200});ctx.restore()}
    ctx.restore()}}

/* ---------- os três guardiões ---------- */
function n2Chefe(b,t,p){
  const col=N2.cor[b.cor],fl=b.flash>.025?.16:0,av=b.avisa>0?1:0,q=b.queda||0,resp=Math.sin(t*1.9)*.014,dano=b.fase;
  ctx.save();ctx.translate(b.x,b.y);if(b.quebra>0)ctx.translate(rnd(-5,5)*Math.min(1,b.quebra),rnd(-3,3)*Math.min(1,b.quebra));
  dGlow(0,10,200,col,.26);if(q){ctx.translate(0,q*q*230);ctx.rotate(q*q*.5);ctx.globalAlpha=clamp(1.7-q*1.7,0,1)}
  ctx.scale(1-resp,1+resp);(b.c==='porteiro'?n2Porteiro:b.c==='olho'?n2OlhoChefe:n2Arquivo)(b,t,p,col,fl,av,q,dano);
  ctx.restore()}
function n2Faiscas(t,n,w,h){ctx.strokeStyle='#cfe8ff';ctx.lineWidth=1.6;for(let i=0;i<n;i++){if(Math.sin(t*13+i*5)<.6)continue;let x=Math.sin(i*7.3)*w,y=Math.cos(i*4.1)*h;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=rnd(-11,11);y+=rnd(2,11);ctx.lineTo(x,y)}ctx.stroke();dGlow(x,y,14,'#8fd8ff',.8)}}
function n2Racha(x0,y0,l,a){const r=mb(x0*7+y0);ctx.strokeStyle='rgba(235,245,255,.75)';ctx.lineWidth=1.3;for(let k=0;k<3;k++){let x=x0,y=y0,d=a+(k-1)*1.3;ctx.beginPath();ctx.moveTo(x,y);for(let i=0;i<4;i++){d+=(r()-.5)*1.1;x+=Math.cos(d)*l/4;y+=Math.sin(d)*l/4;ctx.lineTo(x,y)}ctx.stroke()}}

/* PORTEIRO: o interfone de latão com quepe; a boca é o alto-falante, numa mão o fone, na outra o molho de chaves */
function n2Porteiro(b,t,p,col,fl,av,q,dano){
  const fala=b.fala||av,dx=p.x-b.x,dy=p.y-b.y;
  /* o fone, pendurado pelo cabo enrolado; sobe quando ele vai chamar */
  const fx=-132-Math.sin(t*1.4)*5+(av?26:0),fy=(av?6:50)+Math.sin(t*1.9)*5+q*90;
  ctx.strokeStyle='#04060f';ctx.lineWidth=6;const mola=(c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=60;i++){const k=i/60,u=1-k,x=u*u*-70+2*u*k*-150+k*k*fx+Math.cos(i*1.55)*6,y=u*u*66+2*u*k*130+k*k*(fy+40)+Math.sin(i*1.55)*4;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()};mola('#04060f',5);mola('#59648f',2.4);
  /* o molho de chaves */
  ctx.save();ctx.translate(114,28);n2Cabo(-34,-10,-8,22,6,20,11);ctx.translate(8,26);ctx.rotate(Math.sin(t*2.2)*.28+(b.quebra>0?Math.sin(t*30)*.5:0));
  n2Poe(n2Peca('chaves',86,110,x=>{x.translate(0,-30);x.strokeStyle='#e0b766';x.lineWidth=4;x.beginPath();x.arc(0,0,14,0,TAU);x.stroke();for(const[a,l]of[[-.5,42],[.05,54],[.55,38]]){x.save();x.rotate(a);x.translate(0,14);n2Vol(x,n2Pts(-3,0,3,0,3,l-12,10,l-12,10,l-7,3,l-7,3,l-4,8,l-4,8,l,-3,l),'#f1cf82','#6d4a1c',null,26);n2Vol(x,n2Circ(0,0,6),'#f1cf82','#6d4a1c',null,6);x.fillStyle='#120c04';x.beginPath();x.arc(0,0,2.4,0,TAU);x.fill();x.restore()}}),fl);ctx.restore();
  /* corpo: placa de latão escovado */
  n2Poe(n2Peca('porteiro',240,230,x=>{
    n2Vol(x,n2Rr(-92,-70,184,166,22),'#b9945a','#2b1d10',N2.cor[1],100);n2Vol(x,n2Rr(-78,-57,156,140,14),'#4a5070','#0d1022',N2.cor[0],80);
    x.lineWidth=.6;for(let i=-68;i<94;i+=3){x.strokeStyle=i%2?'rgba(255,230,180,.10)':'rgba(0,0,0,.16)';x.beginPath();x.moveTo(-90,i);x.lineTo(-80,i);x.moveTo(80,i);x.lineTo(90,i);x.stroke()}
    for(const[px,py]of[[-84,-61],[84,-61],[-84,87],[84,87]])n2Parafuso(x,px,py,5);n2Riscos(x,4,170,150,46);
    n2Vol(x,n2Rr(-54,16,108,46,10),'#141830','#04060f',null,30);for(let i=0;i<6;i++){x.fillStyle=n2Grad(x,0,21+i*7,0,25+i*7,'#c9a567','#3c2a12');x.beginPath();n2Rr(-47,21+i*7,94,4,2)(x);x.fill()}
    n2Vol(x,n2Rr(-42,68,84,17,4),'#e2c27e','#6b4a1e',null,14);x.fillStyle='#24160a';x.font=`900 10px ${N2.mono}`;x.textAlign='center';x.textBaseline='middle';x.fillText('PORTARIA',0,77);
    for(const s of[-1,1]){n2Vol(x,n2Pts(s*92,-34,s*116,-22,s*112,6,s*92,10),'#8f6f40','#22180c',null,20);for(let i=0;i<3;i++){x.strokeStyle='#e0b766';x.lineWidth=2;x.beginPath();x.moveTo(s*(95+i*6),8);x.lineTo(s*(95+i*6),20);x.stroke()}}}),fl);
  /* olhos: dois botões fundos, sob sobrancelhas de chapa */
  const bravo=av?1:.25+dano*.3,aberto=q?Math.max(.1,1-q*2):n2Pisca(t,.9);
  for(const s of[-1,1]){ctx.fillStyle='#d3ab68';ctx.beginPath();ctx.arc(s*36,-16,23,0,TAU);ctx.fill();ctx.fillStyle='#1a1208';ctx.beginPath();ctx.arc(s*36,-16,19.5,0,TAU);ctx.fill();n2Olho(s*36,-16,17,av?N2.cor[2]:col,dx,dy,aberto);
    ctx.save();ctx.translate(s*36,-38+bravo*5);ctx.rotate(-s*bravo*.3);n2Poe(n2Peca('sobr',64,24,x=>{n2Vol(x,n2Pts(-25,-4,22,-7,27,3,-27,5),'#c9a567','#3f2c13',null,14);n2Parafuso(x,-18,0,2.2);n2Parafuso(x,19,-1,2.2)}),fl);ctx.restore()}
  /* a boca: o som sai em ondas */
  if(fala){ctx.strokeStyle=av?N2.cor[2]:col;ctx.lineWidth=2.6;for(let i=0;i<3;i++){ctx.beginPath();for(let x=-44;x<=44;x+=4){const y=25+i*13+Math.sin(x*.19+t*26+i)*5*(1-Math.abs(x)/48);x===-44?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}dGlow(0,39,70,av?N2.cor[2]:col,.45)}
  /* quepe */
  ctx.save();ctx.translate(q*q*-120,-88+Math.sin(t*1.9+1)*2-q*60+q*q*130);ctx.rotate(-.05+(b.quebra>0?.22*Math.min(1,b.quebra):0)+dano*.07-q*2.6);
  n2Poe(n2Peca('quepe',220,90,x=>{n2Vol(x,z=>{z.moveTo(-70,8);z.bezierCurveTo(-92,-30,-40,-34,0,-36);z.bezierCurveTo(40,-34,92,-30,70,8);z.closePath()},'#39467c','#0a0e26',N2.cor[1],50);
    n2Vol(x,n2Rr(-72,4,144,18,5),'#1c2348','#070a1a',null,20);x.fillStyle=n2Grad(x,0,8,0,18,'#f1cf82','#7a5520');x.fillRect(-70,9,140,6);n2Vol(x,z=>{z.moveTo(-64,22);z.quadraticCurveTo(0,44,64,22);z.quadraticCurveTo(0,29,-64,22);z.closePath()},'#2a3055','#05060f',N2.cor[0],20);
    n2Vol(x,n2Pts(0,-27,15,-19,11,0,0,6,-11,0,-15,-19),'#ffe2a0','#8a6224',null,16);x.fillStyle='#24160a';x.font=`900 19px ${N2.mono}`;x.textAlign='center';x.textBaseline='middle';x.fillText('6',0,-10)}),fl);ctx.restore();
  /* a mão enluvada com o fone */
  ctx.save();ctx.translate(fx,fy);ctx.rotate((av?.5:-.15)+Math.sin(t*1.4)*.06+q);
  n2Poe(n2Peca('fone',90,120,x=>{n2Vol(x,z=>{z.moveTo(-14,-48);z.bezierCurveTo(14,-52,20,-34,6,-28);z.bezierCurveTo(-4,-10,-4,10,6,28);z.bezierCurveTo(20,34,14,52,-14,48);z.bezierCurveTo(-30,20,-30,-20,-14,-48);z.closePath()},'#59648f','#0b0e1e',N2.cor[1],40);
    for(const s of[-1,1]){x.fillStyle='#04060f';x.beginPath();x.ellipse(2,s*40,8,5,0,0,TAU);x.fill();for(let i=-1;i<2;i++){x.fillStyle='#7d89b4';x.beginPath();x.arc(2+i*4,s*40,1.2,0,TAU);x.fill()}}
    for(let i=0;i<4;i++)n2Vol(x,n2Rr(-31,-19+i*10,33,9,4.5),'#eef1fb','#8b93b4',null,8);n2Vol(x,n2Rr(-37,22,26,15,4),'#b9945a','#3f2c13',null,10)}),fl);ctx.restore();
  if(dano){n2Racha(dano>1?-30:52,-42,48,dano>1?1.2:2.3);if(dano>1){n2Racha(58,44,44,3.6);n2Faiscas(t,5,86,60)}}}

/* OLHO: a câmera do corredor, pendurada num braço articulado, com pálpebras de obturador */
function n2OlhoChefe(b,t,p,col,fl,av,q,dano){
  const dx=p.x-b.x,dy=p.y-b.y-14,d=Math.hypot(dx,dy)||1,vira=clamp(dx/520,-.42,.42);
  /* braço: dois gomos e uma junta */
  if(q<.25){const jx=34+Math.sin(t*.9)*10,jy=-116;n2Cabo(0,-200,jx*.4,-160,jx,jy,17);n2Cabo(jx,jy,jx*.6,-96,vira*40,-72,13);ctx.fillStyle=n2Bola(ctx,jx,jy,15,'#aab5dc','#2a3254','#0a0d1c');ctx.beginPath();ctx.arc(jx,jy,13,0,TAU);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(jx,jy,3.4,0,TAU);ctx.fill()}
  for(const s of[-1,1])for(let i=0;i<3;i++)n2Cabo(s*(76+i*8),-30+i*14,s*(150+i*14)+Math.sin(t*1.7+i)*9,0+i*22,s*(108+i*26)+Math.sin(t*1.3+i*2+s)*16,66+i*19,4.4-i,i===1?col:null);
  ctx.rotate(vira*.5+q*.6);
  n2Poe(n2Peca('olho',290,220,x=>{
    for(const s of[-1,1]){n2Vol(x,n2Rr(s>0?86:-126,-30,40,62,12),'#55618c','#0e1228',N2.cor[1],34);for(let i=0;i<4;i++){x.fillStyle='#04060f';x.fillRect(s>0?98:-116,-18+i*11,18,4)}}
    n2Vol(x,z=>{z.moveTo(-108,6);z.bezierCurveTo(-112,-76,-64,-88,0,-88);z.bezierCurveTo(64,-88,112,-76,108,6);z.bezierCurveTo(104,74,58,92,0,92);z.bezierCurveTo(-58,92,-104,74,-108,6);z.closePath()},'#8894c2','#121730',N2.cor[0],90);
    x.strokeStyle='rgba(2,4,12,.75)';x.lineWidth=1.6;x.beginPath();x.moveTo(-98,-40);x.quadraticCurveTo(0,-66,98,-40);x.moveTo(-92,52);x.quadraticCurveTo(0,86,92,52);x.stroke();
    for(const[px,py]of[[-92,-18],[92,-18],[-78,48],[78,48],[-36,-72],[36,-72]])n2Parafuso(x,px,py,4);n2Riscos(x,8,190,150,40);
    n2Vol(x,n2Circ(0,14,72),'#c3ccec','#1b2242',null,72);n2Vol(x,n2Circ(0,14,62),'#141a33','#3a4570',null,62);x.fillStyle='#04060f';x.beginPath();x.arc(0,14,54,0,TAU);x.fill();
    x.fillStyle='#dbe4ff';x.font=`800 8px ${N2.mono}`;x.textAlign='center';x.textBaseline='middle';const s_='CORREDOR  6º  ·  1:1.4  f50';[...s_].forEach((c,i)=>{const a=Math.PI*(.82-i/(s_.length-1)*.64);x.save();x.translate(Math.cos(a)*66.8,14+Math.sin(a)*66.8);x.rotate(a-Math.PI/2);x.fillStyle='#10152c';x.fillText(c,0,0);x.restore()});
    n2Vol(x,z=>{z.moveTo(-96,-52);z.bezierCurveTo(-70,-112,70,-112,96,-52);z.lineTo(86,-44);z.bezierCurveTo(52,-72,-52,-72,-86,-44);z.closePath()},'#565f86','#090c1c',N2.cor[1],60);
    n2Vol(x,n2Rr(46,-78,46,20,5),'#232a48','#070913',null,14)}),fl);
  /* o olho: íris com lâminas, pupila que persegue, pálpebras de metal */
  const px=dx/d*15,py=dy/d*13,fecha=q?q*2.2:av?.34:n2Pisca(t,1.7)<1?1:dano*.06,pr=av?9:17+Math.sin(t*2)*2;
  ctx.save();ctx.translate(0,14);ctx.beginPath();ctx.arc(0,0,52,0,TAU);ctx.clip();
  ctx.fillStyle=n2Bola(ctx,px,py,46,'#eaf6ff',col,'#101a44','#030510');ctx.beginPath();ctx.arc(px,py,38,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(2,6,20,.55)';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<24;i++){const a=i/24*TAU+t*.25;ctx.moveTo(px+Math.cos(a)*pr,py+Math.sin(a)*pr);ctx.lineTo(px+Math.cos(a+.22)*36,py+Math.sin(a+.22)*36)}ctx.stroke();
  ctx.fillStyle='#02030a';ctx.beginPath();ctx.arc(px*1.2,py*1.2,pr,0,TAU);ctx.fill();dGlow(px*1.2,py*1.2,pr*1.4,av?N2.cor[2]:col,.8);ctx.fillStyle=av?N2.cor[2]:'#fff';ctx.beginPath();ctx.arc(px*1.2,py*1.2,3.4,0,TAU);ctx.fill();
  const f=clamp(fecha,0,1);for(const s of[-1,1]){ctx.fillStyle=n2Grad(ctx,0,s*54,0,s*(54-58*f),'#79849f','#232a46');ctx.beginPath();ctx.moveTo(-60,s*66);ctx.lineTo(-60,s*(52-54*f)-s*8);ctx.quadraticCurveTo(0,s*(44-62*f),60,s*(52-54*f)-s*8);ctx.lineTo(60,s*66);ctx.fill();ctx.strokeStyle=hexA(col,.9);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-60,s*(52-54*f)-s*8);ctx.quadraticCurveTo(0,s*(44-62*f),60,s*(52-54*f)-s*8);ctx.stroke()}
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,40,Math.PI*1.08,Math.PI*1.42);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(21,-24,7,4,.7,0,TAU);ctx.fill();ctx.restore();
  const rec=Math.sin(t*5)>0;ctx.fillStyle=rec?'#ff4a4a':'#4a1616';ctx.beginPath();ctx.arc(80,-68,5,0,TAU);ctx.fill();if(rec)dGlow(80,-68,20,'#ff4a4a',.9);n2T('REC',61,-68,11,'#eaf2ff','center',800);
  if(dano){n2Racha(-18,-2,46,2.4);if(dano>1){n2Racha(20,34,52,.4);n2Faiscas(t,6,100,70)}}
  if(q){n2Racha(0,14,70,1);n2Racha(0,14,70,4)}}

/* O ARQUIVO: um armário de aço que virou bicho; duas gavetas olham, a do meio é a boca, o braço carimba */
function n2Arquivo(b,t,p,col,fl,av,q,dano){
  const abre=Math.max(av?16:2+Math.sin(t*1.9)*2,q*30),dx=p.x-b.x,dy=p.y-b.y;
  /* folhas soltas girando em volta */
  const folha=n2Peca('folha',30,36,x=>{n2Vol(x,n2Pts(-9,-13,5,-13,11,-7,9,13,-11,12),'#fbfdff','#aab4d4',null,12);x.strokeStyle='#5a668e';x.lineWidth=1;for(let i=-6;i<9;i+=4){x.beginPath();x.moveTo(-7,i);x.lineTo(6,i);x.stroke()}});
  for(let i=0;i<7;i++){const a=t*(.5+i*.03)+i*.9,r=185+Math.sin(i*3+t)*24+q*260;if(Math.sin(a)>.2&&!q)continue;ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*60-10+i*5);ctx.rotate(a*2+i);ctx.scale(.8+Math.sin(a*3)*.2,1);n2Poe(folha);ctx.restore()}
  /* pés de ferro */
  for(const s of[-1,1]){n2Cabo(s*100,80,s*140,84,s*138+Math.sin(t*1.9+s)*4,118,15);ctx.fillStyle='#0b0f20';ctx.fillRect(s*138-20,112,40,11);ctx.fillStyle='#6d7aa8';ctx.fillRect(s*138-20,112,40,2)}
  n2Poe(n2Peca('arquivo',340,270,x=>{
    /* ombros: pilhas de pastas */
    for(const s of[-1,1])for(let i=0;i<5;i++){x.save();x.translate(s*(126-i*2),-78-i*11);x.rotate(s*(.05+(i%2)*.05));n2Vol(x,n2Rr(-32,-6,64,12,3),['#d9b878','#9fb3c8','#c98f7a','#b7c59a','#d9b878'][i],'#4a3b2a',null,20);x.fillStyle='#eef2ff';x.fillRect(-20+i*7,-8,18,3);x.restore()}
    n2Vol(x,n2Rr(-128,-96,256,196,10),'#5f7088','#111a26',N2.cor[0],130);n2Vol(x,n2Rr(-136,-106,272,18,5),'#8496ae','#27344a',N2.cor[1],20);
    for(const[gx,gy,w]of[[-118,-82,112],[6,-82,112],[-118,52,72],[-38,52,76],[46,52,72]]){n2Vol(x,n2Rr(gx,gy,w,gy<0?56:40,5),'#4d5d75','#1a2435',null,40);const cx=gx+w/2;
      if(gy>0){n2Vol(x,n2Rr(cx-16,gy+22,32,8,4),'#e2e8fa','#59627e',null,8);x.fillStyle='#e8ddc0';x.fillRect(cx-13,gy+7,26,10);x.strokeStyle='#4a4030';x.lineWidth=1;x.beginPath();x.moveTo(cx-9,gy+12);x.lineTo(cx+8,gy+12);x.stroke()}
      else n2Vol(x,n2Rr(cx-18,gy+42,36,7,3.5),'#e2e8fa','#59627e',null,8)}
    x.fillStyle='#04060f';x.beginPath();n2Rr(-112,-18,224,62,6)(x);x.fill();
    for(const[px,py]of[[-121,-89],[121,-89],[-121,93],[121,93],[0,-89]])n2Parafuso(x,px,py,4);n2Riscos(x,6,250,185,70);
    x.fillStyle='rgba(160,90,40,.28)';for(const[px,py,r]of[[-110,86,15],[104,-70,11],[92,90,9]]){x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}}),fl);
  /* olhos: os porta-etiquetas das gavetas de cima */
  const ab=q?Math.max(.05,1-q*2):n2Pisca(t,2.3),bravo=av?1:.35+dano*.25;
  for(const s of[-1,1]){const ex=s*62,ey=-60;ctx.fillStyle='#e0b766';ctx.fillRect(ex-34,ey-16,68,30);ctx.fillStyle='#05070f';ctx.fillRect(ex-29,ey-12,58,22);
    ctx.save();ctx.beginPath();ctx.moveTo(ex-29,ey-12+(s<0?0:11*bravo));ctx.lineTo(ex+29,ey-12+(s<0?11*bravo:0));ctx.lineTo(ex+29,ey+10);ctx.lineTo(ex-29,ey+10);ctx.clip();
    const lx=clamp(dx*.05,-15,15),ly=clamp(dy*.02,-4,5),c=av?N2.cor[2]:col;dGlow(ex+lx,ey+ly,30,c,.9);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(ex+lx,ey+ly,19,11*ab,0,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(ex+lx,ey+ly,8,7*ab,0,0,TAU);ctx.fill();ctx.fillStyle='#04060f';ctx.fillRect(ex+lx-2,ey+ly-9*ab,4,18*ab);ctx.restore();n2Parafuso(ctx,ex-30,ey-1,2.4);n2Parafuso(ctx,ex+30,ey-1,2.4)}
  /* a boca: a gaveta do meio, cheia de dentes de papel */
  ctx.fillStyle=n2Grad(ctx,0,-12,0,-12+abre+12,'#000','#1c0c04');ctx.fillRect(-106,-13,212,16+abre);dGlow(0,-4+abre*.5,60,N2.cor[2],av?.7:.18);
  const dentes=(y,d,n,o)=>{ctx.fillStyle='#e9eefc';for(let i=0;i<n;i++){const x=-104+i*208/n+o;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+208/n-3,y);ctx.lineTo(x+(208/n)*(.3+(i%3)*.2),y+d*(9+(i*5%7)));ctx.fill()}};dentes(-13,1,13,0);dentes(3+abre,-1,12,7);
  ctx.save();ctx.translate(0,3+abre);n2Poe(n2Peca('boca',240,58,x=>{n2Vol(x,n2Rr(-112,0,224,24,5),'#647592','#1d2739',N2.cor[0],30);n2Vol(x,n2Rr(-30,6,60,11,4),'#f1cf82','#6d4a1c',null,10);x.fillStyle='#24160a';x.font=`900 8px ${N2.mono}`;x.textAlign='center';x.textBaseline='middle';x.fillText('CASO 1411',0,12)}),fl);ctx.restore();
  /* a luminária de mesa no alto */
  ctx.save();ctx.translate(q*-90,-122+q*q*170);ctx.rotate(Math.sin(t*1.1)*.03-q*2);
  n2Poe(n2Peca('lampada',110,70,x=>{n2Vol(x,n2Rr(-20,22,40,8,4),'#f1cf82','#6d4a1c',null,10);x.strokeStyle='#c9a567';x.lineWidth=4;x.beginPath();x.moveTo(0,22);x.quadraticCurveTo(-2,2,8,-2);x.stroke();n2Vol(x,z=>{z.moveTo(-26,2);z.bezierCurveTo(-22,-24,34,-24,40,2);z.closePath()},'#4fd39a','#06402e',null,30)}),fl);
  ctx.globalAlpha*=.16+Math.random()*.03;ctx.fillStyle='#ffe2a0';ctx.beginPath();ctx.moveTo(-24,2);ctx.lineTo(38,2);ctx.lineTo(62,34);ctx.lineTo(-44,34);ctx.fill();ctx.restore();
  /* o braço com o carimbo: sobe antes de cada golpe */
  const sobe=av?1:0,bx=164+q*40,by=(sobe?-62:18)+Math.sin(t*2.2)*6+(sobe?Math.sin(t*30)*2:0)+q*120;
  n2Cabo(122,-30,sobe?214:206,sobe?-18:-44,bx,by-34,15,col);ctx.save();ctx.translate(bx,by);ctx.rotate(Math.sin(t*1.7)*.07+(sobe?-.22:.06)+q*1.4);
  n2Poe(n2Peca('carimbo',100,110,x=>{n2Vol(x,n2Circ(0,-34,15),'#d98a5a','#4a1f10',N2.cor[2],16);n2Vol(x,n2Pts(-8,-24,8,-24,13,6,-13,6),'#a4603c','#2e140a',null,20);n2Vol(x,n2Rr(-32,4,64,22,6),'#8496ae','#1c2538',N2.cor[0],24);n2Vol(x,n2Rr(-36,25,72,13,3),'#ffb52e','#7a3d00',null,12);x.fillStyle='#2a1200';x.font=`900 10px ${N2.mono}`;x.textAlign='center';x.textBaseline='middle';x.fillText('ARQUIVADO',0,32);
    for(let i=0;i<4;i++)n2Vol(x,n2Rr(-22+i*11,-6,10,17,5),'#8c98c2','#212947',null,8)}),fl);ctx.restore();
  /* a outra mão segura a pasta do caso */
  const mx=-166-q*40,my=26+Math.sin(t*2.2+2)*6+q*120;n2Cabo(-122,-30,-206,-36,mx,my-16,14);ctx.save();ctx.translate(mx,my);ctx.rotate(-.12+Math.sin(t*1.7+1)*.08-q*1.2);
  n2Poe(n2Peca('pasta',100,96,x=>{n2Vol(x,n2Pts(-32,-30,-6,-30,0,-22,34,-22,34,32,-32,32),'#e6c488','#7a5a2c',N2.cor[1],34);x.fillStyle='#f4f7ff';x.fillRect(-26,-18,54,6);x.strokeStyle='#8a2020';x.lineWidth=2.4;x.strokeRect(-22,0,46,16);x.fillStyle='#8a2020';x.font=`900 10px ${N2.mono}`;x.textAlign='center';x.textBaseline='middle';x.fillText('ACIDENTE',1,8);for(let i=0;i<3;i++)n2Vol(x,n2Rr(16+0,-14+i*11,24,9,4.5),'#8c98c2','#212947',null,8)}),fl);ctx.restore();
  if(dano){n2Racha(-84,28,46,.3);if(dano>1){n2Racha(90,-72,52,2.2);n2Faiscas(t,6,120,80)}}}

/* ---------- a folha com o elenco (fotos de perto) ---------- */
function n2Folha(){
  N2.zoom=1.8;campo(ctx);ctx.fillStyle='#070b1c';ctx.fillRect(0,0,W,H);for(let i=0;i<W;i+=40){ctx.fillStyle='rgba(90,130,220,.09)';ctx.fillRect(i,0,1,H);ctx.fillRect(0,i,W,1)}
  const t=VT,em=(x,y,z,f)=>{ctx.save();ctx.translate(x,y);ctx.scale(z,z);f();ctx.restore()},olhar={x:0,y:300},nome=(s,x,y,c='#cfe0ff')=>n2T(s,x,y,15,c,'center',800);
  [0,1].forEach(c=>em(70+c*105,62,1.9,()=>n2Sinal({x:0,y:0,rastro:null,ux:.3,uy:.5},t,c)));nome('SINAL, nas duas cores',122,134,'#fff');
  ['ronda','torre','elo','corta','semea'].forEach((k,i)=>{const x=295+i*145,y=56,c=i%2;em(x,y,1.55,()=>n2CorpoInimigo({k,x:0,y:0,cor:c,flash:0,max:30,ang:0,cx:-20,cy:100,cd:k==='corta'?.5:2,mira:k==='torre'?1:0,ma:1.2,t:5,aviso:1},t,olhar));nome(N2NOME[k],x,134,N2.cor[c])});
  [['porteiro','PORTEIRO',170,0],['olho','OLHO',480,0],['arquivo','O ARQUIVO',790,1]].forEach(([c,n,x,cor])=>{em(x,c==='olho'?312:300,.78,()=>n2Chefe({c,x:0,y:0,cor,flash:0,fase:0,quebra:0,fala:0,avisa:0},t,{x:-60,y:240}));nome(n,x,410,N2.cor[cor])
    em(x,538,.52,()=>n2Chefe({c,x:0,y:0,cor:cor^1,flash:0,fase:2,quebra:0,fala:1,avisa:1},t,{x:60,y:240}));nome('avisando golpe, já ferido',x,622,'#8ea2d0')});
  N2.zoom=1}

/* ---------- ícones dos comandos ---------- */
function n2Icone(k,x,y,col,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  if(k==='troca'){ctx.arc(-9,0,8,0,TAU);ctx.moveTo(10,-11);ctx.lineTo(19,0);ctx.lineTo(10,11);ctx.lineTo(1,0);ctx.closePath()}
  else if(k==='impulso'){ctx.moveTo(-14,10);ctx.lineTo(-2,-2);ctx.lineTo(-14,-14);ctx.moveTo(0,10);ctx.lineTo(12,-2);ctx.lineTo(0,-14)}
  else if(k==='volta'){for(const q of[-2,14]){ctx.moveTo(q,-10);ctx.lineTo(q-14,0);ctx.lineTo(q,10);ctx.closePath()}}
  else{ctx.moveTo(-16,0);ctx.lineTo(16,0);ctx.moveTo(-6,-12);ctx.lineTo(-6,12);ctx.moveTo(6,-12);ctx.lineTo(6,12)}
  ctx.stroke();ctx.restore()}

/* sem o veio de madeira do Glitch 1 por cima do neon */
{const veio=grain;grain=function(){if(G.scene!=='glitch2')veio()}}
