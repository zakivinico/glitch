'use strict';
/* GLITCH — talha: sólidos 3D entalhados. Luz da faísca, cinco tons de goiva e movimento em passos, como stop-motion */
const V3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
  cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},
  mid:p=>{const m=[0,0,0];for(const q of p){m[0]+=q[0];m[1]+=q[1];m[2]+=q[2]}return m.map(v=>v/p.length)}};
/* peça convexa. y cresce para baixo, como na tela; e = brilho próprio de cada face */
function peca(v,f,col,o={}){const m=V3.mid(v);return{v,f,m,flat:!!o.flat,col:Array.isArray(col)?col:f.map(()=>col),e:o.e||0,tag:o.tag,
  c:f.map(q=>V3.mid(q.map(i=>v[i]))),n:f.map(q=>{const n=V3.norm(V3.cross(V3.sub(v[q[1]],v[q[0]]),V3.sub(v[q[2]],v[q[0]]))),c=V3.mid(q.map(i=>v[i]));return!o.flat&&V3.dot(n,V3.sub(c,m))<0?n.map(z=>-z):n})}}
function bloco(w,h,d,x,y,z,col,o){const a=w/2,b=h/2,c=d/2;return peca([[x-a,y-b,z-c],[x+a,y-b,z-c],[x+a,y+b,z-c],[x-a,y+b,z-c],[x-a,y-b,z+c],[x+a,y-b,z+c],[x+a,y+b,z+c],[x-a,y+b,z+c]],[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[4,5,1,0],[3,2,6,7]],col,o)}
function torno(n,r0,r1,h,x,y,z,col,o){const v=[],f=[];for(let i=0;i<n;i++){const a=(i+.5)/n*TAU;v.push([x+Math.cos(a)*r0,y,z+Math.sin(a)*r0]);v.push([x+Math.cos(a)*r1,y-h,z+Math.sin(a)*r1])}
  for(let i=0;i<n;i++){const j=(i+1)%n;f.push([i*2,j*2,j*2+1,i*2+1])}f.push(Array.from({length:n},(_,i)=>i*2+1),Array.from({length:n},(_,i)=>i*2));return peca(v,f,col,o)}
function telhado(w,h,d,x,y,z,col){const a=w/2,c=d/2;return peca([[x-a,y,z-c],[x+a,y,z-c],[x,y-h,z-c],[x-a,y,z+c],[x+a,y,z+c],[x,y-h,z+c]],[[0,1,2],[4,3,5],[0,2,5,3],[1,4,5,2]],col)}
const chapa=(p,col,o={})=>peca(p,[p.map((_,i)=>i)],col,{flat:true,...o});
/* gira, escala e muda de lugar */
function poe(ps,x=0,y=0,z=0,s=1,ry=0,rx=0,rz=0){const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),cz=Math.cos(rz),sz=Math.sin(rz),
  R=p=>{const a=p[0]*cz-p[1]*sz,b=p[0]*sz+p[1]*cz,c=b*cx-p[2]*sx,d=b*sx+p[2]*cx;return[a*cy+d*sy,c,-a*sy+d*cy]},M=p=>{const q=R(p);return[q[0]*s+x,q[1]*s+y,q[2]*s+z]};
  return ps.map(p=>({...p,v:p.v.map(M),m:M(p.m),c:p.c.map(M),n:p.n.map(R)}))}

const TOM={};
function tom(col,l,g,fc){const k=col+l+g+fc;return TOM[k]||(TOM[k]=(()=>{let c=l>4?mixH(col,'#ffe6b0',.3):mixH(col,INK,[.9,.74,.54,.32,.1][l]);return g?mixH(c,fc,g*.2):c})())}
function fio(col,l,g,fc){const k='f'+col+l+g+fc;return TOM[k]||(TOM[k]=mixH(mixH(l>1?mixH(col,PAPER,.25+l*.07):mixH(col,INK,.45),fc,g*.2),INK,.12))}
/* câmera: posição, giro, inclinação, lente e linha do horizonte */
function olho(o){return{x:0,y:-230,z:-300,ry:0,rx:0,f:620,h:.4,near:60,far:3200,fc:'#171516',...o}}
function vista(p,k){const a=p[0]-k.x,b=p[1]-k.y,c=p[2]-k.z,cy=Math.cos(k.ry),sy=Math.sin(k.ry),cx=Math.cos(k.rx),sx=Math.sin(k.rx),X=a*cy-c*sy,Z=a*sy+c*cy;return[X,b*cx-Z*sx,b*sx+Z*cx]}
function tela(p,k){const q=vista(p,k);return{x:W/2+q[0]/q[2]*k.f,y:H*k.h+q[1]/q[2]*k.f,z:q[2],k:k.f/q[2]}}
/* pinta de trás para a frente. luz: [x,y,z,alcance,força] */
function entalha(x,chao,lista,k,luz,amb=.13){
  const um=ps=>{for(const p of ps){let ok=true;const q=p.v.map(v=>{const a=vista(v,k);if(a[2]<k.near)ok=false;return a});if(!ok)continue;const s=q.map(a=>[W/2+a[0]/a[2]*k.f,H*k.h+a[1]/a[2]*k.f]);
    for(let i=0;i<p.f.length;i++){const f=p.f[i],c=p.c[i],n=p.n[i],d=[k.x-c[0],k.y-c[1],k.z-c[2]],fr=V3.dot(n,d);if(fr<=0&&!p.flat)continue;
      let L=amb+Math.max(0,-n[1])*.08;if(p.e)L=p.e;else for(const l of luz){const a=l[0]-c[0],b=l[1]-c[1],e=l[2]-c[2],r=Math.hypot(a,b,e)||1;let nd=(n[0]*a+n[1]*b+n[2]*e)/r;if(p.flat)nd=Math.abs(nd);if(nd>0)L+=l[4]*(.25+.75*nd)/(1+r*r/(l[3]*l[3]))}
      const l=L>=1.02?5:clamp(Math.floor(L*5.2),0,4),g=clamp(Math.floor(p.z/k.far*4.6),0,4),col=p.col[i];
      let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;x.beginPath();for(const j of f){const u=s[j];x.lineTo(u[0],u[1]);x0=Math.min(x0,u[0]);x1=Math.max(x1,u[0]);y0=Math.min(y0,u[1]);y1=Math.max(y1,u[1])}
      if(x1<-4-VX||x0>W+4+VX||y1<-4-VY||y0>H+4+VY)continue;x.closePath();x.fillStyle=tom(col,l,g,k.fc);x.fill();
      if(!p.e&&l>0&&(x1-x0)*(y1-y0)>2600){x.globalAlpha=.05+l*.035;x.fillStyle=pat(PAPER,[-.75,.5,1.3,.1,.9,-.2][i%6],9,2,34);x.fill();x.globalAlpha=1}
      x.strokeStyle=fio(col,l,g,k.fc);x.stroke()}}};
  x.lineWidth=1.3;x.lineJoin='round';const pr=ps=>{for(const p of ps)p.z=vista(p.m,k)[2];return ps.filter(p=>p.z>k.near&&p.z<k.far*1.2).sort((a,b)=>b.z-a.z)};um(pr(chao));um(pr(lista))}
/* cada maquete tem a própria chapa, refeita poucas vezes por segundo */
const MAQ={};
function maquete(k,fps,fn){let m=MAQ[k];if(!m){for(const q in MAQ)if(Object.keys(MAQ).length>3)delete MAQ[q];m=MAQ[k]={c:document.createElement('canvas'),t:-9}}const lw=W+2*VX,lh=H+2*VY,w=Math.round(Math.min(cv.width,BLM.off?720:1200)),h=Math.round(w*lh/lw),d=VT-m.t;
  const muda=m.c.width!==w||m.c.height!==h||m.vx!==VX;
  if(muda||d<0||d>=1/(BLM.off?8:fps)){if(muda){m.c.width=w;m.c.height=h;m.vx=VX}m.t=VT;const x=m.c.getContext('2d');x.setTransform(w/lw,0,0,h/lh,VX*w/lw,VY*h/lh);x.clearRect(-VX,-VY,lw,lh);fn(x,m)}
  telaToda(m.c);return m}

/* ---------- peças do mundo ---------- */
const VIDRO=['#3f8a7a','#a8552c','#c08f36','#3f6f7c','#8a3a2c','#6fa08a'];
const cadeira=(c='#6b4a3a')=>[bloco(50,8,50,0,-46,0,c),bloco(7,46,7,-20,-22,-20,c),bloco(7,46,7,20,-22,-20,c),bloco(7,46,7,-20,-22,20,c),bloco(7,46,7,20,-22,20,c),bloco(7,66,7,-20,-82,21,c),bloco(7,66,7,20,-82,21,c),bloco(48,18,6,0,-104,21,mixH(c,PAPER,.2)),bloco(38,9,5,0,-76,21,c)];
const mesa=(c='#6b4a3a')=>[bloco(190,10,100,0,-78,0,c),...[[-82,-38],[82,-38],[-82,38],[82,38]].map(([a,b])=>bloco(10,74,10,a,-37,b,c)),...[-60,0,60].flatMap(a=>[torno(8,16,20,4,a,-84,-22,'#d9c9a4'),torno(6,7,9,15,a+20,-84,10,'#d9c9a4')])];
function casa(w,h,d,c,tl,acesa,tag){const j=[];for(const z of[-1,1])for(let a=0;a<2;a++)for(let b=0;b<Math.floor(h/42);b++){const X=(a-.5)*w*.46,Y=-22-b*36,Z=z*(d/2+.8),l=acesa(a,b,z);j.push(chapa([[X-6,Y-10,Z],[X+6,Y-10,Z],[X+6,Y+8,Z],[X-6,Y+8,Z]],l?'#f0c65a':'#2a211c',{e:l?1.1:.2,tag}))}
  return[bloco(w,h,d,0,-h/2,0,c,{tag}),telhado(w+12,w*.62,d+12,0,-h,0,tl),bloco(9,24,9,w*.24,-h-w*.4,d*.2,c),...j]}
const lanterna=(e=1.15)=>[torno(4,30,30,5,0,0,0,'#8a6a3a'),bloco(26,44,26,0,-27,0,'#f0b84a',{e}),...[[-19,-19],[19,-19],[-19,19],[19,19]].map(([a,b])=>bloco(4,48,4,a,-28,b,'#6b4a2e')),torno(4,34,5,22,0,-52,0,'#8a5a34')];

/* ---------- palcos das lutas ---------- */
const PALCO=[],faiscaLuz=(k,z)=>{const d=z-k.z;return[(P.x-W/2)*d/k.f+k.x,(P.y-H*k.h)*d/k.f+k.y,z,P.beam>0?1500:520,P.dead?0:P.beam>0?2.4:1.05]};
function piso(c1,c2,w,n,z0,dz,m){const f=[];for(let i=0;i<m;i++)for(let j=0;j<n;j++){const a=(j-n/2)*w,z=z0+i*dz;f.push(chapa([[a,0,z],[a+w,0,z],[a+w,0,z+dz],[a,0,z+dz]],(i+j)%2?c1:c2))}return f}
function palco(i){if(PALCO[i])return PALCO[i];const l=[],r=mb(40+i);let ch;
  if(i===0){ch=piso('#6b4630','#5a3a28',190,10,60,190,11);
    for(const s of[-1,1]){for(let k=0;k<5;k++){const z=240+k*360;l.push(bloco(110,40,110,s*620,-20,z,'#7a5236'),bloco(82,760,82,s*620,-420,z,'#6e4730'),bloco(116,36,116,s*620,-600,z,'#8a5a34'));if(k<4)l.push(bloco(34,300,300,s*668,-150,z+180,'#4e3424'))}
      l.push(bloco(170,1000,170,s*330,-500,2050,'#5a3a28'),torno(4,140,8,190,s*330,-1000,2050,'#7a3a22'))}
    for(let k=-3;k<=3;k++)l.push(bloco(16,820,16,k*62,-560,2040,'#8a5a34'));for(let k=0;k<5;k++)l.push(bloco(440,14,20,0,-220-k*160,2030,'#8a5a34'));l.push(bloco(560,90,190,0,-990,2050,'#6e4730'))}
  else if(i===1){ch=piso('#33524c','#2a443f',170,10,60,170,12);
    for(let k=0;k<6;k++){const z=160+k*320;for(const s of[-1,1]){l.push(torno(8,58,50,26,s*600,0,z,'#5d7f74'),torno(8,34,30,620,s*600,-26,z,'#4a6b62'),torno(8,34,60,34,s*600,-646,z,'#6b9488'));
        if(k<5)for(let a=0;a<3;a++)for(let b=0;b<5;b++){const z0=z+62+a*68,y0=-110-b*100,j=()=>(r()-.5)*16,X=s*640;l.push(chapa([[X,y0+j(),z0],[X,y0+j(),z0+62],[X,y0-92+j(),z0+62],[X,y0-92+j(),z0]],VIDRO[r()*6|0],{e:.45,tag:k*3+a}))}}
      const p=[];for(let a=0;a<=8;a++){const q=a/8*Math.PI;p.push([-Math.cos(q)*600,-680-Math.sin(q)*330-(a===4?60:0)])}for(let a=0;a<8;a++){const A=p[a],B=p[a+1];l.push(peca([[A[0],A[1],z-16],[B[0],B[1],z-16],[B[0],B[1]-34,z-16],[A[0],A[1]-34,z-16],[A[0],A[1],z+16],[B[0],B[1],z+16],[B[0],B[1]-34,z+16],[A[0],A[1]-34,z+16]],[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[4,5,1,0],[3,2,6,7]],'#5d7f74'))}}}
  else if(i===3){ch=piso('#7a5a2e','#6b5029',220,12,60,190,11);for(let k=0;k<70;k++){const s=k%2?1:-1,x=s*(230+r()*700),z=240+r()*1500,h=70+r()*60;l.push(torno(3,7,2,h,x,0,z,k%3?'#d9a84a':'#b8863a'),torno(4,9,3,24,x+4,-h+10,z,'#eec463'))}
    for(const[x,z]of[[-620,700],[700,1000],[-380,1300]])l.push(torno(8,90,78,70,x,0,z,'#c9993f'),torno(8,82,6,80,x,-70,z,'#d9a84a'));
    for(let k=-6;k<=6;k++)l.push(bloco(170,240,90,k*170,-120,2150,k%2?'#5e4030':'#6b4a36'),bloco(60,40,90,k*170,-260,2150,'#7a5640'));l.push(torno(8,110,74,330,560,0,1500,'#8a7458'),torno(8,86,6,110,560,-330,1500,'#8a3a26'))}
  else{ch=piso('#5a4564','#30263a',180,10,60,180,6);for(let k=0;k<6;k++)l.push(bloco(1500-k*150,44,150,0,-22-k*44,1150+k*150,k%2?'#5a4564':'#4a3954'));
    for(const s of[-1,1])for(let k=0;k<4;k++){const z=420+k*360;l.push(bloco(90,30,90,s*640,-15,z,'#6b5474'),torno(6,34,22,980,s*640,-30,z,'#54425e'))}}
  return PALCO[i]={ch,l}}
let ORB=0,ORBT=0;
function palco3D(i){const v=palco(i),fria=['#1d1512','#131a1a','#19141a','#1f1710'][i];
  return maquete('palco'+i,16,x=>{const ph=boss?boss.phase:0,t=G.t,bs=i===2&&boss&&boss.bsod,ent=boss?Ez.out(clamp(boss.enter,0,1)):1,k=olho({x:PLX.x*230,y:-235+PLX.y*70,z:-300-(1-ent)*420,ry:PLX.x*-.07,rx:-.02-PLX.y*.03,fc:bs?'#231110':fria});
    ORB+=clamp(t-ORBT,0,.2)*(.12+ph*.1);ORBT=t;const din=[];
    if(i===0){for(const s of[-1,1])for(let q=0;q<2;q++){const w=Math.sin(t*.9+q+s)*.09;din.push(...poe([bloco(3,300,3,0,150,0,'#8a7458')],s*430,-900,560+q*420,1,0,0,w),...poe(lanterna(),s*430+Math.sin(-w)*300,-560,560+q*420,1.5,t*.3+q,0,w))}
      for(let q=0;q<(ph?3+ph*4:0);q++){const a=ORB*1.6+q*2.4,u=(q*.37+t*.035*(1+ph))%1;din.push(...poe([bloco(70,54,60,0,0,0,q%2?'#7a5236':'#6b4630')],Math.cos(a)*(330+q*28),40-u*820,900+Math.sin(a)*420,.5+q%3*.3,a+q,t*.4+q,t*.3))}}
    if(i===3)for(let q=0;q<4;q++)din.push(...poe([bloco(26,290,6,0,-160,0,'#d9c9a4')],560,-330,1400,1,0,0,t*.6+q*Math.PI/2));
    if(i===1)for(let q=0;q<12+ph*5;q++){const a=ORB*.9+q*TAU/(12+ph*5),R=430+(q%4)*70;din.push(...poe([torno(4,16,0,34,0,0,0,VIDRO[q%6],{e:.62}),torno(4,16,0,-26,0,0,0,VIDRO[q%6],{e:.4})],Math.cos(a)*R,-330+Math.sin(a*2+t*.6)*170,860+Math.sin(a)*R,.8+q%3*.4,t+q,q,t*.5))}
    if(i===2)for(let q=0;q<9;q++){const a=ORB+q/9*TAU,R=560,m=q%3===1?MES:CAD;din.push(...poe(m,Math.cos(a)*R,-300+Math.sin(a*2+q)*120*(1+ph*.3)-(q%2)*90,960+Math.sin(a)*R*.95,1.25,a+t*.25,Math.sin(t*.5+q)*(.25+ph*.4),Math.sin(t*.4+q*2)*(.3+ph*.5)))}
    if(i===1)for(const p of v.l)if(p.tag!==undefined)p.e=.3+.3*Math.max(0,Math.sin(t*.8-p.tag*.45))+(P.beam>0?.4:0);
    const luz=[faiscaLuz(k,140)];if(i===3)luz.push([0,-700,900,1500,.55]);if(boss&&!boss.gone)luz.push([(boss.x-W/2)*1.6,-300,820,620,.75+.12*Math.sin(t*3)+ph*.12+(boss.flash>0?.3:0)]);
    entalha(x,v.ch,v.l.concat(din),k,luz)})}
const CAD=cadeira('#7a5b86'),MES=mesa('#7a5b86');

/* ---------- Candúrnia, a maquete: gira devagar em cima de um disco ---------- */
const NOTAS=[0,4,7,12,9,7,4],MEL=[0,4,7,12,9,7,4,2];
const LUM={n:8,ac:[0,0,0,0,0,0,0,0],z:[],ok:false,k:null,ang:0,t:0};
const VILA=(()=>{const r=mb(12),v=[];for(let i=0;i<8;i++){const h=74+r()*66;v.push({a:i/8*TAU,R:440,w:70+r()*18,h,d:66,c:['#6b4a36','#5a4034','#74503a'][i%3],t:['#8a3a26','#6b3424','#94512c'][i%3],i,r:r()})}
  for(let i=0;i<7;i++){const h=100+r()*90;v.push({a:(i+.5)/7*TAU,R:250,w:64+r()*22,h,d:62,c:['#54392c','#63463a'][i%2],t:['#7a3a26','#5e3024'][i%2],i:-1,r:r()})}
  for(const q of v)q.p=casa(q.w,q.h,q.d,q.c,q.t,(a,b,z)=>q.i<0&&((a*7+b*3+z+q.r*50|0)%3===0),q.i);return v})();
const DISCO=[torno(26,600,620,34,0,34,0,'#7a5236'),torno(26,560,566,8,0,0,0,'#5a3f30')],TORRE=[torno(6,50,44,230,0,-8,0,'#6b4a36'),torno(6,60,60,14,0,-238,0,'#8a5a34'),torno(6,56,3,92,0,-252,0,'#8a3a26'),bloco(24,34,24,0,-206,-34,'#f0c65a',{e:1.1})];
function cidade3D(o){const m=maquete('cidade'+o.k,14,x=>{const a=LUM.ang=G.rainT*.055+(o.g||0),k=LUM.k=olho({x:PLX.x*150,y:o.y,z:o.z,rx:o.rx,ry:PLX.x*-.08,h:o.h,f:o.f||620,far:2800,fc:'#171516'}),l=[];LUM.z=[];
    for(const q of VILA){const A=q.a+a,X=Math.cos(A)*q.R,Z=Math.sin(A)*q.R,on=q.i>=0&&LUM.ac[q.i];if(q.i>=0){LUM.z[q.i]=tela([X,-q.h*.7,Z],k);for(const p of q.p)if(p.flat&&p.tag===q.i){p.e=on?1.15:.2;p.col=[on?'#f0c65a':'#2a211c']}}l.push(...poe(q.p,X,-8,Z,1,-A-Math.PI/2))}
    entalha(x,poe(DISCO,0,0,0,1,-a),l.concat(poe(TORRE,0,0,0,1,-a)),k,[faiscaLuz(k,-420),[0,-420,-60,520,.8],[-900,-900,-700,1500,.35]],.12)});return m}
/* cada casa da roda de fora guarda uma nota. A última não toca */
function notaCasa(i,v=.1){if(i===7){A.nz(.05,.04,900);return}A.tone(392*Math.pow(2,NOTAS[i]/12),.55,'triangle',v);A.tone(784*Math.pow(2,NOTAS[i]/12),.3,'sine',v*.4)}
function cidadeToca(dt){LUM.t=Math.max(0,LUM.t-dt);if(LUM.fila){LUM.ft-=dt;if(LUM.ft<=0){LUM.ft=.27;const n=LUM.fila.shift();if(n===undefined)LUM.fila=null;else notaCasa(n,.12)}}
  LUM.z.forEach((q,i)=>{if(!q||q.z>1120||LUM.ac[i]||dist(q.x,q.y,P.x,P.y)>26)return;if(i===7){if(LUM.t<=0){LUM.t=3;notaCasa(7);floatText(q.x,q.y-26,'...',PAPER,20,1)}return}
    LUM.ac[i]=1;notaCasa(i);burst(q.x,q.y,C.yellow,9,150,.6,3);ringFx(q.x,q.y,C.yellow,5,60,.4);if(LUM.ac.slice(0,7).every(Boolean)&&!LUM.ok){LUM.ok=true;LUM.ot=VT;LUM.fila=[0,1,2,3,4,5,6];LUM.ft=.7}})}
