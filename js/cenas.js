'use strict';
/* GLITCH — cutscenes 2D animadas (desenhadas em canvas) */
const BLD={};
function buildings(seed){if(BLD[seed])return BLD[seed];const r=mb(seed),a=[];let x=-30;
  while(x<W+30){const w=34+r()*56,h=70+r()*170,wins=[];for(let wy=18;wy<h-10;wy+=18)for(let wx=8;wx<w-8;wx+=14)if(r()<.55)wins.push([wx,wy,r()]);a.push({x,w,h,roof:r()<.5,wins,sp:r()});x+=w+r()*8}
  return BLD[seed]=a}
/* o casario que continua para além do campo: sorteio próprio, para o de dentro não mudar */
function aoLado(seed){const k=seed+'a'+Math.round(VX);if(BLD[k])return BLD[k];const r=mb(seed+91),a=[];for(const d of[-1,1]){let e=d<0?-30:W+30;while(d<0?e>-VX-30:e<W+VX+30){const w=34+r()*56,h=70+r()*170,x=d<0?e-w:e,wins=[];for(let wy=18;wy<h-10;wy+=18)for(let wx=8;wx<w-8;wx+=14)if(r()<.55)wins.push([wx,wy,r()]);a.push({x,w,h,roof:r()<.5,wins,sp:r()});e+=d*(w+r()*8)}}return BLD[k]=a}
function skyline(base,seed,col,lit,wc,t){ctx.save();ctx.translate(-PLX.x*(base-360)*.16,0);
  for(const b of VX?buildings(seed).concat(aoLado(seed)):buildings(seed)){ctx.fillStyle=col;ctx.fillRect(b.x,base-b.h,b.w,b.h);
    if(b.roof){ctx.beginPath();ctx.moveTo(b.x-3,base-b.h);ctx.lineTo(b.x+b.w/2,base-b.h-30-b.sp*30);ctx.lineTo(b.x+b.w+3,base-b.h);ctx.fill()}
    for(const[wx,wy,q]of b.wins)if(q<lit){ctx.fillStyle=wc;ctx.globalAlpha=.55+.3*Math.sin(t*2+q*20);ctx.fillRect(b.x+wx,base-b.h+wy,6,9)}
    ctx.globalAlpha=1;if(b.sp>.72)for(let i=0;i<4;i++){const q=(t*.16+i/4+b.sp)%1;ctx.globalAlpha=.16*(1-q);ctx.fillStyle='#e4d6b8';ctx.beginPath();ctx.arc(b.x+b.w*.7+Math.sin(t+i)*4+q*26,base-b.h-14-q*74,4+q*15,0,TAU);ctx.fill()}ctx.globalAlpha=1}ctx.restore()}
const SKY={lumen:['#2c3a41','#9a6238',720,140],glitch:['#3b211d','#a5452a',480,120],hollow:['#4b2d1d','#b56c30',480,560],gate:['#33283a','#7c5f70',480,190],eco:['#141a1a','#33504a',480,330],seal1:['#40241a','#a45a2e',480,470],seal2:['#1f3d3a','#5f9184',480,300],descent:['#2a2030','#6a5068',480,300],seal3:['#332739','#87688a',480,400],luzA:['#4a2f28','#c98a42',480,430],alvorada:[null,null,480,430],selo:['#2b2133','#6d5674',480,400],vidro:['#2c3a41','#a57a4c',480,380],coroa:['#36181a','#95361f',480,300],escuro:['#431a13','#b84c22',480,480],novoRei:['#271211','#7a2c1c',480,390]};
let SK_=null;
function cutBG(a,b){if(SK_&&SK_[0]){a=SK_[0];b=SK_[1]}const p=q=>q[0]==='#'?[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)):q.match(/\d+/g).map(Number),A=p(a),B=p(b);
  for(let i=0;i<7;i++){const k=i/6;ctx.fillStyle=`rgb(${A.map((v,j)=>Math.round(v*(1-k)+B[j]*k))})`;ctx.beginPath();const y=i?i*92:-60-VY,e=Math.ceil(VX/48)*48;ctx.moveTo(-e,H+60);for(let q=-e;q<=W+e;q+=48)ctx.lineTo(q,y+(i?Math.sin(q*.013+i*2+VT*.45)*9:0));ctx.lineTo(W+e,H+60);ctx.fill()}
  ctx.fillStyle=pat('#8a6a50',0,13,1.8,60);ctx.globalAlpha=.16;cheia();ctx.globalAlpha=1;
  if(SK_){ctx.globalAlpha=.5;plate('ry'+SK_[2]+'_'+SK_[3],x=>rays(x,SK_[2],SK_[3],90,1000,70,'#120e0d',.42,SK_[3]));ctx.globalAlpha=1}}
const mais=p=>Math.ceil(VX/p);
const STARS=Array.from({length:90},()=>({x:rnd(0,W),y:rnd(0,330),r:rnd(.6,1.8),p:rnd(0,6)}));
function stars(t,a=1){ctx.fillStyle='#f1e6cd';for(const s of STARS){ctx.globalAlpha=a*(.35+.35*Math.sin(t*2+s.p));ctx.fillRect(s.x*(W+2*VX)/W-VX,s.y,s.r,s.r)}ctx.globalAlpha=1}
function moon(x,y,r,col,a=1){ctx.globalCompositeOperation='source-over';dGlow(x,y,r*3,col,.35*a);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=a;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.globalAlpha=1}
function lanternL(x,y,r,col,a=1){ctx.globalCompositeOperation='source-over';dGlow(x,y,r*4,col,.8*a);dGlow(x,y,r*1.4,'#f1e6cd',.7*a);ctx.globalCompositeOperation='source-over'}
function wisp(x,y,s,t,col=C.cyan){ctx.globalCompositeOperation='source-over';
  for(let i=0;i<10;i++){const k=i/10;dGlow(x-k*30*s+Math.sin(t*3+i)*3*s,y+k*22*s,(9-i*.6)*s,col,.5*(1-k))}
  dGlow(x,y,22*s,col,.9);ctx.globalCompositeOperation='source-over';almaViva(x,y,.82*s,t,col)}
function crack(pts,prog,col,lw=3){const n=Math.max(2,Math.floor(pts.length*prog));ctx.save();ctx.globalCompositeOperation='source-over';ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<n;i++){i?ctx.lineTo(pts[i][0],pts[i][1]):ctx.moveTo(pts[i][0],pts[i][1])}ctx.stroke();ctx.lineWidth=lw*3;ctx.globalAlpha=.25;ctx.stroke();ctx.restore()}
const CRK=[[480,0],[470,40],[492,86],[466,130],[486,176],[452,230],[470,280],[438,330],[460,380],[430,440]];
function motesUp(t,col,a=.6,n=26){ctx.globalCompositeOperation='source-over';for(let i=0;i<n;i++){const x=(i*173.3)%(W+2*VX)-VX+Math.sin(t+i)*16,y=H-((t*(20+i%7*8)+i*91)%(H+40));dGlow(x,y,5,col,a*(.5+.5*Math.sin(t*2+i)))}ctx.globalCompositeOperation='source-over'}
/* silhuetas: recortes de uma cor, com um fio de luz do lado esquerdo e o desenho por dentro */
function sFio(col){ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='rgba(241,224,190,.4)';ctx.lineWidth=2.8;ctx.lineJoin='miter';ctx.save();ctx.clip();ctx.translate(1.5,1.1);ctx.stroke();ctx.restore()}
function sForma(p,col){ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();sFio(col)}
function sTraco(p,a=.17,w=1.3){ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.strokeStyle=`rgba(241,224,190,${a*1.5})`;ctx.lineWidth=w;ctx.stroke()}
function sBola(x,y,rx,ry,col){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);sFio(col)}
/* os moradores: o lugar de cada um decide quem é (homem de chapéu, mulher de lenço, velho de bengala, menina de trança) */
function sFig(x,y,s,col,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s*(1+Math.sin(VT*1.7+x*.05)*.016));ctx.rotate(Math.sin(VT*.8+x*.03)*.012);
  const q=Math.abs(Math.round(x/41+y))%4,a=o.arm||0,hy=q===2?-60:q===3?-56:-66,hx=q===2?5:0;
  for(const d of[-9,9])sForma([[d-5,0],[d-3,-14],[d+3,-14],[d+6,0]],col);
  ctx.strokeStyle=col;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-12,hy+18);ctx.lineTo(-24,-30);ctx.moveTo(12,hy+18);ctx.lineTo(24+Math.sin(a)*8,-48+Math.cos(a)*18);ctx.stroke();
  if(q===0){sForma([[-15,-52],[15,-52],[18,-12],[6,-16],[0,-8],[-6,-16],[-18,-10]],col);sTraco([[0,-50],[0,-16]]);sTraco([[-13,-30],[13,-30]],.24,2.4);sBola(0,hy,10,10.5,col);sForma([[-17,-72],[17,-72],[16,-69],[-16,-69]],col);sForma([[-10,-72],[-8,-86],[8,-86],[10,-72]],col)}
  else if(q===1){sForma([[-11,-52],[11,-52],[24,-8],[12,-12],[0,-7],[-12,-12],[-24,-8]],col);sForma([[-8,-36],[8,-36],[11,-14],[-11,-14]],col);sTraco([[-8,-36],[8,-36],[11,-14],[-11,-14],[-8,-36]]);sBola(0,hy,10,10.5,col);sForma([[-12,-66],[-8,-78],[4,-79],[13,-70],[12,-57],[7,-70],[-4,-72]],col);sForma([[-11,-68],[-22,-70],[-16,-62],[-21,-55],[-9,-61]],col)}
  else if(q===2){sForma([[-16,-40],[-6,-56],[12,-52],[18,-36],[17,-8],[0,-13],[-19,-9]],col);sTraco([[-6,-52],[-12,-14]]);sBola(hx,hy,9.5,10,col);sForma([[hx-10,-62],[hx-6,-48],[hx+2,-40],[hx+9,-50],[hx+11,-62],[hx+1,-56]],col);sTraco([[hx-4,-52],[hx+1,-44]],.3);ctx.strokeStyle=col;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(-24,-32);ctx.lineTo(-28,0);ctx.moveTo(-28,-31);ctx.quadraticCurveTo(-22,-38,-18,-31);ctx.stroke()}
  else{sForma([[-9,-44],[9,-44],[17,-13],[8,-17],[0,-12],[-8,-17],[-17,-13]],col);sTraco([[-10,-30],[10,-30]],.22,2);sBola(0,hy,10.5,11,col);for(const d of[-1,1]){sForma([[d*8,-62],[d*17,-52],[d*14,-42],[d*11,-50],[d*7,-54]],col);sBola(d*14,-40,2.6,2.6,col)}sForma([[-11,-60],[-9,-69],[0,-72],[9,-69],[11,-60],[0,-65]],col)}
  if(o.hollow){ctx.globalCompositeOperation='source-over';const l=clamp((W/2-x)/300,-1,1)*.8;dGlow(-3.5+hx+l,hy-1,6,C.orange,.9);dGlow(3.5+hx+l,hy-1,6,C.orange,.9);ctx.strokeStyle=C.orange;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-6,-38);ctx.lineTo(0,-28);ctx.lineTo(-4,-18);ctx.lineTo(4,-8);ctx.stroke()}
  ctx.restore()}
/* Bragamonte de recorte: guarita na cabeça, chifres, o portão no peito e as chaves */
function sKnight(x,y,s,col,eye,t=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s*(1+Math.sin(VT*1.7+x*.05)*.016));ctx.rotate(Math.sin(VT*.8+x*.03)*.012);
  sForma([[-44,-86],[44,-86],[64,-4],[50,-14],[40,4],[26,-8],[0,0],[-26,-8],[-40,4],[-50,-14],[-64,-4]],col);
  for(const q of[-1,1]){sForma([[q*40,-96],[q*46,-132],[q*54,-98],[q*60,-126],[q*68,-92]],col);sForma([[q*22,-92],[q*40,-104],[q*68,-98],[q*82,-72],[q*78,-52],[q*40,-58]],col);for(const d of[-84,-72,-62])sTraco([[q*30,d],[q*56,d-10],[q*78,d+4]]);
    sForma([[q*68,-60],[q*82,-44],[q*86,-18],[q*72,-10],[q*64,-40]],col);sForma([[q*70,-14],[q*88,-20],[q*94,-4],[q*86,8],[q*82,-4],[q*76,8],[q*68,-2]],col)}
  sForma([[-34,0],[-40,-60],[-30,-94],[30,-94],[40,-60],[34,0],[0,8]],col);
  ctx.beginPath();ctx.moveTo(-15,-26);ctx.lineTo(-15,-58);ctx.quadraticCurveTo(0,-78,15,-58);ctx.lineTo(15,-26);ctx.closePath();ctx.fillStyle='#0c0808';ctx.fill();if(eye){dGlow(0,-48,34+Math.sin(t*5)*4,eye,.7)}ctx.strokeStyle=col;ctx.lineWidth=2.6;ctx.beginPath();for(const d of[-8,0,8]){ctx.moveTo(d,-72);ctx.lineTo(d,-26)}ctx.moveTo(-15,-48);ctx.lineTo(15,-48);ctx.stroke();sTraco([[-17,-26],[-17,-60],[0,-80],[17,-60],[17,-26]],.3,1.8);
  sTraco([[-30,-24],[-36,-14]],.4,1.4);ctx.strokeStyle='#8a7040';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(-34,-18,6,0,TAU);for(const d of[-4,2,8]){ctx.moveTo(-34+d*.4,-12);ctx.lineTo(-34+d,4)}ctx.stroke();
  // cabeça
  for(const q of[-1,1]){sForma([[q*18,-150],[q*40,-154],[q*50,-182],[q*44,-176],[q*34,-166],[q*14,-164]],col)}
  sForma([[-26,-120],[-29,-150],[-16,-166],[16,-166],[29,-150],[26,-120],[14,-108],[-14,-108]],col);for(const d of[-13,0,13]){const h=d?-176:-182;sForma([[d-5,-164],[d-5,h],[d-1,h],[d-1,h+4],[d+1,h+4],[d+1,h],[d+5,h],[d+5,-164]],col)}
  ctx.fillStyle='#e9dcbd';ctx.beginPath();for(const[a,b]of[[-18,-148],[18,-148],[20,-136],[13,-120],[6,-112],[-6,-112],[-13,-120],[-20,-136]])ctx.lineTo(a,b);ctx.fill();
  ctx.fillStyle=INK;for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*4,-138);ctx.lineTo(q*16,-145);ctx.lineTo(q*15,-134);ctx.lineTo(q*7,-132);ctx.fill()}ctx.beginPath();ctx.moveTo(0,-132);ctx.lineTo(3,-126);ctx.lineTo(-3,-126);ctx.fill();for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*4.4-2,-121);ctx.lineTo(i*4.4+2,-121);ctx.lineTo(i*4.4,-113);ctx.fill()}
  sForma([[-28,-152],[0,-158],[28,-152],[27,-143],[5,-147],[3,-130],[0,-126],[-3,-130],[-5,-147],[-27,-143]],col);
  if(eye){ctx.globalCompositeOperation='source-over';dGlow(-10,-140,10,eye,.95);dGlow(10,-140,10,eye,.95)}ctx.restore()}
/* Ozminda de recorte: asas de vitral, capuz, o olho e a lanterna */
function sMoth(x,y,s,col,eye,t=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s*(1+Math.sin(VT*1.7+x*.05)*.016));ctx.rotate(Math.sin(VT*.8+x*.03)*.012);
  for(const q of[-1,1]){const f=Math.sin(t*2+q)*6,v=[[q*26,-112],[q*72,-160+f],[q*128,-150+f],[q*112,-112+f],[q*144,-82+f],[q*114,-60+f],[q*132,-22+f],[q*86,-30],[q*74,2],[q*34,-30]];sForma(v,col);for(let i=1;i<v.length-1;i+=1)sTraco([[q*32,-74],v[i]],.13);sTraco([v[2],v[4],v[6],v[8]],.13)}
  sForma([[0,-160],[26,-150],[40,-124],[42,-84],[56,-4],[36,-18],[24,6],[8,-10],[0,4],[-8,-10],[-24,6],[-36,-18],[-56,-4],[-42,-84],[-40,-124],[-26,-150]],col);
  for(const q of[-1,1]){sTraco([[q*30,-130],[q*32,-84],[q*46,-16]]);sTraco([[q*14,-82],[q*18,-16]])}
  ctx.beginPath();ctx.ellipse(0,-116,28,34,0,0,TAU);ctx.fillStyle='#0d1212';ctx.fill();sTraco([[-31,-100],[-33,-128],[-20,-148],[0,-154],[20,-148],[33,-128],[31,-100]],.32,2);
  ctx.fillStyle='#8d9a88';ctx.beginPath();ctx.moveTo(-23,-124);ctx.quadraticCurveTo(0,-150,23,-124);ctx.quadraticCurveTo(26,-100,0,-84);ctx.quadraticCurveTo(-26,-100,-23,-124);ctx.fill();
  ctx.fillStyle='#10181a';ctx.beginPath();ctx.moveTo(-20,-118);ctx.quadraticCurveTo(0,-138,20,-118);ctx.quadraticCurveTo(0,-100,-20,-118);ctx.fill();
  if(eye){dGlow(0,-119,17,eye,.95);ctx.fillStyle=eye;ctx.beginPath();ctx.arc(0,-119,6.4,0,TAU);ctx.fill();ctx.fillStyle=INK;ctx.fillRect(-2.6,-121.6,5.2,5.2)}else{ctx.strokeStyle='#8d9a88';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-18,-118);ctx.quadraticCurveTo(0,-111,18,-118);ctx.stroke()}
  ctx.strokeStyle='#2b3b37';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-6,-96);ctx.lineTo(0,-98);ctx.lineTo(6,-96);ctx.stroke();
  for(const q of[-1,1])sForma([[q*24,-82],[q*44,-70],[q*60,-56],[q*66,-44],[q*56,-48],[q*40,-56],[q*22,-62]],col);
  ctx.strokeStyle='#8a7040';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-62,-46);ctx.lineTo(-62,-34);ctx.stroke();if(eye)dGlow(-62,-22,26,C.yellow,.8);sForma([[-71,-34],[-53,-34],[-55,-10],[-69,-10]],col);ctx.fillStyle=eye?C.yellow:'#4a3a20';ctx.beginPath();ctx.moveTo(-62,-29);ctx.lineTo(-58,-19);ctx.lineTo(-62,-15);ctx.lineTo(-66,-19);ctx.fill();
  ctx.restore()}
function sKing(x,y,s,col,eye,mask,t=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s*(1+Math.sin(VT*1.7+x*.05)*.016));ctx.rotate(Math.sin(VT*.8+x*.03)*.012);
  sForma([[-20,-118],[20,-118],[56,-96],[66,-60],[82,4],[62,-4],[48,6],[30,-4],[0,4],[-30,-4],[-48,6],[-62,-4],[-82,4],[-66,-60],[-56,-96]],col);
  for(const q of[-1,1])for(const[a,b]of[[18,26],[32,48],[44,68]])sTraco([[q*a,-78],[q*(a+4),-50],[q*b,-4]],.15,1.8);
  sTraco([[-5,-70],[-12,2]],.34,2.6);sTraco([[5,-70],[12,2]],.34,2.6);
  ctx.fillStyle='#d6ccb2';ctx.beginPath();ctx.moveTo(-22,-118);ctx.lineTo(22,-118);for(let i=0;i<=12;i++)ctx.lineTo(54-i*9,(i%2?-82:-91)-Math.abs(i-6)*1.3);ctx.closePath();ctx.fill();ctx.fillStyle=INK;for(const a of[-38,-22,22,38]){ctx.beginPath();ctx.moveTo(a-2,-98);ctx.lineTo(a+2,-98);ctx.lineTo(a,-90);ctx.fill()}
  ctx.fillStyle='#96722c';for(let i=0;i<9;i++){const k=i/8*2-1;ctx.beginPath();ctx.arc(k*34,-94-k*k*16,2.8,0,TAU);ctx.fill()}
  ctx.fillStyle='#e9dcbd';ctx.beginPath();ctx.ellipse(0,-140,19,25,0,0,TAU);ctx.fill();
  ctx.fillStyle='#c2b69c';ctx.beginPath();for(const[a,b]of[[-18,-134],[-6,-128],[0,-131],[6,-128],[18,-134],[14,-108],[7,-110],[5,-90],[0,-80],[-5,-90],[-7,-110],[-14,-108]])ctx.lineTo(a,b);ctx.fill();ctx.strokeStyle='#8a806c';ctx.lineWidth=1;ctx.beginPath();for(const d of[-9,-3,3,9]){ctx.moveTo(d,-124);ctx.lineTo(d*.5,-100)}ctx.moveTo(-10,-154);ctx.lineTo(10,-154);ctx.moveTo(-8,-150);ctx.lineTo(8,-150);ctx.stroke();
  ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();for(const q of[-1,1]){ctx.moveTo(q*3,-146);ctx.lineTo(q*15,-141)}ctx.stroke();ctx.fillStyle=INK;for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*4,-142);ctx.lineTo(q*14,-140);ctx.lineTo(q*11,-135);ctx.lineTo(q*5,-136);ctx.fill()}
  ctx.fillStyle=C.yellow;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*8.6-4,-164);ctx.lineTo(i*10.4,-191+Math.abs(i)*6+(i===2?10:0));ctx.lineTo(i*8.6+4,-164);ctx.fill()}ctx.fillRect(-22,-166,44,8);ctx.fillStyle='#a8302a';ctx.beginPath();ctx.arc(0,-162,2.8,0,TAU);ctx.fill();ctx.fillStyle='#5c3a68';for(const d of[-13,13]){ctx.beginPath();ctx.arc(d,-162,2.2,0,TAU);ctx.fill()}
  if(eye){ctx.globalCompositeOperation='source-over';dGlow(-9,-138,8,eye,.95);dGlow(9,-138,8,eye,.95);dGlow(0,-56,24,eye,.4)}ctx.restore()}
function gateArt(t,seals){const cx=W/2;
  ctx.strokeStyle='#d8c4bf';ctx.globalAlpha=.8;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx-260,H);ctx.lineTo(cx-260,230);ctx.arc(cx,230,260,Math.PI,0);ctx.lineTo(cx+260,H);ctx.stroke();ctx.globalAlpha=1;
  neon('#a984a6',3,()=>{ctx.beginPath();ctx.moveTo(cx-200,H);ctx.lineTo(cx-200,240);ctx.arc(cx,240,200,Math.PI,0);ctx.lineTo(cx+200,H)});
  const sc=[C.orange,C.cyan,'#a984a6'];for(let i=0;i<3;i++){const sx=cx+(i-1)*110,sy=190-(i===1?30:0);ctx.globalCompositeOperation='source-over';dGlow(sx,sy,60,sc[i],.45*seals);ctx.globalCompositeOperation='source-over';ctx.strokeStyle=sc[i];ctx.lineWidth=3;ctx.globalAlpha=seals;ctx.beginPath();ctx.arc(sx,sy,24,0,TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(sx-16,sy);ctx.lineTo(sx+16,sy);ctx.moveTo(sx,sy-16);ctx.lineTo(sx,sy+16);ctx.stroke();ctx.globalAlpha=1}}
function chain(prog){/* Glitch laranja escorrendo */}

/* ---------- artes por cena ---------- */
const ART={
  lumen(t){cutBG('#1c151c','#1c151c');stars(t);moon(720,140,64,'#ecd2a9');skyline(430,7,'#191318',.9,'#db8f32',t);skyline(520,9,'#140f11',1,'#db8f32',t);
    for(let i=-mais(64);i<15+mais(64);i++)lanternL(30+i*64,330+Math.sin(i*1.7)*26+Math.sin(t*1.5+i)*3,5,'#db8f32');motesUp(t,C.cyan,.55)},
  glitch(t){cutBG('#151013','#1a141a');stars(t,.5);moon(720,140,64,'#ebcda0',.9);skyline(430,7,'#151013',.55,'#db8f32',t);skyline(520,9,'#140f11',.7,'#d24b2e',t);
    crack(CRK,clamp(t/3.2,0,1),C.orange,4);crack(CRK.map(p=>[p[0]+120+Math.sin(p[1])*20,p[1]*.9]),clamp((t-.8)/3,0,1),C.pink,3);
    for(let i=0;i<6;i++){if(Math.sin(t*9+i*4)>.55){ctx.fillStyle=pick([C.orange,C.pink,C.cyan]);ctx.globalAlpha=.4;faixa((i*113+t*80)%H,rnd(2,8));ctx.globalAlpha=1}}
    for(let i=-mais(100);i<9+mais(100);i++)lanternL(60+i*100,340+Math.sin(i*1.7)*20,5,Math.sin(t*7+i*3)>.3?'#db8f32':'#b53028',Math.sin(t*10+i)>-.6?1:.2)},
  hollow(t){cutBG('#130f10','#18110e');skyline(430,7,'#151012',0,'#0f0c0b',t);skyline(520,9,'#120e0e',.12,'#db8f32',t);
    for(let i=-mais(120);i<8+mais(120);i++)sFig(70+i*120,540+(i&1)*10,1.15,'#141012',{hollow:true,arm:t*3+i*.9});
    ctx.globalCompositeOperation='source-over';for(let i=0;i<30;i++){dGlow((i*97+t*14)%W,H-((t*18+i*41)%H),6,C.orange,.5)}ctx.globalCompositeOperation='source-over'},
  gate(t){cutBG('#140f11','#191318');stars(t,.5);gateArt(t,clamp(t/1.5,0,1));
    sMoth(W/2,540,.92,'#151012',t>4.8?C.cyan:null,t);sKnight(W/2-132,555,.9,'#151012',t>4?C.orange:null,t);sKing(W/2+132,555,.9,'#151012',t>5.6?'#a984a6':null,null,t);
    if(t>4)crack([[W/2-110,500],[W/2-100,470],[W/2-120,450]],clamp((t-4)/1.2,0,1),C.orange,3);
    motesUp(t,'#a984a6',.4,14)},
  eco(t){cutBG('#100d0c','#161115');motesUp(t,'#f1e6cd',.25,18);wisp(W/2+Math.sin(t*.7)*30,H/2+10+Math.sin(t*1.3)*12,1.4+Math.min(t*.06,.3),t);
    if(t>3){ctx.globalAlpha=clamp((t-3)/2,0,.5);lanternL(120,500,6,'#db8f32');lanternL(860,540,5,'#db8f32');ctx.globalAlpha=1}},
  /* pós-chefes: p.col = cor da lanterna, p.k = 'kill'|'mercy'|'devour' */
  seal1(t,p){cutBG('#151013','#19120f');gateArt(t,1);const k=p.k;
    ctx.save();ctx.translate(W/2,0);const kn=clamp(1-t/4,0,1);ctx.translate(-W/2,0);
    ctx.save();ctx.translate(W/2,545);ctx.rotate(-Math.min(t*.12,.4));ctx.translate(-W/2,-545);sKnight(W/2,555,1.15,'#151012',k==='mercy'?C.cyan:k==='devour'?null:C.orange,t);ctx.restore();ctx.restore();
    const ly=520-t*55;lanternL(W/2,ly,9,p.col,clamp(1.3-t/6,0,1));
    if(k==='devour'){ctx.globalCompositeOperation='source-over';for(let i=0;i<16;i++){const q=(t*.6+i/16)%1;dGlow(lerp(W/2+rnd(-4,4)*5,W/2+(i%2?-1:1)*40,0)+Math.sin(i)*60*(1-q),lerp(480,760,q),7,C.orange,.8*(1-q))}ctx.globalCompositeOperation='source-over';wisp(W/2,700,1.6+t*.12,t,C.orange)}
    else wisp(W/2+170,545,1.1,t);motesUp(t,p.col,.5,18)},
  seal2(t,p){cutBG('#111515','#121819');arch(480,40,200,C.cyan,.4);arch(220,160,110,C.cyan,.3);arch(740,160,110,C.cyan,.3);const k=p.k;
    for(let i=0;i<22;i++){const sx=480+Math.sin(i*2.1)*300,sy=120+((i*83)%200),fall=Math.max(0,t-i*.12)*(40+i%5*14);
      ctx.save();ctx.translate(sx,sy+fall);ctx.rotate(t*.6+i);ctx.fillStyle=hexA(pick([C.cyan,'#f1e6cd',C.pink]),.0);const col=['#8fc4b2','#dfe0c8',k==='devour'?C.orange:'#d24b2e'][i%3];ctx.fillStyle=hexA(col,clamp(1-t/6,0,1)*.7);
      ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(11,10);ctx.lineTo(-12,8);ctx.closePath();ctx.fill();ctx.restore()}
    sMoth(480,555,1.4,'#111515',k==='devour'?null:C.cyan,t);if(k!=='kill')wisp(480+Math.sin(t)*20,300-t*10,1.2,t,k==='devour'?C.orange:'#f1e6cd');
    for(let i=0;i<5;i++)lanternL(90+i*195,470+Math.sin(i)*30,6,k==='kill'?'#48626d':p.col,clamp(1.2-t/7,.2,1));motesUp(t,C.cyan,.5,20)},
  descent(t){cutBG('#120e0f','#0f0c0b');const sc=1+t*.04;ctx.save();ctx.translate(W/2,300);ctx.scale(sc,sc);
    for(let i=0;i<14;i++){const y=i*34,w=520-i*34;ctx.fillStyle=i%2?'#1c151c':'#161115';ctx.fillRect(-w/2,y-120+((t*40)%34)*0,w,30);ctx.strokeStyle=hexA('#a984a6',.35-i*.02);ctx.lineWidth=2;ctx.strokeRect(-w/2,y-120,w,30)}ctx.restore();
    ctx.globalCompositeOperation='source-over';for(let i=0;i<4;i++)dGlow(150+i*220,150+Math.sin(t*3+i)*6,18,i%2?C.orange:'#a984a6',.5);ctx.globalCompositeOperation='source-over';
    wisp(W/2+Math.sin(t*.8)*14,300+t*14,1.2-t*.03,t);motesUp(t,'#a984a6',.5,12)},
  seal3(t){cutBG('#151013','#1c151c');for(let i=0;i<12;i++){const sx=W/2+Math.sin(i*1.9)*220,sy=-30+((t*70+i*60)%460);ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.sin(t+i)*.5);ctx.fillStyle=hexA(C.yellow,clamp(1-sy/460,0,1)*.8);ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(8,10);ctx.lineTo(-8,10);ctx.fill();ctx.restore()}
    sKing(W/2,555,1.5,'#130f10',null,'#e4d4c6',t);if(t>3){const q=clamp((t-3)/2,0,1);ctx.globalCompositeOperation='source-over';dGlow(W/2,590-120,80*q,C.pink,.5*q);ctx.globalCompositeOperation='source-over'}wisp(W/2-220,545,1.2,t);motesUp(t,'#a984a6',.5,16)},
  /* finais */
  luzA(t){cutBG('#1c151c','#1c151c');stars(t,.8);
    ctx.globalCompositeOperation='source-over';dGlow(W/2,430,190+Math.sin(t*3)*10,C.orange,.5);dGlow(W/2,430,80,C.pink,.5);ctx.globalCompositeOperation='source-over';
    const k=clamp(t/2,0,1);sMoth(W/2-158,552,.78,'#151012','#f1e6cd',t);sKnight(W/2-322,555,1.0,'#151012',C.cyan,t);sKing(W/2+250,555,1.0,'#151012','#a984a6','#f1e6cd',t);wisp(W/2,430-Math.sin(t*2)*6,1.5,t,'#f1e6cd');
    for(let i=0;i<4;i++){const a=t*.8+i*TAU/4;ctx.strokeStyle=hexA(['#db8f32','#8fc4b2','#f1e6cd','#a984a6'][i],.6*k);ctx.lineWidth=3;ctx.beginPath();ctx.arc(W/2,430,70+i*14,a,a+1.3);ctx.stroke()}motesUp(t,'#f1e6cd',.5,22)},
  alvorada(t,p){const k=clamp(t/6,0,1);cutBG(`rgb(${38+k*150|0},${40+k*70|0},${48+k*10|0})`,`rgb(${90+k*140|0},${60+k*105|0},${48+k*45|0})`);
    if(p.k==='luz'){ctx.globalCompositeOperation='source-over';dGlow(480,360,300*k+40,'#db8f32',.5*k);ctx.globalCompositeOperation='source-over'}
    skyline(430,7,'#191318',k,'#db8f32',t);skyline(520,9,'#140f11',clamp(k*1.2,0,1),'#db8f32',t);
    for(let i=-mais(64);i<15+mais(64);i++)lanternL(30+i*64,330+Math.sin(i*1.7)*26,5,p.k==='luz'?'#f0d9a4':'#db8f32',clamp(k*1.6-i*.03,0,1));
    if(p.k==='luz'){wisp(150+t*70%900,200+Math.sin(t)*30,1.3,t,'#f1e6cd');for(let i=0;i<3;i++)wisp((300+i*160+t*60)%1000,260+i*30,.9,t+i,[C.orange,C.cyan,'#a984a6'][i])}
    motesUp(t,p.k==='luz'?'#f0d9a4':C.cyan,.5,24)},
  selo(t){cutBG('#161115','#1c151c');ctx.globalCompositeOperation='source-over';dGlow(W/2,380,200,'#a984a6',.25);ctx.globalCompositeOperation='source-over';
    const th=()=>{ctx.beginPath();ctx.moveTo(W/2-120,640);ctx.lineTo(W/2-90,300);ctx.lineTo(W/2+90,300);ctx.lineTo(W/2+120,640);ctx.closePath()};cut(th,'#161114','#a984a6',2.5);
    const calm=clamp(t/5,0,1);ctx.globalCompositeOperation='source-over';dGlow(W/2,420,150*(1.1-calm*.5),lerpCol(C.orange,'#f1e6cd',Math.round(calm*16)/16),.6);ctx.globalCompositeOperation='source-over';
    wisp(W/2,360+Math.sin(t*1.2)*5,1.7,t,'#f1e6cd');motesUp(t,C.orange,.5*(1-calm)+.1,20)},
  vidro(t){cutBG('#1a141a','#1c151c');skyline(500,7,'#191318',1,'#db8f32',t);for(let i=-mais(64);i<15+mais(64);i++)lanternL(30+i*64,330+Math.sin(i*1.7)*26,5,'#f0d9a4');
    const k=clamp(t/3,0,1);ctx.fillStyle=`rgba(241,230,205,${.06*k})`;cheia();ctx.strokeStyle=`rgba(241,230,205,${.25*k})`;ctx.lineWidth=2;ctx.strokeRect(14-VX,14,W-28+2*VX,H-28);
    wisp(W/2,380+Math.sin(t*1.7)*8+Math.sin(t*9)*(t>4?2:0),1.8,t);
    if(t>2){const a=clamp((t-2)/2,0,.5);ctx.save();ctx.translate(W/2+240,H+40);ctx.rotate(-.5);ctx.fillStyle=`rgba(15,12,11,${a})`;ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-30,-170);ctx.lineTo(-18,-200);ctx.lineTo(-6,-150);ctx.lineTo(0,-210);ctx.lineTo(10,-150);ctx.lineTo(24,-190);ctx.lineTo(30,-140);ctx.lineTo(40,0);ctx.fill();ctx.restore()}},
  coroa(t){cutBG('#130f10','#171216');const th=()=>{ctx.beginPath();ctx.moveTo(W/2-120,640);ctx.lineTo(W/2-90,300);ctx.lineTo(W/2+90,300);ctx.lineTo(W/2+120,640);ctx.closePath()};cut(th,'#161114','#a984a6',2.5);
    const k=clamp(t/4,0,1);sKing(W/2,555,1.5,`rgb(${8-k*6|0},0,${14-k*8|0})`,k>.3?C.orange:null,'#e4d4c6',t);
    ctx.globalCompositeOperation='source-over';dGlow(W/2,400-k*10,60+k*60,C.orange,.4*k);ctx.globalCompositeOperation='source-over';
    ctx.save();ctx.translate(W/2,300-clamp(1-t/2,0,1)*120);for(let i=-2;i<=2;i++){ctx.fillStyle=C.yellow;ctx.beginPath();ctx.moveTo(i*14-5,0);ctx.lineTo(i*14,-30+Math.abs(i)*8);ctx.lineTo(i*14+5,0);ctx.fill()}ctx.restore();
    crack([[W/2-4,300],[W/2+8,330],[W/2-6,360],[W/2+6,390]],clamp((t-1)/3,0,1),C.orange,3);motesUp(t,C.orange,.5,18)},
  escuro(t){const k=clamp(t/4,0,1);cutBG(`rgb(${10+k*20|0},3,${24-k*10|0})`,`rgb(${30+k*40|0},6,${16})`);skyline(430,7,'#120e0f',1,'#db8f32',t);skyline(520,9,'#100d0d',1,'#b53028',t);
    for(let i=-mais(64);i<15+mais(64);i++)lanternL(30+i*64,330+Math.sin(i*1.7)*26,5,Math.floor(t*2+i)%2?'#db8f32':'#b53028',k);
    for(let i=-mais(130);i<7+mais(130);i++)sFig(70+i*130,555,1.1,'#110d0e',{hollow:true,arm:t*3+i});motesUp(t,C.orange,.6,22)},
  novoRei(t){cutBG('#110d0e','#151012');const th=()=>{ctx.beginPath();ctx.moveTo(W/2-200,640);ctx.lineTo(W/2-120,200);ctx.lineTo(W/2+120,200);ctx.lineTo(W/2+200,640);ctx.closePath()};cut(th,'#130f10',C.orange,3);
    ctx.save();ctx.translate(W/2,400);ctx.scale(.55,.55);ctx.globalCompositeOperation='source-over';dGlow(0,-30,120,C.orange,.5);ctx.globalCompositeOperation='source-over';
    ctx.fillStyle='#ecdfca';ctx.beginPath();ctx.ellipse(0,-40,24,34,0,0,TAU);ctx.fill();ctx.fillStyle='#141012';for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*16,-52);ctx.lineTo(q*4,-48);ctx.lineTo(q*6,-36);ctx.fill()}ctx.globalCompositeOperation='source-over';dGlow(-9,-46,9,C.orange,.9);dGlow(9,-46,9,C.orange,.9);ctx.restore();
    if(t>3.5){const a=clamp((t-3.5)/2,0,1);ctx.globalAlpha=a;wisp(120,560,.8,t,'#f1e6cd');ctx.globalAlpha=1}motesUp(t,C.orange,.5,16)}
};
function lerpCol(a,b,t){const A_=parseInt(a.slice(1),16),B_=parseInt(b.slice(1),16);const r=((A_>>16)*(1-t)+(B_>>16)*t)|0,g=(((A_>>8)&255)*(1-t)+((B_>>8)&255)*t)|0,bl=((A_&255)*(1-t)+(B_&255)*t)|0;return '#'+((1<<24)+(r<<16)+(g<<8)+bl).toString(16).slice(1)}

/* ---------- motor de cutscene ---------- */
const CUT={slides:[],i:0,t:0,cb:null,chars:[],lines:null,shown:0,done:false,fade:1,leaving:false,mus:null};
function playCut(slides,cb,mus){CUT.slides=slides;CUT.i=0;CUT.cb=cb;CUT.mus=mus;G.scene='cut';menu([]);if(mus)Music.play(mus);cutStart()}
function cutStart(){const s=CUT.slides[CUT.i];CUT.t=0;CUT.chars=parseAcc(s.text||'');CUT.shown=0;CUT.done=false;CUT.lines=null;CUT.leaving=false;CUT.fade=1;if(s.fn)s.fn()}
function cutNext(){CUT.i++;if(CUT.i>=CUT.slides.length){const cb=CUT.cb;CUT.cb=null;if(cb)cb();return}cutStart()}
function cutUpdate(dt){
  CUT.t+=dt;parUpdate(dt);const s=CUT.slides[CUT.i];
  if(In.skip){CUT.i=CUT.slides.length;const cb=CUT.cb;CUT.cb=null;if(cb)cb();return}
  if(CUT.leaving){CUT.fade+=dt*2.2;if(CUT.fade>=1)cutNext();return}
  CUT.fade=Math.max(0,CUT.fade-dt*1.8);
  if(!CUT.done){const b=Math.floor(CUT.shown);CUT.shown+=dt*38;if(Math.floor(CUT.shown)>b&&Math.floor(CUT.shown)%3===0)A.blip(.7);if(CUT.shown>=CUT.chars.length){CUT.shown=CUT.chars.length;CUT.done=true;CUT.doneT=0}}
  else{CUT.doneT+=dt}
  if(In.click||In.key){if(!CUT.done){CUT.shown=CUT.chars.length;CUT.done=true;CUT.doneT=0}else CUT.leaving=true}
  else if(CUT.done&&CUT.doneT>(s.hold||4.5)&&CUT.t>(s.dur||6))CUT.leaving=true;
}
function cutDraw(){
  const s=CUT.slides[CUT.i];if(!s)return;ctx.save();ctx.beginPath();ctx.rect(-VX,40,W+2*VX,470);ctx.clip();{const cz=1.05+Math.min(CUT.t,14)*.008,cs=CUT.i%2?-1:1;ctx.translate(W/2-PLX.x*14+cs*(Math.min(CUT.t,14)-6)*1.6,275-PLX.y*8);ctx.scale(cz,cz);ctx.translate(-W/2,-275)}ctx.translate(0,-50);SK_=SKY[s.art];ART[s.art](CUT.t,s.p||{});SK_=null;ctx.restore();bloom(.34);
  if(s.title&&CUT.t>.5)titleIn(s.title,W/2,190,62,s.tcol||'#f1e6cd',CUT.t-.5,{gap:.08});
  ctx.fillStyle='#0f0c0b';faixa(-VY,40+VY);faixa(510,130+VY);
  ctx.fillStyle='rgba(241,230,205,.12)';faixa(40,1);faixa(510,1);
  if(!CUT.lines)CUT.lines=wrapChars(CUT.chars,W-160,21);
  drawRuns(CUT.lines,80,548,30,21,CUT.shown,'#e1dcc7',s.acc||C.cyan,'left');
  if(CUT.done)flame(W-48,H-26+Math.sin(G.t*3)*2,5,C.yellow,G.t);
  if(CUT.slides.length>1)for(let i=0;i<CUT.slides.length;i++){ctx.fillStyle=i<=CUT.i?C.yellow:'rgba(241,230,205,.25)';ctx.beginPath();ctx.arc(80+i*16,20,i===CUT.i?3.6:2.2,0,TAU);ctx.fill()}
  if(!TOUCH&&!CUT.i)T('S pula',W-24,20,14,BONE,'right',.45*(1-seg(CUT.t,5,1)));
  if(CUT.fade>0){ctx.fillStyle=`rgba(15,12,11,${clamp(CUT.fade,0,1)})`;cheia()}
}
