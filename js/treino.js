'use strict';
/* GLITCH — treino: seu Nonato, o espantalho, ensina a lutar lutando. Aqui ninguém perde. */
const PALHA='#d9a84a',CHITA=['#a63c26','#3f7a70'];
const TT={on:false,txt:null,t:0,k:0,n:1,alvo:null,passo:0};
function nonHead(t,s=1){ctx.save();ctx.scale(s,s);
  for(let i=0;i<13;i++){const a=.35+i/12*(Math.PI-.7),l=40+(i*7%5)*6;ctx.strokeStyle=INK;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(Math.cos(a)*26,14+Math.sin(a)*14);ctx.lineTo(Math.cos(a+Math.sin(t*2+i)*.05)*l,16+Math.sin(a)*l);ctx.stroke();ctx.strokeStyle=i%2?PALHA:'#b8863a';ctx.lineWidth=3.6;ctx.stroke()}
  // panela virada na cabeça
  P2([[-46,20],[-42,-40],[-30,-52],[30,-52],[42,-40],[46,20]]);ctx.fillStyle='#4a5a58';ctx.fill();ctx.fillStyle=pat('#8fa8a0',-.5,9,2,34);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle='#8fa8a0';ctx.lineWidth=2;ctx.stroke();
  P2([[-54,12],[54,12],[54,24],[-54,24]]);ctx.fillStyle='#6f8781';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();P2([[44,-22],[78,-30],[80,-20],[45,-10]]);ctx.fillStyle='#4a5a58';ctx.fill();ctx.stroke();
  // rosto riscado a carvão
  for(const q of[-1,1]){dGlow(q*17,-14,20,C.yellow,.6);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(q*17,-14,9,0,TAU);ctx.fill();ctx.fillStyle=C.yellow;const b=(t%4)<.14?.4:3.6;ctx.beginPath();ctx.ellipse(q*17,-14,3.6,b,0,0,TAU);ctx.fill()}
  ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(-18,4);for(let i=1;i<=6;i++)ctx.lineTo(-18+i*6,4+(i%2?5:0));ctx.stroke();ctx.restore()}
function drawNon(b){const t=b.t,x=b.x,y=b.y,w=Math.sin(t*1.8)*.06;ctx.save();ctx.translate(x,y);
  ctx.fillStyle=INK;ctx.fillRect(-9,0,18,330);ctx.fillStyle='#6b4a2e';ctx.fillRect(-6,0,12,330);
  ctx.rotate(w);
  for(const q of[-1,1]){const a=Math.sin(t*3+q)*7-b.arm*46;P2([[q*30,4],[q*190,-4+a],[q*194,20+a],[q*30,48]]);ctx.fillStyle=CHITA[q>0?1:0];ctx.fill();ctx.fillStyle=pat(PAPER,q*.6,13,2.4,18);ctx.globalAlpha=.4;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle=PALHA;ctx.lineWidth=1.6;ctx.stroke();
    for(let i=0;i<7;i++){const u=(i-3)*.24;ctx.strokeStyle=i%2?PALHA:'#b8863a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(q*190,8+a);ctx.lineTo(q*(190+Math.cos(u)*44),8+a+Math.sin(u)*44);ctx.stroke()}}
  P2([[-52,-4],[52,-4],[66,128],[40,120],[22,138],[0,122],[-24,140],[-42,120],[-66,130]]);ctx.fillStyle='#6b3a26';ctx.fill();ctx.fillStyle=pat(PALHA,1.2,12,2,40);ctx.globalAlpha=.5;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle=PALHA;ctx.lineWidth=2;ctx.stroke();
  P2([[-30,84],[-4,80],[-2,104],[-28,108]]);ctx.fillStyle='#c08f36';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();
  // coração de lata: o ponto fraco
  const h=1+Math.max(0,Math.sin(t*4))*.08;ctx.save();ctx.translate(0,54);ctx.scale(h,h);dGlow(0,0,70,C.orange,.6);for(const[c,z]of[[INK,3.4],['#a63c26',2.8],[C.yellow,1.3]])heart(0,6,z,c);ctx.restore();
  ctx.save();ctx.translate(0,-38);ctx.rotate(-w*2);nonHead(t);ctx.restore();ctx.restore()}
function* n_palha(b){b.arm=1;for(let i=0;i<14;i++){sp(rnd(60,W-60),-16,Math.PI/2,rnd(120,160),{r:9,col:pick([PALHA,C.orange])});yield .26}yield .9}
function* n_leque(b){for(let k=0;k<3;k++){b.arm=1;A.warn&&A.warn();yield .5;const a=aim(b.x,b.y+60);for(let i=-3;i<=3;i++)sp(b.x,b.y+60,a+i*.2,185,{r:8,col:C.orange});yield .8}yield .5}
function* n_roda(b){for(let k=0;k<2;k++){b.arm=1;ring(b.x,b.y+54,16,140,k*.2,{r:8,col:PALHA});yield 1.1}yield .5}
function mkNon(){return{id:3,name:'SEU NONATO',sub:'O ESPANTALHO',col:PALHA,theme:3,music:'calm',max:330,hp:330,hpShow:0,x:480,y:190,t:0,phase:0,flash:0,arm:0,enter:0,piso:1,phaseAt:[],
  update(dt){this.x=480+Math.sin(this.t*.6)*(TT.passo>5?90:34);this.y=190+Math.sin(this.t*1.4)*5;this.arm=Math.max(0,this.arm-dt*1.5);if(this.hp<this.piso)this.hp=this.piso},
  weak(){return{x:this.x,y:this.y+54,r:38}},hitTest(x,y){if(dist(x,y,this.x,this.y+54)<38)return 2;return Math.abs(x-this.x)<74&&y>this.y-90&&y<this.y+130?1:0},
  onHit(z,d){if(z===2)TT.crit++;if(d>=10)TT.lan++},draw(){drawNon(this)},
  attacks:[[n_palha,n_leque,n_roda]],quips:['','' ],idle:['Xô! Ô, desculpe. É força do hábito.','Isso! Eu sou de palha, não dói.','Olha o corvo! Não, não era.'],retry:[''],intro:[],defeat:[]}}
MK[3]=mkNon;
function startTreino(){G.bi=3;G.scene='fight';resetFight();menu([]);boss.climax=true;boss.tough=99;TT.on=true;TT.txt=null;TT.alvo=null;TT.passo=0;F.state='dlg';Music.play('calm');const n=t=>({w:boss.name,c:PALHA,p:1.2,t});
  say([NAR('Fora dos muros de Lúmen há um trigal. No meio dele, *seu Nonato*, o espantalho, agita os braços há trezentos anos.'),n('Xô! Xô! Ô... desculpe. É força do hábito.'),n('Você é de fogo e eu sou de palha. Então vamos combinar: eu te ensino a lutar, *e você me erra um pouquinho*.')],()=>{F.state='enter';F.t=0})}
function passo(s,n=1){TT.txt=parseAcc(s);TT.ln=null;TT.t=0;TT.k=0;TT.n=n;TT.crit=0;TT.lan=0;TT.passo++;A.pick()}
function feito(){A.ready();ringFx(P.x,P.y,C.yellow,10,150,.5);spawnMotes(boss.x,boss.y+60,6);floatText(P.x,P.y-40,pick(['ISSO!','BONITO!','ACENDEU!']),C.yellow,24,1)}
/* cada lição termina quando o gesto é feito; se demorar demais, segue assim mesmo */
function* espera(f,lim=26){let t=0;while(t<lim&&!f()){t+=.05;yield .05}return t<lim}
function* aula(b){const m=TOUCH;
  passo(m?'Arraste o dedo. *Pegue os três vaga-lumes.*':'Você é a luzinha. *Pegue os três vaga-lumes.*',3);
  for(let i=0;i<3;i++){TT.alvo={x:[220,740,480][i],y:[420,380,520][i]};yield* espera(()=>dist(P.x,P.y,TT.alvo.x,TT.alvo.y)<30);A.mote(i);burst(TT.alvo.x,TT.alvo.y,C.yellow,12,200,.6,3);TT.k++}TT.alvo=null;feito();yield 1;
  passo('Agora *desvie da palha*. Só a chama do meio se machuca: o resto de você é claridade.',5);
  for(let i=0;i<5;i++){for(let j=0;j<4;j++){sp(clamp(P.x+rnd(-170,170),30,W-30),-16,Math.PI/2,rnd(130,165),{r:9,col:PALHA});yield .28}TT.k++}yield 1.4;feito();yield .8;
  passo(m?'Segure *FOGO* e fique embaixo do *coração de lata*. No ponto fraco, dói em dobro.':'Segure o botão *ESQUERDO* embaixo do *coração de lata*. No ponto fraco, dói em dobro.',14);
  yield* espera(()=>(TT.k=Math.min(14,TT.crit))>=14);feito();yield 1;
  passo(m?'Vem um leque. Toque em *ESCUDO* na hora do golpe: ele engole tudo.':'Vem um leque. Segure o botão *DIREITO* na hora do golpe: o escudo engole tudo.',3);
  for(let v=0;v<9&&TT.k<3;v++){b.arm=1;yield .6;const a=aim(b.x,b.y+60);for(let i=-2;i<=2;i++)sp(b.x,b.y+60,a+i*.09,230,{r:8,col:C.orange});let ok=false;for(let q=0;q<34;q++){if(P.bf>.6)ok=true;yield .05}if(ok)TT.k++}feito();yield 1;
  passo('Descanse os dedos até aparecer a ponta de fogo. *Depois atire:* sai uma lança.',2);
  yield* espera(()=>(TT.k=Math.min(2,TT.lan))>=2);feito();yield 1;
  passo(m?'Cada acerto junta luz no anel em volta de você. *Está cheio: toque em CLARÃO.*':'Cada acerto junta luz no anel em volta de você. *Está cheio: aperte E.*');P.bl=100;
  yield* espera(()=>{if(!(P.beam>0))P.bl=100;return P.beam>0});TT.k=1;yield 1.6;feito();P.bl=0;
  b.hp=Math.max(b.hp,b.max*.62);b.piso=0;passo('Agora valendo. *Faça o espantalho descansar.*',0);yield 1.4;threads.push({gen:director(b,.2),wait:0})}
function treinoFim(pula){TT.on=false;TT.alvo=null;boss.climax=true;clearAll(!pula);threads.length=0;bubbles.length=0;P.beam=0;Object.assign(G,{score:0,scoreBase:0,combo:0,comboT:0,hits:0,grazes:0,time:0,perf:0,gift:0});
  if(pula){D.on=false;menu([]);goStage('m0');return}
  boss.hp=0;F.state='treinado';F.t=0;G.slowmo=.6;G.flash=.5;G.flashCol=C.yellow;A.win();Music.sting('victory');chips(boss.x,boss.y+60,40,[PALHA,C.yellow,BONE],420);const n=t=>({w:boss.name,c:PALHA,p:1.2,t});
  say([n('Olha. Meus braços *pararam*.'),n('Então é isso que você faz, miúda. Você não vence a gente. Você deixa a gente *terminar o gesto*.'),n('Lúmen fica atrás do muro. Leve a sua luz perto das coisas: elas ainda lembram. E escute a cidade. Falta uma nota nela.'),NAR('O espantalho se senta no trigo, pela primeira vez. *Um corvo pousa no ombro dele.*')],()=>goStage('m0'))}
function drawTreino(){if(!TT.on||!TT.txt||F.state!=='play')return;TT.t+=1/60;if(!TT.ln)TT.ln=wrapChars(TT.txt,640,21);const a=seg(TT.t,0,.4),y=372;
  ctx.save();ctx.globalAlpha=.62*a;ctx.fillStyle='#0f0c0b';ctx.fillRect(130,y-30,700,TT.ln.length*30+(TT.n>1?46:24));ctx.restore();drawRuns(TT.ln,W/2,y,30,21,TT.t*50,BONE,C.yellow,'center');
  if(TT.n>1)for(let i=0;i<TT.n;i++){const x=W/2+(i-(TT.n-1)/2)*(TT.n>8?18:30),yy=y+TT.ln.length*30+2,on=i<TT.k;if(on)flame(x,yy+4,5,C.yellow,G.t+i);else{ctx.fillStyle='rgba(241,230,205,.35)';ctx.beginPath();ctx.arc(x,yy,3,0,TAU);ctx.fill()}}
  if(TT.alvo){const q=TT.alvo,x=q.x+Math.sin(G.t*3)*6,yy=q.y+Math.cos(G.t*2.3)*6;dGlow(x,yy,60,C.yellow,.8+.2*Math.sin(G.t*8));flame(x,yy,8,C.yellow,G.t)}
  if(!TOUCH)T('S pula o treino',W-24,H-12,14,BONE,'right',.5)}
