'use strict';
/* GLITCH — corpos: Alva e o Rei, entalhados com as mesmas peças do Ordálio (máscara de osso, tinta, brasa por dentro) */
const P2=(p,close=1)=>{ctx.beginPath();for(const q of p)ctx.lineTo(q[0],q[1]);if(close)ctx.closePath()};
const mir=(p,s)=>p.map(q=>[q[0]*s,q[1]]);
const mix2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
function bone(y0,y1){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,BONE);g.addColorStop(1,'#cdb98d');return g}
function crack(p,col,w,a=1){ctx.save();ctx.globalAlpha*=a;ctx.lineJoin='miter';ctx.beginPath();for(const l of p)l.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.strokeStyle=INK;ctx.lineWidth=w+3;ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();ctx.restore()}

/* peça fixa: entalha uma vez, carimba sempre */
const CAR={};
function carve(k,x0,y0,w,h,fn){let c=CAR[k];if(!c){const main=ctx,q=1.8;c=CAR[k]=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d');g.scale(q,q);g.translate(-x0,-y0);ctx=g;try{fn()}finally{ctx=main}}ctx.drawImage(c,x0,y0,w,h)}

/* ================= ALVA ================= */
const AW={up:{r:[26,-8],e:[[96,-104],[176,-138],[268,-160],[356,-164],[392,-138],[384,-92],[352,-52],[300,-16],[226,10],[140,26]]},
  lo:{r:[26,28],e:[[140,34],[222,40],[290,66],[318,104],[296,142],[258,150],[240,184],[200,158],[164,168],[118,128],[72,104]]}};
const GLASS=['#3f746a','#7a4a2c','#8c6d32','#35565c','#5b3a30','#4f7f6e','#6b5a3a'];
/* asa: moldura de tinta, vidraças entre as nervuras; a luz do lampião corre da raiz à ponta */
function alvaWing(w,s,t,ph,seed){const E=w.e,R=w.r,key='asa'+seed+ph;
  if(!w[ph]){const r=mb(seed),L=[];for(let i=0;i<E.length-1;i++)[[.24,.5],[.54,.75],[.79,.94]].forEach(([a,b],k)=>{const c=GLASS[r()*7|0],gone=r()<ph*.13&&k>0;
    let q=[mix2(R,E[i],a),mix2(R,E[i+1],a),mix2(R,E[i+1],b),mix2(R,E[i],b)];const m=[(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4];L.push({q:q.map(z=>mix2(z,m,.13)),c,gone,f:(a+b)*3.6-i*.12})});w[ph]=L}
  ctx.save();ctx.scale(s,1);
  carve(key,10,-180,400,380,()=>{cut(()=>P2([R,...E]),'#141817',C.cyan,2.6);for(const p of w[ph]){P2(p.q);if(p.gone){ctx.fillStyle=INK;ctx.fill();ctx.strokeStyle=hexA(C.orange,.55);ctx.lineWidth=1.2;ctx.stroke()}else{ctx.globalAlpha=.78;ctx.fillStyle=p.c;ctx.fill();ctx.globalAlpha=1}}});
  ctx.fillStyle=C.yellow;for(const p of w[ph]){const l=.5+.5*Math.sin(t*(1.7+ph*.7)-p.f);if(p.gone||l<.5)continue;ctx.globalAlpha=(l-.5)*.7;P2(p.q);ctx.fill()}
  ctx.restore()}
/* olho falso na asa: o que ela usa para olhar as visitas */
function alvaSpot(x,y,r,t,ph){const star=(q,n,j)=>{ctx.beginPath();for(let i=0;i<n*2;i++){const a=i/n/2*TAU+j,z=i%2?q*.8:q;ctx.lineTo(x+Math.cos(a)*z,y+Math.sin(a)*z)}ctx.closePath()};
  ctx.fillStyle=INK;star(r+5,12,0);ctx.fill();ctx.fillStyle=PAPER;star(r,12,0);ctx.fill();ctx.fillStyle='#5b2a20';star(r*.72,9,.2);ctx.fill();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(x+clamp((P.x-480)/90,-5,5),y+4,r*.36,0,TAU);ctx.fill();dGlow(x,y,r*1.5,C.orange,.3+.12*Math.sin(t*3)+ph*.12)}
/* máscara: coração de osso, pálpebras queimadas e fuligem escorrida */
function alvaFace(t,ph,open=1){
  const f=()=>{ctx.beginPath();ctx.moveTo(0,-46);ctx.bezierCurveTo(16,-78,72,-76,72,-24);ctx.bezierCurveTo(72,18,26,44,0,66);ctx.bezierCurveTo(-26,44,-72,18,-72,-24);ctx.bezierCurveTo(-72,-76,-16,-78,0,-46);ctx.closePath()};
  cut(f,bone(-70,66),C.cyan,3,1);
  for(const s of[-1,1]){
    ctx.fillStyle='#3a2a22';P2(mir([[20,4],[29,8],[26,40]],s));ctx.fill();P2(mir([[36,6],[44,2],[40,27]],s));ctx.fill(); // fuligem
    const e=()=>{ctx.beginPath();ctx.moveTo(s*9,-4);ctx.quadraticCurveTo(s*18,-44*open-4,s*60,-40);ctx.quadraticCurveTo(s*62,2,s*32,11);ctx.quadraticCurveTo(s*14,10,s*9,-4);ctx.closePath()};
    ctx.fillStyle='#141012';e();ctx.fill();dGlow(s*36,-14,19+ph*5,ph>1?C.orange:C.cyan,.75);neon(ph>1?C.orange:C.cyan,1.3,e);
    ctx.strokeStyle=BONE;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(s*16,-8);ctx.quadraticCurveTo(s*36,6,s*54,-20);ctx.stroke(); // pálpebra fechada
    ctx.lineWidth=2;ctx.beginPath();for(const[a,b,c,d]of[[22,-4,21,3],[33,-2,35,6],[44,-8,49,-1]]){ctx.moveTo(s*a,b);ctx.lineTo(s*c,d)}ctx.stroke()}
  ctx.strokeStyle='#141012';ctx.lineWidth=2.6;ctx.beginPath();for(let i=0;i<=16;i++){const a=i/16*8.4+1.6,r=8.5-i*.45;ctx.lineTo(Math.cos(a)*r,44+Math.sin(a)*r)}ctx.stroke(); // tromba enrolada
  ctx.fillStyle='#8a7458';for(let i=0;i<3;i++){P2([[-3,-34+i*11],[3,-34+i*11],[0,-26+i*11]]);ctx.fill()}
  if(ph>0)crack([[[54,-62],[44,-48],[50,-38]],[[-66,-6],[-50,8],[-54,20]]],C.orange,2.4,.75+.25*Math.sin(t*5));
  if(ph>1)crack([[[0,-46],[-6,-24],[5,-8],[-3,14],[4,30]],[[-40,-66],[-30,-50],[-38,-42]]],C.orange,3,.8+.2*Math.sin(t*6))}
function alvaAnt(t){for(const s of[-1,1]){const w=Math.sin(t*1.6+s)*7,p=[];for(let i=0;i<=12;i++){const k=i/12,u=1-k;p.push([s*(u*u*20+2*u*k*52+k*k*150),u*u*-54+2*u*k*(-132)+k*k*(-96+w)])}
  ctx.lineCap='butt';for(const[c,lw,z]of[[INK,6.5,3],[C.cyan,2.4,0]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();p.forEach(q=>ctx.lineTo(q[0],q[1]));ctx.stroke();ctx.fillStyle=c;
    for(let i=2;i<12;i++){const q=p[i],l=(24-Math.abs(i-7)*2.4)+z;for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(q[0]-3-z*.5,q[1]);ctx.lineTo(q[0]+s*8,q[1]+d*l);ctx.lineTo(q[0]+3+z*.5,q[1]);ctx.fill()}}}}}
/* gola de pelo: três fileiras de tufos */
function alvaFur(t){for(let k=2;k>=0;k--){const n=11,W0=66+k*15,H0=34+k*15,p=[];for(let i=0;i<=n*2;i++){const a=-.18+(i/(n*2))*(Math.PI+.36),z=(i%2?1.24:.92)+Math.sin(t*2+i*1.7+k)*.025;p.push([Math.cos(a)*W0*z,-10+Math.sin(a)*H0*z])}
  p.push([-W0,-34],[W0,-34]);cut(()=>P2(p),['#d9c9a4','#8d8468','#4b574e'][k],k?C.cyan:PAPER,1.3,k===0)}}
function drawAlva(b){const t=b.t,ph=b.phase,x=b.x,y=b.y,lx=clamp((P.x-x)/16,-14,14),ly=40;b.ix=x+lx;b.iy=y+ly;
  ctx.save();ctx.translate(x,y);dGlow(0,30,400,C.cyan,.16);dGlow(lx,ly,300,C.orange,.16+ph*.05);
  const fl=Math.sin(t*1.5)*.055+Math.sin(t*(9+ph*3))*.006*(1+ph);
  for(const s of[-1,1]){ctx.save();ctx.rotate(-s*fl*.7+s*.03);ctx.scale(1-Math.abs(fl)*.5,1);alvaWing(AW.lo,s,t+.6,ph,31);ctx.restore();
    ctx.save();ctx.rotate(s*fl);ctx.scale(1-fl*.6,1+fl*.3);alvaWing(AW.up,s,t,ph,12);alvaSpot(s*306,-100,25,t+s,ph);ctx.restore();
    // caudas de seda
    for(let k=0;k<2;k++){const z=Math.sin(t*1.5+k+s)*12;cut(()=>{ctx.beginPath();ctx.moveTo(s*(238+k*56)-6,166-k*32);ctx.quadraticCurveTo(s*(246+k*60)+z,196-k*20,s*(236+k*72)+z*1.5,226-k*22);ctx.quadraticCurveTo(s*(256+k*60)+z,190-k*20,s*(238+k*56)+7,162-k*32);ctx.closePath()},'#1a2321',C.cyan,1.3)}}
  // abdome em gomos
  for(let i=5;i>=0;i--){const yy=58+i*19,w=43-i*5.6,z=Math.sin(t*1.5-i*.5)*i*.9;cut(()=>P2([[z-w,yy-10],[z+w,yy-10],[z+w*.86,yy+11],[z,yy+19],[z-w*.86,yy+11]]),i%2?'#26332f':'#171d1b',i%2?PAPER:C.cyan,1.4)}
  alvaFur(t);
  // patas finas que seguram o lampião
  for(const s of[-1,1])for(let k=0;k<2;k++)crack([[[s*(58+k*14),12+k*34],[s*(78+k*4),44+k*34+Math.sin(t*2+k)*2],[lx+s*20,ly-10+k*28]]],PAPER,3.4);
  const pl=1+Math.sin(t*6)*.04+ph*.07;dGlow(lx,ly,104*pl,C.orange,.75);lampS(lx,ly,1.62,ph>1?C.orange:C.yellow);flame(lx,ly+4,9*pl,ph>1?C.orange:C.yellow,t*1.3);dGlow(lx,ly,46*pl,BONE,.55);
  ctx.strokeStyle='#8a7458';ctx.lineWidth=3;ctx.beginPath();ctx.arc(lx,ly-32,9,Math.PI,0);ctx.stroke();
  ctx.save();ctx.translate(Math.sin(t*.9)*3,-68+Math.sin(t*1.5)*2.5);ctx.rotate(Math.sin(t*.8)*.035+lx*.003);alvaAnt(t);alvaFace(t,ph,b.open);ctx.restore();ctx.restore()}

/* ================= O REI VAZIO ================= */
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
