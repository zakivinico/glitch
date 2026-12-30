'use strict';
/* GLITCH — menus, teste de alma, habilidades, lore com escolhas, morte, finais */
const BN=['BRAGAMONTE','OZMINDA','ERMENGAR'];

/* ---------- menus clicáveis (a partícula é o cursor) ---------- */
const UI={items:[],hover:-1,t:0},OV={items:[],hover:-1,t:0,kind:''};
function menu(items){UI.items=items||[];UI.hover=-1;UI.t=0}
/* no celular, cada item ganha pelo menos 44 px de dedo; a coluna se abre em volta do mesmo centro */
function cabe(it){const h=MINF*44/12;if(it.cabe===h)return;it.cabe=h;
  for(const m of it){if(m.y0==null){m.y0=m.y;m.h0=m.h}m.y=m.y0;m.h=m.h0}
  if(!h||!it.length)return;
  const col=it.every((m,i)=>!i||m.y>it[i-1].y),c=it.map(m=>m.y+m.h/2),n=c.slice();for(const m of it)m.h=Math.max(m.h,h);
  if(col)for(let i=1;i<n.length;i++)n[i]=n[i-1]+Math.max(c[i]-c[i-1],(it[i].h+it[i-1].h)/2+2);
  let d=n.reduce((s,v,i)=>s+v-c[i],0)/n.length;const lo=n[0]-it[0].h/2-d,hi=n[n.length-1]+it[it.length-1].h/2-d;d+=lo<4?lo-4:hi>H-4?hi-H+4:0;
  it.forEach((m,i)=>m.y=n[i]-d-m.h/2)}
function updateMenu(dt,UI_=UI){
  if(!UI_.items.length)return;cabe(UI_.items);UI_.t+=dt;UI_.hover=-1;
  const was=UI_.was;UI_.items.forEach((m,i)=>{if(!m.locked&&In.mx>=m.x&&In.mx<=m.x+m.w&&In.my>=m.y&&In.my<=m.y+m.h)UI_.hover=i});
  if(UI_.hover!==was&&UI_.hover>=0&&UI_.t>.05)A.tick();UI_.was=UI_.hover;UI_.items.forEach((m,i)=>m.hq=lerp(m.hq||0,i===UI_.hover?1:0,1-Math.exp(-15*dt)));
  let sel=-1;
  if(UI_.t>.2){if(In.click&&UI_.hover>=0)sel=UI_.hover;if(In.num&&In.num<=UI_.items.length&&!UI_.items[In.num-1].locked)sel=In.num-1;
    if(In.key&&G.scene==='title'&&UI_===UI)sel=UI_.hover>=0?UI_.hover:0}
  if(sel>=0){const m=UI_.items[sel];A.pick();if(UI_===UI)ringFx(m.x+m.w/2,m.y+m.h/2,m.col||C.cyan,10,80,.35);const cb=m.cb;if(!m.stay)UI_.items=[];if(cb)cb(m)}
}
/* itens são palavras no escuro; sob o cursor, uma tira de papel corre por baixo e a palavra vira tinta */
function drawMenu(UI_=UI){
  if(UI_===UI&&(OV.kind||G.credOpen))return; // nada do menu de baixo aparece atrás do que está por cima
  cabe(UI_.items);
  UI_.items.forEach((m,i)=>{
    const hv=i===UI_.hover,q=clamp((UI_.t-i*.07)/.42,0,1);if(q<=0)return;const e=Ez.out(q);
    if(m.draw){ctx.save();if(!m.still)ctx.translate(0,(1-Ez.back(q))*(m.h>200?H-m.y:26));m.draw(m,hv,i);ctx.restore();return}
    const h=m.hq||0,mid=!m.left&&m.w<=440,col=m.locked?(MINF?'#b8ab97':'#8b7d6c'):BONE,cy=m.y+m.h/2,fs=m.fs||20,x=mid?m.x+m.w/2:m.x+30,al=mid?'center':'left';
    const words=(c,sc,a)=>{if(m.sub){T(m.label,x,cy-(MINF?12:9),fs,c,al,a,700,m.serif?FB:FT);T(m.sub,x,cy+(MINF?16:14),14,sc,al,a*.95,500)}else T(m.label,x,cy+1,fs,c,al,a,m.serif?600:700,m.serif?FB:FT)};
    ctx.save();ctx.translate((1-e)*(mid?0:-46)+(mid?0:Math.sin(VT*1.1+i)*1.6),(1-e)*(mid?16:0)+Math.sin(VT*1.7+i*1.1)*1.7*(1-h));
    if(h<.98){ctx.save();ctx.translate(1.4,1.6);words(INK,INK,e*.8);ctx.restore();words(col,m.locked?(MINF?'#a99d8b':'#7d7061'):'#cdbfa6',e)}
    if(!mid){ctx.globalAlpha=.22*e;ctx.fillStyle=BONE;ctx.fillRect(m.x,m.y+m.h+3,m.w*e,1.2);ctx.globalAlpha=1}
    if(h>.01){const w=(m.w+24)*Ez.out(h);ctx.beginPath();if(mid)ctx.rect(m.x+m.w/2-w/2,m.y-12,w,m.h+28);else ctx.rect(m.x-12,m.y-12,w,m.h+28);ctx.clip();
      ctx.translate(h*3,-h*2);paper(m.x,m.y,m.w,m.h,BONE,m.col||C.cyan,6,i+2);words(INK,'#5a4a3e',1)}
    ctx.restore()})
}

/* ---------- teste de alma ---------- */
const QUIZ=[
  {q:'O portão de uma aldeia está fechado. Lá dentro, alguém pede socorro.',o:[{t:'Arrombo.',c:'chama'},{t:'Falo com quem pede, até a voz se acalmar.',c:'veu',k:1},{t:'Dou a volta no muro. Sempre há outra entrada.',c:'eco'}]},
  {q:'Um ladrão ferido se esconde na sua casa. Os guardas batem à porta.',o:[{t:'Entrego o homem.',c:'chama',k:-1},{t:'Digo que estou sozinha.',c:'veu',k:1},{t:'Demoro a abrir e deixo a janela destrancada.',c:'eco'}]},
  {q:'Resta um fósforo, e a noite é longa.',o:[{t:'Acendo agora e procuro lenha.',c:'chama'},{t:'Guardo para quem precisar mais do que eu.',c:'veu',k:1},{t:'Espero os olhos se acostumarem.',c:'eco'}]},
  {q:'Alguém prometeu voltar e não voltou. Anos depois, bate à sua porta.',o:[{t:'Cobro cada ano.',c:'chama',k:-1},{t:'Abro. A conversa fica para depois.',c:'veu',k:1},{t:'Pergunto o que aconteceu, e escuto até o fim.',c:'eco'}]},
  {q:'Por último: quanto esta noite pode cobrar de você?',o:[{t:'Pouco. Vim pela história.',d:'suave'},{t:'O preço justo.',d:'normal'},{t:'Tudo. Não facilite.',d:'cruel'}]}
];
const SOULS={
  chama:{n:'TIÇÃO',col:C.orange,d:'Você age primeiro e responde por isso depois.',fx:['Fagulhas causam 25% mais dano.','O escudo gasta 12% de alma por segundo.']},
  veu:{n:'QUEBRA-VENTO',col:C.cyan,d:'Você se põe entre o golpe e os outros, mesmo quando ninguém pediu.',fx:['Escudo 25% maior e mais barato (7% por segundo).','Fagulhas causam 10% menos dano.']},
  eco:{n:'RESCALDO',col:C.green,d:'Você espera, observa e continua acesa quando os outros já se apagaram.',fx:['A alma recarrega 40% mais rápido.','Roçar o perigo rende o dobro de alma.']}};
const DIFFS={suave:{n:'NOITE MANSA',fx:'5 máscaras · projéteis 12% mais lentos · chefes com 15% menos vida'},normal:{n:'NOITE COMUM',fx:'3 máscaras · ritmo padrão'},cruel:{n:'NOITE BRAVA',fx:'3 máscaras · projéteis 12% mais rápidos · chefes com 15% mais vida'}};
let TS={i:0,sc:{},karma:0,first:null,diff:'normal',phase:'q',t:0};
function startTest(){G.scene='test';TS={i:0,sc:{chama:0,veu:0,eco:0},karma:0,first:null,diff:'normal',phase:'q',t:0};Music.play('title');showQ()}
function showQ(){
  const q=QUIZ[TS.i];
  menu(q.o.map((o,j)=>({x:140,y:250+j*78,w:680,h:60,label:o.t,serif:true,fs:21,col:[C.orange,C.cyan,C.green][j],cb:()=>answer(o)})));
}
function answer(o){
  if(o.c){TS.sc[o.c]++;TS.karma+=o.k||0;if(TS.first==null)TS.first=o.c}
  if(o.d)TS.diff=o.d;
  TS.i++;if(TS.i>=QUIZ.length)finishTest();else showQ();
}
function finishTest(){
  const s=TS.sc;let best=['chama','veu','eco'].reduce((a,b)=>s[b]>s[a]?b:a,'chama');
  const mx=Math.max(s.chama,s.veu,s.eco),ties=['chama','veu','eco'].filter(k=>s[k]===mx);
  best=ties.includes(TS.first)?TS.first:ties[0];
  G.soul={type:best,diff:TS.diff};G.karma=TS.karma;setDiff();
  TS.phase='res';TS.t=0;A.win();G.flash=.5;
  menu([{x:W/2-190,y:520,w:380,h:50,label:'SOU EU',col:SOULS[best].col,cb:beginTutorial},{x:W/2-190,y:578,w:380,h:40,label:'RESPONDER DE NOVO',col:'#5f8a9c',fs:16,cb:startTest}]);
}
function drawTest(){
  drawBg('rain');
  if(TS.phase==='q'){
    for(let i=0;i<QUIZ.length;i++){const x=W/2+(i-2)*34;if(i<=TS.i)flame(x,62,i===TS.i?8:5.5,i<TS.i?C.orange:C.yellow,G.t+i);else{ctx.fillStyle='rgba(241,230,205,.25)';ctx.beginPath();ctx.arc(x,64,2.5,0,TAU);ctx.fill()}if(i===TS.i)dGlow(x,58,54,C.yellow,.5)}
    const ch=parseAcc(QUIZ[TS.i].q),ln=wrapChars(ch,760,25);drawRuns(ln,W/2,140,36,25,UI.t*70,'#e5dec9',C.cyan,'center');
  }else{
    const so=SOULS[G.soul.type],t=TS.t;
    ctx.globalCompositeOperation='source-over';dGlow(W/2,150,150+Math.sin(t*3)*8,so.col,.5);dGlow(W/2,150,60,'#f1e6cd',.7);ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=so.col;ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.globalAlpha=.8-i*.2;ctx.beginPath();ctx.arc(W/2,150,40+i*18+Math.sin(t*2+i)*3,t+i,t+i+TAU*.7);ctx.stroke()}ctx.globalAlpha=1;
    titleIn(so.n,W/2,270,38,so.col,t-.15);
    const ln=wrapChars(parseAcc(so.d),640,19);drawRuns(ln,W/2,312,28,19,999,'#dad8c5',so.col,'center');
    so.fx.forEach((f,i)=>T('+  '+f,W/2,370+i*26,16,'#f1e6cd','center'));
    T(DIFFS[G.soul.diff].n+'  —  '+DIFFS[G.soul.diff].fx,W/2,440,15,C.yellow,'center');
  }
  drawMenu();drawFx();drawPlayer();
}

/* ---------- habilidades ---------- */
const SK={
  dupla:{n:'Irmã de Faísca',f:'Onde vai uma, vai a outra.',d:'Dispara duas fagulhas lado a lado. Atirar gasta 25% mais alma.',col:C.cyan,ic:'twin',apply(s){s.twin=true;s.costS*=1.25}},
  afia:{n:'Pedra de Amolar',f:'Bragamonte afiava o prego toda noite.',d:'Fagulhas causam 35% mais dano.',col:C.orange,ic:'blade',apply(s){s.dmg*=1.35}},
  frugal:{n:'Pavio Poupado',f:'Inverno se atravessa com pouco.',d:'Atirar e erguer o escudo gastam 30% menos alma.',col:C.green,ic:'coin',apply(s){s.costS*=.7;s.costB*=.7}},
  pulso:{n:'Basta',f:'Dito uma vez, sem levantar a voz.',d:'Custa 30 de alma. Apaga todos os projéteis da tela. Recarga: 5 s.',col:'#f1e6cd',ic:'pulse',act:true,cost:30,cdt:5},
  devora:{n:'Fome de Ferro',f:'O que vem contra você também alimenta.',d:'Cada projétil engolido pelo escudo devolve 0,8 de alma.',col:C.pink,ic:'absorb',apply(s){s.devour=.8}},
  reflexo:{n:'Troco',f:'Ozminda nunca ficou devendo.',d:'Cada projétil engolido volta como fagulha teleguiada (2 de dano).',col:C.violet,ic:'mirror',apply(s){s.reflect=true}},
  tempo:{n:'Hora Morta',f:'Aquela em que ninguém passa na rua.',d:'Custa 30 de alma. Desacelera todo o perigo por 3 s. Recarga: 8 s.',col:C.violet,ic:'clock',act:true,cost:30,cdt:8},
  coracao:{n:'Fole',f:'Um sopro, e a brasa responde.',d:'A alma recarrega 50% mais rápido e começa após 0,3 s de descanso.',col:C.red,ic:'heart',apply(s){s.regen*=1.5;s.regenDelay=.3}},
  casca:{n:'Rosto de Sobra',f:'Era de alguém. Não perguntaram de quem.',d:'Ganha +1 máscara máxima.',col:'#ecdfca',ic:'mask',apply(s){s.masks+=1}},
  amplo:{n:'Capote',f:'Largo o bastante para mais um.',d:'O escudo de alma fica 30% maior.',col:C.cyan,ic:'veil',apply(s){s.barR*=1.3}},
  salto:{n:'Vão da Porta',f:'Nem dentro, nem fora. Ninguém acerta.',d:'Custa 20 de alma. 1 segundo de invulnerabilidade. Recarga: 4 s.',col:C.yellow,ic:'dash',act:true,cost:20,cdt:4}
};
for(const k in SK)SK[k].id=k;
const SKPOOL=[['dupla','afia','frugal','pulso'],['devora','reflexo','tempo','coracao'],['casca','amplo','salto','afia']];
function calcStats(){
  const s={dmg:1,rate:16,costS:10,costB:10,barR:BR,regen:7,regenDelay:.5,graze:1.2,masks:3,bossHp:1,twin:false,devour:0,reflect:false};
  const t=G.soul.type;
  if(t==='chama'){s.dmg*=1.25;s.costB=12}
  if(t==='veu'){s.barR*=1.25;s.costB=7;s.dmg*=.9}
  if(t==='eco'){s.regen*=1.4;s.graze*=2}
  const d=G.soul.diff;if(d==='suave'){s.masks=5;s.bossHp=.85}if(d==='cruel')s.bossHp=1.15;
  for(const id of G.skills){const k=SK[id];if(k&&k.apply)k.apply(s)}
  s.masks+=G.extraMasks||0;return s;
}
function skillIcon(sk,x,y,a=1){
  ctx.save();ctx.translate(x,y);ctx.globalAlpha=a;ctx.strokeStyle=sk.col;ctx.fillStyle=sk.col;ctx.lineWidth=2.2;ctx.lineCap='round';
  switch(sk.ic){
    case 'twin':for(const q of[-6,6]){ctx.beginPath();ctx.moveTo(q,10);ctx.lineTo(q,-10);ctx.stroke()}break;
    case 'blade':ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(6,6);ctx.lineTo(0,12);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();break;
    case 'coin':ctx.beginPath();ctx.arc(0,0,10,0,TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(4,0);ctx.stroke();break;
    case 'pulse':for(let i=1;i<=3;i++){ctx.globalAlpha=a*(1-i*.22);ctx.beginPath();ctx.arc(0,0,i*5,0,TAU);ctx.stroke()}break;
    case 'absorb':ctx.beginPath();ctx.arc(0,0,11,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(0,0,3,0,TAU);ctx.fill();break;
    case 'mirror':ctx.beginPath();ctx.arc(0,0,11,Math.PI*1.1,Math.PI*1.9);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(0,10);ctx.lineTo(-4,6);ctx.moveTo(0,10);ctx.lineTo(4,6);ctx.stroke();break;
    case 'clock':ctx.beginPath();ctx.arc(0,0,11,0,TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(0,0);ctx.lineTo(6,3);ctx.stroke();break;
    case 'heart':ctx.beginPath();ctx.moveTo(0,10);ctx.bezierCurveTo(-16,-2,-8,-14,0,-6);ctx.bezierCurveTo(8,-14,16,-2,0,10);ctx.fill();break;
    case 'mask':ctx.scale(.8,.8);maskPath();ctx.fillStyle=sk.col;ctx.fill();break;
    case 'veil':ctx.beginPath();for(let i=0;i<=6;i++){const q=i/6*TAU;ctx.lineTo(Math.cos(q)*12,Math.sin(q)*12)}ctx.stroke();break;
    case 'dash':ctx.beginPath();ctx.moveTo(-12,6);ctx.lineTo(0,-8);ctx.lineTo(12,6);ctx.moveTo(-8,12);ctx.lineTo(0,0);ctx.lineTo(8,12);ctx.stroke();break;
  }
  ctx.restore();
}
function offerSkills(i,cb){
  G.scene='skill';G.skillT=0;menu([]);G.skillBoss=i;G.skillCb=cb;Music.play('calm');
  const pool=SKPOOL[i].filter(id=>!G.skills.includes(id)),offer=shuffle(pool.slice()).slice(0,3);
  if(!offer.length){cb();return}
  const w=MINF?300:270,gap=MINF?12:24,x0=(W-(offer.length*w+(offer.length-1)*gap))/2;
  menu(offer.map((id,j)=>({x:x0+j*(w+gap),y:MINF?136:186,w,h:MINF?440:320,col:SK[id].col,id,draw:drawSkillCard,cb:()=>{
    const k=SK[id];G.skills.push(id);if(k.act)G.active=id;S=calcStats();P.hp=S.masks;A.win();G.flash=.5;burst(x0+j*(w+gap)+w/2,330,k.col,50,420,1,4);G.skillCb();}})));
}
function drawSkillCard(m,hv,i){
  const k=SK[m.id],col=k.col;const hq=m.hq||0;ctx.save();ctx.translate(m.x+m.w/2,m.y+m.h/2-hq*12+Math.sin(VT*1.4+i*1.2)*5);ctx.rotate((i-1)*.012*(1-hq)+Math.sin(G.t*1.3+i)*.006);ctx.scale(1+hq*.03,1+hq*.03);ctx.translate(-m.x-m.w/2,-m.y-m.h/2);paper(m.x,m.y,m.w,m.h,hv?BONE:PAPER,hv?col:INK,hv?12:6,i+4);
  ctx.save();ctx.translate(m.x+m.w/2,m.y+90);ctx.fillStyle=INK;ctx.beginPath();for(let q=0;q<=30;q++){const a=q/30*TAU,r=46+((q*13)%5);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.fill();ctx.scale(2.3,2.3);ctx.rotate(Math.sin(G.t*2+i)*.05);skillIcon(k,0,0,1);ctx.restore();
  if(k.act)T(actives().length?(TOUCH?'DOM  ·  TROCAR':'ESPAÇO  ·  Q TROCA'):TOUCH?'DOM':'ESPAÇO',m.x+m.w/2,m.y+24,13,'#a5301f','center',1,700,FT);
  T(k.n,m.x+m.w/2,m.y+158,23,INK,'center',1,800,FT);
  const ln=wrapChars(parseAcc(k.d),m.w-(MINF?20:36),14);drawRuns(ln,m.x+m.w/2,m.y+190,20,14,999,'#3a2e27','#a5301f','center');
  const vf=wrapChars(parseAcc(k.f),m.w-36,13);drawRuns(vf,m.x+m.w/2,m.y+m.h-(MINF?78:62)+(1-(TOUCH?1:hq))*14,18,13,999,'#8a3424',INK,'center',TOUCH?1:hq);ctx.globalAlpha=1;
  ctx.restore();
}
function useActive(){
  const k=G.active&&SK[G.active];if(!k||P.dead)return;
  if(cdOf(k.id)>0||P.en<k.cost){A.lock();return}
  P.en-=k.cost;P.cds[k.id]=k.cdt;
  if(k.id==='pulso'){for(const b of eb)burst(b.x,b.y,b.col,2,100,.4,2);eb.length=0;ringFx(P.x,P.y,'#f1e6cd',20,520,.6);G.flash=.4;G.flashCol='#f1e6cd';G.shake=10;A.boom()}
  else if(k.id==='tempo'){G.slow=3;ringFx(P.x,P.y,C.violet,20,420,.6);G.flash=.18;G.flashCol='#a984a6';A.phase()}
  else if(k.id==='salto'){P.inv=Math.max(P.inv,1);burst(P.x,P.y,C.yellow,24,320,.5,3);ringFx(P.x,P.y,C.yellow,10,120,.4);A.pick()}
}

/* ---------- lore com escolhas ---------- */
const LORE=[
  {soulAt:5,
   soul:{chama:'Você vem disposta a queimar a madeira. Muita gente quis. Do lado de fora.',veu:'Você protege essa chama com a mão. Eu fazia isso com a lamparina do meu irmão.',eco:'Você anda devagar. Quem anda devagar escuta. Então deve estar ouvindo as batidas.'},
   choice:[{t:'"Você cumpriu uma ordem. Agora pode parar."',k:1,r:'Foi o que eu disse a mim mesmo. Não ajudou.'},{t:'"Eu só preciso passar."',k:0,r:'Eles também só precisavam passar.'},{t:'"Você deixou todos morrerem. Saia da frente."',k:-1,r:'Deixei. Venha me tirar.'}],
   climax:{line:'Um deles era Tolmério. *Meu irmão.* Ele não bateu. Só ficou tocando.',opts:[{id:'mercy',t:'ABRIR o portão e segurá-lo aberto para ele',k:2},{id:'devour',t:'ARRANCAR a lâmpada do peito dele',k:-2},{id:'fight',t:'TERMINAR a luta',k:0}]},
   mercy:[{t:'Está ventando do outro lado. Eu tinha esquecido que havia outro lado.'},{t:'Vou procurar os nomes. Alguém deve ter enterrado essa gente.'},{n:1,t:'Ele deixa o prego no chão e sai devagar. Você libertou o *SELO DO PORTÃO*.'}],
   devour:[{t:'Leve. Ela só servia para eu enxergar o que fiz.'},{n:1,t:'A armadura fica de pé, vazia. Você tomou o *SELO DO PORTÃO*.'}],
   hints:['Antes do prego vem um risco no chão. Saia do risco, depois atire.','A mão de ferro avisa a coluna onde vai cair. Dê um passo para o lado.','A lâmpada no peito é onde dói em dobro.','Erga o escudo no instante do impacto. A pancada volta para quem mandou.']},
  {soulAt:5,
   soul:{chama:'Você queima depressa. Eu também tinha pressa, nessa idade.',veu:'Você se cobre para falar comigo. É educação ou é medo?',eco:'Você esperou eu terminar a frase. Quase ninguém espera.'},
   choice:[{t:'"Diga o que quer que eu descreva. Eu enxergo por você."',k:1,r:'O teto. Ninguém nunca me contou como ficou o teto.'},{t:'"Valeu a pena?"',k:0,r:'Pergunta de gente jovem. Pergunte se eu faria de novo.'},{t:'"Você se cegou por nada."',k:-1,r:'Talvez. Mas foi por minha conta. E você, obedece a quem?'}],
   climax:{line:'A lanterna está se apagando. *Não sei quem eu sou* sem ela.',opts:[{id:'mercy',t:'COBRIR a lanterna e ficar com ela no escuro',k:2},{id:'devour',t:'BEBER a luz da lanterna',k:-2},{id:'fight',t:'TERMINAR a luta',k:0}]},
   mercy:[{t:'Não solte ainda. Estou me acostumando.'},{t:'O salão é maior do que eu lembrava. Escute como a voz demora a voltar.'},{n:1,t:'Ela dobra as asas e adormece. Você libertou o *SELO DO VIDRO*.'}],
   devour:[{t:'Fique com ela, então. Vai notar que ela não esquenta ninguém.'},{n:1,t:'O salão se apaga atrás de você. Você tomou o *SELO DO VIDRO*.'}],
   hints:['Entre um raio e outro sobra um corredor. Espere nele.','Os raios que giram têm três braços. Ande em círculo, junto com o vão.','O centro do olho é onde dói em dobro.','Descanse os dedos quando ela mudar de ataque. A alma volta depressa.']},
  {soulAt:6,
   soul:{chama:'Você quer resolver isto depressa. Eu também quis.',veu:'Você se protege bem. Eu me protegi tanto que não sobrou ninguém aqui dentro.',eco:'Você escuta antes de agir. Se eu tivesse escutado, ouviria os passos dela lá em cima.'},
   choice:[{t:'"Ela esperou por você."',k:1,r:'Eu sei. Era isso que eu não queria ouvir de ninguém.'},{t:'"Com quem eu estou falando agora?"',k:0,r:'Comigo. Aproveite. Não dura muito.'},{t:'"Você não merece esse trono."',k:-1,r:'Ninguém merece. Por isso ele está sempre ocupado.'}],
   climax:{line:'Ainda consigo prendê-la por um instante. *Decida depressa.*',opts:[{id:'mercy',t:'SEGURAR a Teima junto com ele',k:2},{id:'devour',t:'TOMAR a coroa enquanto ele a contém',k:-2},{id:'fight',t:'TERMINAR a luta',k:0}]},
   mercy:[{t:'Você também está segurando. Por que alguém faria isso?'},{t:'Eu nunca pedi ajuda. Achei que rei não podia.'},{n:1,t:'Ele solta o ar devagar e fecha os olhos. Você libertou o *SELO DO TRONO*.'}],
   devour:[{t:'Você ainda pode largar. Eu também podia.'},{n:1,t:'A coroa fecha na sua medida. Você tomou o *SELO DO TRONO*.'}],
   hints:['Quebre as máscaras que caem: elas soltam centelhas e abrem o caminho dos tiros.','Das colunas de lanças, duas ficam mansas. Vá para o tracejado claro.','Os anéis voltam. Fique perto do meio quando eles mudarem de cor.','A esfera com dentes atravessa o escudo. Mantenha distância até ela estourar.']}
];
const POST={0:{kill:'Dentro da armadura só há uma lâmpada acesa e *quarenta e dois riscos*, feitos com a unha.',mercy:'Bragamonte atravessa o portão sem olhar para trás. No trigal, ele se abaixa e começa a procurar.',devour:'A lâmpada passa para o seu peito. Agora você também ouve *alguém batendo*, bem baixo.'},
  1:{kill:'Ozminda não se protege. Só vira o rosto para onde antes estava a luz.',mercy:'Ozminda dorme no salão escuro. Pela primeira vez, a cidade tem *uma noite de verdade*.',devour:'Sem a lanterna, o salão some. Você brilha mais do que antes e *já não vê o próprio rastro*.'},
  2:'O manto fica no trono. Do outro lado da parede, alguém repete, baixinho, *o começo de uma canção*.'};
/* o que a apresentação em 3D já mostrou não se repete na conversa: 0 = sai, texto = versão curta. Quem pulou a cena ouve tudo */
const JA_VISTO=[{0:0,1:0,3:0,4:0},{0:0,1:0,3:0,4:'O rei não mentiu. Disse que eu perderia a vista. Eu perguntei em quanto tempo.'},{0:0,1:0,3:'Contam que me sacrifiquei.',4:0}];
function buildIntro(i){
  const b=boss,L=LORE[i],sp0=b.intro.find(x=>x.w),arr=b.intro.slice();
  arr.splice(L.soulAt,0,{w:b.name,c:b.col,p:sp0.p,t:L.soul[G.soul.type]});
  arr.push({w:'',c:'#5f8a9c',t:'Como você responde?',ch:L.choice.map(o=>({t:o.t,k:o.k,r:{w:b.name,c:b.col,p:sp0.p,t:o.r}}))});
  if(C3.inteira!=='b'+i)return arr;C3.inteira=null;
  return arr.flatMap(l=>{const c=JA_VISTO[i][b.intro.indexOf(l)];return c===undefined?[l]:c?[{...l,t:c}]:[]});
}
function outcomeLines(i,k){
  const b=boss,L=LORE[i],sp0=b.intro.find(x=>x.w);
  if(k==='kill')return b.defeat;
  return L[k].map(x=>x.n?{w:'',c:'#5f8a9c',p:.8,t:x.t}:{w:b.name,c:b.col,p:sp0.p,t:x.t});
}
function climaxStart(){
  const L=LORE[boss.id],sp0=boss.intro.find(x=>x.w);
  boss.climax=true;boss.stun=0;P.beam=0;F.state='choice';F.t=0;F.outcome='fight';clearAll(true);threads.length=0;bubbles.length=0;G.flash=.4;G.flashCol='#f1e6cd';G.slowmo=.6;G.zoom=1.2;A.phase();
  say([{w:boss.name,c:boss.col,p:sp0.p,t:L.climax.line},{w:'',c:'#5f8a9c',t:'O golpe não vem. Há tempo para uma decisão.',prompt:'O QUE VOCÊ FAZ?',ch:L.climax.opts.map(o=>({t:o.t,k:o.k,fn:()=>{F.outcome=o.id}}))}],()=>{
    if(F.outcome==='fight'){F.state='play';F.t=0;threads.push({gen:director(boss,.8),wait:0})}
    else{boss.hp=0;bossWin(F.outcome)}});
}

/* ---------- tela de morte ---------- */
let DEAD={shards:[],quip:'',hint:'',pct:0};
function deadInit(){
  F.state='dead';F.t=0;const L=LORE[boss.id];
  DEAD={quip:pick(boss.retry),hint:pick(L.hints),pct:Math.max(1,Math.round(boss.hp/boss.max*100)),
    shards:Array.from({length:16},()=>({a:rnd(0,TAU),r:rnd(0,60),vx:rnd(-90,90),vy:rnd(-220,-40),rot:rnd(-4,4),s:rnd(6,16)}))};
  G.deathsBoss[boss.id]++;const n=G.deathsBoss[boss.id];checkpoint('b'+G.bi);
  Music.play('title');Music.sting('defeat');
  const it=[{x:W/2-200,y:0,w:400,h:54,label:'LEVANTAR',col:C.cyan,cb:retryFight}];
  if(n>=2&&G.extraMasks<2)it.push({x:W/2-200,y:0,w:400,h:54,label:'ACEITAR MAIS UM ROSTO',sub:'+1 máscara pelo resto da jornada',col:C.green,cb:()=>{G.extraMasks++;S=calcStats();checkpoint('b'+G.bi);retryFight()}});
  it.push({x:W/2-200,y:0,w:400,h:54,label:'VOLTAR AO TÍTULO',col:C.red,cb:toTitle});
  it.forEach((m,i)=>m.y=436+i*62);menu(it);
}
function retryFight(){resetFight();F.state='enter';F.retry=true;F.t=0;Music.play(boss.music)}
function drawDead(){
  const t=F.t,a=clamp(t*1.4,0,1);ctx.fillStyle=`rgba(17,13,13,${.84*a})`;cheia();
  ctx.globalAlpha=a;
  ctx.save();ctx.translate(W/2,128);ctx.scale(4.2,4.2);maskPath();ctx.fillStyle='#ecdfca';ctx.fill();ctx.strokeStyle=C.cyan;ctx.lineWidth=.4;ctx.stroke();
  ctx.fillStyle='#161114';for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*8,-4);ctx.lineTo(q*2,-1);ctx.lineTo(q*4,3);ctx.closePath();ctx.fill()}
  ctx.strokeStyle=C.red;ctx.lineWidth=.55;ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(1.5,-8);ctx.lineTo(-2,-2);ctx.lineTo(3,5);ctx.lineTo(0,15);ctx.moveTo(-2,-2);ctx.lineTo(-9,2);ctx.stroke();ctx.restore();
  ctx.globalAlpha=1;
  for(const s of DEAD.shards){const x=W/2+Math.cos(s.a)*s.r+s.vx*t,y=128+Math.sin(s.a)*s.r+s.vy*t+260*t*t;if(y>H+VY+20)continue;ctx.save();ctx.translate(x,y);ctx.rotate(s.rot*t);ctx.globalAlpha=clamp(1-t/3.2,0,1);ctx.fillStyle='#ecdfca';ctx.beginPath();ctx.moveTo(0,-s.s);ctx.lineTo(s.s*.7,s.s*.6);ctx.lineTo(-s.s*.7,s.s*.5);ctx.fill();ctx.restore()}
  ctx.globalAlpha=a;
  titleIn('A LUZ APAGOU',W/2,262,40,C.red,t-.2);
  wick(W/2,304,300*seg(t,.3,.6),DEAD.pct/100,boss.col,a);
  T('"'+DEAD.quip+'"',W/2,334,19,boss.col,'center',1,600);
  const ln=wrapChars(parseAcc(DEAD.hint),720,16);drawRuns(ln,W/2,376,24,16,999,'#cfd0c1',C.yellow,'center');
  ctx.globalAlpha=1;
}

/* ---------- fim: escolha, finais, créditos ---------- */
function loadEnds(){try{return JSON.parse(localStorage.getItem('glitch_ends')||'[]')}catch(_){return[]}}
function saveEnd(e){try{const a=loadEnds();if(!a.includes(e)){a.push(e);localStorage.setItem('glitch_ends',JSON.stringify(a))}}catch(_){}}
function startFinal(){
  if(G.outcomes[2]===MESA_SAIDA){irCena('mesa',{saida:true});return} // sair do jogo: ver js/mesa.js
  G.scene='final';G.finalT=0;Music.play('title');const k=G.karma;
  menu([
    {x:W/2-300,y:360,w:600,h:60,label:'FICAR NO LUGAR DELE',sub:'Sentar no trono e prender a Teima em você.',col:C.cyan,cb:()=>startEnding('selo')},
    {x:W/2-300,y:430,w:600,h:60,label:'TERMINAR A CANÇÃO',sub:k>=3?'Cantar com eles a nota que Ermengar não cantou.':'(não sobrou quem cante com você)',col:C.yellow,locked:k<3,cb:()=>startCanto(()=>startEnding('luz'))},
    {x:W/2-300,y:500,w:600,h:60,label:'FICAR COM A COROA',sub:k<=-3?'Uma cidade inteira que obedece. Basta deixar a Teima entrar.':'(a coroa não reconhece você)',col:C.red,locked:k>-3,cb:()=>startEnding('vazio')}
  ]);
}
function drawFinal(){
  drawBg(2);
  titleIn('O QUARTO DE CIMA',W/2,76,36,C.yellow,G.finalT-.4);
  const ln=wrapChars(parseAcc('Vinte degraus acima do trono há um quarto de criança. A Teima chegou antes de você. Está parada junto à janela, repetindo a mesma nota, *como quem espera alguém continuar*.'),700,19);drawRuns(ln,W/2,150,28,19,999,'#e1dcc7',C.cyan,'center');
  // medidor de karma
  const bx=W/2-220,by=250,bw=440;T('CLEMÊNCIA',bx-12,by+8,13,C.yellow,'right',1,700,FT);T('COBIÇA',bx+bw+12,by+8,13,C.red,'left',1,700,FT);
  const g=ctx.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,C.yellow);g.addColorStop(.5,'#5f8a9c');g.addColorStop(1,C.red);ctx.fillStyle=g;ctx.fillRect(bx,by+4,bw,8);
  const px=bx+bw*(1-clamp((G.karma+9)/18,0,1));ctx.fillStyle='#f1e6cd';ctx.beginPath();ctx.arc(px,by+8,9,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over';dGlow(px,by+8,24,'#f1e6cd',.7);ctx.globalCompositeOperation='source-over';
  {const g=ctx.createLinearGradient(0,320,0,400);g.addColorStop(0,'rgba(15,12,11,0)');g.addColorStop(1,'rgba(15,12,11,.78)');ctx.fillStyle=g;faixa(320,H+VY-320)}
  drawMenu();drawFx();drawPlayer();
}
const ENDINGS={
  luz:{title:'FINAL VERDADEIRO: A CANÇÃO INTEIRA',col:C.yellow,mus:'calm',
    slides:[{art:'luzA',title:'A ÚLTIMA NOTA',tcol:C.yellow,text:'Bragamonte cantou mal. Ozminda corrigiu o tom. Ermengar *não conseguiu começar*, e os outros esperaram por ele.'},
      {art:'alvorada',p:{k:'luz'},text:'Quando a canção acabou, a Teima não tinha mais o que repetir. Na rua, Trigúrcia largou a vassoura, olhou para as mãos velhas e *foi acender o forno*.'},
      {art:'vidro',text:'Nem tudo voltou. Há camas vazias e gente que acordou sem ninguém. Mas naquela noite, em Candúrnia, *todos dormiram*.'}],
    epi:[{t:'Bragamonte achou trinta e nove nomes. Ainda procura três.'},{t:'Ozminda dá aulas de canto. É severa.'},{t:'Ermengar não quis o trono de volta. Subiu os vinte degraus e *abriu a janela*.'},{t:'O portão ficou aberto. Decidiram isso por voto.',acc:C.yellow},{t:'E penduraram você na janela mais alta, de onde se vê o trigal inteiro.',acc:C.yellow},{t:'Obrigado por jogar.'}]},
  selo:{title:'FINAL: A VIGÍLIA',col:C.cyan,mus:'soft',
    slides:[{art:'selo',title:'A VIGÍLIA',tcol:C.cyan,text:'Você se senta. A Teima entra sem violência, como quem conhece a casa. Dói menos do que parecia. *É assim que ela convence.*'},
      {art:'alvorada',p:{k:'selo'},text:'A cidade acorda. Há festa, e depois há enterros, porque trezentos anos cobram o que é deles. *Ninguém pergunta por que acordou.*'},
      {art:'vidro',text:'Um dia Trigúrcia sobe até a sala do trono com um pão e uma pergunta. Você quer responder. Só consegue dizer *já volto*.'}],
    epi:[{t:'O segundo ano é o pior. Depois se perde a conta.'},{t:'Trigúrcia continua subindo, toda semana. Deixa o pão e conta as notícias.'},{t:'Ermengar teve quem o ajudasse e nunca pediu. *Você ainda pode pedir.*',acc:C.yellow},{t:'Obrigado por jogar.'}]},
  vazio:{title:'FINAL: A COROA',col:C.red,mus:'dark',
    slides:[{art:'coroa',title:'A COROA',tcol:C.red,text:'A coroa se ajusta. A Teima para de repetir a nota e passa a repetir *o que você manda*.'},
      {art:'escuro',text:'As ruas estão limpas. Ninguém discute, ninguém se atrasa, ninguém canta. Trigúrcia varre. *Você ainda acha que foi melhor assim.*'},
      {art:'novoRei',text:'Muito tempo depois, outra faísca desce a escada. Você reconhece o jeito dela de andar. *E manda fechar o portão.*'}],
    epi:[{t:'Candúrnia nunca foi tão bem governada.',acc:C.red},{t:'No quarto de cima, a porta foi pregada por dentro.'},{t:'Às vezes você acorda com uma melodia na boca. Falta sempre a mesma nota.',acc:C.yellow},{t:'Obrigado por jogar.'}]}
};
const AVELIM={art:'alvorada',p:{k:'luz'},title:'AVELIM',tcol:C.yellow,text:'Avelim nunca ouviu a Teima: dormia com as mãos nos ouvidos. Acendeu uma lanterna por noite, até os oitenta e um anos. A última rolou da janela para o trigo. *O que saiu dela foi você.*'};
function startEnding(e){
  G.ending=e;saveEnd(e);evento('final',e);wipeSave();const E_=ENDINGS[e];menu([]);
  playCut(e==='luz'&&memN()===9?[E_.slides[0],E_.slides[1],AVELIM,E_.slides[2]]:E_.slides,()=>{G.scene='end';E={st:'epi',t:0};Music.play(E_.mus);say(E_.epi,()=>{E.st='stats';E.t=0;menu([{x:W/2-190,y:560,w:380,h:46,label:'JOGAR DE NOVO',col:C.cyan,fs:18,cb:toTitle}])},'center')},E_.mus);
}
const CREDITS=[
  ['LETRAS','Londrina Solid (Marcelo Magalhães) e Alegreya (Juan Pablo del Peral) — licença OFL, repositório google/fonts'],
  ['MÚSICA','Faixas originais do OpenGameArt, cortadas e normalizadas para este jogo.'],
  ['','Music by Matthew Pablo — www.matthewpablo.com'],
  ['','"Dark Descent", "Colossal Boss Battle Theme" e "Theme of Com-Mecha" (CC BY 3.0)'],
  ['','"The Desecrated Temple" — Insydnis (CC BY 3.0)'],
  ['','"Steeps of Destiny" (CC BY 3.0) e "Demonium" (CC BY 4.0) — Alexandr Zhelanov'],
  ['','soundcloud.com/alexandr-zhelanov   ·   youtube.com/c/AlexandrZhelanovsMusic'],
  ['','"Medieval: Exploration", "Harvest Season", temas de vitória e derrota — RandomMind (CC0)'],
  ['','Licenças: creativecommons.org/licenses/by/3.0   ·   creativecommons.org/licenses/by/4.0'],
  ['','Página de cada faixa: github.com/zakivinico/glitch, arquivo LICENCAS.md'],
  ['SONS E CÓDIGO','Efeitos sonoros, cutscenes e arte gerados por código neste jogo.']
];
function drawCredits(){
  const larga=VX||VY;ctx.fillStyle=`rgba(17,13,14,${larga?.93:.985})`;cheia();if(larga)drawMotes(C.yellow,.4,1,1,VT);const c=MINF>0;TG('CRÉDITOS',W/2,c?40:80,36,C.cyan,'center'); // no celular: linhas mais largas e juntas
  let y=c?84:150;for(const[h,t]of CREDITS){if(h){y+=c?6:14;T(h,W/2,y,14,C.yellow,'center',1,700,FT);y+=c?25:26}const ln=wrapChars(parseAcc(t),c?930:800,15);drawRuns(ln,W/2,y,22,15,999,'#dad8c5',C.cyan,'center');y+=c?ln.length*MINF*1.2:ln.length*22+4}
  if(!c)flame(W/2,H-36,5,C.yellow,G.t);
}
function drawStats(){
  drawBg('rain');const e=ENDINGS[G.ending],a=Math.min(1,E.t);ctx.globalAlpha=a;
  TG(e.title,W/2,100,28,e.col,'center');
  const mm=Math.floor(G.time/60),ss=Math.floor(G.time%60),lib=G.outcomes.filter(x=>x==='mercy').length,dev=G.outcomes.filter(x=>x==='devour').length;
  [['Luz reunida',G.score+(G.newRec?'  (recorde)':'')],['Notas',G.ranks.map(r=>r||'-').join('  ')],['Tempo de batalha',`${mm}m ${String(ss).padStart(2,'0')}s`],['Quedas',G.deaths],['Guardiões',lib+' libertados  ·  '+dev+' devorados'],['Alma',SOULS[G.soul.type].n.replace('ALMA DE ','')+'  ·  '+DIFFS[G.soul.diff].n.replace('SONHO DE ','')]].forEach((r,i)=>{T(r[0],W/2-190,186+i*38,18,'#cccfc1','left');T(String(r[1]),W/2+190,186+i*38,18,C.yellow,'right',1,700)});
  const ends=loadEnds();T('Finais descobertos: '+['luz','selo','vazio'].map(x=>ends.includes(x)?{luz:'A CANÇÃO',selo:'A VIGÍLIA',vazio:'A COROA'}[x]:'???').join('  ·  '),W/2,448,15,'rgba(223,219,199,.8)','center');
  ctx.globalAlpha=1;drawMenu();drawFx();drawPlayer();
}
