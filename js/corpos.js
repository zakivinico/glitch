'use strict';
/* GLITCH — corpos: Ozminda e o Rei, entalhados com as mesmas peças do Bragamonte (máscara de osso, tinta, brasa por dentro) */
const P2=(p,close=1)=>{ctx.beginPath();for(const q of p)ctx.lineTo(q[0],q[1]);if(close)ctx.closePath()};
const mir=(p,s)=>p.map(q=>[q[0]*s,q[1]]);
const mix2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
function bone(y0,y1){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,BONE);g.addColorStop(1,'#cdb98d');return g}
function crack(p,col,w,a=1){ctx.save();ctx.globalAlpha*=a;ctx.lineJoin='miter';ctx.beginPath();for(const l of p)l.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.strokeStyle=INK;ctx.lineWidth=w+3;ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();ctx.restore()}

/* peça fixa: entalha uma vez, carimba sempre */
const CAR={};
function carve(k,x0,y0,w,h,fn){let c=CAR[k];if(!c){const main=ctx,q=1.8;c=CAR[k]=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d');g.scale(q,q);g.translate(-x0,-y0);ctx=g;try{fn()}finally{ctx=main}}ctx.drawImage(c,x0,y0,w,h)}

/* ================= BRAGAMONTE ================= */
const IR=['#1e1714','#2f221b','#46311f'],RUST='#b8733a',MOSS='#6b7340';
/* dedos articulados: osso no Rei, ferro no Bragamonte */
function digits(F,t,s,k,c1,c2,V){F.forEach(([ox,oy,an,l,m],i)=>{const c=Math.sin(t*1.5+i*.8+s)*.09-k,a=Math.PI/2-an+c,a2=a+(i>3?-.5:.34*(an>0?1:-.5))-c*2,p=[ox+Math.cos(a)*l,oy+Math.sin(a)*l],q=[p[0]+Math.cos(a2)*m,p[1]+Math.sin(a2)*m],n=(z,b,w)=>[[z[0]-Math.sin(b)*w,z[1]+Math.cos(b)*w],[z[0]+Math.sin(b)*w,z[1]-Math.cos(b)*w]];
  const A=n([ox,oy-4],a,9),B=n(p,a,7.5),D=n(p,a2,8.5);cut(()=>P2([D[0],q,D[1]]),c1,V,1.1);cut(()=>P2([A[0],B[0],B[1],A[1]]),c2,V,1.1);ctx.fillStyle=V;ctx.beginPath();ctx.arc(p[0],p[1],2.6,0,TAU);ctx.fill()})}
const rivet=(x,y,c=RUST)=>{ctx.fillStyle=INK;ctx.beginPath();ctx.arc(x,y,4,0,TAU);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x-.6,y-.6,2.2,0,TAU);ctx.fill()};
/* manopla: aberta (cai sobre você) ou fechada no cabo do prego */
function drawHand(x,y,s,col,a=1,grip=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=a;const t=G.t,V=col===C.orange?RUST:col;
  cut(()=>P2([[-40,-66],[-18,-60],[0,-70],[18,-60],[40,-66],[30,-14],[-30,-14]]),IR[1],V,2);rivet(-24,-46,V);rivet(24,-46,V);rivet(0,-50,V);
  if(!grip){digits([[25,16,.5,30,26],[9,22,.18,38,32],[-9,22,-.12,40,32],[-25,16,-.45,34,28],[-32,0,-1,26,22]],t,1,0,IR[2],IR[1],V);
    cut(()=>P2([[-28,-20],[28,-20],[37,6],[28,28],[-22,30],[-38,8]]),IR[2],V,2);dGlow(0,4,30,C.orange,.55)}
  else{cut(()=>P2([[-34,-22],[34,-22],[38,34],[-36,34]]),IR[1],V,2);for(let i=0;i<4;i++)cut(()=>P2([[-40,-19+i*14],[26,-21+i*14],[36,-14+i*14],[26,-8+i*14],[-40,-6+i*14]]),IR[2],V,1.2)}
  ctx.restore()}
/* prego de mastro: cabeça martelada, quatro faces, ferrugem escorrida */
function drawNail(hx,hy,ang,glow,t){ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);dGlow(180,0,150,C.orange,.1+glow*.25);
  carve('prego',-90,-45,480,90,()=>{cut(()=>P2([[-60,-13],[-60,13],[20,17],[320,8],[378,0],[320,-8],[20,-17]]),IR[2],RUST,2.2);
    ctx.fillStyle='#6b4a2e';P2([[-56,-9],[20,-13],[318,-5],[374,0],[20,-2],[-56,-1]]);ctx.fill();ctx.fillStyle='#7a3a1e';for(let i=0;i<7;i++){P2([[-30+i*46,3],[-6+i*46,5],[-30+i*46,8]]);ctx.fill()}
    cut(()=>P2([[-84,-26],[-72,-36],[-58,-31],[-58,31],[-72,36],[-84,26]]),IR[1],RUST,2.2);ctx.fillStyle='#6b4a2e';P2([[-80,-22],[-72,-29],[-70,-4]]);ctx.fill()});
  if(glow>.4)for(let i=0;i<4;i++)dGlow(60+i*80,Math.sin(t*3+i)*2,20,C.orange,glow*.5);ctx.restore()}
/* elmo de portão sobre a máscara de osso, chifres de boi e um ninho vazio */
function ordHead(t,ph){carve('elmo'+ph,-150,-130,300,220,()=>{
  for(const s of[-1,1]){cut(()=>{ctx.beginPath();ctx.moveTo(s*58,-58);ctx.bezierCurveTo(s*96,-48,s*130,-62,s*128,-116);ctx.bezierCurveTo(s*114,-88,s*92,-84,s*52,-84);ctx.closePath()},'#cdb98d',RUST,2.2,1);
    ctx.strokeStyle='#5c4632';ctx.lineWidth=2;ctx.beginPath();for(const[a,b,c,d]of[[74,-84,78,-54],[92,-82,99,-56],[108,-90,117,-68]]){ctx.moveTo(s*a,b);ctx.lineTo(s*c,d)}ctx.stroke()}
  // cúpula
  cut(()=>P2([[-84,-6],[-80,-54],[-56,-86],[-20,-100],[20,-100],[56,-86],[80,-54],[84,-6],[78,44],[52,66],[-52,66],[-78,44]]),IR[1],RUST,2.6);
  // osso
  cut(()=>P2([[-50,-46],[50,-46],[62,-20],[58,8],[46,20],[42,46],[24,64],[-24,64],[-42,46],[-46,20],[-58,8],[-62,-20]]),bone(-46,64),'#8a7458',1.6,1);
  ctx.fillStyle='#8a7458';for(const s of[-1,1]){P2(mir([[56,6],[46,18],[30,14]],s));ctx.fill();P2(mir([[44,24],[40,44],[30,30]],s));ctx.fill()}
  for(const s of[-1,1]){const d=ph?5:0;ctx.fillStyle='#120d0c';P2(mir([[10,-10+d],[52,-30+d*2],[54,-8],[42,8],[18,6]],s));ctx.fill()}
  ctx.fillStyle='#120d0c';P2([[-7,18],[0,6],[7,18],[0,24]]);ctx.fill();
  // boca-grade: um portãozinho de dentes
  P2([[-30,30],[30,30],[24,56],[-24,56]]);ctx.fill();ctx.fillStyle='#d9c9a4';for(let i=-2;i<=2;i++){P2([[i*11-4,30],[i*11+4,30],[i*11,44+(i%2?3:0)]]);ctx.fill();P2([[i*10-3.5,56],[i*10+3.5,56],[i*10,46]]);ctx.fill()}
  // viseira
  cut(()=>P2([[-84,-58],[0,-70],[84,-58],[82,-34],[14,-44],[9,8],[0,16],[-9,8],[-14,-44],[-82,-34]]),IR[2],RUST,2.2);for(const s of[-1,1])for(const q of[30,52,72])rivet(s*q,-53+q*.09);
  ctx.fillStyle='#7a3a1e';for(const[a,b,l]of[[-60,-32,26],[66,-30,34],[-30,-38,14]]){P2([[a-3,b],[a+3,b],[a,b+l]]);ctx.fill()}
  // crista e musgo
  cut(()=>P2([[-9,-66],[-7,-104],[7,-104],[9,-66]]),IR[2],RUST,1.6);ctx.fillStyle=MOSS;for(const[a,b,w]of[[46,-88,20],[62,-74,14],[-72,-62,12],[74,40,12],[-60,60,16]])for(let i=0;i<4;i++){P2([[a+i*w/3-w/2-4,b+5],[a+i*w/3-w/2,b-7-(i%2)*4],[a+i*w/3-w/2+5,b+5]]);ctx.fill()}
  // ninho
  const r=mb(5);cut(()=>P2([[-66,-92],[-20,-108],[-24,-88],[-44,-78],[-62,-80]]),'#4a3320','#a98a58',1.2);ctx.lineWidth=2;for(let i=0;i<15;i++){ctx.strokeStyle=i%3?'#a98a58':'#6b4f30';const X=-64+r()*40,Y=-94+r()*10-(X+64)*.2;ctx.beginPath();ctx.moveTo(X-9,Y+r()*9-4);ctx.lineTo(X+13,Y+r()*12-9);ctx.stroke()}
  crack([[[34,-98],[26,-78],[36,-62]],[[-52,8],[-38,16]],...(ph?[[[44,-44],[34,-26]],[[20,64],[14,48],[22,34]]]:[]),...(ph>1?[[[-34,-46],[-26,-30]],[[-24,64],[-32,44],[-22,32]],[[60,20],[44,30]]]:[])],C.orange,2+ph*.5)});
  const lx=clamp((P.x-480)/80,-5,5);for(const s of[-1,1]){const q=6.5+ph*1.2+Math.sin(t*4+s)*.7;dGlow(s*34+lx,-7+ph*2,24+ph*4,C.orange,.9);ctx.fillStyle=ph>1?BONE:C.yellow;P2([[s*34+lx-q,-7+ph*2],[s*34+lx,-7+ph*2-q*.8],[s*34+lx+q,-7+ph*2],[s*34+lx,-7+ph*2+q*.8]]);ctx.fill()}}
function drawOrd(b){const t=b.t,x=b.x,y=b.y,m=b.mouth,ph=b.phase,sw=b.swing,lh=[-300,124+Math.sin(t*1.6)*14],rh=[300,174+Math.sin(t*1.6+1)*6];
  ctx.save();ctx.translate(x,y);const br=Math.sin(t*1.5)*2.5;dGlow(0,40,400,C.orange,.15+ph*.04);
  // capa rasgada
  const hem=[];for(let i=0;i<=12;i++)hem.push([206-i*34.3,(i%2?172:142)+Math.sin(t*1.8+i)*6]);cut(()=>P2([[-120,-20],[120,-20],[180,40],...hem,[-180,40]]),'#2a1512','#8a3a24',2.2);
  ctx.fillStyle='#43201a';for(const s of[-1,1])for(let i=0;i<4;i++){const q=110+i*24+Math.sin(t*1.4+i)*4;P2(mir([[96+i*18,10],[q+7,146],[q-8,152]],s));ctx.fill()}
  // braços em gomos de ferro
  for(const[s,h]of[[-1,lh],[1,rh]])for(let i=3;i>=0;i--){const a=[s*196,6],k=i/3.4,px=lerp(a[0],h[0]-s*4,k)+s*Math.sin(k*Math.PI)*22,py=lerp(a[1],h[1]-62,k),w=30-i*2.5;cut(()=>P2([[px-w,py-14],[px,py-22],[px+w,py-14],[px+w*.8,py+18],[px,py+27],[px-w*.8,py+18]]),IR[i%2+1],RUST,1.7)}
  drawHand(lh[0],lh[1]+34,1,C.orange);
  drawNail(rh[0],rh[1],lerp(-1.5+Math.sin(t*1.2)*.05,.55,Math.sin(sw*Math.PI/2)),ph/2,t);drawHand(rh[0],rh[1],.95,C.orange,1,1);
  // escarcelas: chapas penduradas que batem
  for(const i of[-2,2,-1,1,0]){const z=Math.sin(t*1.8+i)*3,X=i*37;cut(()=>P2([[X-21,104],[X+21,104],[X+23+z,150-Math.abs(i)*7],[X+z,172-Math.abs(i)*8],[X-23+z,150-Math.abs(i)*7]]),IR[i%2?1:2],RUST,1.7);rivet(X,116)}
  // couraça
  carve('couraca',-150,-30,300,170,()=>{cut(()=>P2([[-122,-8],[-60,-22],[60,-22],[122,-8],[112,50],[92,112],[0,132],[-92,112],[-112,50]]),IR[1],RUST,2.6);
    for(const s of[-1,1]){for(let i=0;i<3;i++){ctx.fillStyle=i%2?'#5a3a24':'#46311f';P2(mir([[66,18+i*30],[106-i*7,8+i*32],[100-i*7,20+i*32]],s));ctx.fill();rivet(s*(100-i*8),34+i*31)}ctx.fillStyle='#7a3a1e';P2(mir([[80,24],[86,24],[82,66]],s));ctx.fill();ctx.fillStyle=MOSS;for(let i=0;i<4;i++){P2(mir([[72+i*7,112-i*5],[76+i*7,100-i*5],[81+i*7,110-i*5]],s));ctx.fill()}}});
  // o portão no peito: a lâmpada que alguém acendeu lá dentro
  const op=clamp(.12+ph*.3+m*.35,0,.9),arch=()=>{ctx.beginPath();ctx.moveTo(-46,112);ctx.lineTo(-46,50);ctx.quadraticCurveTo(-44,20,0,8);ctx.quadraticCurveTo(44,20,46,50);ctx.lineTo(46,112);ctx.closePath()};
  cut(arch,'#0f0a09',C.yellow,2.4);ctx.save();arch();ctx.clip();dGlow(0,62,92+m*20+ph*8,C.orange,.95);dGlow(0,62,40+m*12,BONE,.6);
  ctx.strokeStyle='#8a7458';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(0,40);ctx.stroke();lampS(0,62,1.15,C.yellow);flame(0,66,7+m*3+ph,C.yellow,t*1.4);
  for(const s of[-1,1]){const w=46*(1-op);ctx.fillStyle='#1c1410';for(let i=0;i<3;i++)ctx.fillRect(s*(46-w*(i+.55)/2.6)-2.5,0,5,120);for(const q of[42,84])ctx.fillRect(s>0?46-w:-46,q,w,5);ctx.fillStyle=RUST;for(let i=0;i<3;i++)ctx.fillRect(s*(46-w*(i+.55)/2.6)-2.5,0,1.6,120)}ctx.restore();
  // ombreiras em três lâminas
  for(const s of[-1,1]){ctx.save();ctx.translate(0,br*.6);ctx.scale(s,1);dGlow(168,20,54+ph*8,C.orange,.45+ph*.15);carve('ombro',90,-120,170,180,()=>{
    for(const[k,c]of[[2,IR[1]],[1,IR[2]],[0,IR[1]]])cut(()=>P2([[104,-18+k*17],[128,-56+k*20],[168,-68+k*23],[206,-52+k*24],[228-k*3,-8+k*22],[214-k*4,10+k*17],[170,-10+k*19],[120,8+k*13]]),c,RUST,2.2);
    for(const[a,b,h]of[[142,-60,36],[172,-66,46],[201,-52,34]])cut(()=>P2([[a-9,b+4],[a+(a-168)*.28,b-h],[a+9,b+5]]),'#cdb98d',RUST,1.6,1);
    for(const[a,b]of[[128,-26],[168,-40],[206,-22]])rivet(a,b);ctx.fillStyle='#7a3a1e';for(const[a,b,l]of[[150,-30,26],[190,-30,36],[214,-6,24]]){P2([[a-3,b],[a+3,b],[a,b+l]]);ctx.fill()}
    ctx.fillStyle=MOSS;for(let i=0;i<6;i++){P2([[112+i*8,-24-i*6],[116+i*8,-38-i*6],[122+i*8,-26-i*6]]);ctx.fill()}});ctx.restore()}
  // gorjal
  cut(()=>P2([[-64,-30],[64,-30],[78,-4],[40,12],[0,18],[-40,12],[-78,-4]]),IR[2],RUST,2);
  ctx.save();ctx.translate(Math.sin(t*.8)*2,-58+br);ctx.rotate(Math.sin(t*.7)*.025+sw*.05);ordHead(t,ph);ctx.restore();ctx.restore()}

/* ================= ERMENGAR ================= */
const VIO='#a984a6';
/* trono: um retábulo entalhado, com vãos onde antes havia velas */
function reiThrone(t,ph,V){carve('trono'+(ph>1),-220,0,440,380,()=>{const f='#19131a',e=ph>1?'#8a4030':'#6b5474';
  for(const s of[-1,1]){cut(()=>P2(mir([[160,362],[160,150],[174,112],[188,150],[188,362]],s)),f,e,1.8);cut(()=>P2(mir([[106,362],[106,84],[126,24],[146,84],[146,362]],s)),f,e,2.2);
    cut(()=>{ctx.beginPath();ctx.arc(s*174,104,9,0,TAU)},'#2b2030',C.yellow,1.4);
    for(let i=0;i<3;i++){const y=112+i*44;ctx.fillStyle=INK;ctx.beginPath();ctx.moveTo(s*126-10,y+28);ctx.lineTo(s*126-10,y+8);ctx.quadraticCurveTo(s*126,y-8,s*126+10,y+8);ctx.lineTo(s*126+10,y+28);ctx.fill()}}
  cut(()=>{ctx.beginPath();ctx.moveTo(-106,362);ctx.lineTo(-106,96);ctx.quadraticCurveTo(-62,84,0,34);ctx.quadraticCurveTo(62,84,106,96);ctx.lineTo(106,362);ctx.closePath()},'#211826',e,2.2)});
  for(const s of[-1,1])for(let i=0;i<=Math.min(2,ph);i++)flame(s*126,132+i*44,5+Math.sin(t*4+i+s),ph>1?C.pink:C.yellow,t+i+s)}
/* mão de osso saindo da manga */
function reiHand(x,y,s,t,ph,V){ctx.save();ctx.translate(x,y);ctx.scale(s,1);ctx.rotate(-.1+Math.sin(t*1.1+s)*.06);
  // de fora para dentro: mindinho, anular, médio, indicador e polegar
  const F=[[20,14,.55,30,24],[8,20,.2,40,32],[-6,21,-.1,44,34],[-19,16,-.42,38,30],[-27,2,-.95,24,20]];
  F.forEach(([ox,oy,an,l,m],i)=>{const c=Math.sin(t*1.5+i*.8+s)*.09-ph*.03,a=Math.PI/2-an+c,a2=a+(i>3?-.5:.34*(an>0?1:-.5))-c*2,p=[ox+Math.cos(a)*l,oy+Math.sin(a)*l],q=[p[0]+Math.cos(a2)*m,p[1]+Math.sin(a2)*m],n=(z,b,w)=>[[z[0]-Math.sin(b)*w,z[1]+Math.cos(b)*w],[z[0]+Math.sin(b)*w,z[1]-Math.cos(b)*w]];
    const A=n([ox,oy-4],a,6.5),B=n(p,a,5),D=n(p,a2,6);cut(()=>P2([D[0],q,D[1]]),BONE,V,.9,1);cut(()=>P2([A[0],B[0],B[1],A[1]]),'#cdb98d',V,.9,1);
    if(i===2){ctx.save();ctx.translate((ox+p[0])/2,(oy+p[1])/2);ctx.rotate(a);ctx.fillStyle=INK;ctx.fillRect(-5,-9,10,18);ctx.fillStyle=C.yellow;ctx.fillRect(-3,-8,6,16);ctx.restore()}});
  cut(()=>P2([[-22,-14],[24,-14],[31,8],[24,24],[-16,28],[-33,10]]),bone(-14,30),V,1.4,1);
  ctx.fillStyle='#8a7458';for(const q of[-15,-3,9])P2([[q-2,20],[q+2,20],[q+1,-4]]),ctx.fill();ctx.restore()}
/* barba, máscara e coroa: servem à luta e ao retrato */
function reiHead(t,ph,V){
  for(const[i,l]of[[-2.4,84],[2.4,84],[-1.6,104],[1.6,104],[-.7,122],[.7,122],[0,134]]){const z=Math.sin(t*1.4+i)*3;cut(()=>P2([[i*19-15,30],[i*19+15,30],[i*19+10+z*.5,l-34],[i*13+z,l],[i*19-10+z*.5,l-34]]),Math.abs(i)>1?'#a8956e':'#c4b189',V,1.1,1)}
  const m=()=>{ctx.beginPath();ctx.moveTo(-58,-62);ctx.lineTo(58,-62);ctx.bezierCurveTo(74,-30,66,20,52,44);ctx.lineTo(26,58);ctx.lineTo(0,50);ctx.lineTo(-26,58);ctx.lineTo(-52,44);ctx.bezierCurveTo(-66,20,-74,-30,-58,-62);ctx.closePath()};
  carve('rosto'+V,-80,-75,160,150,()=>{cut(m,bone(-62,58),V,3,1);
  ctx.fillStyle='#8a7458';for(const s of[-1,1]){P2(mir([[50,-4],[60,-2],[44,30]],s));ctx.fill();P2(mir([[40,8],[46,8],[33,32]],s));ctx.fill()} // faces fundas
  ctx.fillStyle='#8a7458';P2([[-5,-16],[5,-16],[9,16],[0,22],[-9,16]]);ctx.fill()});
  for(const s of[-1,1]){const e=()=>P2(mir([[10,-14],[24,-29],[54,-25],[48,-4],[26,0]],s));ctx.fillStyle='#130f10';e();ctx.fill();
    dGlow(s*32+clamp((P.x-480)/90,-4,4),-13,17+ph*3,ph>1?C.pink:V,.95);neon(V,1.3,e);
    ctx.fillStyle='#4a392e';P2(mir([[6,-26],[30,-44],[60,-36],[30,-35]],s));ctx.fill()} // sobrancelha
  ctx.fillStyle='#130f10';P2([[-21,42],[-9,34],[9,34],[21,42],[8,40],[-8,40]]);ctx.fill();for(const s of[-1,1])cut(()=>P2(mir([[1,24],[16,24],[42,40],[52,56],[26,46],[3,33]],s)),'#c4b189',V,.8,1); // bigode
  if(ph>1){ctx.save();m();ctx.clip();ctx.fillStyle='#160d10';P2([[8,-70],[80,-70],[80,70],[18,70],[28,34],[12,16],[24,-6],[6,-34]]);ctx.fill();dGlow(40,-6,62,C.pink,.6+.2*Math.sin(t*6));
    for(let i=0;i<4;i++)if(Math.sin(t*1.7+i*2.4)>-.6){const ex=[38,54,34,48][i],ey=[-36,-12,8,30][i];ctx.fillStyle=C.orange;ctx.beginPath();ctx.ellipse(ex,ey,6,3.4,.2,0,TAU);ctx.fill();ctx.fillStyle=INK;ctx.fillRect(ex-1,ey-3,2.2,6)}ctx.restore();crack([[[8,-62],[6,-34],[24,-6],[12,16],[28,34],[22,56]]],C.pink,3.2)}
  crack([[[-4,-62],[2,-42],[-5,-24],[3,-6]],...(ph?[[[-5,-24],[-20,-36]],[[-60,-10],[-46,4],[-52,20]]]:[])],C.pink,2.2+ph*.5);
  // coroa: aro e cinco pontas gastas, uma quebrada
  carve('coroa'+V,-80,-130,160,95,()=>{
  for(let i=-2;i<=2;i++){const h=[22,34,44,34,14][i+2],cx=i*27;cut(()=>P2(i===2?[[cx-13,-72],[cx-9,-72-h],[cx-1,-76-h*.4],[cx+5,-74-h*.8],[cx+13,-72]]:[[cx-13,-72],[cx-7,-84],[cx,-74-h],[cx+7,-84],[cx+13,-72]]),'#8c6a2a',C.yellow,1.8)}
  cut(()=>{ctx.beginPath();ctx.moveTo(-68,-80);ctx.quadraticCurveTo(0,-68,68,-80);ctx.lineTo(64,-54);ctx.quadraticCurveTo(0,-42,-64,-54);ctx.closePath()},'#6b4f20',C.yellow,2);
  for(let i=-2;i<=2;i++){ctx.fillStyle=i?INK:ph>1?C.pink:V;P2([[i*24,-71+Math.abs(i)*-1.5],[i*24+6,-62-Math.abs(i)*1.5],[i*24,-53-Math.abs(i)*1.5],[i*24-6,-62-Math.abs(i)*1.5]]);ctx.fill()}});dGlow(0,-62,18,ph>1?C.pink:V,.7)}
function drawRei(b){const t=b.t,ph=b.phase,hy=b.y-14,V=ph>1?C.pink:VIO,br=Math.sin(t*1.2)*3;ctx.save();ctx.translate(b.x,14);dGlow(0,230,430,V,.17+ph*.03);
  reiThrone(t,ph,V);
  // manto: massa escura com pregas em cunha e barra dourada
  const hem=[];for(let i=0;i<=14;i++)hem.push([268-i*38.3,(i%2?368:346)+Math.sin(t*1.8+i)*5]);
  cut(()=>P2([[-60,186],[60,186],[150,200+br],[214,236+br],[246,300],...hem,[-246,300],[-214,236+br],[-150,200+br]]),'#1d151f',V,2.8);
  for(const s of[-1,1])for(let i=0;i<5;i++){const x0=70+i*30,x1=78+i*42+Math.sin(t*1.3+i)*4;ctx.fillStyle=i%2?'#3a2a40':'#2c2032';P2(mir([[x0,214+i*7],[x1+9,344],[x1-9,350]],s));ctx.fill()}
  // o vão: onde devia haver alguém. Abre a cada fase até virar boca
  const w=20+ph*30+Math.sin(t*(1.6+ph))*(3+ph*3),vo=()=>P2([[0,214],[w*.7,262],[w+8,312],[w+4,366],[0,352],[-w-4,366],[-w-8,312],[-w*.7,262]]);
  cut(vo,'#0c0809',C.yellow,2.6);ctx.save();vo();ctx.clip();dGlow(0,330,w*2+40,C.pink,.45+ph*.15);
  for(let i=0;i<3+ph*4;i++){const q=(t*.13+i*.37)%1,ex=Math.sin(i*2.7+t*.6)*w*.75,ey=362-q*130,o=Math.sin(t*2.3+i*1.9)>-.5?1:.15,a=Math.sin(q*Math.PI);ctx.globalAlpha=a;ctx.fillStyle=i%3?C.orange:BONE;ctx.beginPath();ctx.ellipse(ex,ey,7,4*o,0,0,TAU);ctx.fill();ctx.fillStyle=INK;ctx.fillRect(ex-1.2,ey-4,2.4,8)}ctx.globalAlpha=1;
  if(ph)for(const s of[-1,1])for(let i=0;i<5;i++){const yy=250+i*23,ww=lerp(w*.55,w+6,Math.min(1,i/2.6));ctx.fillStyle='#d9c9a4';P2([[s*(ww+4),yy-9],[s*(ww-10-ph*7),yy+2],[s*(ww+4),yy+11]]);ctx.fill()}ctx.restore();
  // mangas e mãos
  for(const s of[-1,1]){const hx=s*(286+Math.sin(t+s)*7),h=242+Math.sin(t*1.5+s)*12-ph*6;reiHand(hx,h+12,s,t,ph,V);
    cut(()=>P2([[s*150,204+br],[s*214,196+br],[hx-s*2,h-40],[hx+s*44,h+4],[hx+s*20,h+14],[hx,h+8],[hx-s*18,h+18],[hx-s*42,h+8],[s*206,286]]),'#241a27',V,2.4);
    ctx.fillStyle='#3a2a40';P2([[s*196,214],[hx-s*10,h-18],[hx-s*4,h+2]]);ctx.fill();crack([[[hx+s*40,h-2],[hx+s*18,h+7],[hx,h+1],[hx-s*18,h+10],[hx-s*38,h+2]]],C.yellow,2.4)}
  // gola de arminho
  ctx.save();ctx.translate(0,br);carve('gola'+V,-200,165,400,110,()=>{const br=0,sc=[];for(let i=0;i<=16;i++){const k=i/16*2-1;sc.push([-k*176,250-Math.pow(Math.abs(k),1.6)*24+(i%2?10:-4)+br])}
  cut(()=>P2([[-72,176],[72,176],[140,190+br],[182,216+br],...sc,[-182,216+br],[-140,190+br]]),'#d9c9a4',V,2.4,1);
  ctx.fillStyle=INK;for(const s of[-1,1])for(const[a,c]of[[76,206],[104,226],[122,204],[150,222],[56,232]]){P2([[s*a-4,c+br-5],[s*a+4,c+br-5],[s*a,c+br+10]]);ctx.fill();ctx.beginPath();ctx.arc(s*a,c+br-7,2,0,TAU);ctx.fill()}});ctx.restore();
  ctx.save();ctx.translate(0,hy);ctx.rotate(Math.sin(t*.7)*.03);reiHead(t,ph,V);ctx.restore();ctx.restore();
  if(b.bsodT>0){ctx.globalAlpha=Math.min(1,b.bsodT);TG('A MÁSCARA TRINCA',W/2,410,46,BONE,'center');ctx.globalAlpha=1}}
