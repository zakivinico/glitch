'use strict';
/* ---------- fundos ---------- */
const rain=[];for(let i=0;i<24;i++)rain.push({x:i*40+rnd(0,30),y:rnd(0,H),s:rnd(80,240),n:rndi(7,14),seed:rndi(0,999)});
const CH='01ABCDEF0123456789<>/\\{}[]#$%&*+=?!';
function drawRain(){}
const MOTES=Array.from({length:70},()=>({x:rnd(0,W),y:rnd(0,H),s:rnd(14,48),r:rnd(1.2,3),p:rnd(0,6)}));
function drawMotes(col,a,dir=1,mul=1,rt=G.t){ctx.globalCompositeOperation='source-over';
  const lw=W+2*VX,lh=H+2*VY;for(const m of MOTES){const y=((m.y-dir*rt*m.s*mul)%lh+lh)%lh-VY,x=m.x*lw/W-VX+Math.sin(G.t*.8+m.p)*14;ctx.globalAlpha=a*(.45+.4*Math.sin(G.t*2+m.p));ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-m.r*1.9);ctx.lineTo(x+m.r,y);ctx.lineTo(x,y+m.r*1.9);ctx.lineTo(x-m.r,y);ctx.fill()}ctx.globalAlpha=1;
  ctx.globalCompositeOperation='source-over'}
function arch(cx,top,w,col,a,lw=3){ctx.save();ctx.globalAlpha=Math.min(1,a*2);neon(col,lw,()=>{ctx.beginPath();ctx.moveTo(cx-w,H);ctx.lineTo(cx-w,top+w);ctx.arc(cx,top+w,w,Math.PI,0);ctx.lineTo(cx+w,H)});ctx.restore()}
const PLATE={};
/* solta: a chapa cobre a tela toda. Presa (solta=false): só o campo, para o que se repete de lado a lado */
function plate(k,fn,solta=true){const ex=solta?VX:0,ey=solta?VY:0,tk=ex+'x'+ey;let c=PLATE[k];if(!c||c.tk!==tk){c=PLATE[k]=document.createElement('canvas');c.tk=tk;c.width=Math.round((W+2*ex)*1.5);c.height=Math.round((H+2*ey)*1.5);const x=c.getContext('2d');x.scale(1.5,1.5);x.translate(ex,ey);fn(x)}ctx.drawImage(c,-ex,-ey,W+2*ex,H+2*ey)}
const poly=(x,p,f)=>{x.fillStyle=f;x.beginPath();p.forEach(q=>x.lineTo(q[0],q[1]));x.fill()};
/* casario de Candúrnia: telhados e janelas recortados */
const WIN={};
function town(x,base,seed,ink,edge,win,lit,sc=1){const r=mb(seed),wn=WIN[seed]=[];let q=-20;while(q<W+20){const w=(44+r()*54)*sc,h=(60+r()*120)*sc,top=base-h,k=r();
  poly(x,[[q,H],[q,top],[q+w,top],[q+w,H]],ink);poly(x,k<.6?[[q-5,top],[q+w*.5,top-(24+r()*34)*sc],[q+w+5,top]]:[[q-3,top],[q-3,top-9],[q+w+3,top-9],[q+w+3,top]],ink);
  x.strokeStyle=edge;x.lineWidth=1.6;x.beginPath();if(k<.6){x.moveTo(q-5,top);x.lineTo(q+w*.5,top-28*sc);x.lineTo(q+w+5,top)}else{x.moveTo(q-3,top-9);x.lineTo(q+w+3,top-9)}x.stroke();
  x.fillStyle=edge;x.globalAlpha=.35;for(let y=top+8;y<base+40;y+=9){const l=w*(.15+r()*.3);x.beginPath();x.moveTo(q+w,y);x.lineTo(q+w-l,y+1);x.lineTo(q+w,y+2.4);x.fill()}x.globalAlpha=1;
  for(let y=top+16*sc;y<base-6;y+=26*sc)for(let z=q+10*sc;z<q+w-14*sc;z+=20*sc)if(r()<lit){wn.push([z+4*sc,y+6*sc]);x.fillStyle=win;x.fillRect(z,y,8*sc,12*sc);x.fillStyle=ink;x.fillRect(z+3.4*sc,y,1.3,12*sc)}
  q+=w+r()*5}}
function drawBg(theme){
  const t=G.t,a=BG.a,px=PLX.x,py=PLX.y;
  if(theme==='rain'){ctx.fillStyle='#171516';cheia();
    wheel('wr',W/2-px*14,150-py*8,a,x=>rays(x,0,0,200,800,64,'#4a3b34',.55,5));
    crTown('bgf',618,31,.72,'#1f1a19','#3d3029',G.rainT*5+px*22);crTown('bgn',690,37,1.05,INK,'#54402f',G.rainT*13+px*50);
    const al=Math.ceil(VX/196);for(let i=-al;i<5+al;i++){const q=((G.rainT*(.022+Math.abs(i)%5*.004)+i*.29+9)%1),x=90+i*196+Math.sin(t*.5+i*2)*26-px*40;lampS(x,H+40+VY-q*(H+100+2*VY),.34+.08*(Math.abs(i)%3),i%2?C.orange:C.yellow)}
    wind('folha',['#4a3324','#5e4028','#3a2c26'],.55,.8);drawMotes(PAPER,.5,1,1,G.rainT);return}
  if(theme===0){ctx.fillStyle='#1d1512';cheia();
    const sx=480-px*10,sy=190-py*8,br=1+Math.sin(t*1.3)*.012;ctx.fillStyle='#4a2416';ctx.beginPath();for(let i=0;i<=60;i++){const q=i/60*TAU,r=(205+((i*37)%5))*br;ctx.lineTo(sx+Math.cos(q)*r,sy+Math.sin(q)*r)}ctx.fill();dGlow(sx,sy,330,C.orange,.13+.04*Math.sin(t*2.1));
    wheel('w0',sx,sy,a,x=>rays(x,0,0,225,800,72,'#6e3a20',.65,11));wind('folha',['#7a3f22','#8f5a2c','#552a1a'],.6,1.1);
    palco3D(0);
    drawMotes(C.orange,.75,1,1.3);return}
  if(theme===3){ctx.fillStyle='#1f1710';cheia();const sx=480-px*10,sy=230-py*8;dGlow(sx,sy,420,C.orange,.35);ctx.fillStyle='#8a4a22';ctx.beginPath();ctx.arc(sx,sy,190,0,TAU);ctx.fill();wheel('w3',sx,sy,a,x=>rays(x,0,0,210,800,72,'#7a4a22',.65,61));palco3D(3);wind('folha',['#b8863a','#8f5a2c','#d9a84a'],.6,1.3);drawMotes(C.yellow,.6,1,1);return}
  if(theme===1){ctx.fillStyle='#131a1a';cheia();wheel('w1',480-px*10,175-py*8,-a,x=>rays(x,0,0,250,800,80,'#2f4c48',.7,21));
    palco3D(1);
    // a luz de fora atravessa os vitrais e varre o salão
    ctx.save();ctx.globalCompositeOperation='lighter';[[84,56,'#8a6a2c'],[230,46,'#7a3a2a'],[730,46,'#3f7a70'],[876,56,'#8a6a2c']].forEach(([x,w,c],i)=>{const s=(480-x)*.55+Math.sin(t*.35+i)*110,X=x-px*18;ctx.globalAlpha=.1+.05*Math.sin(t*.9+i*1.7);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(X-w,190);ctx.lineTo(X+w,190);ctx.lineTo(X+w*1.7+s,H+VY);ctx.lineTo(X-w*1.7+s,H+VY);ctx.fill()});ctx.restore();
    wind('caco',['#3f6a62','#6b5a34','#5c3a30'],.5,.9);
    for(let i=0;i<9;i++){const mx=((i*173+t*(18+i*3))%(W+80+2*VX))-40-VX,my=100+((i*97)%440)+Math.sin(t*1.3+i)*30,fl=Math.sin(t*14+i)*.5+.6;ctx.fillStyle='#8a9a86';ctx.beginPath();ctx.moveTo(mx,my+3);ctx.lineTo(mx-11,my-9*fl);ctx.lineTo(mx-6,my+5);ctx.lineTo(mx,my+3);ctx.lineTo(mx+11,my-9*fl);ctx.lineTo(mx+6,my+5);ctx.fill()}
    drawMotes(PAPER,.4,-1,.6);return}
  if(theme===2){const bs=boss&&boss.bsod,sx=480-px*10,sy=130-py*8;ctx.fillStyle=bs?'#231110':'#19141a';cheia();
    const br=1+Math.sin(t*(bs?4:1.1))*(bs?.03:.014);ctx.fillStyle=bs?'#5a1f17':'#31243a';ctx.beginPath();for(let i=0;i<=60;i++){const q=i/60*TAU,r=(190+((i*37)%5))*br;ctx.lineTo(sx+Math.cos(q)*r,sy+Math.sin(q)*r)}ctx.fill();
    wheel(bs?'w2b':'w2',sx,sy,a*(bs?1.6:1),x=>rays(x,0,0,205,800,bs?110:84,bs?'#8a3222':'#4c3a55',.75,31));
    wind('papel',bs?['#7a2c1c','#93523a','#4a1c14']:['#4c3a55','#6b5474','#5a4a3e'],.5,bs?2:.8);
    palco3D(2);
    for(let i=0;i<8;i++)hang([40,104,176,250,710,784,856,920][i]-px*(16+i%3*8),90+(i*67)%130,t,i,bs?C.pink:null,.8);
    for(let x=70,i=8;x<VX;x+=94,i++)for(const l of[-x,W+x])hang(l-px*(16+i%3*8),90+(i*67+(l>0?40:0))%130,t,i,bs?C.pink:null,.8);
    drawMotes(bs?C.pink:PAPER,bs?.75:.45,1,bs?2:.8);return}
  ctx.fillStyle=INK;cheia();
}
/* lampião pendurado: balança com o vento e com os golpes */
function hang(x,ln,t,p,lit,s){const w=Math.sin(t*.9+p)*.07+Math.sin(t*2.3+p)*.02+(G.shake>1?Math.sin(t*22+p)*.004*G.shake:0);ctx.save();ctx.translate(x,-6-VY);ctx.rotate(w);ctx.strokeStyle='#6b5a4c';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,ln);ctx.stroke();lampS(0,ln+16,s,lit);ctx.restore()}
/* lampião de papel: o objeto que se repete em todo o reino */
function lampS(x,y,s,lit){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(lit)dGlow(0,0,44,lit,.55);
  ctx.fillStyle=INK;ctx.fillRect(-15,-20,30,40);ctx.fillStyle=lit||'#3a302b';ctx.fillRect(-10,-13,20,26);ctx.fillStyle=lit?BONE:'#241d1a';ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(5,4);ctx.lineTo(0,9);ctx.lineTo(-5,4);ctx.fill();
  ctx.fillStyle='#8a7458';ctx.fillRect(-14,-18,28,3);ctx.fillRect(-14,14,28,3);ctx.fillRect(-13,-17,2,33);ctx.fillRect(11,-17,2,33);ctx.restore()}
/* sobreposição: scanlines + vinheta pré-renderizadas */
let OVL,OVLk='';
function fazOvl(){const k=VX||VY?1.5:2,W_=W+2*VX,H_=H+2*VY,c=document.createElement('canvas');c.width=Math.round(W_*k);c.height=Math.round(H_*k);const x=c.getContext('2d');x.scale(k,k);x.translate(VX,VY);const r=mb(77),mais=W_*H_/(W*H);
  // veio da madeira que imprime e falhas de tinta
  for(let y=-VY;y<H+VY;y+=4.5){x.strokeStyle=`rgba(12,9,8,${.05+r()*.09})`;x.lineWidth=.6+r()*1.1;x.beginPath();const p=r()*6,k=r()*2.5;for(let q=-VX;q<=W+VX+39;q+=40)x.lineTo(q,y+Math.sin(q*.008+p)*3+Math.sin(q*.03+p)*k);x.stroke()}
  for(let i=0;i<900*mais;i++){x.fillStyle=r()<.6?'rgba(12,9,8,.35)':'rgba(241,230,205,.07)';x.fillRect(r()*W_-VX,r()*H_-VY,.6+r()*2,.6+r()*1.2)}
  // margem irregular da matriz
  x.fillStyle='#0f0c0b';const L=-VX,R=W+VX,T_=-VY,B=H+VY;for(const b of[T_,B]){const baixo=b===B;x.beginPath();x.moveTo(L,b);for(let q=L;q<=R+23;q+=24)x.lineTo(q,baixo?B-3-r()*4:T_+3+r()*4);x.lineTo(R,b);x.fill()}for(const b of[L,R]){const dir=b===R;x.beginPath();x.moveTo(b,T_);for(let q=T_;q<=B+23;q+=24)x.lineTo(dir?R-3-r()*4:L+3+r()*4,q);x.lineTo(b,B);x.fill()}
  return c}
function postGlitch(n,amp){const w=cv.width,h=cv.height,k=EP;ctx.save();ctx.setTransform(1,0,0,1,0,0);
  for(let i=0;i<n;i++){const y=Math.floor(rnd(0,h-20)),sh=Math.floor(rnd(3,h*.06)),dx=Math.floor(rnd(-amp,amp)*k);ctx.drawImage(cv,0,y,w,sh,dx,y,w,sh)}ctx.restore()}
function postAberr(a){const w=cv.width,h=cv.height,d=Math.floor(a*10*EP);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.3*a;ctx.drawImage(cv,d,0,w,h,0,0,w,h);ctx.drawImage(cv,-d,0,w,h,0,0,w,h);ctx.restore()}
