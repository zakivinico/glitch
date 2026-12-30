'use strict';
/* GLITCH — cenas e laço principal */
const PRO=[
  {art:'lumen',title:'CANDÚRNIA',tcol:'#eec463',text:'Em Candúrnia, cada pessoa tinha uma lanterna com o próprio nome gravado. Quando alguém morria, a família a mantinha acesa. *Ninguém ali era esquecido.*'},
  {art:'glitch',acc:C.pink,text:'Numa noite de outono, o rei Ermengar cantava para a filha dormir. Bateram à porta, e ele parou *uma nota antes do fim*. No mesmo instante, o céu trincou.'},
  {art:'hollow',acc:C.orange,text:'A nota que faltou começou a se repetir. Chamaram aquilo de *a Teima*. Quem a ouvia ficava preso no que estava fazendo: a padeira varreu a mesma calçada por trezentos anos.'},
  {art:'gate',acc:C.orange,text:'Ermengar prendeu a Teima no próprio corpo e se trancou atrás de *três selos*, com um guardião em cada um. À filha, disse apenas *já volto*.'},
  {art:'eco',text:'Trezentos anos depois, uma lanterna velha caiu no trigal, do lado de fora dos muros. O vidro quebrou. *A chama não se apagou.*'}
];
let E={st:'epi',t:0};
const canPause=()=>['cross','cut','test','intro','fall','fight','result','skill','final','end','relic','mapa','canto'].includes(G.scene);
function autoPause(){if(canPause()&&!G.paused)setPaused(true)}
function togglePause(){if(OV.kind==='opt'){closeOpt();return}if(OV.kind==='hist'){openPause();return}if(canPause())setPaused(!G.paused)}

/* ---------- camada de pausa e opções ---------- */
function setPaused(v){G.paused=v;clearIn();
  if(v){A.setBarrier(false);openPause()}
  else{OV.kind='';OV.items=[];if(G.scene==='fight'&&F.state==='play'&&G.time-(G.graceT??-9)>5){G.graceT=G.time;P.inv=Math.max(P.inv,.6)}}}
function ovMenu(kind,items){OV.kind=kind;OV.items=items;OV.hover=-1;OV.t=0}
function openPause(){const x=W/2-190;ovMenu('pause',[
  {x,y:290,w:380,h:50,label:'CONTINUAR',col:C.cyan,cb:()=>setPaused(false)},
  {x,y:350,w:380,h:50,label:'OPÇÕES',col:C.violet,cb:openOpt},
  {x,y:410,w:380,h:50,label:'A HISTÓRIA ATÉ AQUI',col:C.yellow,cb:openStory},
  {x,y:474,w:380,h:54,label:'VOLTAR AO TÍTULO',sub:loadSave()?'':'esta jornada ainda não tem ponto salvo',col:C.red,cb:()=>{setPaused(false);toTitle()}}])}
function closeOpt(){saveCfg();if(G.paused)openPause();else{OV.kind='';OV.items=[]}}
function volRow(y,label,key){return{x:W/2-250,y,w:500,h:54,stay:true,col:C.cyan,
  cb:m=>{if(In.click&&In.mx>m.x+200)CFG[key]=clamp(Math.ceil((In.mx-(m.x+225))/22),0,10)/10;else CFG[key]=(Math.round(CFG[key]*10)+1)%11/10;A.setVol();saveCfg()},
  draw(m,hv){paper(m.x,m.y,m.w,m.h,hv?BONE:PAPER,hv?C.orange:INK,hv?8:5,6);
    T(label,m.x+24,m.y+m.h/2,20,INK,'left',1,700);
    for(let i=0;i<10;i++){ctx.fillStyle=i<Math.round(CFG[key]*10)?'#a5301f':'rgba(18,14,13,.18)';ctx.fillRect(m.x+225+i*22,m.y+17,17,20)}
    T(Math.round(CFG[key]*100)+'%',m.x+m.w-8,m.y+m.h/2,12,INK,'right',1,700)}}}
function openOpt(){const x=W/2-250;ovMenu('opt',[volRow(200,'Música','mus'),volRow(268,'Efeitos','sfx'),
  {x,y:336,w:500,h:54,stay:true,label:'Tremor e clarões: '+(CFG.red?'REDUZIDOS':'COMPLETOS'),col:C.yellow,fs:18,cb:()=>{CFG.red=!CFG.red;saveCfg();openOpt()}},
  {x,y:404,w:500,h:54,stay:true,label:'Tela cheia',col:C.violet,fs:18,cb:toggleFull},
  {x,y:484,w:500,h:50,label:'VOLTAR',col:C.pink,cb:closeOpt}])}
function drawOverlay(){
  const e=seg(OV.t,0,.35);ctx.fillStyle=`rgba(15,12,11,${.7+(VX||VY?.16:.23)*e})`;cheia();drawMotes(C.yellow,.45*e,1,1,VT);
  if(OV.kind==='opt')titleIn('OPÇÕES',W/2,120,42,BONE,OV.t);else if(OV.kind==='hist')drawStory(OV.t);
  else{titleIn('PAUSA',W/2,196,56,BONE,OV.t);flame(W/2,128+Math.sin(VT*1.6)*4,13,C.yellow,OV.t);dGlow(W/2,122,130,C.yellow,.45)}
  drawMenu(OV);wisp0(In.mx,In.my,1);
}

/* ---------- jornada: salvar, continuar, recomeçar ---------- */
const SAVE_K=['deaths','hits','grazes','time','frags','soul','karma','skills','active','extraMasks','outcomes','deathsBoss','talked','scoreBase','perf','ranks','mem','gift'];
function checkpoint(stage){try{const o={v:1,stage};for(const k of SAVE_K)o[k]=G[k];localStorage.setItem('glitch_save',JSON.stringify(o))}catch(_){}}
function wipeSave(){try{localStorage.removeItem('glitch_save')}catch(_){}}
function loadSave(){try{const o=JSON.parse(localStorage.getItem('glitch_save')||'null');
  if(!o||o.v!==1||!STAGES[o.stage]||!o.soul||!SOULS[o.soul.type]||!DIFFS[o.soul.diff]||!Array.isArray(o.skills)||(o.mem&&!o.mem.every(i=>MEMS[i]))||!o.skills.every(k=>SK[k]))return null;return o}catch(_){return null}}
function resetRun(){
  Object.assign(G,{mem:[],bi:0,deaths:0,hits:0,grazes:0,time:0,frags:[false,false,false],soul:{type:'eco',diff:'normal'},karma:0,skills:[],active:null,extraMasks:0,outcomes:[null,null,null],deathsBoss:[0,0,0],talked:false,gift:0,score:0,scoreBase:0,combo:0,comboT:0,perf:0,ranks:[null,null,null],slowmo:0,zoom:0,slow:0,spdMul:1,ending:null,rs:1,graceT:-9,shake:0,flash:0,glitch:0,aberr:0,hitstop:0});
  eb.length=pb.length=lasers.length=haz.length=fx.length=floats.length=threads.length=bubbles.length=0;
  boss=null;motes.length=0;TT.on=false;MP={};D.on=false;D.ch=null;D.q=[];D.cb=null;CUT.cb=null;F.said=false;S=calcStats();P=newPlayer();P.x=P.px=In.mx;P.y=P.py=In.my;A.setBarrier(false)}
function setDiff(){G.spdMul=G.soul.diff==='suave'?.88:G.soul.diff==='cruel'?1.12:1;S=calcStats()}
const STAGES={
  treino:{n:'O espantalho do trigal',go:()=>startTreino()},
  m0:{n:'Candúrnia  ·  O trigal',go:()=>startMapa(0)},
  m1:{n:'Candúrnia  ·  A cidade',go:()=>startMapa(1)},
  m2:{n:'Candúrnia  ·  O jardim do rei',go:()=>startMapa(2)},
  b0:{n:'Selo 1 / 3  ·  Bragamonte',go:()=>startBoss(0)},
  s0:{n:'O que Bragamonte deixou',go:()=>offerSkills(0,afterSkill)},
  b1:{n:'Selo 2 / 3  ·  Ozminda',go:()=>startBoss(1)},
  s1:{n:'O que Ozminda deixou',go:()=>offerSkills(1,afterSkill)},
  t0:{n:'A rua das lanternas',go:()=>startCross(0)},
  d:{n:'A escada dos espelhos',go:()=>startCross(1)},
  s2:{n:'O que as lanternas oferecem',go:()=>offerSkills(2,afterSkill)},
  b2:{n:'Selo 3 / 3  ·  Ermengar',go:()=>startBoss(2)},
  final:{n:'O quarto de cima',go:()=>startFinal()}};
function goStage(k,keep){if(!keep)G.talked=false;checkpoint(k);STAGES[k].go()}
function continueRun(){const o=loadSave();if(!o){toTitle();return}resetRun();for(const k of SAVE_K)if(o[k]!==undefined)G[k]=o[k];setDiff();P.hp=S.masks;goStage(o.stage,true)}
function newRun(){resetRun();playCut(PRO,startTest,'title')}
function toTitle(){resetRun();G.scene='title';Music.play('title');introStart(!toTitle.seen&&!/teste/.test(location.hash));toTitle.seen=true;titleMenu()}
function titleMenu(){const o=loadSave(),x=W/2-170,it=[];
  if(o)it.push({label:'CONTINUAR',sub:STAGES[o.stage].n,col:C.cyan,cb:continueRun});
  it.push({label:o?'NOVA JORNADA':'DESPERTAR',col:o?C.pink:C.cyan,cb:o?askNew:newRun},{label:'OPÇÕES',col:C.violet,cb:()=>{titleMenu();openOpt()}},{label:'CRÉDITOS',col:'#5f8a9c',cb:()=>{titleMenu();G.credOpen=true}});
  menu(it.map((m,i)=>({x,y:(o?372:392)+i*50+(o&&i?10:0),w:340,h:o&&!i?52:42,fs:20,...m})))}
function askNew(){const x=W/2-250;menu([{x,y:380,w:500,h:54,label:'APAGAR E RECOMEÇAR',sub:'a jornada salva será perdida',col:C.red,cb:()=>{wipeSave();newRun()}},{x,y:446,w:500,h:54,label:'VOLTAR',col:C.cyan,cb:titleMenu}])}

function resetFight(){
  eb.length=0;FORA.length=0;pb.length=0;lasers.length=0;haz.length=0;fx.length=0;floats.length=0;threads.length=0;bubbles.length=0;
  boss=MK[G.bi]();boss.max=Math.round(boss.max*S.bossHp);boss.hp=boss.max;boss.climax=false;
  P.hp=S.masks;P.en=100;P.lock=false;P.inv=1;P.dead=false;P.barA=0;P.cds={};P.parry=0;P.beam=0;P.bl=Math.min(100,(G.gift||0)+(G.bi<3?25*memN(G.bi):0));boss.stun=0;boss.strain=0;boss.tough=.24;SHARD=null;P.ch=0;BG.kick=0;motes.length=0;ACC.v=0;G.score=G.scoreBase;G.combo=G.comboT=0;G.fs={hits:0,graze:0,perf:0,tier:1,t:0};boss.lag=0;G.slow=0;Mus.energy=0;
  F.t=0;F.retry=false;F.said=false;F.boomed=false;F.slam=false;F.outcome='kill';
}
function startBoss(i){
  G.bi=i;G.scene='fight';resetFight();menu([]);warm();
  if(G.talked){F.state='enter';F.retry=true;Music.play(boss.music);return}
  F.state='dlg';Music.play('title');
  say(buildIntro(i),()=>{G.talked=true;checkpoint('b'+i);F.state='enter';F.t=0;Music.play(boss.music)});
}
function startDirector(){threads.length=0;threads.push({gen:director(boss,.7),wait:0})}
function* director(b,delay){
  yield delay;let bag=[],last=null,lp=-1;
  while(true){
    if(b.phase!==lp){bag=[];lp=b.phase}
    if(!bag.length){bag=shuffle(b.attacks[b.phase].slice());if(bag.length>1&&bag[bag.length-1]===last)bag.unshift(bag.pop())}
    const a=bag.pop();last=a;yield* a(b);yield Math.max(.5,1.3-b.phase*.25)}
}
function stepThreads(dt){
  for(let i=threads.length-1;i>=0;i--){const th=threads[i];th.wait-=dt;let g=0;
    while(th.wait<=0&&g++<60){const r=th.gen.next();if(r.done){threads.splice(i,1);break}th.wait+=r.value}}
}
function enterPhase(p){boss.stun=0;boss.strain=0;P.beam=0;SHARD={x:boss.x,y:boss.y+70,t:0};
  clearAll(true);threads.length=0;G.flash=.9;G.flashCol='#f1e6cd';G.shake=22;G.glitch=.8;G.slowmo=.7;G.zoom=1.6;A.phase();A.boom();spawnMotes(boss.x,boss.y+60,20);addScore(1000);if(boss.id<2||p<2)floatText(W/2,H/2-30,'O SELO RACHA',boss.col,30,1.5);Mus.energy=p;
  ringFx(boss.x,boss.y,boss.col,30,420,.8);if(boss.onPhase)boss.onPhase(p);bubble(boss.quips[p-1]);
  if(boss.id===2&&p===2)Music.play('b3b');
  threads.push({gen:director(boss,boss.id===2&&p===2?2.6:1.6),wait:0});
}
function playerDie(){if(boss.id===3){P.hp=S.masks;P.inv=2.5;bubble('Calma. Aqui você pode errar.');return}
  P.dead=true;A.setBarrier(false);F.state='dying';F.t=0;G.deaths++;A.die();
  burst(P.x,P.y,C.cyan,40,420,1,4);burst(P.x,P.y,'#f1e6cd',20,300,.8,3);ringFx(P.x,P.y,C.cyan,10,220,.8);
  G.shake=24;G.glitch=1;clearAll(true);threads.length=0;pb.length=0;bubbles.length=0;
}
function bossWin(o){if(boss.id===3){treinoFim();return}
  F.state='win';F.t=0;F.outcome=o;boss.stun=0;P.beam=0;SHARD=null;G.gift=0;G.outcomes[boss.id]=o;G.frags[boss.id]=true;checkpoint(boss.id===2?'final':'s'+boss.id);clearAll(true);threads.length=0;bubbles.length=0;
  G.slowmo=1;G.zoom=2;spawnMotes(boss.x,boss.y+60,40);addScore(2500);closeFight();Music.play(null);Music.sting('victory');A.win();G.flash=.6;G.flashCol=o==='devour'?C.orange:o==='mercy'?C.cyan:'#f1e6cd';
  F.boomed=false;F.said=false;if(o==='mercy')P.hp=Math.min(S.masks,P.hp+1);if(o==='devour')P.en=100;
}
function postCutFor(i,k){
  if(i===2)return[{art:'seal3',text:POST[2]}];
  const col={0:{kill:C.orange,mercy:C.cyan,devour:C.orange},1:{kill:'#8fc4b2',mercy:'#f1e6cd',devour:C.orange}}[i][k];
  return[{art:i?'seal2':'seal1',p:{k,col},acc:C.yellow,text:POST[i][k]}];
}
function afterBossDialog(){const i=boss.id;playCut(postCutFor(i,F.outcome),()=>showResult(i,()=>startRelic(i,()=>goStage(i===2?'final':'s'+i))),'calm')}

/* ---------- nota da batalha e recordes ---------- */
const RANKS={S:{n:'SOL A PINO',c:C.pink,t:'Não houve onde se esconder de você.'},A:{n:'FOGARÉU',c:C.yellow,t:'Viram o clarão do outro lado do muro.'},B:{n:'LAMPARINA',c:C.green,t:'Deu para enxergar o caminho.'},C:{n:'TOCO DE VELA',c:C.cyan,t:'Durou o que precisava durar.'}};
const PAR=[70,95,125];
function rankOf(i,f){const h=[50,38,26,14][f.hits]??4,t=clamp(25*(2-f.t/PAR[i]),0,25),p=Math.min(15,f.perf*3),k=(f.tier-1)*2.5,v=h+t+p+k;return v>=82?'S':v>=62?'A':v>=40?'B':'C'}
function loadRec(){try{const o=JSON.parse(localStorage.getItem('glitch_rec')||'{}');return{score:+o.score||0,ranks:Array.isArray(o.ranks)?o.ranks:[null,null,null]}}catch(_){return{score:0,ranks:[null,null,null]}}}
function closeFight(){const i=boss.id,r=rankOf(i,G.fs),o=loadRec(),pr=G.scoreBase;G.gain=G.score-pr;G.scoreBase=G.score;G.ranks[i]=r;
  G.best=!o.ranks[i]||'SABC'.indexOf(r)<'SABC'.indexOf(o.ranks[i]);if(G.best)o.ranks[i]=r;G.newRec=G.score>o.score;if(G.newRec)o.score=G.score;try{localStorage.setItem('glitch_rec',JSON.stringify(o))}catch(_){}}
let RS={t:0,i:0,cb:null,rows:[],k:0,st:false};
function showResult(i,cb){const f=G.fs,m=Math.floor(f.t/60),s=String(Math.floor(f.t%60)).padStart(2,'0');G.scene='result';
  RS={t:0,i,cb,k:0,st:false,rows:[['Máscaras partidas',f.hits,v=>v===0?'nenhuma':v],['Tempo de luta',1,()=>m+'m '+s+'s'],['Escudos perfeitos',f.perf],['Maior chama',f.tier,v=>'x'+Math.max(1,v)+'  '+TIERS[Math.max(1,v)].n]]};
  menu([])}
function resultUpdate(dt){RS.t+=dt;updatePlayer(dt,false);updateFx(dt);
  const k=Math.min(RS.rows.length,Math.floor(RS.t/.32));if(k>RS.k){RS.k=k;A.mote(k)}
  if(!RS.st&&(In.click||In.key)&&RS.t>.3){RS.t=Math.max(RS.t,2.5)}
  if(!RS.st&&RS.t>2.5){RS.st=true;RS.k=RS.rows.length;const q=RANKS[G.ranks[RS.i]];A.stamp();G.shake=14;G.zoom=1.5;burst(W-250,300,q.c,60,480,1.1,4);ringFx(W-250,300,q.c,30,260,.6);if(G.ranks[RS.i]==='S')A.win();
    menu([{x:W/2-150,y:548,w:300,h:50,label:'SEGUIR',fs:22,col:q.c,cb:RS.cb}])}
  else{updateMenu(dt);if(RS.st&&In.key&&UI.items.length&&UI.t>.2){const cb=UI.items[0].cb;menu([]);cb()}}}
function drawResult(){drawBg('rain');const col=[C.orange,C.cyan,'#a984a6'][RS.i];
  titleIn(BN[RS.i],W/2,84,38,col,RS.t);
  RS.rows.forEach((r,j)=>{const a=clamp((RS.t-j*.32)*5,0,1);if(!a)return;const v=Math.round(r[1]*clamp((RS.t-j*.32)*2.2,0,1)),y=216+j*54;
    T(r[0],90-20*(1-a),y,18,'#cccfc1','left',a);T(String(r[2]?r[2](v):v),500,y,20,'#f1e6cd','right',a,700);ctx.fillStyle=hexA(col,.25*a);ctx.fillRect(90,y+20,410,1)});
  if(RS.st){const R_=RANKS[G.ranks[RS.i]],q=clamp((RS.t-2.5)*6,0,1),z=lerp(2.6,1,q);ctx.save();ctx.translate(W-250,290);ctx.rotate(-.07);ctx.scale(z,z);ctx.globalAlpha=q;
    ctx.globalCompositeOperation='source-over';dGlow(0,0,170,R_.c,.4*q);ctx.globalCompositeOperation='source-over';TG(G.ranks[RS.i],0,0,150,R_.c,'center',900);ctx.restore();
    TG(R_.n,W-250,398,26,R_.c,'center');if(G.best)T('melhor nota até hoje',W-250,430,14,C.yellow,'center');
    T(R_.t,W/2,496,18,'#e1dcc7','center')}
  drawMenu();drawFx();drawPlayer()}
function afterSkill(){goStage(['m1','m2','b2'][G.skillBoss])}
function beginTutorial(){goStage('treino')}
function updateGame(dt){
  G.t+=dt;G.rainT+=dt*(G.rs||1);vidaUpdate(dt);Music.update(dt);
  if(In.credits){if(G.scene==='title'||(G.scene==='end'&&E.st==='stats'))G.credOpen=!G.credOpen}
  if(G.credOpen){updateFx(dt);if(In.click||In.key||In.skip)G.credOpen=false;return}
  const s=G.scene;
  if(s==='title'){updatePlayer(dt,false);updateFx(dt);titleUpdate(dt)}
  else if(s==='cross')crossUpdate(dt)
  else if(s==='cut'){updateFx(dt);cutUpdate(dt)}
  else if(s==='test'){TS.t+=dt;updatePlayer(dt,false);updateFx(dt);updateMenu(dt)}
  else if(s==='relic')relicUpdate(dt);
  else if(s==='mapa')mapaUpdate(dt);
  else if(s==='canto')cantoUpdate(dt);
  else if(s==='fight')fightUpdate(dt);
  else if(s==='skill'||s==='final'){G.skillT=(G.skillT||0)+dt;G.finalT=(G.finalT||0)+dt;updatePlayer(dt,false);updateFx(dt);updateMenu(dt)}
  else if(s==='result')resultUpdate(dt);
  else if(s==='end')endUpdate(dt);
}
function fightUpdate(dt){
  const st=F.state;F.t+=dt;updateFx(dt);
  if(TT.on&&In.skip){treinoFim(true);return}if(st==='treinado'){boss.t+=dt*.3;boss.y=Math.min(300,boss.y+40*dt);updatePlayer(dt,false);dialogUpdate(dt);return}
  if(!(boss.stun>0)){boss.t+=dt;boss.update(dt)}boss.flash=Math.max(0,boss.flash-dt);
  for(const b of bubbles)b.t+=dt;for(let i=bubbles.length-1;i>=0;i--)if(bubbles[i].t>bubbles[i].life)bubbles.splice(i,1);
  const showHp=(st==='dlg'||st==='enter')?boss.max*clamp((F.t-(st==='dlg'?99:0))/1.4,0,1):boss.hp;
  boss.hpShow=lerp(boss.hpShow,showHp,1-Math.exp(-9*dt));
  {const q=boss.hpShow/boss.max;boss.lag=q>boss.lag?q:Math.max(q,boss.lag-dt*.14)}
  if(!P.dead)updateMotes(dt);
  if(st==='dlg'){boss.enter=clamp(F.t/2.2,0,1);updatePlayer(dt,false);dialogUpdate(dt);updateMenu(dt);return}
  boss.enter=1;
  if(st==='enter'){updatePlayer(dt,true);updatePB(dt,false);if(!F.slam&&F.t>.12){F.slam=true;G.zoom=1.4;G.shake=14;A.boom()}if(F.t>1.9){F.state='play';F.t=0;if(boss.id===3)threads.push({gen:aula(boss),wait:.4});else startDirector()}return}
  if(st==='play'){
    G.time+=dt;G.fs.t+=dt;updateFeel(dt);for(const k in P.cds)P.cds[k]=Math.max(0,P.cds[k]-dt);const de=G.slow>0?dt*.45:dt;G.slow=Math.max(0,G.slow-dt);
    if(In.swap)swapActive();if(In.key&&G.active)useActive();if(In.burst)clarao();stunUpdate(dt);beamUpdate(dt);shardUpdate(dt);
    stepThreads(de);updatePlayer(dt,true);updatePB(dt,true);updateEB(de,true);updateLasers(de,true);updateHaz(de,true);
    if(F.state!=='play')return;
    const r=boss.hp/boss.max,ph=r<=boss.phaseAt[1]?2:r<=boss.phaseAt[0]?1:0;
    if(ph>boss.phase){boss.phase=ph;enterPhase(ph)}
    if(!bubbles.length&&Math.random()<dt*.07)bubble(pick(boss.idle));
    if(boss.hp<=0){boss.hp=0;bossWin('kill');return}
    if(!boss.climax&&boss.hp<=boss.max*.1)climaxStart();
    return}
  if(st==='choice'){updatePlayer(dt,false);updatePB(dt,false);dialogUpdate(dt);updateMenu(dt);return}
  if(st==='dying'){updateEB(dt,false);if(F.t>1.6)deadInit();return}
  if(st==='dead'){updatePlayer(dt,false);updateMenu(dt);return}
  if(st==='win'){
    updatePlayer(dt,false);updatePB(dt,false);const o=F.outcome;let tEnd=3.1;
    if(o==='kill'){
      if(F.t<3.1){G.shake=Math.max(G.shake,8+F.t*3);if(Math.random()<.5)burst(boss.x+rnd(-170,170),boss.y+rnd(-100,200),pick([boss.col,'#f1e6cd',C.cyan]),8,320,.8,3);
        boss.x+=rnd(-4,4);if(Math.random()<dt*14)A.boom()}
      if(F.t>=3.1&&!F.boomed){F.boomed=true;G.flash=1;G.flashCol='#f1e6cd';G.shake=30;A.boom();A.boom();burst(boss.x,boss.y+60,boss.col,90,620,1.6,5);ringFx(boss.x,boss.y+60,boss.col,20,600,1);boss.gone=true}}
    else if(o==='mercy'){tEnd=2.8;
      if(F.t<2.8){if(Math.random()<.9)fx.push({k:0,x:boss.x+rnd(-170,170),y:boss.y+rnd(-60,220),vx:rnd(-20,20),vy:rnd(-170,-60),life:1.5,max:1.5,col:pick([C.cyan,'#f1e6cd','#d2dbc5']),r:4});boss.flash=.05}
      if(F.t>=2.8&&!F.boomed){F.boomed=true;G.flash=.9;G.flashCol='#d2dbc5';burst(boss.x,boss.y+60,C.cyan,60,380,1.4,4);ringFx(boss.x,boss.y+60,C.cyan,20,500,1);boss.gone=true}}
    else{tEnd=2.6;
      if(F.t<2.6){for(let i=0;i<3;i++){const x=boss.x+rnd(-170,170),y=boss.y+rnd(-60,220);fx.push({k:0,x,y,vx:(P.x-x)*1.8,vy:(P.y-y)*1.8,life:.7,max:.7,col:pick([boss.col,C.orange,'#f1e6cd']),r:4})}G.shake=Math.max(G.shake,6)}
      if(F.t>=2.6&&!F.boomed){F.boomed=true;G.flash=1;G.flashCol=C.orange;burst(P.x,P.y,C.orange,60,420,1,4);ringFx(P.x,P.y,C.orange,20,500,1);boss.gone=true}}
    if(F.t>=tEnd+1.5&&!F.said){F.said=true;say(outcomeLines(boss.id,o),()=>afterBossDialog())}
    if(F.said){dialogUpdate(dt)}
    return}
}
function endUpdate(dt){
  E.t+=dt;updatePlayer(dt,false);updateFx(dt);
  if(E.st==='epi')dialogUpdate(dt);else updateMenu(dt);
}

/* ---------- desenho ---------- */
/* o corpo do guardião é animado "em dois", como desenho animado: 30 poses por segundo; tiros, alma e efeitos seguem na taxa cheia */
const COR={c:document.createElement('canvas'),t:-1,k:''};
/* o guardião é um boneco: sombra no palco e fios que sobem para o escuro */
function cordas(){if(!boss||boss.gone)return;const x=boss.x,y=boss.y,sx=x+(x-P.x)*.05;ctx.save();ctx.globalAlpha=.5*clamp(boss.enter,0,1);ctx.fillStyle='#0a0807';ctx.beginPath();ctx.ellipse(sx,452,230,26,0,0,TAU);ctx.fill();if(boss.id!==3)for(const q of[-1,-.36,.36,1]){const w=Math.sin(G.t*1.3+q*3)*5;for(const[c,l]of[[INK,4],['#b59c72',1.4]]){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.beginPath();ctx.moveTo(W/2+(x-W/2)*.4+q*150,-10-VY);ctx.quadraticCurveTo(x+q*190+w,y*.4,x+q*215,y-10);ctx.stroke()}}ctx.restore()}
function drawBossTwos(){
  if(F.state!=='play'){COR.t=-1;drawBossBody();return}
  ctx.save();bodyPose();
  const k=cv.width+'x'+cv.height+boss.theme,d=G.t-COR.t;
  if(COR.t<0||k!==COR.k||d<0||d>=.03){COR.k=k;COR.t=G.t;if(COR.c.width!==cv.width||COR.c.height!==cv.height){COR.c.width=cv.width;COR.c.height=cv.height}
    const main=ctx,x=COR.c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);campo(x);x.globalAlpha=1;ctx=x;try{drawBossBody()}finally{ctx=main}}
  telaToda(COR.c);ctx.restore();drawDizzy()}
function drawBossBody(){
  if(!boss||boss.gone)return;
  if(boss.enter<1){ctx.save();ctx.beginPath();for(let i=0;i<28;i++)if(((i*7919)%100)/100<boss.enter*1.15+Math.sin(G.t*20+i)*.08)ctx.rect(-VX,-VY+i*(H+2*VY)/28,W+2*VX,(H+2*VY)/28+1);ctx.clip();boss.draw();ctx.restore()}
  else boss.draw();
  if(boss.flash>0){ctx.globalCompositeOperation='source-over';dGlow(boss.x,boss.y+60,280,'#f1e6cd',Math.min(.35,boss.flash*4));ctx.globalCompositeOperation='source-over'}
}
/* até onde a alma vai, quando o cenário passa do campo: um pontilhado discreto, que aviva quando ela chega perto */
function limiteCampo(){if(VX<4&&VY<4)return;const lados=[];if(VX>=4)lados.push([0,0,0,H,P.x],[W,0,W,H,W-P.x]);if(VY>=4)lados.push([0,0,W,0,P.y],[0,H,W,H,H-P.y]);
  ctx.save();ctx.lineWidth=2;ctx.setLineDash([2,10]);ctx.lineCap='round';ctx.strokeStyle=BONE;for(const[a,b,c,d,dd]of lados){ctx.globalAlpha=.2+.45*clamp(1-dd/110,0,1);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}ctx.restore()}
function drawScene(){
  const s=G.scene;
  if(s==='title'){titleBg(G.introT);drawTitle();bloom(.2);if(G.introT>=IN.end)drawMenu();drawFx();if(G.introT>=IN.stamp+.9)drawPlayer()}
  else if(s==='cross')drawCross()
  else if(s==='cut'){cutDraw();drawFx()}
  else if(s==='test'){drawTest()}
  else if(s==='relic')drawRelic();
  else if(s==='mapa')drawMapa();
  else if(s==='canto')drawCanto();
  else if(s==='fight'){
    drawBg(boss.theme);dusk(F.state==='dlg'?.3:.46);cordas();drawBossTwos();drawTreino();drawWeak();drawHaz();drawLasers();drawEB();drawShard();drawPB();drawBeam();drawCharge();drawMotes2();drawFx();drawPlayer();
    bloom(G.bi===2?.17:.26);
    if(F.state==='play'&&P.hp===1&&S.masks>1){const a=(.16+.3*(P.pulse||0))*(CFG.red?.4:1),g=ctx.createRadialGradient(W/2,H/2,H*.42+VX*.6,W/2,H/2,H*.85+VX);g.addColorStop(0,'rgba(181,48,40,0)');g.addColorStop(1,`rgba(181,48,40,${a})`);ctx.fillStyle=g;cheia()}
    if(F.state==='play'||F.state==='enter')limiteCampo();
    if(F.state!=='dlg'&&F.state!=='choice'&&F.state!=='treinado')drawHUD(!(F.state==='win'&&F.said));drawBubbles();
    if(F.state==='treinado')drawDialog();if(F.state==='dlg'||F.state==='choice'){drawDialog();drawMenu();drawPlayer()}
    if(F.state==='enter'){const a=Math.min(1,F.t*3)*Math.min(1,(1.9-F.t)*3);
      const o=1-seg(F.t,1.5,.4,Ez.in),w=(W+2*VX)*1.1*seg(F.t,.05,.4)*o;ctx.save();ctx.translate(W/2,H/2);ctx.rotate(-.025);ctx.fillStyle='rgba(15,12,11,.86)';ctx.beginPath();ctx.moveTo(-w/2,-58);ctx.lineTo(w/2,-66);ctx.lineTo(w/2+20,62);ctx.lineTo(-w/2-20,56);ctx.fill();ctx.fillStyle=boss.col;ctx.fillRect(-w/2,-64,w,3);ctx.fillRect(-w/2,58,w,3);
      if(o>.02){titleIn(boss.name,0,6,58,boss.col,F.t-.12,{a:o});if(!F.retry)T(boss.sub.toLowerCase(),0,42,18,BONE,'center',a*o)}ctx.restore()}
    if(F.state==='dying'&&F.t>.4){const a=Math.min(1,(F.t-.4)*2);ctx.fillStyle=`rgba(15,12,11,${.4*a})`;cheia()}
    if(F.state==='dead'){drawDead();drawMenu();drawFx();drawPlayer()}
    if(F.state==='win'&&F.said)drawDialog();
  }
  else if(s==='skill'){
    drawBg('rain');const nm=BN[G.skillBoss],ok=G.outcomes[G.skillBoss];
    const des=G.skillBoss===2;titleIn(des?'O QUE AS LANTERNAS OFERECEM':'O QUE DEIXOU '+nm,W/2,80,36,[C.orange,C.cyan,'#a984a6'][G.skillBoss],G.skillT-.3);
    drawMenu();drawFx();drawPlayer()}
  else if(s==='result')drawResult();
  else if(s==='final'){drawFinal()}
  else if(s==='end'){
    if(E.st==='epi'){drawBg('rain');drawFx();drawPlayer();drawDialog()}else drawStats()}
}
function render(){
  campo(ctx);
  ctx.save();const sh=CFG.red?0:Math.min(G.shake,12)*.28;if(sh>.1)ctx.translate(rnd(-1,1)*sh,rnd(-1,1)*sh);
  if(G.zoom>0&&!CFG.red){const z=1+G.zoom*.022;ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-W/2,-H/2)}
  trWatch();drawScene();ctx.restore();ctx.globalAlpha=1;trDraw();
  if(G.flash>0){ctx.globalAlpha=Math.min(.4,G.flash*.45)*(CFG.red?.25:1);ctx.fillStyle=G.flashCol;cheia();ctx.globalAlpha=1}
  grain();
  if(G.credOpen)drawCredits();
  if(OV.kind)drawOverlay();
  if(!CFG.red&&G.aberr>.3)postAberr(G.aberr*.5);
  if(!CFG.red&&G.glitch>.3)postGlitch(Math.ceil(G.glitch*4),G.glitch*16);
}
let last=0;
function frame(ts){
  requestAnimationFrame(frame);
  const now=ts/1000;watchSpeed(now-(last||now));let dt=Math.min(.033,now-(last||now));last=now;
  syncPad();
  if(GIRE.matches){G.graceT=-9;autoPause();In.l=In.r=In.kz=In.kx=false;TP.id=null;Music.update(dt);clearIn();return} // em pé: tudo parado atrás do aviso
  if(G.paused||OV.kind){VT+=dt;Music.update(dt);G.shake=0;G.flash=0;G.glitch=0;G.aberr=0;updateMenu(dt,OV);clearIn();render();return}
  if(G.hitstop>0){G.hitstop-=dt;dt*=.12}
  else if(G.slowmo>0){G.slowmo-=dt;dt*=.35}
  updateGame(dt);render();clearIn();
}
toTitle();
/* ganchos de teste: só existem com #teste no endereço */
if(/teste/.test(location.hash))window.__g={G,F,D,In,UI,OV,CFG,CUT,E:()=>E,TS:()=>TS,get P(){return P},get boss(){return boss},get S(){return S},eb,haz,lasers,pb,fx,threads,
  step(n,dt=1/60){for(let i=0;i<n;i++){if(G.paused||OV.kind)updateMenu(dt,OV);else updateGame(dt);clearIn()}},
  render,ART,ENDINGS,PRO,POST,postCutFor,SK,LORE,MK,STAGES,goStage,toTitle,newRun,continueRun,loadSave,checkpoint,resetRun,setDiff,setPaused,openOpt,hurt,useActive,motes,rankOf,wrapChars,parseAcc,QUIZ,SOULS,perfect,calcStats,startFinal,startEnding,climaxStart,bossWin,playCut,offerSkills,CR:()=>CR,startCross,MP:()=>MP,TT,RL:()=>RL,CT:()=>CT,MEMS,PORTA,MUN,startMapa,startRelic,startCanto,startTreino,mpCam,tela,ctPos,LUM,mirTurn,mirTrace,MIR,LX,LY,GX,GY,TR,BLM,storyLines,introStart,openStory,LAMPS};
if(document.fonts)Promise.all(['400 20px "Londrina Solid"','900 20px "Londrina Solid"','500 20px Alegreya','700 20px Alegreya'].map(f=>document.fonts.load(f))).then(()=>{D.lines=null;CUT.lines=null}).catch(()=>{});
requestAnimationFrame(frame);
