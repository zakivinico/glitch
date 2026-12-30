'use strict';
/* GLITCH — corpos: os guardiões entalhados em peças (ferro, osso, pano, madeira), com luz, sombra e um jeito de se mexer */
const P2=(p,close=1)=>{ctx.beginPath();for(const q of p)ctx.lineTo(q[0],q[1]);if(close)ctx.closePath()};
const mir=(p,s)=>p.map(q=>[q[0]*s,q[1]]);
const mix2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
/* polígono como caminho pronto para a peça */
const pl=p=>()=>P2(p);
const oval=(x,y,rx,ry,a=0)=>()=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,a,0,TAU)};

/* peça fixa: entalha uma vez, carimba sempre */
const CAR={};
function carve(k,x0,y0,w,h,fn){let c=CAR[k];if(!c){const main=ctx,q=1.8;c=CAR[k]=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d');g.scale(q,q);g.translate(-x0,-y0);ctx=g;try{fn()}finally{ctx=main}}ctx.drawImage(c,x0,y0,w,h)}

/* peça viva: guarda o desenho pronto e refaz uma vez a cada n desenhos, em rodízio (fase 0 a n-1); a posição continua mudando a cada quadro.
   A camada tem a resolução da tela naquele momento (o jogo a reduz sozinho em aparelho lento).
   sig: o que obriga a refazer na hora (fase da luta, por exemplo). n=SO_MUDOU: só refaz quando sig muda */
const VIV={},SO_MUDOU=1e9;
function viva(k,sig,fase,x0,y0,w,h,fn,n=2){const m=ctx.getTransform(),q=clamp(Math.ceil(Math.hypot(m.a,m.b)*4)/4,.5,2.5);k+='@'+q;let c=VIV[k];const novo=!c||c.sig!==sig;if(!c)c=VIV[k]={n:0,c:document.createElement('canvas')};if(c.q!==q){c.q=q;c.c.width=Math.ceil(w*q);c.c.height=Math.ceil(h*q);c.g=c.c.getContext('2d')}
  if(novo||(++c.n+fase)%n===0){c.sig=sig;const main=ctx,g=c.g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,c.c.width,c.c.height);g.setTransform(q,0,0,q,-x0*q,-y0*q);ctx=g;g.save();try{fn()}finally{g.restore();ctx=main}}
  ctx.drawImage(c.c,x0,y0,w,h)}

/* peça rígida: entalhada uma vez na pose de descanso; depois só gira em volta do encaixe (r: raio que ela ocupa) */
function gira(k,x,y,a,r,fn){ctx.save();ctx.translate(x,y);if(a)ctx.rotate(a);carve(k,-r,-r,r*2,r*2,fn);ctx.restore()}
const lado=(z,b,w)=>[[z[0]-Math.sin(b)*w,z[1]+Math.cos(b)*w],[z[0]+Math.sin(b)*w,z[1]-Math.cos(b)*w]],raio=(a,l)=>[Math.cos(a)*l,Math.sin(a)*l];

/* ---------- a textura de cada material: ladrilho de cortes e marcas ---------- */
const TXS={};
function tx(k){if(TXS[k])return TXS[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),r=mb(k.length*131+k.charCodeAt(0));
  const tr=(a,b,d,e,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';for(const ox of[-128,0,128])for(const oy of[-128,0,128]){x.beginPath();x.moveTo(a+ox,b+oy);x.quadraticCurveTo((a+d)/2+ox+(e-b)*.18,(b+e)/2+oy-(d-a)*.18,d+ox,e+oy);x.stroke()}};
  const L='rgba(255,248,225,',D='rgba(8,6,6,';
  const vario=(n,fn)=>{for(let i=0;i<n;i++)fn(r()*128,r()*128,i)};
  if(k==='ferro'){vario(46,(a,b)=>{const s=3+r()*6;tr(a-s,b,a+s,b+1,L+'.16)',1.2);tr(a-s,b+2.4,a+s,b+3.4,D+'.4)',1.8)});vario(30,(a,b)=>{const l=6+r()*16;tr(a,b,a+l,b-l*.5,L+'.13)',.7)});vario(60,(a,b,i)=>{x.fillStyle=i%3?D+'.45)':'rgba(176,98,38,.4)';x.fillRect(a,b,1+r()*2.4,1+r()*2.4)})}
  else if(k==='osso'){vario(90,(a,b)=>{const l=5+r()*9;tr(a,b,a+l*.5,b+l,'rgba(92,70,44,.24)',.9)});vario(40,(a,b)=>{x.fillStyle='rgba(92,70,44,.4)';x.fillRect(a,b,1.4,1.4)});vario(5,(a,b)=>{tr(a,b,a+14,b+6,'rgba(70,50,30,.38)',.8);tr(a+14,b+6,a+18,b+18,'rgba(70,50,30,.3)',.7)})}
  else if(k==='pano'){for(let i=0;i<128;i+=4){tr(0,i,128,i+2,D+'.2)',1);tr(i,0,i+2,128,L+'.055)',1)}vario(60,(a,b)=>tr(a,b,a+3,b+9,D+'.3)',1.4))}
  else if(k==='veludo'){vario(130,(a,b,i)=>{const l=12+r()*30;tr(a,b,a+r()*4-2,b+l,i%3?D+'.26)':L+'.075)',1+r()*2.4)})}
  else if(k==='madeira'){for(let i=0;i<128;i+=8){tr(i,0,i+4,64,D+'.34)',1.6);tr(i+4,64,i,128,D+'.34)',1.6);tr(i+3,0,i+6,64,L+'.07)',.8)}vario(5,(a,b)=>{x.strokeStyle=D+'.4)';x.lineWidth=1.2;for(let j=1;j<4;j++){x.beginPath();x.ellipse(a,b,j*2.2,j*4.6,0,0,TAU);x.stroke()}})}
  else if(k==='palha'){vario(170,(a,b,i)=>{const l=14+r()*22;tr(a,b,a+r()*10-5,b+l,i%3?'rgba(255,224,150,.34)':'rgba(84,50,14,.42)',1+r())})}
  else if(k==='estopa'){for(let i=0;i<128;i+=5){tr(0,i,128,i+r()*3,D+'.24)',1.3);tr(i,0,i+r()*3,128,L+'.13)',1.2)}vario(50,(a,b)=>tr(a,b,a+r()*8-4,b-4,L+'.2)',.7))}
  else if(k==='ouro'){vario(40,(a,b,i)=>{const l=8+r()*20;tr(a,b,a+l,b-l,i%2?L+'.3)':D+'.3)',1+r()*2)});vario(26,(a,b)=>{x.fillStyle=D+'.4)';x.fillRect(a,b,1.6,1.6)})}
  else if(k==='pele'){vario(110,(a,b)=>{const l=5+r()*8;tr(a,b,a+l,b+r()*3,D+'.14)',.9)});vario(40,(a,b)=>{x.fillStyle=L+'.14)';x.fillRect(a,b,1.3,1.3)})}
  return TXS[k]=ctx.createPattern(c,'repeat')}

/* a peça talhada: contorno que engrossa do lado da sombra, três planos de luz, textura do material e luz de recorte na cor da cena.
   c=[sombra,meio,luz]; o.d largura da sombra; o.rim cor do recorte; o.t material; o.lw contorno */
function talho(path,c,o={}){const lw=o.lw??2.2,d=o.d??9;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  ctx.strokeStyle=INK;ctx.translate(1.3,2.4);path();ctx.lineWidth=lw*2+1.4;ctx.stroke();ctx.translate(-1.3,-2.4);path();ctx.lineWidth=lw+1.6;ctx.stroke();
  path();ctx.fillStyle=c[0];ctx.fill();ctx.clip();
  ctx.translate(-d*.55,-d);path();ctx.fillStyle=c[1];ctx.fill();ctx.translate(d*.55,d);
  ctx.translate(d*.28,d*.34);path();ctx.strokeStyle=c[2];ctx.lineWidth=d*.62;ctx.stroke();ctx.translate(-d*.28,-d*.34);
  if(o.t){path();ctx.fillStyle=tx(o.t);ctx.fill()}
  if(o.rim){ctx.translate(-2.8,-1);path();ctx.strokeStyle=o.rim;ctx.lineWidth=o.rw??2.4;ctx.stroke()}
  ctx.restore()}
/* rachadura acesa (o nome crack já é das cenas) */
function trinca(p,col,w,a=1){ctx.save();ctx.globalAlpha*=a;ctx.lineJoin='miter';ctx.lineCap='round';ctx.beginPath();for(const l of p)l.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.strokeStyle=INK;ctx.lineWidth=w+3.6;ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();ctx.restore()}
const risco=(p,col,w)=>{P2(p,0);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke()};
const cunha=(p,col)=>{ctx.fillStyle=col;P2(p);ctx.fill()};
const bola=(x,y,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()};

/* ---------- como o corpo está: para onde olha, se prepara um golpe, atacou, doeu, fala, cai ---------- */
const CALMO={prep:0,at:0,dor:0,st:0,fala:0,cai:0,o:'',lx:0,ly:0};
function preparo(){let k=0;for(const h of haz)if(h.warn&&h.t<h.warn)k=Math.max(k,h.t/h.warn);for(const l of lasers)if(l.warn&&!l.fired&&l.t<l.warn)k=Math.max(k,l.t/l.warn);return Math.min(1,k)}
function falando(nome){if(D.on&&!D.done&&D.w===nome)return 1;const b=bubbles[0];return b&&b.who===nome&&b.t*48<b.chars.length?1:0}
function jeito(b){
  if(F.state==='play'&&eb.length>(b.nb||0))b.tAt=G.t;b.nb=eb.length;
  if(b.hpv-b.hp>=9)b.tDo=G.t;b.hpv=b.hp;
  b.pk=lerp(b.pk||0,F.state==='play'?preparo():0,.3);
  return{prep:b.pk,at:clamp(1-(G.t-(b.tAt??-9))*2.6,0,1),dor:clamp(1-(G.t-(b.tDo??-9))*3.2,0,1),st:b.stun>0?1:0,
    fala:falando(b.name)*Math.abs(Math.sin(G.t*13)),cai:F.state==='win'?seg(F.t,0,2.4,Ez.io):0,o:F.state==='win'?F.outcome:'',
    lx:clamp((P.x-b.x)/120,-1,1),ly:clamp((P.y-b.y-140)/220,-1,1)}}

/* ================= BRAGAMONTE ================= */
/* ferro frio contra o salão quente: é o que separa o corpo do fundo */
const FE=['#151b21','#36454e','#6d838a'],FE2=['#11161b','#28343c','#4a5d66'],OS=['#7a6846','#c6b38a','#efe2bd'],PANO=['#210d0c','#54201a','#8c3a26'];
const RUST='#b86d30',MOSS='#76813f',ORIM='#f0a94c';
const rivet=(x,y,c=RUST,r=4.4)=>{bola(x+.8,y+1.4,r+1,INK);bola(x,y,r*.82,c);bola(x-r*.25,y-r*.3,r*.3,'#f3dcae')};
const moss=(a,b,n,s=1)=>{for(let i=0;i<n;i++){const X=a+i*7*s;cunha([[X-6*s,b+4],[X-2*s,b-(6+i%3*3)*s],[X+1,b-1],[X+4*s,b-(4+i%2*4)*s],[X+7*s,b+5]],i%2?'#5d6a32':MOSS)}};
const escorre=(a,b,l,w=3)=>cunha([[a-w,b],[a+w,b],[a+w*.3,b+l*.6],[a,b+l]],'rgba(128,62,28,.85)');
/* dedos de ferro, com nó e unha */
function digits(F_,t,s,k,c,V){F_.forEach(([ox,oy,an,l,m],i)=>{const q=Math.sin(t*1.5+i*.8+s)*.09-k,a0=Math.PI/2-an,b0=a0+(i>3?-.5:.34*(an>0?1:-.5)),p=raio(a0+q,l);
  gira('fdedoB'+i+V,ox+p[0],oy+p[1],-q,m+12,()=>{const D_=lado([0,0],b0,8.5);talho(pl([D_[0],raio(b0,m),D_[1]]),['#6e6046','#b7a57c','#f3e7c4'],{d:4,lw:1.4,rim:V})});
  gira('fdedoA'+i+V,ox,oy,q,l+16,()=>{const P_=raio(a0,l),A_=lado([0,-4],a0,10),B=lado(P_,a0,8);talho(pl([A_[0],B[0],B[1],A_[1]]),c,{d:6,lw:1.5,rim:V,t:'ferro'});rivet(P_[0],P_[1],V,3.6)})})}
/* manopla: aberta (cai sobre você) ou fechada no cabo do prego */
function drawHand(x,y,s,col,a=1,grip=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=a;const t=G.t,V=col===C.orange?ORIM:col;  carve('fpunho'+V,-75,-85,150,90,()=>{talho(pl([[-44,-68],[-20,-58],[0,-72],[20,-58],[44,-68],[34,-10],[-34,-10]]),FE,{rim:V,t:'ferro'});
  for(const q of[-1,1])talho(pl([[q*34,-50],[q*62,-62],[q*42,-32]]),FE,{d:5,lw:1.6,rim:V});rivet(-24,-44,V);rivet(24,-44,V);rivet(0,-50,V)});
  if(!grip){digits([[25,16,.5,30,26],[9,22,.18,38,32],[-9,22,-.12,40,32],[-25,16,-.45,34,28],[-32,0,-1,26,22]],t,1,0,FE2,V);
    carve('fpalma'+V,-50,-32,100,76,()=>{talho(pl([[-30,-22],[30,-22],[40,8],[30,30],[-22,32],[-40,8]]),FE,{rim:V,t:'ferro',d:12});risco([[-22,-4],[0,3],[24,-4]],INK,2.4)});dGlow(0,8,32,C.orange,.6);bola(0,8,6,'#ffd27a')}
  else carve('fcerra'+V,-55,-36,110,86,()=>{talho(pl([[-36,-24],[36,-24],[40,36],[-38,36]]),FE,{rim:V,t:'ferro'});for(let i=0;i<4;i++){talho(pl([[-42,-20+i*15],[24,-23+i*15],[38,-15+i*15],[26,-8+i*15],[-42,-6+i*15]]),i%2?FE2:FE,{d:5,lw:1.3,rim:V});rivet(16,-14+i*15,V,3)}});
  ctx.restore()}
/* prego de mastro: cabeça martelada, duas faces de luz e sombra, ferrugem escorrida */
function drawNail(hx,hy,ang,glow,t){ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);dGlow(180,0,170,C.orange,.16+glow*.3);
  carve('prego',-100,-50,500,100,()=>{
    talho(pl([[-60,-15],[-60,15],[22,21],[322,11],[386,0],[322,-11],[22,-21]]),['#2b3238','#54646a','#b6c2bd'],{d:13,t:'ferro',rim:ORIM,lw:2.6});
    cunha([[-56,1],[22,3],[318,2],[382,0],[320,9],[22,18],[-56,12]],'rgba(10,12,16,.55)');risco([[-52,-1],[24,-2],[376,0]],'#dfe4d4',2);
    for(let i=0;i<8;i++){cunha([[-30+i*45,4],[-6+i*45,7],[-28+i*45,12],[-38+i*45,8]],'rgba(150,76,30,.8)')}
    for(const q of[60,150,262]){risco([[q,-14],[q+7,-6],[q+1,-2]],INK,2)}
    talho(pl([[-88,-28],[-74,-40],[-58,-34],[-58,34],[-74,40],[-88,28]]),FE,{rim:ORIM,t:'ferro'});cunha([[-84,-24],[-74,-33],[-70,-6]],'#8fa0a2');
    for(const q of[-48,-30,-12]){talho(pl([[q,-19],[q+13,-19],[q+15,19],[q+2,19]]),PANO,{d:4,lw:1.3})}});
  if(glow>.4)for(let i=0;i<4;i++)dGlow(60+i*80,Math.sin(t*3+i)*2,20,C.orange,glow*.5);ctx.restore()}

/* o elmo: uma guarita com ameias, chifres de boi, a máscara de osso por dentro e um ninho vazio */
function ordElmo(ph){carve('elmo'+ph,-160,-150,320,240,()=>{
  for(const s of[-1,1]){const quebrado=ph>1&&s<0,h=()=>{ctx.beginPath();ctx.moveTo(s*54,-56);ctx.bezierCurveTo(s*96,-44,s*136,-58,s*132,quebrado?-86:-124);
      if(quebrado){ctx.lineTo(s*122,-80);ctx.lineTo(s*114,-96)}ctx.bezierCurveTo(s*114,-90,s*92,-84,s*50,-86);ctx.closePath()};
    talho(h,OS,{t:'osso',rim:ORIM,d:14});for(const[a,b,c,d]of[[72,-85,75,-52],[90,-83,97,-54],[106,-88,115,-62]])risco([[s*a,b],[s*(a+c)/2+s*4,(b+d)/2],[s*c,d]],'#4f3c28',2.6)}
  // ameias: a guarita de porteiro
  for(const q of[-36,0,36]){const h=q?-112:-126;talho(pl([[q-14,-84],[q-14,h],[q-6,h],[q-6,h+8],[q+6,h+8],[q+6,h],[q+14,h],[q+14,-84]]),FE,{d:7,rim:ORIM,t:'ferro'})}
  talho(pl([[-86,-4],[-82,-56],[-56,-90],[-22,-102],[22,-102],[56,-90],[82,-56],[86,-4],[80,44],[50,66],[-50,66],[-80,44]]),FE,{d:18,rim:ORIM,t:'ferro',lw:2.8});
  for(const q of[-52,-18,18,52])rivet(q,-84+Math.abs(q)*.16);
  // osso
  talho(pl([[-52,-46],[52,-46],[65,-20],[60,8],[48,22],[40,38],[-40,38],[-48,22],[-60,8],[-65,-20]]),OS,{d:13,t:'osso',lw:2});
  for(const s of[-1,1]){cunha(mir([[60,2],[48,22],[28,17],[40,9]],s),'#7a6440');cunha(mir([[22,28],[40,36],[24,38]],s),'#7a6440');
    cunha(mir([[8,-14],[30,-24],[55,-32],[58,-6],[42,11],[16,8]],s),'#0d0a0a');risco(mir([[10,14],[26,18],[44,12]],s),'#f6eccb',1.6)}
  cunha([[-9,20],[0,5],[9,20],[3,19],[0,27],[-3,19]],'#0d0a0a');risco([[0,-42],[-2,-18],[1,2]],'#8a7350',1.8);
  // nasal e viseira
  talho(pl([[-86,-60],[0,-74],[86,-60],[84,-36],[52,-35],[14,-42],[8,-4],[0,6],[-8,-4],[-14,-42],[-52,-35],[-84,-36]]),FE2,{d:9,rim:ORIM,t:'ferro'});
  for(const s of[-1,1])for(const q of[28,50,72])rivet(s*q,-58+q*.1);
  risco([[-80,-45],[-30,-52],[0,-56],[30,-52],[80,-45]],'#8fa0a2',1.6);
  for(const[a,b,l]of[[-62,-34,28],[66,-33,36],[-28,-40,16],[72,8,30]])escorre(a,b,l);
  moss(40,-92,3,1.2);moss(-80,-62,3);moss(62,38,3,.9);moss(-78,42,4,.9);
  // o ninho que nunca teve pássaro de volta
  const r=mb(5);talho(pl([[-68,-92],[-20,-110],[-22,-88],[-44,-76],[-64,-78]]),['#2a1c11','#4f3720','#7a5a32'],{d:6,t:'palha',lw:1.6});
  for(let i=0;i<22;i++){const X=-66+r()*42,Y=-94+r()*12-(X+66)*.2;risco([[X-10,Y+r()*9-4],[X+2,Y+r()*8],[X+14,Y+r()*12-9]],i%3?'#c3a05e':'#6b4f30',1.7)}
  bola(-48,-92,5,INK);bola(-48,-93,4,'#d9cfae');
  trinca([[[34,-100],[25,-80],[36,-64]],[[-54,8],[-40,16],[-44,26]],...(ph?[[[46,-46],[34,-26],[42,-16]],[[18,38],[12,22],[22,8]]]:[]),...(ph>1?[[[-36,-48],[-24,-30],[-34,-14]],[[-22,38],[-30,26],[-20,14]],[[62,16],[44,26]]]:[])],C.orange,2+ph*.6);
  // fase três: falta um pedaço do elmo, e por baixo ele é só brasa
  if(ph>1){const f=pl([[26,-100],[60,-86],[80,-52],[60,-62],[50,-44],[40,-64],[22,-70],[30,-84]]);talho(f,['#2a0f08','#5c1e0c','#a3421a'],{d:8,lw:2.4});dGlow(50,-72,34,C.orange,.9)}
  });}
function ordQueixo(ph){carve('queixo'+(ph>1),-60,20,120,66,()=>{
  talho(pl([[-44,30],[-34,30],[-28,52],[28,52],[34,30],[44,30],[42,56],[24,74],[-24,74],[-42,56]]),OS,{d:9,t:'osso',lw:2});
  for(let i=-2;i<=2;i++){cunha([[i*11-4.6,54],[i*11+4.6,54],[i*11,41-(i%2?3:0)]],'#e6d6ac');risco([[i*11-4.6,54],[i*11,41-(i%2?3:0)],[i*11+4.6,54]],INK,1.4)}
  risco([[-10,64],[0,69],[10,64]],'#7a6440',2);if(ph>1)trinca([[[-6,74],[-2,62],[-10,54]]],C.orange,2.4)})}
/* cabeça inteira: serve à luta e ao retrato */
function ordHead(t,ph,e=CALMO){const abre=clamp(e.fala*.8+e.at*.9+e.prep*.35,0,1)*13+e.st*9;
  cunha([[-34,26],[34,26],[30,62],[-30,62]],'#0d0a0a');dGlow(0,44,30+abre,C.orange,.35+ph*.15+e.at*.3);
  ctx.save();ctx.translate(0,abre+e.cai*14);ordQueixo(ph);ctx.restore();
  ordElmo(ph);
  // dentes de cima, sobre a boca
  carve('odentes',-34,32,68,26,()=>{for(let i=-2;i<=2;i++){cunha([[i*11-5,37],[i*11+5,37],[i*11,48+(i%2?4:0)]],'#efe2bd');risco([[i*11-5,37],[i*11,48+(i%2?4:0)],[i*11+5,37]],INK,1.4)}});
  const fecha=clamp(e.dor*.85+e.st*.55+e.cai,0,.95),vivo=1-e.cai*(e.o==='mercy'?1:.6),lx=e.lx*6,ly=-7+ph*2+e.ly*3;
  for(const s of[-1,1]){const big=ph>1&&s>0?1.35:1,q=(7+ph+e.prep*3+e.at*1.5+Math.sin(t*4+s)*.6)*big;
    if(e.st){const a=t*7*s;dGlow(s*34,ly,20,C.orange,.6);ctx.strokeStyle=C.yellow;ctx.lineWidth=2.6;ctx.beginPath();for(let i=0;i<22;i++){const r=i*.42,b=a+i*.62;i?ctx.lineTo(s*34+Math.cos(b)*r,ly+Math.sin(b)*r*.8):ctx.moveTo(s*34,ly)}ctx.stroke();continue}
    dGlow(s*34+lx,ly,(25+ph*4+e.prep*12)*big,C.orange,.95*vivo);const h=q*.8*(1-fecha);
    cunha([[s*34+lx-q,ly],[s*34+lx,ly-h],[s*34+lx+q,ly],[s*34+lx,ly+h]],ph>1?BONE:C.yellow);if(h>2.4&&vivo>.5){bola(s*34+lx*1.3,ly,2.2,'#fff6da')}
    // pálpebra de ferro: desce de raiva no preparo, fecha na dor
    const des=e.prep*6+fecha*12;if(des>1)talho(pl(mir([[6,-30],[60,-42],[60,-27+des*.5],[8,-20+des]],s)),FE2,{d:4,lw:1.4,rim:ORIM})}}
function drawOrd(b){const t=b.t,x=b.x,y=b.y,ph=b.phase,sw=b.swing,e=jeito(b),m=Math.max(b.mouth,e.fala*.3);
  const br=Math.sin(t*1.5)*3,sobe=e.prep*10-e.st*6,mole=e.st*20+e.cai*56;
  const lh=[-300+e.prep*14,124+Math.sin(t*1.6)*14-e.prep*46-e.at*8+mole],rh=[300,174+Math.sin(t*1.6+1)*6-e.prep*16+mole*.8];
  ctx.save();ctx.translate(x,y);
  // sombra atrás do corpo e um halo quente: o ferro recorta nos dois
  dGlow(0,40,410,C.orange,.19+ph*.05+e.prep*.08);{const g=ctx.createRadialGradient(0,30,40,0,30,230);g.addColorStop(0,'rgba(8,6,8,.72)');g.addColorStop(1,'rgba(8,6,8,0)');ctx.fillStyle=g;ctx.fillRect(-240,-200,480,460)}
  dGlow(0,-70,190,'#e8a24e',.2);
  viva('ocapa',ph,0,-250,-40,500,260,()=>{
  // capa rasgada
  const hem=[];for(let i=0;i<=12;i++)hem.push([214-i*35.6,(i%2?182:144)+Math.sin(t*1.8+i)*7-(i%4===3?26:0)]);talho(pl([[-122,-24],[122,-24],[192,40+br],...hem,[-192,40+br]]),PANO,{d:22,t:'pano',rim:ORIM,lw:2.6});
  for(const s of[-1,1])for(let i=0;i<4;i++){const q=112+i*26+Math.sin(t*1.4+i)*4;cunha(mir([[96+i*20,8],[q+9,150],[q-9,156]],s),'rgba(14,5,6,.6)');risco(mir([[100+i*20,12],[q+11,146]],s),'#8c3a26',2)}});
  // braços em gomos de ferro, com cotoveleira de ponta
  for(const[s,h]of[[-1,lh],[1,rh]]){for(let i=3;i>=0;i--){const a=[s*196,8],k=i/3.4,px=lerp(a[0],h[0]-s*4,k)+s*Math.sin(k*Math.PI)*26,py=lerp(a[1],h[1]-62,k),w=31-i*2.5;
      ctx.save();ctx.translate(px,py);carve('ogomo'+i+s,-75,-40,150,85,()=>{talho(pl([[-w,-14],[0,-23],[w,-14],[w*.8,18],[0,28],[-w*.8,18]]),i%2?FE:FE2,{d:12,rim:ORIM,t:'ferro'});rivet(-w*.5,-6);rivet(w*.5,-6);
      if(i===2){talho(pl([[s*14,-10],[s*56,4],[s*14,16]]),OS,{d:6,lw:1.6,rim:ORIM});talho(oval(0,2,17,17),FE,{d:8,rim:ORIM,t:'ferro'});rivet(0,2,RUST,5)}});ctx.restore()}}
  drawHand(lh[0],lh[1]+34,1,C.orange);
  drawNail(rh[0],rh[1],lerp(-1.5+Math.sin(t*1.2)*.05-e.prep*.14,.55,Math.sin(sw*Math.PI/2))+e.cai*1.2,ph/2,t);drawHand(rh[0],rh[1],.95,C.orange,1,1);
  for(const i of[-2,2,-1,1,0]){const z=Math.sin(t*1.8+i)*3+e.at*Math.sin(t*30+i)*3,l=Math.abs(i);ctx.save();ctx.translate(i*39,104);ctx.rotate(-z/60);carve('oescar'+i,-40,-12,80,96,()=>{talho(pl([[-22,0],[22,0],[25,46-l*7],[0,72-l*8],[-25,46-l*7]]),i%2?FE2:FE,{d:11,rim:ORIM,t:'ferro'});rivet(0,12);risco([[-16,36-l*7],[0,52-l*8],[16,36-l*7]],'#c58a48',2.2)});ctx.restore()}
  // couraça, com as quarenta e duas marcas
  carve('couraca'+ph,-160,-40,320,200,()=>{
    talho(pl([[-126,-10],[-60,-26],[60,-26],[126,-10],[116,50],[94,114],[0,136],[-94,114],[-116,50]]),FE,{d:24,rim:ORIM,t:'ferro',lw:2.8});
    for(const s of[-1,1]){risco(mir([[62,-20],[72,30],[60,108]],s),'#141a1f',3);risco(mir([[59,-19],[69,30],[57,106]],s),'#6d838a',1.6);
      for(let i=0;i<4;i++)rivet(s*(114-i*7),4+i*30)}
    // moldura de pedra do portão
    talho(()=>{ctx.beginPath();ctx.moveTo(-58,116);ctx.lineTo(-58,48);ctx.quadraticCurveTo(-56,8,0,-6);ctx.quadraticCurveTo(56,8,58,48);ctx.lineTo(58,116);ctx.closePath()},['#4a3f34','#7d6c52','#b09a70'],{d:8,t:'osso',rim:ORIM});
    for(const[a,b,c,d]of[[-58,84,-46,84],[-58,54,-46,54],[-52,26,-38,34],[-30,6,-20,18],[0,-6,0,9],[30,6,20,18],[52,26,38,34],[58,54,46,54],[58,84,46,84]])risco([[a,b],[c,d]],INK,2.4);
    // quarenta e duas: oito feixes de cinco e dois soltos
    const feixe=(a,b,n=4,corta=1)=>{for(let i=0;i<n;i++){risco([[a+i*4.6+1,b+1.4],[a+i*4.6+.2,b+14.4]],INK,2.6);risco([[a+i*4.6,b],[a+i*4.6-.8,b+13]],'#e6dcc0',1.7)}if(corta)risco([[a-3,b+10],[a+n*4.6+1,b+3]],'#e6dcc0',1.7)};
    for(const[a,b]of[[-103,20],[-78,20],[-101,44],[-76,44],[62,20],[87,20],[64,44],[89,44]])feixe(a,b);feixe(68,70,2,0);
    escorre(-84,62,40,4);escorre(94,2,34,3);escorre(-40,-20,22,3);escorre(104,66,24,3);moss(-90,108,4,1.1);moss(68,116,4);moss(-112,-6,2);
    if(ph)trinca([[[-118,30],[-96,66],[-104,80],[-70,108]],[[62,-24],[82,8],[72,24]]],C.orange,3);
    if(ph>1)trinca([[[118,22],[88,58],[100,76],[72,104]],[[-60,-24],[-72,2],[-60,14]],[[-96,66],[-78,56]]],C.yellow,3.4)});
  // o portão no peito: a lâmpada que alguém acendeu lá dentro (abre com as fases e no perdão)
  const poupa=e.o==='mercy'?e.cai:0,op=clamp(.12+ph*.3+m*.35+e.at*.12+poupa,0,1),drena=e.o==='devour'?e.cai:0;
  const arch=()=>{ctx.beginPath();ctx.moveTo(-46,112);ctx.lineTo(-46,50);ctx.quadraticCurveTo(-44,20,0,8);ctx.quadraticCurveTo(44,20,46,50);ctx.lineTo(46,112);ctx.closePath()};
  ctx.fillStyle='#120b09';arch();ctx.fill();ctx.save();arch();ctx.clip();dGlow(0,62,(96+m*20+ph*10+e.prep*24+poupa*40)*(1-drena*.7),C.orange,.95);dGlow(0,62,(42+m*12+e.prep*10)*(1-drena),BONE,.7);
  ctx.strokeStyle='#8a7458';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(0,40);ctx.stroke();lampS(0,62,1.15,C.yellow);flame(0,66,(8+m*3+ph*1.6+e.prep*3+poupa*5)*(1-drena),C.yellow,t*1.4,e.lx*3);
  for(const s of[-1,1]){const w=46*(1-op);if(w<1)continue;if(ph>1&&!poupa){ctx.save();ctx.translate(s*44,14);ctx.rotate(s*(-.16+Math.sin(t*2+s)*.03));ctx.translate(-s*44,-14)}
    for(let i=0;i<3;i++){const X=s*(46-w*(i+.55)/2.6);ctx.fillStyle=INK;ctx.fillRect(X-3.6,0,7.2,ph>1?84+i*14:122);ctx.fillStyle='#41525a';ctx.fillRect(X-2.4,0,4.8,ph>1?80+i*14:122);ctx.fillStyle='#e8a24e';ctx.fillRect(X-2.4,0,1.5,ph>1?80+i*14:122)}
    for(const q of[42,84]){ctx.fillStyle=INK;ctx.fillRect(s>0?46-w-1:-46,q-1,w+1,7);ctx.fillStyle='#4f626a';ctx.fillRect(s>0?46-w:-46,q,w,4)}if(ph>1&&!poupa)ctx.restore()}ctx.restore();
  arch();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=2.6;ctx.strokeStyle=C.yellow;ctx.stroke();
  // corrente de porteiro e as chaves que nunca usou
  carve('ocorrente',-125,85,75,50,()=>{for(let i=0;i<=15;i++){const k=i/15,X=lerp(-112,-60,k),Y=96+Math.sin(k*Math.PI)*26;ctx.lineWidth=4.6;ctx.strokeStyle=INK;ctx.beginPath();ctx.ellipse(X,Y,i%2?3:6,i%2?6:3.4,.5,0,TAU);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#a9b4ae';ctx.stroke()}});
  ctx.save();ctx.translate(-106,108);ctx.rotate(Math.sin(t*1.8)*.12+e.at*Math.sin(t*26)*.2);
  ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.beginPath();ctx.arc(0,12,15,0,TAU);ctx.stroke();ctx.lineWidth=3.6;ctx.strokeStyle='#c79a46';ctx.stroke();
  for(const[a,l]of[[.44,46],[-.04,62],[-.46,40]]){ctx.save();ctx.translate(0,26);ctx.rotate(a+Math.sin(t*2.4+l)*.07);carve('ochave'+l,-12,-12,36,l+28,()=>talho(pl([[-3,0],[3,0],[3,l-12],[13,l-12],[13,l-6],[8,l-6],[8,l-2],[13,l-2],[13,l+4],[-3,l+4]]),['#5e4418','#a07a2c','#f0cf78'],{d:4,lw:1.5,t:'ouro'}));ctx.restore()}ctx.restore();
  // ombreiras em três lâminas, com as pontas
  for(const s of[-1,1]){ctx.save();ctx.translate(e.cai*s*18,br*.7-sobe+e.cai*30);ctx.scale(s,1);dGlow(172,10,64+ph*8,C.orange,.34+ph*.1);ctx.rotate(e.cai*.16+e.st*.07);
    const ferido=ph>0&&s>0,sem=ph>1&&s<0;carve('ombro'+(ferido?ph:sem?'s':0),80,-140,190,210,()=>{
    for(const[a,b,h]of[[140,-58,40],[174,-66,56],[208,-46,36]])if(!(ferido&&a===174))talho(pl([[a-12,b+6],[a+(a-170)*.34,b-h],[a+12,b+8]]),OS,{d:6,lw:1.8,rim:ORIM,t:'osso'});
    for(const[k,c]of[[2,FE2],[1,FE],[0,FE]]){if(k===0&&(ferido&&ph>1||sem))continue;talho(pl([[100,-20+k*17],[126,-58+k*20],[168,-72+k*23],[208,-55+k*24],[232-k*3,-8+k*22],[216-k*4,12+k*17],[170,-10+k*19],[118,9+k*13]]),c,{d:13,rim:ORIM,t:'ferro',lw:2.4});
      risco([[112,-4+k*17],[170,-22+k*21],[222-k*3,-4+k*21]],'#c58a48',2)}
    for(const[a,b]of[[128,-28],[168,-44],[206,-26],[214,18],[130,14]])rivet(a,b);for(const[a,b,l]of[[150,-32,28],[192,-30,40],[214,-4,26]])escorre(a,b,l);moss(108,-32,5,1.15);moss(196,-52,2);
    if(sem){talho(pl([[128,-50],[170,-60],[206,-42],[196,-22],[180,-36],[160,-22],[146,-36]]),['#2a0f08','#6a220e','#c2521c'],{d:8,lw:2});dGlow(170,-42,40,C.orange,.9)}if(ferido){trinca([[[150,-60],[160,-36],[148,-22],[164,-4]],[[200,-40],[188,-18]]],C.orange,3.4);if(ph>1){dGlow(170,-30,44,C.orange,.9)}}});ctx.restore()}
  if(ph>1)for(const[a,c,r,f]of[[176,-36,13,0],[-118,34,9,2],[120,30,8,4]]){dGlow(a,c-6,44,C.orange,.7);flame(a,c,r+Math.sin(t*11+f)*2,C.orange,t+f,Math.sin(t*7+f)*3,false);flame(a,c+2,r*.55,C.yellow,t*1.3+f,0,false)}
  // gorjal
  ctx.save();ctx.translate(0,-sobe*.3);talho(pl([[-68,-32],[68,-32],[82,-4],[42,14],[0,22],[-42,14],[-82,-4]]),FE2,{d:9,rim:ORIM,t:'ferro'});for(const q of[-54,-27,0,27,54])rivet(q,-4+(54-Math.abs(q))*.2);ctx.restore();
  ctx.save();ctx.translate(Math.sin(t*.8)*2+e.lx*5+Math.sin(t*40)*e.dor*4,-58+br+e.cai*42+e.st*10-e.dor*5-sobe*.4);ctx.rotate(Math.sin(t*.7)*.025+sw*.05+e.lx*.025+e.cai*.28+e.st*.1);ordHead(t,ph,e);ctx.restore();ctx.restore()}

/* ================= OZMINDA ================= */
/* a vizinha que viu: uma velha de véu, um só olho enorme, leitoso, e a lanterna que ela vigia */
const CERA=['#4c5c56','#8d9a88','#c6cbb0'],VEU=['#0b1618','#183330','#356059'],XALE=['#171420','#2d2839','#5a506a'],ZRIM='#9fe0c8';
const VIDROS=['#2f5c58','#46705a','#7a6430','#5e2f36','#345270','#3a6a64'];
/* asa de vitral: o véu que se abre como mariposa */
function ozAsa(ph){carve('asa'+ph,100,-190,330,400,()=>{
  const c=[132,28],v=[[118,-58],[196,-142],[328,-174],[398,-96],[354,-24],[416,36],[348,74],[372,154],[282,134],[252,200],[176,132],[126,142]],r=mb(19);
  ctx.save();P2(v);ctx.clip();ctx.fillStyle='rgba(8,14,15,.55)';ctx.fillRect(100,-190,330,400);
  let n=0;for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length],m=mix2(c,a,.58),q=mix2(c,b,.58);
    for(const p of[[c,m,q],[m,a,b],[m,b,q]]){const k=n++,falta=ph&&(k*7)%(ph>1?3:6)===1;if(falta)continue;
      ctx.globalAlpha=.78;cunha(p,VIDROS[(k*5+i)%6]);ctx.globalAlpha=.28;const u=mix2(p[0],p[1],.3),w=mix2(p[0],p[2],.3),z=mix2(p[0],p[1],.62);cunha([u,z,w],'#e8f4dc');ctx.globalAlpha=1;
      P2(p);ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='#6f8a80';ctx.lineWidth=1.2;ctx.stroke()}}
  ctx.restore();P2(v);ctx.lineJoin='miter';ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.stroke();ctx.strokeStyle=ZRIM;ctx.lineWidth=2.4;ctx.stroke();
  for(let i=1;i<v.length-1;i+=2){bola(v[i][0],v[i][1],6,INK);bola(v[i][0],v[i][1],3.4,'#e8f4dc')}})}
const ozRostoPath=()=>{ctx.beginPath();ctx.moveTo(-152,-100);ctx.quadraticCurveTo(0,-152,152,-100);ctx.bezierCurveTo(206,-56,214,8,188,58);ctx.bezierCurveTo(168,104,118,128,82,156);ctx.quadraticCurveTo(40,192,0,188);ctx.quadraticCurveTo(-40,192,-82,156);ctx.bezierCurveTo(-118,128,-168,104,-188,58);ctx.bezierCurveTo(-214,8,-206,-56,-152,-100);ctx.closePath()};
/* a beira do capuz cai por cima da testa e das faces: é o que faz dela uma velha, e não um olho */
function ozCapuz(ph){carve('ozcapuz'+(ph>1),-270,-175,540,450,()=>{
  for(const s of[-1,1]){
    talho(pl(mir([[-2,-162],[76,-150],[162,-112],[222,-48],[246,34],[238,128],[252,232],[214,206],[186,262],[160,196],[134,218],[150,150],[180,96],[196,36],[186,-28],[146,-80],[76,-112],[-2,-120]],s)),VEU,{d:18,t:'veludo',rim:ZRIM,rw:2.8,lw:2.8});
    for(const q of[[[70,-134],[170,-90],[218,-10],[222,110]],[[150,-118],[212,-30],[226,70],[206,190]]]){risco(mir(q,s),'rgba(3,10,12,.75)',5);risco(mir(q.map(([a,b])=>[a-7,b+2]),s),'#3f6e66',2)}
    // barra bordada, por dentro
    const k=[[2,-122],[76,-115],[144,-83],[182,-30],[192,36],[176,96],[148,148]];risco(mir(k,s),INK,10);risco(mir(k,s),'#c9a85a',3.6);for(let i=1;i<k.length;i++){const m=mix2(k[i-1],k[i],.5);bola(s*m[0],m[1],4,INK);bola(s*m[0],m[1],2.2,'#f1e6cd')}
    // fios de cabelo branco que escapam
    for(let i=0;i<6;i++){const q=[[s*(120+i*9),-96+i*13],[s*(176+i*2),-30+i*20],[s*(150+i*5),40+i*22],[s*(160+i*3-((i%2)*24)),104+i*19]];ctx.beginPath();ctx.moveTo(...q[0]);ctx.bezierCurveTo(...q[1],...q[2],...q[3]);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle=i%2?'#d9ddcc':'#a9b0a4';ctx.lineWidth=1.8;ctx.stroke()}}
  if(ph>1){talho(pl([[-200,-70],[-168,-52],[-190,-30],[-160,-6],[-196,6],[-222,-30]]),['#04080a','#081012','#12282a'],{d:4,lw:2});trinca([[[150,-112],[174,-74],[158,-52],[186,-22]]],C.cyan,2.4)}})}
function ozRosto(ph){carve('ozrosto'+ph,-240,-145,480,335,()=>{
  talho(ozRostoPath,CERA,{d:30,t:'pele',rim:ZRIM,rw:3.4,lw:3});
  ctx.save();ozRostoPath();ctx.clip();
  // a órbita funda
  ctx.fillStyle='rgba(24,40,38,.55)';ctx.beginPath();ctx.ellipse(0,2,178,100,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(10,20,20,.4)';ctx.beginPath();ctx.ellipse(0,-150,230,52,0,0,TAU);ctx.fill();
  // rugas da testa e a sobrancelha única
  for(const[y,w]of[[-117,62],[-106,100]]){risco([[-w,y+10],[-w*.45,y],[0,y+4],[w*.45,y],[w,y+10]],'#4c5c56',2.6);risco([[-w,y+13],[-w*.45,y+3],[0,y+7],[w*.45,y+3],[w,y+13]],'#d6d9bd',1.2)}
  talho(()=>{ctx.beginPath();ctx.moveTo(-178,-52);ctx.quadraticCurveTo(0,-134,178,-52);ctx.quadraticCurveTo(152,-74,0,-88);ctx.quadraticCurveTo(-152,-74,-178,-52);ctx.closePath()},['#565f5c','#9ca69a','#e2e4cc'],{d:5,lw:1.6,t:'palha'});
  for(const s of[-1,1]){
    // pés de galinha, olheiras e a cova da face
    for(const[a,b,c,d]of[[170,-10,206,-28],[174,6,214,4],[168,22,204,40]])risco([[s*a,b],[s*(a+c)/2,(b+d)/2+3],[s*c,d]],'#3f4f4a',2.4);
    for(const[k,w]of[[0,108],[12,82],[23,50]])risco([[s*(w+28),52+k],[s*(w*.6+22),82+k],[s*(20+k),90+k*.7]],'#3f4f4a',2.6-k*.05);
    cunha(mir([[196,44],[120,112],[86,138],[116,104],[132,80]],s),'rgba(34,54,50,.55)');
    // o sulco de tanta lágrima
    risco([[s*64,70],[s*56,100],[s*66,128],[s*60,158]],'rgba(232,244,220,.55)',3);risco([[s*67,72],[s*59,101],[s*69,128],[s*63,156]],'rgba(20,34,32,.5)',1.6)}
  // nariz e queixo
  cunha([[-2,70],[8,76],[26,108],[14,120],[0,112]],'#4c5c56');risco([[-3,68],[-11,98],[-25,110],[-13,119],[-1,112],[11,119],[25,110],[13,98]],'#1d2a27',3);risco([[-7,74],[-13,99]],'#e2e4cc',2.6);bola(-12,115,2.6,'#101816');bola(12,115,2.6,'#101816');
  risco([[-20,164],[0,158],[20,164]],'#4c5c56',2.6);
  ctx.restore();
  trinca([[[92,-116],[78,-96],[94,-84]],[[-190,56],[-160,66],[-150,86]],...(ph?[[[-40,-128],[-56,-108],[-36,-94],[-50,-84]],[[150,90],[124,96],[118,116],[96,128]]]:[]),...(ph>1?[[[-50,-84],[-70,-70]],[[-118,104],[-92,108],[-84,134],[-56,150]],[[178,-60],[196,-36],[182,-18]]]:[])],ph>1?C.cyan:'#1c2422',2.2+ph*.5);
  if(ph>1){ // um pedaço da máscara caiu: atrás é escuro, e o escuro tem cacos
    talho(pl([[-132,88],[-96,100],[-104,118],[-74,128],[-92,150],[-128,124],[-150,112]]),['#050808','#0a1112','#152a28'],{d:5,lw:2.6});bola(-108,116,3,C.cyan);bola(-96,132,2,C.cyan)}})}
function ozIris(){carve('oziris',-60,-60,120,120,()=>{
  const g=ctx.createRadialGradient(0,0,8,0,0,52);g.addColorStop(0,'#24302c');g.addColorStop(.45,'#6f9a88');g.addColorStop(.82,'#8fc4b2');g.addColorStop(1,'#1d2e2a');bola(0,0,52,g);
  const r=mb(8);for(let i=0;i<60;i++){const a=i/60*TAU,p=16+r()*8,q=34+r()*16;risco([[Math.cos(a)*p,Math.sin(a)*p],[Math.cos(a+.05)*q,Math.sin(a+.05)*q]],i%3?'rgba(232,244,220,.5)':'rgba(10,24,22,.6)',1.2+r())}
  ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,52,0,TAU);ctx.stroke()})}
/* o olho: a marca dela. Vigia e não vê: o branco leitoso por cima de tudo */
function ozOlho(t,ix,iy,op,glow,e){const W_=134,olho=()=>{ctx.beginPath();ctx.moveTo(-W_,4);ctx.bezierCurveTo(-W_*.55,-102*op,W_*.5,-108*op,W_,-4);ctx.bezierCurveTo(W_*.55,100*op,-W_*.5,102*op,-W_,4);ctx.closePath()};
  // pálpebra de cima, grossa de pele
  viva('zpalp',Math.round(op*40),1,-165,-130,330,150,()=>talho(()=>{ctx.beginPath();ctx.moveTo(-W_-20,6);ctx.bezierCurveTo(-W_*.6,-102*op-32,W_*.55,-108*op-32,W_+20,-6);ctx.bezierCurveTo(W_*.55,-90*op,-W_*.55,-86*op,-W_-20,6);ctx.closePath()},CERA,{d:8,lw:2,t:'pele'}),SO_MUDOU);
  olho();ctx.fillStyle='#101a1a';ctx.fill();ctx.save();olho();ctx.clip();
  const g=ctx.createRadialGradient(ix*.4,iy*.4,10,0,0,160);g.addColorStop(0,'#667a6d');g.addColorStop(.6,'#33463f');g.addColorStop(1,'#0e1615');ctx.fillStyle=g;ctx.fillRect(-170,-100,340,200);
  for(const s of[-1,1])for(const[a,b,c,d]of[[146,2,96,-20],[140,16,104,30],[132,-24,104,-36]]){risco([[s*a,b],[s*(a+c)/2,(b+d)/2-7],[s*c,d]],'rgba(150,66,58,.65)',1.8);risco([[s*(a+c)/2,(b+d)/2-7],[s*(c+8),d+12]],'rgba(150,66,58,.5)',1.1)}
  const off=4+glow*8;dGlow(ix-off,iy,82,C.red,.55);dGlow(ix,iy,82,C.green,.6);dGlow(ix+off,iy,82,C.blue,.55);
  ctx.save();ctx.translate(ix,iy);ctx.save();ctx.rotate(t*.12);ozIris();ctx.restore();
  ctx.save();ctx.rotate(Math.PI/4+Math.sin(t)*.05);const p=(21+e.prep*5-e.at*6)*(1-e.dor*.4);ctx.fillStyle='#0c0a09';ctx.fillRect(-p,-p,p*2,p*2);ctx.strokeStyle=BONE;ctx.lineWidth=2.4;ctx.strokeRect(-p,-p,p*2,p*2);ctx.restore();
  // catarata: nuvem leitosa que gira devagar
  ctx.globalAlpha=.3;for(let i=0;i<4;i++){const a=t*.25+i*1.7;bola(Math.cos(a)*14,Math.sin(a)*11-4,22-i*3,'#dfe8d6')}ctx.globalAlpha=1;
  bola(-18,-20,7,'#f6f8e8');bola(14,16,3,'rgba(246,248,232,.7)');ctx.restore();
  if(Math.sin(t*7)>.6){ctx.fillStyle=pick(RGB);ctx.fillRect(ix+rnd(-30,30),iy+rnd(-30,30),rnd(4,14),3)}
  // sombra da pálpebra sobre o olho
  olho();ctx.strokeStyle='rgba(5,10,10,.5)';ctx.lineWidth=22;ctx.stroke();ctx.restore();
  olho();ctx.lineJoin='round';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.stroke();ctx.strokeStyle=ZRIM;ctx.lineWidth=2.6;ctx.stroke();
  // cílios e vinco
  ctx.beginPath();for(let i=1;i<14;i++){const k=i/14,u=1-k,px=u*u*u*-W_+3*u*u*k*-W_*.55+3*u*k*k*W_*.5+k*k*k*W_,py=u*u*u*4+3*u*u*k*-102*op+3*u*k*k*-108*op+k*k*k*-4;ctx.moveTo(px-4,py+1);ctx.quadraticCurveTo(px+(k-.5)*14,py-12,px+(k-.5)*38,py-(9+(i%2)*9)*Math.max(.35,op));ctx.lineTo(px+4,py+1)}ctx.fillStyle=INK;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke()}
function ozBoca(e){const a=clamp(e.fala+e.at*.8+e.st*.6,0,1)*13+e.cai*3,y=132;viva('zboca',Math.round(a*3),1,-62,112,124,56,()=>{
  cunha([[-40,y],[-14,y-4],[0,y],[14,y-4],[40,y],[14,y+3+a],[-14,y+3+a]],'#14100f');
  talho(pl([[-42,y],[-16,y-9],[0,y-5],[16,y-9],[42,y],[14,y-1],[0,y+2],[-14,y-1]]),['#3f3a3c','#77666a','#a89498'],{d:3,lw:1.4});
  talho(pl([[-34,y+3+a*.5],[-12,y+4+a],[12,y+4+a],[34,y+3+a*.5],[16,y+13+a],[-16,y+13+a]]),['#3f3a3c','#806e72','#b29ea0'],{d:4,lw:1.4});
  for(const s of[-1,1]){risco([[s*42,y],[s*54,y+8],[s*52,y+18]],'#3f4f4a',2.2);for(const q of[10,24])risco([[s*q,y-13],[s*(q+2),y-6]],'#3f4f4a',1.3)}},SO_MUDOU)}
/* mão comprida e ossuda */
function ozMao(x,y,a,s,t,aperta){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,1);
  const pele=['#68786e','#aab49b','#e4e6cc'];
  [[-17,8,.62,30,28],[-6,15,.2,38,34],[7,15,-.16,40,34],[18,8,-.56,32,28],[-22,-8,1.35,20,18]].forEach(([ox,oy,an,l,m],i)=>{const q=Math.sin(t*1.4+i)*.07,b=Math.PI/2-an*(1-aperta*.55),c=b+(i>1&&i<4?1:-1)*(.3+aperta*1.1),p=raio(b+q,l),
    osso=(u,v,w,z)=>{const d=Math.atan2(v[1]-u[1],v[0]-u[0]),A_=lado(u,d,w),B=lado(v,d,z);talho(pl([A_[0],B[0],B[1],A_[1]]),pele,{d:3,lw:1.4})};
    gira('zdedoA'+i+aperta,ox,oy,q,l+10,()=>osso([0,-3],raio(b,l),5.4,4));
    gira('zdedoB'+i+aperta,ox+p[0],oy+p[1],q,m+18,()=>{const f=raio(c,m),g=raio(c+.25,1);osso([0,0],f,4,2.2);bola(0,0,5,INK);bola(0,0,3.4,'#c6cbb0');risco([f,[f[0]+g[0]*10,f[1]+g[1]*10]],INK,4.4);risco([f,[f[0]+g[0]*9,f[1]+g[1]*9]],'#e8dcae',1.8)})});
  carve('zpalma',-30,-32,60,58,()=>{talho(pl([[-11,-22],[11,-22],[19,0],[16,15],[-16,15],[-19,0]]),['#3f4e48','#76877a','#b4bea4'],{d:6,t:'pele',rim:ZRIM,lw:1.8});for(const q of[-9,0,9])risco([[q*.3,-18],[q,11]],'#c6cbb0',2.2)});ctx.restore()}
function drawOz(b){const t=b.t,x=b.x,y=b.y,ph=b.phase,e=jeito(b),br=Math.sin(t*1.2)*3;
  const ix=clamp((P.x-x)/6,-60,60),iy=clamp((P.y-y)/12,-26,26);b.ix=x+ix;b.iy=y+iy;
  const op=clamp(b.open*(1+e.prep*.14)*(1-e.dor*.5)*(1-e.st*.5)*(1-e.cai*.93),.07,1.1),apaga=e.cai+ph*.22;
  ctx.save();ctx.translate(x,y);
  dGlow(0,0,390,C.cyan,.16+e.prep*.1);
  ctx.strokeStyle=C.cyan;ctx.lineWidth=2;for(let i=0;i<14;i++){const a=i/14*TAU+t*.12;ctx.globalAlpha=.07+.05*Math.sin(t*2+i);ctx.beginPath();ctx.moveTo(Math.cos(a)*200,Math.sin(a)*170);ctx.lineTo(Math.cos(a)*430,Math.sin(a)*380);ctx.stroke()}ctx.globalAlpha=1;
  // asas do véu
  for(const s of[-1,1]){ctx.save();ctx.scale(s,1);ctx.translate(130,28);ctx.rotate(Math.sin(t*1.3+(s>0?0:.6))*.035-e.prep*.09+e.cai*.3+e.st*.08);ctx.scale(1+Math.sin(t*1.3)*.02+e.prep*.05-e.cai*.18,1);ctx.translate(-130,-28);ozAsa(ph);ctx.restore()}
  viva('zveu',ph,0,-290,-175,580,480,()=>{
  // véu: capuz alto que desce em panos
  const veu=[[0,-158],[58,-146],[134,-122],[196,-76],[236,-10],[238,70],[222,142],[258+Math.sin(t*1.1)*7,236],[196,214],[168,268+Math.sin(t*1.4)*6],[118,232],[76,276+Math.sin(t*1.7)*6],[34,238],[0,266]];
  talho(pl([...veu,...veu.slice(1,-1).reverse().map(([a,c])=>[-a,c])]),VEU,{d:24,t:'veludo',rim:ZRIM,rw:3,lw:2.8});
  for(const s of[-1,1])for(const[a,c,d,f]of[[140,-108,214,40],[212,30,214,190],[120,150,160,252],[60,176,66,262]])cunha(mir([[a,c],[d+8,f],[d-12,f-10]],s),'rgba(5,12,14,.6)');
  // barra bordada na borda do capuz
  for(const s of[-1,1]){const q=[[s*8,-152],[s*130,-118],[s*206,-52],[s*232,24],[s*216,140]];risco(q,INK,9);risco(q,'#c9a85a',3.4);for(let i=1;i<q.length;i++){const m=mix2(q[i-1],q[i],.5);bola(m[0],m[1],3.6,INK);bola(m[0],m[1],2,'#f1e6cd')}}});
  // rosto e olho
  ctx.save();ctx.translate(Math.sin(t*40)*e.dor*4,br*.5+e.cai*22+e.st*8);ctx.rotate(e.lx*.012+e.st*Math.sin(t*2)*.035+e.cai*.07);
  ozRosto(ph);ozBoca(e);ozOlho(t,ix,iy,op,b.glow,e);ozCapuz(ph);
  if(e.o!=='mercy'){const q=(t*.33)%1;for(const s of[-1,1]){const Y=66+q*96+e.cai*20;cunha([[s*61,Y-11],[s*66,Y],[s*61,Y+5],[s*56,Y]],ph>1?'#0c1415':'#bfe8d8')}}
  ctx.restore();
  const sy=br;viva('zxale',ph,1,-220,110,440,175,()=>{
  // xale de renda e o broche: um olho mágico de porta
  const xale=[[-168,128+sy],[-96,170+sy],[0,188+sy],[96,170+sy],[168,128+sy],[196,182+sy]];for(let i=0;i<=10;i++){const k=1-i/5;xale.push([k*190,236-Math.abs(k)*34+(i%2?20:0)+sy+Math.sin(t*1.6+i)*3])}xale.push([-196,182+sy]);
  talho(pl(xale),XALE,{d:14,t:'pano',rim:ZRIM});
  ctx.save();P2(xale);ctx.clip();ctx.translate(0,sy);carve('zrenda',-210,140,430,90,()=>{for(let j=0;j<3;j++)for(let i=-8;i<=8;i++){const X=i*23+(j%2)*11,Y=178+j*19-Math.abs(i)*3.2;cunha([[X,Y-6],[X+5,Y],[X,Y+6],[X-5,Y]],INK);risco([[X-9,Y],[X,Y-10],[X+9,Y]],'#8a809c',1.2)}});ctx.restore();
  ctx.save();ctx.translate(0,sy);carve('zbroche',-32,162,64,64,()=>{talho(oval(0,192,21,21),['#5e4418','#a07a2c','#f0cf78'],{d:6,t:'ouro',rim:ZRIM});bola(0,192,12,INK);bola(0,192,8,'#27423c');bola(-3,189,3,'#e8f4dc')});ctx.restore();});
  // os braços: um segura a lanterna, o outro abre o véu junto ao olho
  const ergue=e.prep*34+e.at*12,lx_=-286-e.prep*10,ly_=44-ergue+Math.sin(t*1.1)*7+e.cai*120,rx_=262+e.prep*14+e.st*8,ry_=84-ergue*1.5+Math.sin(t*1.1+2)*8+e.cai*96;
  viva('zmangas',ph,0,-350,-120,700,420,()=>{for(const[s,hx,hy]of[[-1,lx_,ly_],[1,rx_,ry_]]){const cx_=s*(268+e.prep*10),cy_=170-ergue*.3+e.cai*30;
    talho(()=>{ctx.beginPath();ctx.moveTo(s*168,128+sy);ctx.quadraticCurveTo(cx_+s*46,cy_-40,hx+s*20,hy-22);ctx.lineTo(hx-s*16,hy-14);ctx.quadraticCurveTo(cx_-s*28,cy_-12,s*150,190+sy);ctx.closePath()},XALE,{d:12,t:'veludo',rim:ZRIM});
    const q=[[hx-s*19,hy-25],[hx+s*23,hy-31],[hx+s*25,hy-21],[hx-s*17,hy-15]];risco(q.concat([q[0]]),INK,6);cunha(q,'#c9a85a')}});
  // lanterna na mão esquerda: enquanto alguém olhar, não se apaga
  ctx.save();ctx.translate(lx_,ly_+18);ctx.rotate(Math.sin(t*1.4)*.08+e.at*Math.sin(t*22)*.05);
  const vivo=clamp(1-apaga,0,1);dGlow(0,66,86*(.35+vivo),C.yellow,.35+vivo*.45);risco([[0,0],[0,26]],INK,6);risco([[0,0],[0,26]],'#c9a85a',2.4);
  carve('zlant',-40,18,80,34,()=>talho(pl([[-30,42],[-20,28],[20,28],[30,42]]),['#4a3712','#8a6a2a','#d9b15a'],{d:6,t:'ouro',rim:ZRIM}));
  cunha([[-24,42],[24,42],[20,94],[-20,94]],hexA(C.yellow,.18+vivo*.22));flame(0,76+Math.sin(t*5)*1,(9+Math.sin(t*9)*.8)*(.25+vivo*.75),C.yellow,t,Math.sin(t*3)*2);
  for(const q of[-23,0,23]){risco([[q,42],[q*.84,94]],INK,6);risco([[q,42],[q*.84,94]],'#c9a85a',2.2)}carve('zlanb',-36,84,72,34,()=>talho(pl([[-26,94],[26,94],[18,108],[-18,108]]),['#4a3712','#8a6a2a','#d9b15a'],{d:5,t:'ouro',rim:ZRIM}));
  if(ph>1)trinca([[[-12,46],[-2,62],[-14,76]],[[10,58],[18,72]]],BONE,1.6);ctx.restore();
  for(const[X,Y,a,ap,tt]of[[lx_,ly_,.25,.85,t],[rx_,ry_,2.3-e.prep*.3+e.at*.25,0,t+2]]){ctx.save();ctx.translate(X,Y);ctx.scale(1.4,1.4);ozMao(0,0,a,1,tt,ap);ctx.restore()}
  // cacos do vitral que giram devagar (pequenos e apagados: não são tiros)
  for(let i=0;i<7;i++){const a=t*.22+i/7*TAU,X=Math.cos(a)*318,Y=Math.sin(a)*176+20;if(Y<-120)continue;ctx.save();ctx.translate(X,Y);ctx.rotate(a*3+i);ctx.globalAlpha=.55;cunha([[0,-13],[8,8],[-9,5]],VIDROS[i%6]);risco([[0,-13],[8,8],[-9,5],[0,-13]],INK,1.6);ctx.globalAlpha=1;ctx.restore()}
  ctx.restore()}

/* ================= ERMENGAR ================= */
const VIO='#a984a6';
const VELUDO=['#160b1c','#38203f','#6a4270'],OURO=['#4f3814','#96722c','#edca72'],ARM=['#8d8270','#d6ccb2','#f7f0dc'],MADEIRA=['#1a1012','#46292c','#86584c'],PELE=['#77675a','#bfae92','#e8dcc0'],OSSO_R=['#54463c','#a8957a','#dccba6'];
/* o trono é uma porta: o rei que disse "já volto" senta de costas para ela */
function reiThrone(t,ph,V){carve('trono'+Math.min(2,ph),-220,0,440,390,()=>{const e=ph>1?'#d8603c':'#b08ab0';
  for(const s of[-1,1]){
    talho(pl(mir([[158,366],[158,150],[175,106],[192,150],[192,366]],s)),MADEIRA,{d:12,t:'madeira',rim:e});
    talho(oval(s*175,100,11,11),OURO,{d:5,t:'ouro',rim:e});
    talho(pl(mir([[104,366],[104,86],[127,20],[150,86],[150,366]],s)),MADEIRA,{d:15,t:'madeira',rim:e,lw:2.6});
    talho(pl(mir([[98,86],[156,86],[152,100],[102,100]],s)),OURO,{d:4,t:'ouro',lw:1.6});
    for(let i=0;i<3;i++){const y=114+i*46;ctx.fillStyle=INK;ctx.beginPath();ctx.moveTo(s*127-12,y+32);ctx.lineTo(s*127-12,y+8);ctx.quadraticCurveTo(s*127,y-10,s*127+12,y+8);ctx.lineTo(s*127+12,y+32);ctx.fill();risco([[s*127-13,y+33],[s*127+13,y+33]],e,2)}}
  const arco=(w,a,b)=>()=>{ctx.beginPath();ctx.moveTo(-w,366);ctx.lineTo(-w,a);ctx.quadraticCurveTo(-w*.58,b+24,0,b-22);ctx.quadraticCurveTo(w*.58,b+24,w,a);ctx.lineTo(w,366);ctx.closePath()};
  talho(arco(112,100,48),MADEIRA,{d:16,t:'madeira',rim:e});talho(arco(92,112,68),['#24140f','#64392a','#a06848'],{d:12,t:'madeira'});
  for(const s of[-1,1])for(const[y,h]of[[120,70],[204,66],[284,70]]){talho(pl(mir([[12,y],[74,y+2],[74,y+h],[12,y+h]],s)),['#1d0f0c','#4c2a20','#8a5638'],{d:7,t:'madeira',lw:1.8});risco(mir([[18,y+h-6],[18,y+6],[68,y+8]],s),'#8a5c52',1.6)}
  risco([[0,70],[0,366]],INK,4);
  if(ph>1)trinca([[[-60,70],[-70,120],[-56,150]],[[64,190],[80,230],[66,262]]],C.pink,3)});
  for(const s of[-1,1])for(let i=0;i<=2;i++){const vivo=i<=Math.min(2,ph);ctx.fillStyle='#d9cba8';ctx.fillRect(s*127-3,134+i*46,6,12);if(vivo)flame(s*127,130+i*46,5+Math.sin(t*4+i+s),ph>1?C.pink:C.yellow,t+i+s);else risco([[s*127,134+i*46],[s*127+1,128+i*46]],INK,1.6)}}
/* mão de osso com nós, unhas e o anel de sinete */
function reiHand(x,y,s,t,ph,V,e=CALMO){ctx.save();ctx.translate(x,y);ctx.scale(s,1);ctx.rotate(-.1+Math.sin(t*1.1+s)*.06-e.prep*.25);
  // de fora para dentro: mindinho, anular, médio, indicador e polegar
  const F_=[[22,14,.62,34,28],[9,20,.24,44,36],[-6,21,-.1,48,38],[-20,16,-.48,42,34],[-28,0,-1.05,28,24]];
  F_.forEach(([ox,oy,an,l,m],i)=>{const c=Math.sin(t*1.5+i*.8+s)*.09-ph*.03-e.prep*.3+e.st*.2,a0=Math.PI/2-an,b0=a0+(i>3?-.5:.34*(an>0?1:-.5)),v=c-an*e.prep*.4,p=raio(a0+v,l);
    gira('rdedoB'+i+V,ox+p[0],oy+p[1],v-c*2,m+20,()=>{const D_=lado([0,0],b0,5.6),q=raio(b0,m);talho(pl([D_[0],[q[0]-1.6,q[1]],[q[0]+1.6,q[1]],D_[1]]),OSSO_R,{d:4,lw:1.6,rim:V,rw:1.4});cunha([[q[0]-3,q[1]-5],[q[0]+3,q[1]-5],[q[0]+Math.cos(b0)*11,q[1]+Math.sin(b0)*11]],'#4a3a2c')});
    gira('rdedoA'+i+V,ox,oy,v,l+14,()=>{const P_=raio(a0,l),A_=lado([0,-4],a0,7.4),B=lado(P_,a0,4.6);talho(pl([A_[0],B[0],B[1],A_[1]]),OSSO_R,{d:5,lw:1.6,rim:V,rw:1.4});bola(P_[0],P_[1],6.4,INK);bola(P_[0],P_[1],4.6,'#c8b594');bola(P_[0]-1.4,P_[1]-1.6,1.8,'#f4ead0');
      if(i===1){ctx.save();ctx.translate(P_[0]/2,P_[1]/2);ctx.rotate(a0);talho(pl([[-5,-10],[6,-10],[6,10],[-5,10]]),OURO,{d:3,lw:1.2});bola(0,0,4,'#a8302a');bola(-1,-1.4,1.4,'#ffd8c8');ctx.restore()}})});
  carve('rpalma'+V,-45,-26,90,66,()=>{talho(pl([[-23,-15],[25,-15],[33,8],[25,25],[-17,29],[-35,10]]),OSSO_R,{d:10,t:'osso',lw:1.8,rim:V});
  for(const q of[-15,-3,9]){risco([[q*.5,-10],[q,18]],'#77675a',2.6);risco([[q*.5-2,-10],[q-2,18]],'#efe4ca',1.2)}});ctx.restore()}
/* barba, máscara e coroa: servem à luta e ao retrato */
function reiHead(t,ph,V,e=CALMO){const boca=clamp(e.fala+e.at*.9+e.st*.5,0,1)*11;
  // barba em mechas, cada uma com os fios talhados
  for(const[i,l]of[[-2.5,82],[2.5,82],[-1.7,108],[1.7,108],[-.8,128],[.8,128],[0,142]]){const z=Math.sin(t*1.4+i)*3+i*e.cai*6;
    ctx.save();ctx.translate(i*19,30);ctx.rotate(-z/(l-30));carve('rbarba'+i+V,-44,-12,88,l,()=>{talho(pl([[-16,0],[16,0],[11,l-66],[-i*6,l-30],[-11,l-66]]),Math.abs(i)>1?['#6c6454','#a89c82','#d8ceb4']:['#80766a','#c2b69c','#eee6d0'],{d:8,lw:1.3,rim:V,rw:1.6});
    for(const q of[-5,3])risco([[q,10],[q*.6,l-70],[-i*6+q*.2,l-42]],'#6c6454',1.3)});ctx.restore()}
  if(boca>1){cunha([[-20,38],[20,38],[14,42+boca],[-14,42+boca]],'#100a0c')}
  const m=()=>{ctx.beginPath();ctx.moveTo(-58,-62);ctx.lineTo(58,-62);ctx.bezierCurveTo(74,-30,66,20,52,44);ctx.lineTo(26,58);ctx.lineTo(0,48);ctx.lineTo(-26,58);ctx.lineTo(-52,44);ctx.bezierCurveTo(-66,20,-74,-30,-58,-62);ctx.closePath()};
  carve('rosto'+V,-80,-75,160,150,()=>{talho(m,PELE,{d:17,t:'osso',rim:V,rw:3,lw:3});ctx.save();m();ctx.clip();
    // rugas, faces fundas, nariz comprido e as bolsas de quem não dorme
    for(const[y,w]of[[-53,30],[-45,44],[-37,26]]){risco([[-w,y+4],[-w*.4,y-1],[0,y+2],[w*.4,y-1],[w,y+4]],'#77675a',1.8);risco([[-w,y+6],[-w*.4,y+1],[0,y+4],[w*.4,y+1],[w,y+6]],'#efe4ca',.9)}
    for(const s of[-1,1]){cunha(mir([[62,-4],[58,20],[40,42],[30,34],[44,18]],s),'rgba(72,52,48,.6)');for(const[k,a]of[[4,1],[11,.7]]){risco(mir([[14,-2+k],[30,7+k],[50,-4+k]],s),'rgba(72,52,48,'+a+')',2)}
      for(const[a,b,c,d]of[[55,-20,68,-28],[56,-12,70,-12]])risco(mir([[a,b],[c,d]],s),'#77675a',1.6);risco(mir([[12,12],[24,24],[30,38]],s),'#77675a',2.2)}
    cunha([[-4,-18],[4,-18],[8,8],[12,20],[0,26],[-4,16]],'#a08e76');risco([[-4,-16],[-7,8],[-12,19],[-5,24],[0,21],[5,24],[12,19]],'#4a382e',2);risco([[-2,-14],[-4,8]],'#f4ead0',2);ctx.restore()});
  const lx=clamp(e.lx*4,-4,4),ly=clamp(e.ly*2,-2,2),peso=clamp(.52+e.dor*.7+e.cai*.8-e.prep*.3-e.at*.25,0,1);
  for(const s of[-1,1]){const oc=()=>P2(mir([[9,-13],[22,-28],[52,-25],[50,-5],[30,1],[13,-3]],s));ctx.fillStyle='#120c0e';oc();ctx.fill();
    if(e.st){risco([[s*24,-18],[s*40,-6]],ph>1?C.pink:V,3);risco([[s*40,-18],[s*24,-6]],ph>1?C.pink:V,3)}
    else{const cor=ph>1&&s>0?C.pink:V,vivo=1-e.cai;dGlow(s*32+lx,-12+ly,(17+ph*3+e.prep*9),cor,.95*vivo);bola(s*32+lx,-12+ly,(4.6+ph*.4)*vivo,'#f7e9f4');bola(s*32+lx*1.5,-12+ly*1.3,1.8*vivo,'#3a1c3a')}
    // pálpebra pesada: o cansaço
    const d=peso*13;talho(pl(mir([[8,-18],[23,-31],[53,-27],[51,-22+d*.5],[28,-22+d],[11,-13+d*.6]],s)),PELE,{d:4,lw:1.4});
    talho(pl(mir([[5,-38+e.prep*16],[24,-47+e.prep*4],[60,-34],[68,-19],[46,-32],[26,-37+e.prep*3],[8,-28+e.prep*14]],s)),['#5a5046','#8f8470','#d3c9ae'],{d:4,lw:1.3,t:'palha'})}
  for(const s of[-1,1])talho(pl(mir([[1,25+boca*.1],[17,24],[42,39],[56,62],[30,48],[3,35]],s)),['#80766a','#c2b69c','#f2ead4'],{d:5,lw:1.2});
  if(boca>2)risco([[-13,40+boca],[0,43+boca],[13,40+boca]],'#c2b69c',3);else risco([[-14,40],[0,37],[14,40]],'#3a2a26',2.4);
  if(ph>1){ctx.save();m();ctx.clip();ctx.fillStyle='#160d10';P2([[8,-70],[80,-70],[80,70],[18,70],[28,34],[12,16],[24,-6],[6,-34]]);ctx.fill();dGlow(40,-6,62,C.pink,.6+.2*Math.sin(t*6));
    for(let i=0;i<4;i++)if(Math.sin(t*1.7+i*2.4)>-.6){const ex=[38,54,34,48][i],ey=[-36,-12,8,30][i];ctx.fillStyle=C.orange;ctx.beginPath();ctx.ellipse(ex,ey,6,3.4,.2,0,TAU);ctx.fill();ctx.fillStyle=INK;ctx.fillRect(ex-1,ey-3,2.2,6)}ctx.restore();trinca([[[8,-62],[6,-34],[24,-6],[12,16],[28,34],[22,56]]],C.pink,3.2)}
  trinca([[[-4,-62],[2,-42],[-5,-24],[3,-6]],...(ph?[[[-5,-24],[-20,-36]],[[-60,-10],[-46,4],[-52,20]]]:[])],ph?C.pink:'#6b4a66',.8+ph*1.1);
  // coroa: aro e cinco pontas de ouro velho, uma quebrada; escorrega quando ele cede
  ctx.save();ctx.translate(e.st*8+e.cai*e.cai*(e.o==='mercy'?6:80),e.st*5+e.cai*e.cai*(e.o==='mercy'?8:120));ctx.rotate(e.st*.14+e.cai*(e.o==='mercy'?.06:1.1)+(ph>1?.07:0));
  carve('coroa'+V,-85,-140,170,105,()=>{
    for(let i=-2;i<=2;i++){const h=[24,36,48,36,15][i+2],cx=i*27;talho(pl(i===2?[[cx-13,-72],[cx-9,-72-h],[cx-1,-76-h*.4],[cx+5,-74-h*.8],[cx+13,-72]]:[[cx-13,-72],[cx-7,-86],[cx,-76-h],[cx+7,-86],[cx+13,-72]]),OURO,{d:6,t:'ouro',rim:V,lw:1.8});if(i!==2){bola(cx,-78-h,5,INK);bola(cx,-78-h,3.4,'#f3e3b0')}}
    const aro=()=>{ctx.beginPath();ctx.moveTo(-70,-80);ctx.quadraticCurveTo(0,-68,70,-80);ctx.lineTo(65,-52);ctx.quadraticCurveTo(0,-40,-65,-52);ctx.closePath()};talho(aro,OURO,{d:10,t:'ouro',rim:V,lw:2.2});
    risco([[-66,-73],[0,-62],[66,-73]],'#4f3814',2.4);risco([[-64,-58],[0,-47],[64,-58]],'#f3dca0',1.8);
    for(let i=-2;i<=2;i++){const X=i*26,Y=-60+(4-i*i)*1.6,j=pl([[X,Y-9],[X+7,Y],[X,Y+8],[X-7,Y]]);talho(j,i?['#2a1530','#5c3a68','#a87ab4']:['#3a0e14','#a8302a','#f08a70'],{d:4,lw:1.6})}
    risco([[34,-78],[40,-66],[36,-56]],INK,1.8)});dGlow(0,-58,20,ph>1?C.pink:V,.7);ctx.restore()}
function drawRei(b){const t=b.t,ph=b.phase,hy=b.y-14,V=ph>1?C.pink:VIO,e=jeito(b),br=Math.sin(t*1.2)*3.5;ctx.save();ctx.translate(b.x,14);dGlow(0,230,430,V,.17+ph*.03+e.prep*.08);
  reiThrone(t,ph,V);
  {const g=ctx.createRadialGradient(0,250,60,0,250,270);g.addColorStop(0,'rgba(8,5,10,.6)');g.addColorStop(1,'rgba(8,5,10,0)');ctx.fillStyle=g;ctx.fillRect(-280,-20,560,545)}
  viva('rmanto',ph,0,-300,170,600,240,()=>{
  // manto: veludo pesado que assenta no chão, em pregas fundas
  const hem=[];for(let i=0;i<=14;i++)hem.push([268-i*38.3,(i%2?374:352)+Math.sin(t*1.8+i)*3]);
  talho(pl([[-62,184],[62,184],[152,198+br],[218,236+br],[250,300],...hem,[-250,300],[-218,236+br],[-152,198+br]]),VELUDO,{d:26,t:'veludo',rim:V,rw:3.2,lw:3});
  for(const s of[-1,1])for(let i=0;i<5;i++){const x0=68+i*31,x1=76+i*43+Math.sin(t*1.3+i)*3;cunha(mir([[x0,214+i*7],[x0+5,260],[x1+14,352],[x1-12,362],[x0-6,268]],s),'rgba(14,6,20,.62)');risco(mir([[x0-9,226+i*7],[x1-20,300],[x1-17,350]],s),'#7a4e80',2.6)}
  if(ph)for(const[a,c,d]of[[-206,300,34],[176,318,28],[-138,322,22]]){talho(pl([[a,c],[a+d*.4,c+d*.3],[a+d*.2,c+d*1.4],[a-d*.3,c+d*.6]]),['#05030a','#0c0810','#1c1220'],{d:4,lw:1.4})}
  if(ph){const br_=.6+.4*Math.sin(t*5),c_=ph>1?C.pink:'#d8a0d0';trinca([[[-190,246],[-168,268],[-182,292],[-158,322],[-170,348]],[[196,258],[178,286],[190,306]],...(ph>1?[[[120,230],[138,262],[118,296],[142,336]],[[-110,244],[-124,276],[-104,310]]]:[])],c_,2.2+ph,.7+br_*.3)}
  // o vão: onde devia haver alguém. Abre a cada fase até virar boca
  const w=20+ph*30+Math.sin(t*(1.6+ph))*(3+ph*3)+e.at*5+e.fala*3,vo=()=>P2([[0,214],[w*.7,262],[w+8,312],[w+4,366],[0,352],[-w-4,366],[-w-8,312],[-w*.7,262]]);
  cunha([[0,206],[w*.7+13,256],[w+23,312],[w+20,372],[0,360],[-w-20,372],[-w-23,312],[-w*.7-13,256]],INK);
  for(const s of[-1,1]){const faixa_=mir([[0,210],[w*.7+8,259],[w+17,312],[w+13,369],[w+4,366],[w+8,312],[w*.7,262],[0,214]],s);talho(pl(faixa_),OURO,{d:5,t:'ouro',lw:1.4});for(let i=0;i<4;i++){const q=mix2([s*(w*.7+4),260],[s*(w+9),352],i/3);bola(q[0],q[1],3,INK);bola(q[0],q[1],1.8,'#f3e3b0')}}
  ctx.fillStyle='#0c0809';vo();ctx.fill();ctx.save();vo();ctx.clip();dGlow(0,330,w*2+40,C.pink,.45+ph*.15);
  for(let i=0;i<3+ph*4;i++){const q=(t*.13+i*.37)%1,ex=Math.sin(i*2.7+t*.6)*w*.75,ey=362-q*130,o=Math.sin(t*2.3+i*1.9)>-.5?1:.15,a=Math.sin(q*Math.PI);ctx.globalAlpha=a;ctx.fillStyle=i%3?C.orange:BONE;ctx.beginPath();ctx.ellipse(ex,ey,7,4*o,0,0,TAU);ctx.fill();ctx.fillStyle=INK;ctx.fillRect(ex-1.2,ey-4,2.4,8)}ctx.globalAlpha=1;
  if(ph)for(const s of[-1,1])for(let i=0;i<5;i++){const yy=250+i*23,ww=lerp(w*.55,w+6,Math.min(1,i/2.6));ctx.fillStyle='#d9c9a4';P2([[s*(ww+4),yy-9],[s*(ww-10-ph*7),yy+2],[s*(ww+4),yy+11]]);ctx.fill()}ctx.restore();
  vo();ctx.strokeStyle=C.yellow;ctx.lineWidth=2.6;ctx.stroke();});
  // mangas e mãos
  for(const s of[-1,1]){const hx=s*(286+Math.sin(t+s)*7+e.prep*12),h=242+Math.sin(t*1.5+s)*12-ph*6-e.prep*44+e.st*26+e.cai*76;reiHand(hx,h+16,s,t,ph,V,e);viva('rbraco'+s,ph,1,s>0?130:-370,110,240,310,()=>{
    talho(pl([[s*148,204+br],[s*216,194+br],[hx-s*2,h-42],[hx+s*46,h+4],[hx+s*22,h+15],[hx,h+8],[hx-s*20,h+19],[hx-s*44,h+8],[s*204,288]]),VELUDO,{d:16,t:'veludo',rim:V,rw:3});
    cunha([[s*194,212],[hx-s*8,h-20],[hx-s*4,h+2]],'rgba(14,6,20,.55)')});
    ctx.save();ctx.translate(hx,h);carve('rpunho'+s+V,-52,-26,104,42,()=>{talho(pl([[s*40,-12],[s*14,-15],[-s*14,-13],[-s*40,-10],[-s*36,2],[-s*24,-2],[-s*12,4],[0,-1],[s*13,4],[s*26,-2],[s*38,1]]),ARM,{d:5,t:'palha',lw:1.6,rim:V});for(const q of[-22,0,22])cunha([[q-2.4,-10],[q+2.4,-10],[q,-1]],INK)});ctx.restore()}
  // gola de arminho
  ctx.save();ctx.translate(0,br-e.prep*5+e.cai*8);carve('gola'+V,-200,160,400,120,()=>{const sc=[];for(let i=0;i<=32;i++){const k=i/16-1;sc.push([-k*178,252-Math.pow(Math.abs(k),1.6)*24+(i%2?11:-3)])}
    talho(pl([[-74,174],[74,174],[142,188],[186,216],...sc,[-186,216],[-142,188]]),ARM,{d:18,t:'palha',rim:V,rw:3,lw:2.6});
    for(let i=-15;i<=15;i++)risco([[i*11,194+Math.abs(i)*.6],[i*11.4,204+Math.abs(i)*.8]],'#a89c82',1.6);
    ctx.fillStyle=INK;for(const s of[-1,1])for(const[a,c]of[[78,206],[106,226],[124,204],[152,222],[58,232],[92,238],[38,206]]){cunha([[s*a-4.5,c-5],[s*a,c-7],[s*a+4.5,c-5],[s*a+1,c+12],[s*a-1,c+12]],INK);bola(s*a,c-9,2.2,INK)}});
  carve('colar'+ph,-140,175,280,110,()=>{
  // o colar de ofício, pesado
  if(!ph)for(const s of[-1,1])for(let i=0;i<8;i++){const k=i/7.4,X=s*lerp(118,10,k),Y=192+Math.sin(k*1.45)*48;talho(oval(X,Y,8,6,s*(.7-k*.7)),OURO,{d:3,lw:1.2});bola(X,Y,2,'#4f3814')}
  else for(let i=0;i<8;i++){const k=i/7.4,X=-lerp(118,10,k),Y=192+Math.sin(k*1.45)*48+(i>4?(i-4)*9:0);talho(oval(X,Y,8,6,-.7+k),OURO,{d:3,lw:1.2})}
  talho(pl([[0,224],[17,240],[0,264],[-17,240]]),OURO,{d:6,t:'ouro',rim:V});bola(0,241,7,INK);bola(0,241,5,ph>1?C.pink:'#7a4e86');bola(-2,239,1.6,'#fff');});
  ctx.restore();
  ctx.save();ctx.translate(Math.sin(t*40)*e.dor*4+e.lx*4,hy+br*.6+e.cai*34+e.st*8-e.dor*5);ctx.rotate(Math.sin(t*.7)*.03+e.lx*.02+e.st*.1+e.cai*.12);viva('rcabeca',ph,0,-140,-170,340,440,()=>reiHead(t,ph,V,e));ctx.restore();ctx.restore();
  if(b.bsodT>0){ctx.globalAlpha=Math.min(1,b.bsodT);TG('A MÁSCARA TRINCA',W/2,410,46,BONE,'center');ctx.globalAlpha=1}}
