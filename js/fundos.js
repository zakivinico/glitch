'use strict';
/* ---------- fundos ---------- */
const rain=[];for(let i=0;i<24;i++)rain.push({x:i*40+rnd(0,30),y:rnd(0,H),s:rnd(80,240),n:rndi(7,14),seed:rndi(0,999)});
const CH='01ABCDEF0123456789<>/\\{}[]#$%&*+=?!';
function drawRain(){}
const MOTES=Array.from({length:70},()=>({x:rnd(0,W),y:rnd(0,H),s:rnd(14,48),r:rnd(1.2,3),p:rnd(0,6)}));
function drawMotes(col,a,dir=1,mul=1,rt=G.t){ctx.globalCompositeOperation='source-over';
  for(const m of MOTES){const y=((m.y-dir*rt*m.s*mul)%H+H)%H,x=m.x+Math.sin(G.t*.8+m.p)*14;ctx.globalAlpha=a*(.45+.4*Math.sin(G.t*2+m.p));ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-m.r*1.9);ctx.lineTo(x+m.r,y);ctx.lineTo(x,y+m.r*1.9);ctx.lineTo(x-m.r,y);ctx.fill()}ctx.globalAlpha=1;
  ctx.globalCompositeOperation='source-over'}
function arch(cx,top,w,col,a,lw=3){ctx.save();ctx.globalAlpha=Math.min(1,a*2);neon(col,lw,()=>{ctx.beginPath();ctx.moveTo(cx-w,H);ctx.lineTo(cx-w,top+w);ctx.arc(cx,top+w,w,Math.PI,0);ctx.lineTo(cx+w,H)});ctx.restore()}
const PLATE={};
function plate(k,fn){let c=PLATE[k];if(!c){c=PLATE[k]=document.createElement('canvas');c.width=W*1.5;c.height=H*1.5;const x=c.getContext('2d');x.scale(1.5,1.5);fn(x)}ctx.drawImage(c,0,0,W,H)}
const poly=(x,p,f)=>{x.fillStyle=f;x.beginPath();p.forEach(q=>x.lineTo(q[0],q[1]));x.fill()};
/* casario de Lúmen: telhados e janelas recortados */
const WIN={};
function town(x,base,seed,ink,edge,win,lit,sc=1){const r=mb(seed),wn=WIN[seed]=[];let q=-20;while(q<W+20){const w=(44+r()*54)*sc,h=(60+r()*120)*sc,top=base-h,k=r();
  poly(x,[[q,H],[q,top],[q+w,top],[q+w,H]],ink);poly(x,k<.6?[[q-5,top],[q+w*.5,top-(24+r()*34)*sc],[q+w+5,top]]:[[q-3,top],[q-3,top-9],[q+w+3,top-9],[q+w+3,top]],ink);
  x.strokeStyle=edge;x.lineWidth=1.6;x.beginPath();if(k<.6){x.moveTo(q-5,top);x.lineTo(q+w*.5,top-28*sc);x.lineTo(q+w+5,top)}else{x.moveTo(q-3,top-9);x.lineTo(q+w+3,top-9)}x.stroke();
  x.fillStyle=edge;x.globalAlpha=.35;for(let y=top+8;y<base+40;y+=9){const l=w*(.15+r()*.3);x.beginPath();x.moveTo(q+w,y);x.lineTo(q+w-l,y+1);x.lineTo(q+w,y+2.4);x.fill()}x.globalAlpha=1;
  for(let y=top+16*sc;y<base-6;y+=26*sc)for(let z=q+10*sc;z<q+w-14*sc;z+=20*sc)if(r()<lit){wn.push([z+4*sc,y+6*sc]);x.fillStyle=win;x.fillRect(z,y,8*sc,12*sc);x.fillStyle=ink;x.fillRect(z+3.4*sc,y,1.3,12*sc)}
  q+=w+r()*5}}
function drawBg(theme){
  const t=G.t,a=BG.a,px=PLX.x,py=PLX.y;
  if(theme==='rain'){ctx.fillStyle='#171516';ctx.fillRect(0,0,W,H);
    wheel('wr',W/2-px*14,150-py*8,a,x=>rays(x,0,0,200,800,64,'#4a3b34',.55,5));
    crTown('bgf',618,31,.72,'#1f1a19','#3d3029',G.rainT*5+px*22);crTown('bgn',690,37,1.05,INK,'#54402f',G.rainT*13+px*50);
    for(let i=0;i<5;i++){const q=((G.rainT*(.022+i*.004)+i*.29)%1),x=90+i*196+Math.sin(t*.5+i*2)*26-px*40;lampS(x,H+40-q*(H+100),.34+.08*(i%3),i%2?C.orange:C.yellow)}
    wind('folha',['#4a3324','#5e4028','#3a2c26'],.55,.8);drawMotes(PAPER,.5,1,1,G.rainT);return}
  if(theme===0){ctx.fillStyle='#1d1512';ctx.fillRect(0,0,W,H);
    const sx=480-px*10,sy=190-py*8,br=1+Math.sin(t*1.3)*.012;ctx.fillStyle='#4a2416';ctx.beginPath();for(let i=0;i<=60;i++){const q=i/60*TAU,r=(205+((i*37)%5))*br;ctx.lineTo(sx+Math.cos(q)*r,sy+Math.sin(q)*r)}ctx.fill();dGlow(sx,sy,330,C.orange,.13+.04*Math.sin(t*2.1));
    wheel('w0',sx,sy,a,x=>rays(x,0,0,225,800,72,'#6e3a20',.65,11));wind('folha',['#7a3f22','#8f5a2c','#552a1a'],.6,1.1);
    // portão: pilares e arco de pedras
    layer('p0',x=>{for(const q of[-1,1]){poly(x,[[480+q*330,H],[480+q*330,120],[480+q*500,90],[480+q*500,H]],INK);x.fillStyle='#5a3a28';for(let y=130;y<H;y+=44)for(let i=0;i<2;i++){const a=480+q*(338+i*70+(y/44%2)*18);x.globalAlpha=.5;x.fillRect(Math.min(a,a+q*60),y,60,2);x.fillRect(a,y,2,40);x.globalAlpha=1}
        poly(x,[[480+q*322,H],[480+q*322,150],[480+q*334,150],[480+q*334,H]],'#8a5a34')}},18);
    for(const[q,l]of[[118,250],[842,210]])hang(q-px*24,l,t,q,C.orange,1.05);
    layer('p0f',x=>{poly(x,[[-30,520],[W+30,520],[W+30,H+20],[-30,H+20]],'#14100e');x.fillStyle='#6b4630';for(let i=-18;i<=18;i++){x.globalAlpha=.5;x.beginPath();x.moveTo(480+i*34,522);x.lineTo(480+i*104,H);x.lineTo(480+i*104+3,H);x.fill()}for(let k=0;k<5;k++){x.fillRect(-20,528+k*k*5+k*7,W+40,1.6)}x.globalAlpha=1;x.fillStyle='#8a5a34';x.fillRect(-20,518,W+40,3)},30);
    drawMotes(C.orange,.75,1,1.3);return}
  if(theme===1){ctx.fillStyle='#131a1a';ctx.fillRect(0,0,W,H);wheel('w1',480-px*10,175-py*8,-a,x=>rays(x,0,0,250,800,80,'#2f4c48',.7,21));
    layer('p1',x=>{const win=(cx,top,w,h)=>{x.save();const p=()=>{x.beginPath();x.moveTo(cx-w,top+h);x.lineTo(cx-w,top+w);x.quadraticCurveTo(cx-w,top+w*.2,cx,top-w*.5);x.quadraticCurveTo(cx+w,top+w*.2,cx+w,top+w);x.lineTo(cx+w,top+h);x.closePath()};
        p();x.fillStyle=INK;x.fill();x.clip();const r=mb(cx|0),cs=['#2f5650','#3d4c52','#5c2f22','#6b5426','#274442','#1d3331'];for(let y=top-w*.5;y<top+h;y+=34)for(let q=cx-w;q<cx+w;q+=w*.5){const j=()=>(r()-.5)*12;poly(x,[[q+3+j(),y+3],[q+w*.5-2,y+3+j()],[q+w*.5-3+j(),y+31],[q+2,y+31+j()]],cs[r()*6|0])}
        x.restore();p();x.strokeStyle=INK;x.lineWidth=11;x.stroke();x.strokeStyle='#6b9488';x.lineWidth=2.4;x.stroke()};
      win(84,150,56,330);win(230,190,46,270);win(730,190,46,270);win(876,150,56,330)},18);
    // a luz de fora atravessa os vitrais e varre o salão
    ctx.save();ctx.globalCompositeOperation='lighter';[[84,56,'#8a6a2c'],[230,46,'#7a3a2a'],[730,46,'#3f7a70'],[876,56,'#8a6a2c']].forEach(([x,w,c],i)=>{const s=(480-x)*.55+Math.sin(t*.35+i)*110,X=x-px*18;ctx.globalAlpha=.1+.05*Math.sin(t*.9+i*1.7);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(X-w,190);ctx.lineTo(X+w,190);ctx.lineTo(X+w*1.7+s,H);ctx.lineTo(X-w*1.7+s,H);ctx.fill()});ctx.restore();
    layer('p1f',x=>{poly(x,[[-30,540],[W+30,540],[W+30,H+20],[-30,H+20]],'#0f1313');x.fillStyle='#41645d';x.fillRect(-20,538,W+40,2.5);const r=mb(8);for(let i=0;i<70;i++){const y=548+r()*90,q=r()*W,l=30+r()*90;x.globalAlpha=.45;x.beginPath();x.moveTo(q,y);x.lineTo(q+l,y+1.4);x.lineTo(q,y+2.8);x.fill()}x.globalAlpha=1},30);
    wind('caco',['#3f6a62','#6b5a34','#5c3a30'],.5,.9);
    for(let i=0;i<9;i++){const mx=((i*173+t*(18+i*3))%(W+80))-40,my=100+((i*97)%440)+Math.sin(t*1.3+i)*30,fl=Math.sin(t*14+i)*.5+.6;ctx.fillStyle='#8a9a86';ctx.beginPath();ctx.moveTo(mx,my+3);ctx.lineTo(mx-11,my-9*fl);ctx.lineTo(mx-6,my+5);ctx.lineTo(mx,my+3);ctx.lineTo(mx+11,my-9*fl);ctx.lineTo(mx+6,my+5);ctx.fill()}
    drawMotes(PAPER,.4,-1,.6);return}
  if(theme===2){const bs=boss&&boss.bsod,sx=480-px*10,sy=130-py*8;ctx.fillStyle=bs?'#231110':'#19141a';ctx.fillRect(0,0,W,H);
    const br=1+Math.sin(t*(bs?4:1.1))*(bs?.03:.014);ctx.fillStyle=bs?'#5a1f17':'#31243a';ctx.beginPath();for(let i=0;i<=60;i++){const q=i/60*TAU,r=(190+((i*37)%5))*br;ctx.lineTo(sx+Math.cos(q)*r,sy+Math.sin(q)*r)}ctx.fill();
    wheel(bs?'w2b':'w2',sx,sy,a*(bs?1.6:1),x=>rays(x,0,0,205,800,bs?110:84,bs?'#8a3222':'#4c3a55',.75,31));
    wind('papel',bs?['#7a2c1c','#93523a','#4a1c14']:['#4c3a55','#6b5474','#5a4a3e'],.5,bs?2:.8);
    layer(bs?'p2b':'p2',x=>{for(let i=0;i<5;i++){const y=470+i*36,w=250+i*70;poly(x,[[480-w,y],[480+w,y],[480+w+14,y+36+(i===4?20:0)],[480-w-14,y+36+(i===4?20:0)]],i%2?'#171118':INK);x.fillStyle=bs?'#8a4030':'#6b5474';x.fillRect(480-w,y,w*2,2);x.globalAlpha=.4;const r=mb(i+4);for(let k=0;k<16;k++){const q=480-w+r()*w*2;x.beginPath();x.moveTo(q,y+6);x.lineTo(q+3,y+6);x.lineTo(q+1.5,y+14+r()*16);x.fill()}x.globalAlpha=1}},24);
    for(let i=0;i<8;i++)hang([40,104,176,250,710,784,856,920][i]-px*(16+i%3*8),90+(i*67)%130,t,i,bs?C.pink:null,.8);
    drawMotes(bs?C.pink:PAPER,bs?.75:.45,1,bs?2:.8);return}
  ctx.fillStyle=INK;ctx.fillRect(0,0,W,H);
}
/* lampião pendurado: balança com o vento e com os golpes */
function hang(x,ln,t,p,lit,s){const w=Math.sin(t*.9+p)*.07+Math.sin(t*2.3+p)*.02+(G.shake>1?Math.sin(t*22+p)*.004*G.shake:0);ctx.save();ctx.translate(x,-6);ctx.rotate(w);ctx.strokeStyle='#6b5a4c';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,ln);ctx.stroke();lampS(0,ln+16,s,lit);ctx.restore()}
/* lampião de papel: o objeto que se repete em todo o reino */
function lampS(x,y,s,lit){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(lit)dGlow(0,0,44,lit,.55);
  ctx.fillStyle=INK;ctx.fillRect(-15,-20,30,40);ctx.fillStyle=lit||'#3a302b';ctx.fillRect(-10,-13,20,26);ctx.fillStyle=lit?BONE:'#241d1a';ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(5,4);ctx.lineTo(0,9);ctx.lineTo(-5,4);ctx.fill();
  ctx.fillStyle='#8a7458';ctx.fillRect(-14,-18,28,3);ctx.fillRect(-14,14,28,3);ctx.fillRect(-13,-17,2,33);ctx.fillRect(11,-17,2,33);ctx.restore()}
/* sobreposição: scanlines + vinheta pré-renderizadas */
const OVL=(()=>{const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.scale(2,2);const r=mb(77);
  // veio da madeira que imprime e falhas de tinta
  for(let y=0;y<H;y+=4.5){x.strokeStyle=`rgba(12,9,8,${.05+r()*.09})`;x.lineWidth=.6+r()*1.1;x.beginPath();const p=r()*6,k=r()*2.5;for(let q=0;q<=W;q+=40)x.lineTo(q,y+Math.sin(q*.008+p)*3+Math.sin(q*.03+p)*k);x.stroke()}
  for(let i=0;i<900;i++){x.fillStyle=r()<.6?'rgba(12,9,8,.35)':'rgba(241,230,205,.07)';x.fillRect(r()*W,r()*H,.6+r()*2,.6+r()*1.2)}
  // margem irregular da matriz
  x.fillStyle='#0f0c0b';for(const[a,b]of[[0,0],[0,H]]){x.beginPath();x.moveTo(0,b);for(let q=0;q<=W;q+=24)x.lineTo(q,b?H-3-r()*4:3+r()*4);x.lineTo(W,b);x.fill()}for(const b of[0,W]){x.beginPath();x.moveTo(b,0);for(let q=0;q<=H;q+=24)x.lineTo(b?W-3-r()*4:3+r()*4,q);x.lineTo(b,H);x.fill()}
  return c})();
function postGlitch(n,amp){const w=cv.width,h=cv.height,k=cv.width/W;ctx.save();ctx.setTransform(1,0,0,1,0,0);
  for(let i=0;i<n;i++){const y=Math.floor(rnd(0,h-20)),sh=Math.floor(rnd(3,h*.06)),dx=Math.floor(rnd(-amp,amp)*k);ctx.drawImage(cv,0,y,w,sh,dx,y,w,sh)}ctx.restore()}
function postAberr(a){const w=cv.width,h=cv.height,d=Math.floor(a*10*cv.width/W);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.3*a;ctx.drawImage(cv,d,0,w,h,0,0,w,h);ctx.drawImage(cv,-d,0,w,h,0,0,w,h);ctx.restore()}
