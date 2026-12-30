'use strict';
/* GLITCH — as aparições que revelam que isto é um jogo. Curtas, raras, sem susto e sem travar nada:
   só no mapa e nas falas/vitórias das lutas (nunca com ataque na tela), cada uma uma vez por partida e sempre na mesma ordem.
   Crescem com o avanço: primeiro uma palavra, depois alguém que olha, por fim alguém que fala com quem joga */

/* quanto da história já passou: 0 a 3 */
const apNivel=()=>Math.min(3,G.outcomes.filter(Boolean).length+(SAGA.finais.length?1:0)+(SAGA.saiu?1:0));
const apMarca=()=>SAGA.marca.mundo||(SAGA.marca.mundo={vistas:[],partidas:0});
/* pode aparecer agora? Nunca com golpe no ar, por cima de texto ou de botão */
function apSeguro(){
  if(G.paused||OV.kind||G.credOpen||TR.on&&G.t-TR.t0<TR.d)return false;
  if(G.scene==='mapa')return!MP.over&&!MP.ver&&!MP.foco&&MP.t>8&&MP.ler<0&&!MP.ent;
  if(G.scene==='fight')return(F.state==='dlg'||F.state==='win'&&!F.said)&&!UI.items.length&&!eb.length&&!lasers.length&&!haz.length&&!!boss&&!boss.gone&&boss.enter>=1;
  return false}

const apFala=(s,y,k,d,cor=BONE,tam=21)=>T(s,W*.36,y,tam,cor,'center',Math.min(1,k*d*5,(1-k)*d*4)*.9,500);
const apSino=(f,v=.035)=>A.tone(f,.5,'sine',v);
/* k vai de 0 a 1 enquanto dura; a = opacidade que sobe e desce macia */
const APS=[
  {id:'palavra',n:0,onde:'mapa',d:.45,pode:()=>PORTA[MP.z].y-MP.y<430,ini:x=>{x.p=PORTA[MP.z];x.era=x.p.n;x.p.n='O APARTAMENTO 6'},fim:x=>x.p.n=x.era},
  {id:'cursor',n:0,onde:'mapa',d:1.8,draw:k=>{const x=CFG.red?300:lerp(-20,520,Ez.io(k)),y=CFG.red?190:250-Math.sin(k*Math.PI)*120;ctx.save();ctx.globalAlpha=Math.min(1,k*5,(1-k)*5);ctx.translate(x,y);ctx.fillStyle='#fff';ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.beginPath();for(const[a,b]of[[0,0],[0,22],[5,17],[9,26],[14,24],[10,15],[17,15]])ctx.lineTo(a,b);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}},
  {id:'olhar',n:0,onde:'fight',d:1.3,draw:(k,a)=>apOlhos(k,a,1)},
  {id:'janela',n:1,onde:'mapa',d:1,draw:(k,a)=>{const x=22,y=96,w=230,h=150;ctx.save();ctx.globalAlpha=a*.75;ctx.strokeStyle='#c9d2cc';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);ctx.fillStyle='#3f5e8a';ctx.fillRect(x+3,y+3,w-6,20);ctx.fillStyle='#c9d2cc';for(let i=0;i<3;i++)ctx.fillRect(x+w-22-i*19,y+6,14,14);ctx.restore()}},
  {id:'tomada',n:1,onde:'mapa',d:1.6,draw:(k,a)=>{ctx.fillStyle=hexA('#c23a2c',a*(CFG.red||Math.floor(k*6)%2===0?1:.4));ctx.beginPath();ctx.arc(34,104,7,0,TAU);ctx.fill();T('TOMADA 7',50,105,20,BONE,'left',a*.9,900,FT)}},
  {id:'piano',n:1,onde:'mapa',d:2,ini:()=>apSino(392*Math.pow(2,4/12)),draw:(k,a)=>apPiano(230,118,a*.42,.75)},
  {id:'recomeco',n:0,onde:'mapa',d:1.7,pode:()=>apMarca().partidas>0||SAGA.finais.length>0,draw:k=>apFala(SAGA.finais.length?'Você já viu como acaba.':'Você de novo.',130,k,1.7)},
  {id:'saiu',n:1,onde:'mapa',d:1.8,pode:()=>SAGA.saiu>0,draw:k=>apFala('Você saiu. E voltou.',160,k,1.8)},
  {id:'relogio',n:2,onde:'mapa',d:.9,draw:(k,a)=>T('21:54',36,112,34,BONE,'left',a*.8,900,FT)},
  {id:'batidas',n:2,onde:'mapa',d:1.4,ini:x=>{for(let i=0;i<3;i++)A.ctx&&A.tone(92,.16,'sine',.09,A.ctx.currentTime+i*.34,.7)},draw:(k,a)=>{const s=tela([PORTA[MP.z].x,-90,PORTA[MP.z].y],mpCam()),x=clamp(s.x,120,600),y=clamp(s.y,120,330);ctx.save();ctx.strokeStyle=BONE;ctx.lineWidth=2.5;for(let i=0;i<3;i++){const q=k*4-i*.9;if(q<=0||q>=1)continue;ctx.globalAlpha=(1-q)*.7;ctx.beginPath();ctx.arc(x,y,CFG.red?30:14+q*46,0,TAU);ctx.stroke()}ctx.restore()}},
  {id:'olhar2',n:2,onde:'fight',d:1.8,draw:(k,a)=>{apOlhos(k,a,1.3);if(k>.4)T('...você.',clamp(boss.x,200,760),boss.y+46,19,BONE,'center',a*.85)}},
  {id:'arquivo',n:2,onde:'mapa',d:1.2,draw:(k,a)=>{const w=CFG.red?190:Ez.out(Math.min(1,k*1.8))*190;ctx.save();ctx.globalAlpha=a*.8;ctx.fillStyle='rgba(95,138,200,.22)';ctx.strokeStyle='#8fb4e0';ctx.lineWidth=1.5;ctx.fillRect(60,200,w,w*.55);ctx.strokeRect(60,200,w,w*.55);ctx.restore()}},
  {id:'rei',n:3,onde:'mapa',d:2,draw:k=>apFala(SAGA.finais.length?'Você já esteve aqui. Desta vez, escute.':'Você já esteve aqui.',150,k,2,C.yellow,24)},
  {id:'ultima',n:3,onde:'mapa',d:2,draw:(k,a)=>{apPiano(560,118,a*.4,.75);apFala('Falta uma nota. Falta você.',205,k,2)}}];

/* onde ficam os olhos de cada um, a partir de boss.x/y: altura, afastamento e tamanho (Ozminda é um olho só) */
const AP_OLHOS=[[-65,[-34,34],.62],[0,[0],1.7],[-12,[-32,32],.62],[-54,[-19,19],.55]];
function apOlhos(k,a,s){const[dy,qs,t]=AP_OLHOS[boss.id]||AP_OLHOS[0],abre=Math.min(1,k*5,(1-k)*5),lx=CFG.red?1:Math.sin(Math.min(1,k*2.5)*Math.PI/2);ctx.save();ctx.globalAlpha=a;ctx.translate(boss.x,boss.y+dy);ctx.scale(t*s,t*s);
  for(const q of qs.map(v=>v/t)){ctx.fillStyle=BONE;ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(q,0,16,12*abre+1,0,0,TAU);ctx.stroke();ctx.fill();
    /* a pupila sai do lado e vem parar no meio: está olhando para você */
    ctx.fillStyle=INK;ctx.beginPath();ctx.arc(q+(1-lx)*9,0,6*abre+.5,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(q+(1-lx)*9+2,-2,1.8*abre,0,TAU);ctx.fill()}ctx.restore()}
/* uma mulher sentada ao piano, só o contorno, lá no fundo */
function apPiano(x,y,a,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);dGlow(0,-20,90,'#8fc4b2',a*.3);ctx.globalAlpha=a;ctx.fillStyle='#030202';ctx.strokeStyle='#9fc0b6';ctx.lineWidth=1.6;ctx.lineJoin='round';const p=q=>{ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.stroke();ctx.fill()};
  p([[6,-50],[62,-50],[66,-42],[66,8],[58,8],[58,-20],[14,-20],[14,8],[6,8]]);p([[-40,-6],[-16,-6],[-14,8],[-19,8],[-20,0],[-36,0],[-37,8],[-42,8]]);p([[-36,-6],[-32,-42],[-22,-46],[-14,-34],[6,-30],[5,-25],[-17,-27],[-18,-6]]);
  ctx.beginPath();ctx.arc(-25,-56,9,0,TAU);ctx.stroke();ctx.fill();ctx.beginPath();ctx.arc(-34,-58,5,0,TAU);ctx.stroke();ctx.fill();ctx.restore()}

const AP={esp:20,at:null,t:0,x:{},cena:''};
const apFim=()=>{if(AP.at&&AP.at.fim)AP.at.fim(AP.x);AP.at=null;AP.t=0};
function apPasso(dt){
  if(AP.at){AP.t+=dt;if(AP.t>=AP.at.d||G.scene!==AP.cena||!apSeguro())apFim();return}
  if(!apSeguro())return;
  AP.esp-=dt;if(AP.esp>0)return;
  const m=apMarca(),n=apNivel(),q=APS.find(a=>a.n<=n&&a.onde===G.scene&&!m.vistas.includes(a.id)&&(!a.pode||a.pode()));
  if(!q){AP.esp=3;return}
  m.vistas.push(q.id);saveSaga();AP.at=q;AP.t=0;AP.x={};AP.cena=G.scene;AP.esp=[55,45,35,28][n];if(q.ini)q.ini(AP.x)}
ouvir('quadro',apPasso);
ouvir('porcima',()=>{const q=AP.at;if(!q||!q.draw||!apSeguro())return;const k=clamp(AP.t/q.d,0,1);ctx.save();q.draw(k,Math.min(1,k*4,(1-k)*4));ctx.restore()});
ouvir('zerou',()=>{apFim();const m=apMarca();if(m.vistas.length)m.partidas++;m.vistas=[];AP.esp=20;saveSaga()});
ouvir('titulo',apFim);
