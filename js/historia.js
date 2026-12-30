'use strict';
/* GLITCH — menus, teste de alma, habilidades, lore com escolhas, morte, finais */
const BN=['ORDÁLIO','ALVA','O REI VAZIO'];

/* ---------- menus clicáveis (a partícula é o cursor) ---------- */
const UI={items:[],hover:-1,t:0},OV={items:[],hover:-1,t:0,kind:''};
function menu(items){UI.items=items||[];UI.hover=-1;UI.t=0}
function updateMenu(dt,UI_=UI){
  if(!UI_.items.length)return;UI_.t+=dt;UI_.hover=-1;
  const was=UI_.was;UI_.items.forEach((m,i)=>{if(!m.locked&&In.mx>=m.x&&In.mx<=m.x+m.w&&In.my>=m.y&&In.my<=m.y+m.h)UI_.hover=i});
  if(UI_.hover!==was&&UI_.hover>=0&&UI_.t>.05)A.tick();UI_.was=UI_.hover;UI_.items.forEach((m,i)=>m.hq=lerp(m.hq||0,i===UI_.hover?1:0,1-Math.exp(-15*dt)));
  let sel=-1;
  if(UI_.t>.2){if(In.click&&UI_.hover>=0)sel=UI_.hover;if(In.num&&In.num<=UI_.items.length&&!UI_.items[In.num-1].locked)sel=In.num-1;
    if(In.key&&G.scene==='title'&&UI_===UI)sel=UI_.hover>=0?UI_.hover:0}
  if(sel>=0){const m=UI_.items[sel];A.pick();if(UI_===UI)ringFx(m.x+m.w/2,m.y+m.h/2,m.col||C.cyan,10,80,.35);const cb=m.cb;if(!m.stay)UI_.items=[];if(cb)cb(m)}
}
/* itens são palavras no escuro; sob o cursor, uma tira de papel corre por baixo e a palavra vira tinta */
function drawMenu(UI_=UI){
  UI_.items.forEach((m,i)=>{
    const hv=i===UI_.hover,q=clamp((UI_.t-i*.07)/.42,0,1);if(q<=0)return;const e=Ez.out(q);
    if(m.draw){ctx.save();if(!m.still)ctx.translate(0,(1-Ez.back(q))*(m.h>200?H-m.y:26));m.draw(m,hv,i);ctx.restore();return}
    const h=m.hq||0,mid=!m.left&&m.w<=440,col=m.locked?'#8b7d6c':BONE,cy=m.y+m.h/2,fs=m.fs||20,x=mid?m.x+m.w/2:m.x+30,al=mid?'center':'left';
    const words=(c,sc,a)=>{if(m.sub){T(m.label,x,cy-9,fs,c,al,a,700,m.serif?FB:FT);T(m.sub,x,cy+14,14,sc,al,a*.95,500)}else T(m.label,x,cy+1,fs,c,al,a,m.serif?600:700,m.serif?FB:FT)};
    ctx.save();ctx.translate((1-e)*(mid?0:-46),(1-e)*(mid?16:0));
    if(h<.98){ctx.save();ctx.translate(1.4,1.6);words(INK,INK,e*.8);ctx.restore();words(col,m.locked?'#7d7061':'#cdbfa6',e)}
    if(!mid){ctx.globalAlpha=.22*e;ctx.fillStyle=BONE;ctx.fillRect(m.x,m.y+m.h+3,m.w*e,1.2);ctx.globalAlpha=1}
    if(h>.01){const w=(m.w+24)*Ez.out(h);ctx.beginPath();if(mid)ctx.rect(m.x+m.w/2-w/2,m.y-12,w,m.h+28);else ctx.rect(m.x-12,m.y-12,w,m.h+28);ctx.clip();
      ctx.translate(h*3,-h*2);paper(m.x,m.y,m.w,m.h,BONE,m.col||C.cyan,6,i+2);words(INK,'#5a4a3e',1)}
    ctx.restore()})
}

/* ---------- teste de alma ---------- */
const QUIZ=[
  {q:'Há uma porta de pedra no caminho. Do outro lado, alguma coisa respira devagar.',o:[{t:'Bato até a pedra ceder.',c:'chama'},{t:'Encosto o ouvido e respiro junto.',c:'veu',k:1},{t:'Procuro por onde a formiga entra.',c:'eco'}]},
  {q:'Um bicho pequeno, ferido, morde a sua mão. Ele não solta.',o:[{t:'Fecho a mão.',c:'chama',k:-1},{t:'Espero o medo dele cansar.',c:'veu',k:1},{t:'Sigo andando com ele pendurado.',c:'eco'}]},
  {q:'Sobrou um fósforo e a noite inteira.',o:[{t:'Acendo agora.',c:'chama'},{t:'Guardo para quem chegar com frio.',c:'veu',k:1},{t:'Uso o cheiro dele para achar a estrada.',c:'eco'}]},
  {q:'Você acorda numa casa que não lembra. Há duas xícaras na mesa, uma ainda quente.',o:[{t:'Quem esteve aqui vai se explicar.',c:'chama',k:-1},{t:'Sento e bebo a minha.',c:'veu'},{t:'Lavo as duas e espero.',c:'eco',k:1}]},
  {q:'Por último: de que é feito este sonho?',o:[{t:'De lã. Vim pela história.',d:'suave'},{t:'De madeira. Range, mas aguenta.',d:'normal'},{t:'De faca. Quero contar as cicatrizes.',d:'cruel'}]}
];
const SOULS={
  chama:{n:'ALMA DE CHAMA',col:C.orange,d:'Você entra nas salas pela parede. Deixa cinza no tapete e calor nas cadeiras.',fx:['Fagulhas causam 25% mais dano.','O escudo gasta 12% de alma por segundo.']},
  veu:{n:'ALMA DE VÉU',col:C.cyan,d:'Você põe a mão em volta da vela antes de sentir o vento.',fx:['Escudo 25% maior e mais barato (7% por segundo).','Fagulhas causam 10% menos dano.']},
  eco:{n:'ALMA DE ECO',col:C.green,d:'Você chega depois do som. Por isso sabe o que ficou.',fx:['A alma recarrega 40% mais rápido.','Roçar o perigo rende o dobro de alma.']}};
const DIFFS={suave:{n:'SONHO DE LÃ',fx:'5 máscaras · projéteis 12% mais lentos · chefes com 15% menos vida'},normal:{n:'SONHO DE MADEIRA',fx:'3 máscaras · ritmo padrão'},cruel:{n:'SONHO DE FACA',fx:'3 máscaras · projéteis 12% mais rápidos · chefes com 15% mais vida'}};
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
  menu([{x:W/2-190,y:520,w:380,h:50,label:'É ESTA A MINHA ALMA',col:SOULS[best].col,cb:beginTutorial},{x:W/2-190,y:578,w:380,h:40,label:'RESPONDER DE NOVO',col:'#5f8a9c',fs:16,cb:startTest}]);
}
function drawTest(){
  drawBg('rain');
  if(TS.phase==='q'){
    for(let i=0;i<QUIZ.length;i++){const x=W/2+(i-2)*34;if(i<=TS.i)flame(x,62,i===TS.i?8:5.5,i<TS.i?C.orange:C.yellow,G.t+i);else{ctx.fillStyle='rgba(241,230,205,.25)';ctx.beginPath();ctx.arc(x,64,2.5,0,TAU);ctx.fill()}if(i===TS.i)dGlow(x,58,54,C.yellow,.5)}
    const ch=parseAcc(QUIZ[TS.i].q),ln=wrapChars(ch,760,25);drawRuns(ln,W/2,140,36,25,UI.t*70,'#e5dec9',C.cyan,'center');
    T('não há resposta certa, há a sua',W/2,H-56,16,BONE,'center',.5);
  }else{
    const so=SOULS[G.soul.type],t=TS.t;
    ctx.globalCompositeOperation='source-over';dGlow(W/2,150,150+Math.sin(t*3)*8,so.col,.5);dGlow(W/2,150,60,'#f1e6cd',.7);ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=so.col;ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.globalAlpha=.8-i*.2;ctx.beginPath();ctx.arc(W/2,150,40+i*18+Math.sin(t*2+i)*3,t+i,t+i+TAU*.7);ctx.stroke()}ctx.globalAlpha=1;
    titleIn(so.n,W/2,270,38,so.col,t-.15);
    const ln=wrapChars(parseAcc(so.d),640,19);drawRuns(ln,W/2,312,28,19,999,'#dad8c5',so.col,'center');
    so.fx.forEach((f,i)=>T('+  '+f,W/2,370+i*26,16,'#f1e6cd','center'));
    T(DIFFS[G.soul.diff].n+'  —  '+DIFFS[G.soul.diff].fx,W/2,440,15,C.yellow,'center');
    const k=G.karma;T(k>=2?'Uma janela se acendeu quando você passou.':k<=-1?'Alguém passou a tranca quando você passou.':'As janelas olham. Nenhuma se decidiu.',W/2,478,14,'rgba(209,210,194,.65)','center');
  }
  drawMenu();drawFx();drawPlayer();
}

/* ---------- habilidades ---------- */
const SK={
  dupla:{n:'Fagulha Gêmea',f:'Uma foi na frente. A outra não quis ficar só.',d:'Dispara duas fagulhas lado a lado. Atirar gasta 25% mais alma.',col:C.cyan,ic:'twin',apply(s){s.twin=true;s.costS*=1.25}},
  afia:{n:'Fagulha Afiada',f:'Amolada na pedra do portão, trezentos invernos.',d:'Fagulhas causam 35% mais dano.',col:C.orange,ic:'blade',apply(s){s.dmg*=1.35}},
  frugal:{n:'Alma Frugal',f:'Quem cresceu no escuro sabe economizar fósforo.',d:'Atirar e erguer o escudo gastam 30% menos alma.',col:C.green,ic:'coin',apply(s){s.costS*=.7;s.costB*=.7}},
  pulso:{n:'Grito do Vazio',f:'O barulho também tem medo de barulho.',d:'[ESPAÇO] Custa 30 de alma. Apaga todos os projéteis da tela. Recarga: 5 s.',col:'#f1e6cd',ic:'pulse',act:true,cost:30,cdt:5},
  devora:{n:'Escudo Devorador',f:'Toda pedrada é um pouco de pão.',d:'Cada projétil engolido pelo escudo devolve 0,8 de alma.',col:C.pink,ic:'absorb',apply(s){s.devour=.8}},
  reflexo:{n:'Escudo Espelho',f:'O vidro só devolve o que recebeu.',d:'Cada projétil engolido volta como fagulha teleguiada (2 de dano).',col:C.violet,ic:'mirror',apply(s){s.reflect=true}},
  tempo:{n:'Dilatação',f:'Entre um tique e outro cabe uma vida.',d:'[ESPAÇO] Custa 30 de alma. Desacelera todo o perigo por 3 s. Recarga: 8 s.',col:C.violet,ic:'clock',act:true,cost:30,cdt:8},
  coracao:{n:'Coração de Alma',f:'Bate mais forte quando ninguém está olhando.',d:'A alma recarrega 50% mais rápido e começa após 0,3 s de descanso.',col:C.red,ic:'heart',apply(s){s.regen*=1.5;s.regenDelay=.3}},
  casca:{n:'Casca Extra',f:'Sobrou um rosto. Serviu.',d:'Ganha +1 máscara máxima.',col:'#ecdfca',ic:'mask',apply(s){s.masks+=1}},
  amplo:{n:'Véu Amplo',f:'Cabem dois debaixo deste xale.',d:'O escudo de alma fica 30% maior.',col:C.cyan,ic:'veil',apply(s){s.barR*=1.3}},
  salto:{n:'Passo Etéreo',f:'Por um instante, você ainda não nasceu.',d:'[ESPAÇO] Custa 20 de alma. 1 segundo de invulnerabilidade. Recarga: 4 s.',col:C.yellow,ic:'dash',act:true,cost:20,cdt:4}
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
  const w=270,gap=24,x0=(W-(offer.length*w+(offer.length-1)*gap))/2;
  menu(offer.map((id,j)=>({x:x0+j*(w+gap),y:172,w,h:350,col:SK[id].col,id,draw:drawSkillCard,cb:()=>{
    const k=SK[id];G.skills.push(id);if(k.act)G.active=id;S=calcStats();P.hp=S.masks;A.win();G.flash=.5;burst(x0+j*(w+gap)+w/2,330,k.col,50,420,1,4);G.skillCb();}})));
}
function drawSkillCard(m,hv,i){
  const k=SK[m.id],col=k.col;const hq=m.hq||0;ctx.save();ctx.translate(m.x+m.w/2,m.y+m.h/2-hq*12);ctx.rotate((i-1)*.012*(1-hq)+Math.sin(G.t*1.3+i)*.006);ctx.scale(1+hq*.03,1+hq*.03);ctx.translate(-m.x-m.w/2,-m.y-m.h/2);paper(m.x,m.y,m.w,m.h,hv?BONE:PAPER,hv?col:INK,hv?12:6,i+4);
  ctx.save();ctx.translate(m.x+m.w/2,m.y+90);ctx.fillStyle=INK;ctx.beginPath();for(let q=0;q<=30;q++){const a=q/30*TAU,r=46+((q*13)%5);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.fill();ctx.scale(2.3,2.3);ctx.rotate(Math.sin(G.t*2+i)*.05);skillIcon(k,0,0,1);ctx.restore();
  T(k.act?(actives().length?(TOUCH?'ATIVA · TROCAR alterna':'ATIVA · Q alterna'):'ATIVA'):'PASSIVA',m.x+m.w/2,m.y+24,13,k.act?'#a5301f':'#7a6654','center',1,700,FT);
  T(k.n,m.x+m.w/2,m.y+158,23,INK,'center',1,800,FT);
  const ln=wrapChars(parseAcc(k.d),m.w-36,14);drawRuns(ln,m.x+m.w/2,m.y+190,20,14,999,'#3a2e27','#a5301f','center');
  const vf=wrapChars(parseAcc(k.f),m.w-36,13);drawRuns(vf,m.x+m.w/2,m.y+m.h-78,18,13,999,'#8a3424',INK,'center');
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
   soul:{chama:'Você traz fogo. Cuidado com o ninho.',veu:'Você chega coberta. Eu também tinha frio, no começo.',eco:'Você tem o passo de alguém que passou aqui. Ou de todos.'},
   choice:[{t:'"Eles não vêm. Pode sentar."',k:1,r:'Sentar... Eu não dobro os joelhos desde a chuva grande.'},{t:'"Só preciso passar."',k:0,r:'Todos só precisam. É para isso que serve um portão.'},{t:'"Essa lâmpada no seu peito. Eu quero."',k:-1,r:'Então ela ainda está acesa? Ninguém tinha me contado.'}],
   climax:{line:'O nome dele era Bento. O passarinho. Eu *lembrei*.',opts:[{id:'mercy',t:'RENDER A GUARDA: "Eu fico no seu lugar um pouco."',k:2},{id:'devour',t:'TOMAR a lâmpada do peito dele',k:-2},{id:'fight',t:'TERMINAR a luta',k:0}]},
   mercy:[{t:'Você fica? Então eu vou só até ali, ver se o rio continua.'},{t:'Se alguém voltar... não. Deixa. Se alguém voltar, a porta está aberta.'},{n:1,t:'Ele larga o prego, e a terra suspira. Você libertou o *SELO DO PORTÃO*.'}],
   devour:[{t:'Ah. Então era isso que me mantinha de pé.'},{t:'Cuide para ela não... para ela não...'},{n:1,t:'Você tomou o *SELO DO PORTÃO*. Por dentro, você agora tem um pouco de ferrugem.'}],
   hints:['Antes do prego vem um risco no chão. Saia do risco, depois atire.','A mão de ferro avisa a coluna onde vai cair. Dê um passo para o lado.','A lâmpada no peito é onde dói em dobro.','Erga o escudo no instante do impacto. A pancada volta para quem mandou.']},
  {soulAt:5,
   soul:{chama:'Que calor. Você também não sabe parar, sabe?',veu:'Você traz sombra debaixo do braço. Faz tempo que ninguém me traz sombra.',eco:'Você faz o barulho que eu fazia, quando batia no vidro.'},
   choice:[{t:'"Eu descrevo para você o que eu vejo."',k:1,r:'Comece pelo azul. Não... comece pelo chão.'},{t:'"O que você vê agora?"',k:0,r:'A mesma lanterna. Sempre a mesma. Ela não envelhece.'},{t:'"Me ensine a brilhar assim."',k:-1,r:'É fácil. Você deixa de ter costas.'}],
   climax:{line:'Está caindo um pó prateado. Sou eu? *Que bonito.*',opts:[{id:'mercy',t:'SOPRAR a luz, como se sopra uma vela',k:2},{id:'devour',t:'BEBER a luz até o fim',k:-2},{id:'fight',t:'TERMINAR a luta',k:0}]},
   mercy:[{t:'Oh. Tem um teto. E tem um buraco no teto.'},{t:'E no buraco tem... quantas são? Conte comigo. Uma. Duas.'},{n:1,t:'Ela ainda contava quando você saiu. Você libertou o *SELO DA LUZ*.'}],
   devour:[{t:'Vai clarear por dentro. No início a gente acha que é alegria.'},{n:1,t:'Você tomou o *SELO DA LUZ*. A sua sombra parou de te seguir.'}],
   hints:['Entre um raio e outro sobra um corredor. Espere nele.','Os raios que giram têm três braços. Ande em círculo, junto com o vão.','O centro do olho é onde dói em dobro.','Descanse os dedos quando ela mudar de ataque. A alma volta depressa.']},
  {soulAt:5,
   soul:{chama:'Você arde. Ele adora quem arde. Queima igual a papel.',veu:'Você se cobre bem. Eu usava um manto assim, quando havia ombros.',eco:'Você repete os meus passos na escada. Um degrau atrás. Sempre um degrau.'},
   choice:[{t:'"Eu vim jantar."',k:1,r:'... Tem sopa. Deve ter sopa. Ninguém nunca veio.'},{t:'"Quem está falando agora?"',k:0,r:'Boa pergunta. Guarde. Vai precisar dela.'},{t:'"Esse trono está desperdiçado."',k:-1,r:'Foi o que ele me disse. Com essa mesma voz.'}],
   climax:{line:'Por favor. *Depressa.* Eu consigo segurar a porta por mais uma frase.',opts:[{id:'mercy',t:'SEGURAR A PORTA com ele',k:2},{id:'devour',t:'PEGAR A COROA enquanto ele não olha',k:-2},{id:'fight',t:'TERMINAR a luta',k:0}]},
   mercy:[{t:'A sua mão é tão pequena. Como é que a porta parou?'},{t:'Éramos dois. Era só isso que faltava. *Dois.*'},{n:1,t:'O manto se esvazia devagar, feito roupa no varal. Você libertou o *SELO DO VAZIO*.'}],
   devour:[{t:'Leve. Eu avisaria, mas quem avisa já não mora aqui.'},{n:1,t:'Você tomou o *SELO DO VAZIO*. A coroa serviu. Não devia ter servido.'}],
   hints:['Quebre as máscaras que caem: elas soltam centelhas e abrem o caminho dos tiros.','Das colunas de lanças, duas ficam mansas. Vá para o tracejado claro.','Os anéis voltam. Fique perto do meio quando eles mudarem de cor.','A esfera com dentes atravessa o escudo. Mantenha distância até ela estourar.']}
];
const POST={0:{kill:'A armadura ajoelha e não faz barulho. Dentro dela não havia ninguém: só a lâmpada, e o ninho vazio de *Bento*.',mercy:'Ordálio desce a estrada devagar, estranhando os próprios joelhos. Um passarinho pousa no elmo. Pode ser neto do outro.',devour:'A lâmpada passa do peito dele para o seu. O portão range sozinho, como um cachorro que não entendeu.'},
  1:{kill:'As asas caem em cacos. Em cada caco há uma janela, e em cada janela alguém acabou de sair.',mercy:'Alva dobra as asas e fica olhando o buraco no teto. De vez em quando ri, e perde a conta, e recomeça.',devour:'Ela apaga. Você acende. O salão agora tem uma lanterna só, e a porta está cheia de mariposas.'},
  2:'O trono fica vazio de verdade. Na sala ao lado, trezentos anos depois, a sopa esfria.'};
function buildIntro(i){
  const b=boss,L=LORE[i],sp0=b.intro.find(x=>x.w),arr=b.intro.slice();
  arr.splice(L.soulAt,0,{w:b.name,c:b.col,p:sp0.p,t:L.soul[G.soul.type]});
  arr.push({w:'',c:'#5f8a9c',t:'Como você responde?',ch:L.choice.map(o=>({t:o.t,k:o.k,r:{w:b.name,c:b.col,p:sp0.p,t:o.r}}))});
  return arr;
}
function outcomeLines(i,k){
  const b=boss,L=LORE[i],sp0=b.intro.find(x=>x.w);
  if(k==='kill')return b.defeat;
  return L[k].map(x=>x.n?{w:'',c:'#5f8a9c',p:.8,t:x.t}:{w:b.name,c:b.col,p:sp0.p,t:x.t});
}
function climaxStart(){
  const L=LORE[boss.id],sp0=boss.intro.find(x=>x.w);
  boss.climax=true;F.state='choice';F.t=0;F.outcome='fight';clearAll(true);threads.length=0;bubbles.length=0;G.flash=.4;G.flashCol='#f1e6cd';G.slowmo=.6;G.zoom=1.2;A.phase();
  say([{w:boss.name,c:boss.col,p:sp0.p,t:L.climax.line},{w:'',c:'#5f8a9c',t:'A luta para no meio de um gesto. Há tempo para uma coisa só.',prompt:'QUAL?',ch:L.climax.opts.map(o=>({t:o.t,k:o.k,fn:()=>{F.outcome=o.id}}))}],()=>{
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
  const it=[{x:W/2-200,y:0,w:400,h:54,label:'ABRIR OS OLHOS',sub:'tentar este guarda de novo',col:C.cyan,cb:retryFight}];
  if(n>=2&&G.extraMasks<2)it.push({x:W/2-200,y:0,w:400,h:54,label:'PEDIR UM ROSTO EMPRESTADO',sub:'+1 máscara pelo resto da jornada',col:C.green,cb:()=>{G.extraMasks++;S=calcStats();checkpoint('b'+G.bi);retryFight()}});
  it.push({x:W/2-200,y:0,w:400,h:54,label:'VOLTAR AO TÍTULO',sub:'a jornada fica salva neste guardião',col:C.red,cb:toTitle});
  it.forEach((m,i)=>m.y=436+i*62);menu(it);
}
function retryFight(){resetFight();F.state='enter';F.retry=true;F.t=0;Music.play(boss.music)}
function drawDead(){
  const t=F.t,a=clamp(t*1.4,0,1);ctx.fillStyle=`rgba(17,13,13,${.84*a})`;ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=a;
  ctx.save();ctx.translate(W/2,128);ctx.scale(4.2,4.2);maskPath();ctx.fillStyle='#ecdfca';ctx.fill();ctx.strokeStyle=C.cyan;ctx.lineWidth=.4;ctx.stroke();
  ctx.fillStyle='#161114';for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*8,-4);ctx.lineTo(q*2,-1);ctx.lineTo(q*4,3);ctx.closePath();ctx.fill()}
  ctx.strokeStyle=C.red;ctx.lineWidth=.55;ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(1.5,-8);ctx.lineTo(-2,-2);ctx.lineTo(3,5);ctx.lineTo(0,15);ctx.moveTo(-2,-2);ctx.lineTo(-9,2);ctx.stroke();ctx.restore();
  ctx.globalAlpha=1;
  for(const s of DEAD.shards){const x=W/2+Math.cos(s.a)*s.r+s.vx*t,y=128+Math.sin(s.a)*s.r+s.vy*t+260*t*t;if(y>H+20)continue;ctx.save();ctx.translate(x,y);ctx.rotate(s.rot*t);ctx.globalAlpha=clamp(1-t/3.2,0,1);ctx.fillStyle='#ecdfca';ctx.beginPath();ctx.moveTo(0,-s.s);ctx.lineTo(s.s*.7,s.s*.6);ctx.lineTo(-s.s*.7,s.s*.5);ctx.fill();ctx.restore()}
  ctx.globalAlpha=a;
  titleIn('A LUZ APAGOU',W/2,262,40,C.red,t-.2);
  T(`${boss.name} ainda tem ${DEAD.pct}% de vida  ·  mortes: ${G.deaths}`,W/2,300,15,'rgba(216,214,197,.7)','center');
  T('"'+DEAD.quip+'"',W/2,334,19,boss.col,'center',1,600);
  const ln=wrapChars(parseAcc('*Dica:* '+DEAD.hint),720,16);drawRuns(ln,W/2,376,24,16,999,'#cfd0c1',C.yellow,'center');
  ctx.globalAlpha=1;
}

/* ---------- fim: escolha, finais, créditos ---------- */
function loadEnds(){try{return JSON.parse(localStorage.getItem('glitch_ends')||'[]')}catch(_){return[]}}
function saveEnd(e){try{const a=loadEnds();if(!a.includes(e)){a.push(e);localStorage.setItem('glitch_ends',JSON.stringify(a))}}catch(_){}}
function startFinal(){
  G.scene='final';G.finalT=0;Music.play('title');const k=G.karma;
  menu([
    {x:W/2-300,y:360,w:600,h:60,label:'"JÁ VOLTO."',sub:'Sentar no trono e segurar o barulho, sozinha.',col:C.cyan,cb:()=>startEnding('selo')},
    {x:W/2-300,y:430,w:600,h:60,label:'"SENTA COM A GENTE."',sub:k>=3?'Chamar os três guardas para a mesa. Pôr mais um prato.':'(você deixou portas demais fechadas pelo caminho)',col:C.yellow,locked:k<3,cb:()=>startEnding('luz')},
    {x:W/2-300,y:500,w:600,h:60,label:'"ISTO AGORA É MEU."',sub:k<=-3?'Pôr a coroa. Deixar que ele entre.':'(a coroa olha para você e não abre)',col:C.red,locked:k>-3,cb:()=>startEnding('vazio')}
  ]);
}
function drawFinal(){
  drawBg(2);
  titleIn('A SALA AO LADO',W/2,76,36,C.yellow,G.finalT-.4);
  const ln=wrapChars(parseAcc('Os selos se abriram e o barulho saiu do rei. Não tem rosto, então pega emprestado o seu. Repetia porque *ninguém nunca respondeu*. O que você diz a ele?'),700,19);drawRuns(ln,W/2,150,28,19,999,'#e1dcc7',C.cyan,'center');
  // medidor de karma
  const bx=W/2-220,by=250,bw=440;T('LUZ',bx-12,by+8,13,C.yellow,'right',1,700,FT);T('SOMBRA',bx+bw+12,by+8,13,C.red,'left',1,700,FT);
  const g=ctx.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,C.yellow);g.addColorStop(.5,'#5f8a9c');g.addColorStop(1,C.red);ctx.fillStyle=g;ctx.fillRect(bx,by+4,bw,8);
  const px=bx+bw*(1-clamp((G.karma+9)/18,0,1));ctx.fillStyle='#f1e6cd';ctx.beginPath();ctx.arc(px,by+8,9,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over';dGlow(px,by+8,24,'#f1e6cd',.7);ctx.globalCompositeOperation='source-over';
  const sk=G.skills.map(id=>SK[id].n).join('  ·  ');if(sk)T('Heranças: '+sk,W/2,by+62,13,'rgba(238,196,99,.75)','center');
  {const g=ctx.createLinearGradient(0,320,0,400);g.addColorStop(0,'rgba(15,12,11,0)');g.addColorStop(1,'rgba(15,12,11,.78)');ctx.fillStyle=g;ctx.fillRect(0,320,W,H-320)}
  T('o que você disse e tomou pelo caminho decide quais respostas se abrem',W/2,H-30,16,BONE,'center',.55);
  drawMenu();drawFx();drawPlayer();
}
const ENDINGS={
  luz:{title:'FINAL VERDADEIRO: A MESA POSTA',col:C.yellow,mus:'calm',
    slides:[{art:'luzA',title:'QUATRO',tcol:C.yellow,text:'O barulho saiu da fenda e procurou uma casa. Encontrou *quatro pares de mãos*. Olhou uma por uma. E sentou no chão, feito criança.'},
      {art:'alvorada',p:{k:'luz'},text:'Ele só queria que alguém respondesse. Então Lúmen aprendeu a responder: uma lanterna, depois outra. A padeira parou de varrer e disse *bom dia*.'},
      {art:'vidro',text:'Você achou a casa. Era do lado que você pensava. Em cima da mesa há *uma xícara ainda quente*, e do outro lado do vidro, alguém que veio até aqui com você.'}],
    epi:[{t:'Ordálio abriu uma pousada. Não tem portão.'},{t:'Alva já contou nove mil estrelas. Desconfia que repetiu algumas.'},{t:'O homem que foi rei lava a louça. Ninguém pediu.'},{t:'O barulho dorme na padaria. Às vezes, de noite, ele *canta*.',acc:C.yellow},{t:'E a faísca ganhou um nome de batismo. É o seu.',acc:C.yellow},{t:'Obrigado por trazer a luz até aqui.'}]},
  selo:{title:'FINAL: JÁ VOLTO',col:C.cyan,mus:'soft',
    slides:[{art:'selo',title:'JÁ VOLTO',tcol:C.cyan,text:'Você sobe no trono. Os pés não alcançam o chão. O barulho se enrosca no seu colo e, pela primeira vez em trezentos anos, *dorme*.'},
      {art:'alvorada',p:{k:'selo'},text:'Lá em cima as lanternas se acendem, uma por uma, cada qual com o seu nome. *Falta uma.* Ninguém dá pela falta.'},
      {art:'vidro',text:'Só a padeira, ao fechar a porta, deixa uma vela na janela. Não sabe para quem. Diz para o escuro: *quando quiser*.'}],
    epi:[{t:'Quem segura o silêncio não pode contar a ninguém.'},{t:'Era um trabalho para dois. Você soube disso no primeiro inverno.'},{t:'Na escada, alguém continuou os números a giz. Já passou do trezentos.',acc:C.yellow},{t:'Obrigado por trazer a luz até aqui.'}]},
  vazio:{title:'FINAL: A COROA SERVIU',col:C.red,mus:'dark',
    slides:[{art:'coroa',title:'SERVIU',tcol:C.red,text:'A coroa fecha sozinha, como uma boca. O barulho entra em você e acende a luz da sala. *Ele conhece o caminho.*'},
      {art:'escuro',text:'Lúmen inteira se acende, na mesma cor, na mesma hora. A padeira varre. O padre varre. *As crianças varrem.* Que cidade limpa.'},
      {art:'novoRei',text:'Muito depois, numa lanterna caída, uma faísca abre os olhos. Você sente o calor dela descendo a escada. *Você pede que ela não chegue perto.*'}],
    epi:[{t:'O próximo a falar não será você.',acc:C.red},{t:'Havia uma xícara quente em algum lugar.'},{t:'Alguma coisa em você ainda sabe para que lado era a casa.',acc:C.yellow},{t:'Obrigado por trazer a luz até aqui.'}]}
};
function startEnding(e){
  G.ending=e;saveEnd(e);wipeSave();const E_=ENDINGS[e];menu([]);
  playCut(E_.slides,()=>{G.scene='end';E={st:'epi',t:0};Music.play(E_.mus);say(E_.epi,()=>{E.st='stats';E.t=0;menu([{x:W/2-190,y:560,w:380,h:46,label:'JOGAR DE NOVO',col:C.cyan,fs:18,cb:toTitle}])},'center')},E_.mus);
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
  ctx.fillStyle='rgba(17,13,14,.985)';ctx.fillRect(0,0,W,H);TG('CRÉDITOS',W/2,80,36,C.cyan,'center');
  let y=150;for(const[h,t]of CREDITS){if(h){y+=14;T(h,W/2,y,14,C.yellow,'center',1,700,FT);y+=26}const ln=wrapChars(parseAcc(t),800,15);drawRuns(ln,W/2,y,22,15,999,'#dad8c5',C.cyan,'center');y+=ln.length*22+4}
  T('clique ou C para fechar',W/2,H-40,14,'rgba(202,205,192,.5)','center');
}
function drawStats(){
  drawBg('rain');const e=ENDINGS[G.ending],a=Math.min(1,E.t);ctx.globalAlpha=a;
  TG(e.title,W/2,100,28,e.col,'center');
  const mm=Math.floor(G.time/60),ss=Math.floor(G.time%60),lib=G.outcomes.filter(x=>x==='mercy').length,dev=G.outcomes.filter(x=>x==='devour').length;
  [['Luz reunida',G.score+(G.newRec?'  (recorde)':'')],['Notas',G.ranks.map(r=>r||'-').join('  ')],['Escudos perfeitos',G.perf],['Tempo de batalha',`${mm}m ${String(ss).padStart(2,'0')}s`],['Sonhos reiniciados',G.deaths],['Máscaras partidas',G.hits],['Perigos roçados',G.grazes],['Guardiões libertados',lib+' / 3'],['Guardiões devorados',dev+' / 3'],['Alma',SOULS[G.soul.type].n.replace('ALMA DE ','')+'  ·  '+DIFFS[G.soul.diff].n.replace('SONHO DE ','')]].forEach((r,i)=>{T(r[0],W/2-190,160+i*28,17,'#cccfc1','left');T(String(r[1]),W/2+190,160+i*28,17,C.yellow,'right',1,700)});
  const ends=loadEnds();T('Finais descobertos: '+['luz','selo','vazio'].map(x=>ends.includes(x)?{luz:'LUZ',selo:'SELO',vazio:'VAZIO'}[x]:'???').join('  ·  '),W/2,448,15,'rgba(223,219,199,.8)','center');
  T('C: créditos da música',W/2,478,13,'rgba(202,205,192,.5)','center');
  ctx.globalAlpha=1;drawMenu();drawFx();drawPlayer();
}
