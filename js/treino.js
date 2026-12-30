'use strict';
/* GLITCH — treino: Palhabrás, o espantalho, ensina a lutar lutando. Aqui ninguém perde. */
const PALHA='#d9a84a',CHITA=['#a63c26','#3f7a70'];
const TT={on:false,txt:null,t:0,k:0,n:1,alvo:null,passo:0};
/* saco de estopa costurado, panela amassada, palha de verdade: um espantalho que foi feito com cuidado */
const ESTOPA=['#6e5436','#b59260','#e6cb94'],LATA=['#26332f','#56706a','#a9c4b8'],TRAPO=['#2e140e','#6b3a26','#a5603c'],ALUZ='#f0b864';
const fiapos=(x,y,a,n,l,t,abre=.9)=>{for(let i=0;i<n;i++){const b=a+(i/(n-1)-.5)*abre+Math.sin(t*2.2+i*1.7)*.05,c=l*(.7+((i*7)%5)*.1),p=[[x,y],[x+Math.cos(b)*c,y+Math.sin(b)*c]];risco(p,INK,6);risco(p,i%3===0?'#f2d57e':i%3===1?PALHA:'#a87a2c',2.8)}};
const costura=(p,col='#f1e6cd')=>{for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],n=Math.max(2,Math.hypot(c-a,d-b)/11|0),x=(c-a)/n,y=(d-b)/n,l=Math.hypot(x,y)||1,u=-y/l*4.6,v=x/l*4.6;risco([p[i-1],p[i]],INK,1.8);for(let k=.5;k<n;k++){const q=a+x*k,w=b+y*k;risco([[q-u,w-v],[q+u,w+v]],INK,3.4);risco([[q-u,w-v],[q+u,w+v]],col,1.5)}}};
/* e.feliz: a lição deu certo; e.susto: levou tiro; e.cansa: os braços pararam */
function nonHead(t,s=1,e={}){ctx.save();ctx.scale(s,s);
  fiapos(-22,22,Math.PI*.72,9,48,t,1.1);fiapos(22,22,Math.PI*.28,9,48,t,1.1);
  // a cabeça de saco, amarrada no pescoço
  talho(()=>{ctx.beginPath();ctx.moveTo(-36,-34);ctx.bezierCurveTo(-50,-6,-46,22,-20,32);ctx.lineTo(20,32);ctx.bezierCurveTo(46,22,50,-6,36,-34);ctx.closePath()},ESTOPA,{d:13,t:'estopa',rim:ALUZ,lw:2.6});
  costura([[-34,-22],[-38,2],[-30,20]],'#e6cb94');
  talho(pl([[14,2],[34,-2],[36,18],[18,22]]),['#4a2a20','#8a4a34','#c2775a'],{d:5,t:'pano',lw:1.6});costura([[14,2],[34,-2],[36,18],[18,22],[14,2]]);
  palha_corda(-24,30,24,30);fiapos(0,34,Math.PI/2,7,20,t,2);
  // olhos de botão, com a luz por dentro
  const pisca=(t%4)<.14||e.cansa;
  for(const q of[-1,1]){const x=q*17,y=-14,r=e.susto?11:9.4;dGlow(x,y,23,C.yellow,e.cansa?.25:.65);bola(x,y,r+2,INK);bola(x,y,r,q<0?'#3a2a20':'#2a2018');ctx.strokeStyle='#8a6a48';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,r-2.4,0,TAU);ctx.stroke();
    if(e.feliz){risco([[x-5,y+2],[x,y-4],[x+5,y+2]],C.yellow,3)}else if(pisca){risco([[x-5,y],[x+5,y]],C.yellow,2.6)}else{const lx=clamp((P.x-480)/150,-2.6,2.6),ly=clamp((P.y-250)/200,-1.6,2.4);bola(x+lx,y+ly,e.susto?2.6:4,C.yellow);bola(x+lx-1,y+ly-1,1.4,'#fff6da')}
    risco([[x-3,y-r-1],[x+3,y+r+1]],'#d9c9a4',1.3)}
  // nariz de retalho e boca costurada
  cunha([[-4,-7],[4,-7],[0,5]],'#8a3a26');risco([[-4,-7],[0,5],[4,-7]],INK,1.6);
  if(e.susto){bola(0,15,8,INK);bola(0,16,4.6,'#3a1a10')}
  else{const boca=e.feliz?[[-21,9],[-11,17],[0,20],[11,17],[21,9]]:e.cansa?[[-17,17],[-6,14],[6,15],[17,18]]:[[-19,12],[-9,16],[0,13],[9,17],[19,11]];costura(boca,'#f1e6cd')}
  // a panela amassada que faz de chapéu, com o cabo torto
  talho(pl([[-44,-30],[-40,-62],[-28,-74],[-8,-72],[0,-64],[10,-76],[30,-72],[40,-60],[44,-30]]),LATA,{d:14,t:'ferro',rim:ALUZ,lw:2.6});
  talho(pl([[-56,-36],[56,-36],[58,-24],[-58,-24]]),LATA,{d:6,t:'ferro',rim:ALUZ});talho(pl([[42,-56],[86,-70],[90,-58],[46,-44]]),LATA,{d:6,t:'ferro',rim:ALUZ});bola(83,-63,3.4,INK);
  risco([[-30,-64],[-34,-42]],'#d4ead8',3);risco([[0,-64],[-4,-50],[4,-44]],INK,2.2);for(const q of[-44,-16,16,44]){bola(q,-30,3.4,INK);bola(q,-30,2,'#c9d8cc')}
  for(const[a,l]of[[18,12],[-22,8]])cunha([[a-3,-24],[a+3,-24],[a,-24+l]],'rgba(150,76,30,.85)');ctx.restore()}
function palha_corda(x0,y0,x1,y1){risco([[x0,y0],[0,y0+5],[x1,y1]],INK,9);risco([[x0,y0],[0,y0+5],[x1,y1]],'#c7a265',4.6);for(let x=x0+4;x<x1;x+=7)risco([[x,y0+1],[x+4,y0+6]],'#6b4f2a',1.4)}
function drawNon(b){const t=b.t,x=b.x,y=b.y,w=Math.sin(t*1.8)*.06;
  if(TT.k>(b.kv||0))b.tOk=G.t;b.kv=TT.k;if(b.hpv-b.hp>=4)b.tDo=G.t;b.hpv=b.hp;
  const cansa=F.state==='treinado',e={feliz:!cansa&&G.t-(b.tOk??-9)<.9,susto:!cansa&&G.t-(b.tDo??-9)<.22,cansa},cai=cansa?seg(F.t,0,1.2,Ez.io):0;
  ctx.save();ctx.translate(x,y);
  {const g=ctx.createRadialGradient(0,40,30,0,40,200);g.addColorStop(0,'rgba(10,6,4,.6)');g.addColorStop(1,'rgba(10,6,4,0)');ctx.fillStyle=g;ctx.fillRect(-220,-140,440,380)}
  talho(pl([[-10,0],[10,0],[13,334],[-11,334]]),['#24150c','#5a3c24','#8a6440'],{d:7,t:'madeira',rim:ALUZ});
  ctx.rotate(w);
  talho(pl([[-196,4],[196,-2],[196,12],[-196,18]]),['#24150c','#5a3c24','#8a6440'],{d:5,t:'madeira'});
  // braços: mangas de duas chitas, com palha saindo pelos punhos
  for(const q of[-1,1]){const a=Math.sin(t*3+q)*7-b.arm*46+cai*62,m=[q*114,2+a*.42+Math.sin(t*2+q)*3];
    fiapos(q*192,9+a,q>0?0:Math.PI,10,50,t,1.7);
    talho(pl([[q*30,-2],[m[0],m[1]-6],[q*192,-10+a],[q*198,28+a],[q*170,22+a],[m[0],m[1]+32],[q*92,m[1]+42],[q*62,42],[q*30,54]]),q>0?['#163a34','#3f7a70','#7ab4a4']:['#4a1610','#a63c26','#e07450'],{d:13,t:'pano',rim:ALUZ,lw:2.6});
    for(let i=0;i<4;i++){const k=.18+i*.22,X=q*lerp(34,186,k),Y=lerp(8,a,k*k);risco([[X,Y],[X+q*6,Y+30]],q>0?'rgba(10,34,30,.55)':'rgba(48,12,8,.55)',3)}
    costura([[q*36,26],[m[0],m[1]+14],[q*176,10+a]]);palha_punho(q*182,9+a,q)}
  // o casaco remendado
  talho(pl([[-54,-6],[54,-6],[62,62],[70,130],[50,118],[38,134],[20,120],[4,142],[-18,124],[-34,140],[-48,118],[-70,134],[-60,60]]),TRAPO,{d:18,t:'pano',rim:ALUZ,lw:2.8});
  for(const q of[[[-42,0],[-48,62],[-58,118]],[[40,0],[48,66],[56,112]],[[-20,96],[-26,132]],[[18,92],[22,116]]])risco(q,'rgba(30,10,6,.6)',3.4);
  // suspensórios, gola e cinto de corda
  for(const q of[-1,1]){talho(pl([[q*22,-6],[q*36,-6],[q*27,90],[q*15,90]]),['#2a2014','#5c4a2c','#94784a'],{d:4,t:'pano',lw:1.5});bola(q*21,84,5,INK);bola(q*21,84,3.2,'#e8c978');
    talho(pl([[0,4],[q*38,-8],[q*30,18]]),['#8d8270','#d6ccb2','#f7f0dc'],{d:4,lw:1.6,t:'pano'})}
  talho(pl([[-44,92],[-12,88],[-9,116],[-41,120]]),['#6e4a16','#c08f36','#ecc466'],{d:6,t:'pano',lw:1.8});costura([[-44,92],[-12,88],[-9,116],[-41,120],[-44,92]],'#3a2410');
  talho(pl([[24,28],[48,24],[52,50],[30,56]]),['#163a34','#3f7a70','#7ab4a4'],{d:5,t:'pano',lw:1.6});costura([[24,28],[48,24],[52,50],[30,56],[24,28]]);
  palha_corda(-58,96,62,96);risco([[20,100],[30,132]],'#c7a265',3.4);risco([[20,100],[18,128]],'#c7a265',3.4);fiapos(30,132,Math.PI/2,4,14,t);
  fiapos(-36,124,Math.PI/2+.2,6,32,t);fiapos(14,128,Math.PI/2-.1,7,34,t);fiapos(-6,-4,-Math.PI/2,7,18,t,2.4);
  // coração de lata: o ponto fraco
  const h=1+Math.max(0,Math.sin(t*4))*.08;ctx.save();ctx.translate(0,54);ctx.scale(h,h);dGlow(0,0,70,C.orange,.6);for(const[c,z]of[[INK,3.5],['#a63c26',2.9],[C.yellow,1.35]])heart(0,6,z,c);
  risco([[-13,-7],[-8,-13]],'#f08a60',3);for(const[a,c]of[[-12,4],[12,4],[0,14],[-14,-6],[14,-6]]){bola(a,c,2.6,INK);bola(a,c,1.5,'#f1e6cd')}ctx.restore();
  ctx.save();ctx.translate(e.susto?Math.sin(t*50)*3:0,-38+cai*14);ctx.rotate(-w*2+cai*.2+(e.feliz?Math.sin(G.t*14)*.09:0));nonHead(t,1.12,e);ctx.restore();
  // o corvo que ele deixa pousar no fim
  if(cansa&&F.t>1.6){const k=seg(F.t,1.6,1);ctx.save();ctx.translate(lerp(260,104,k),lerp(-130,8,k));bird(0,0,2,t,'#171215');ctx.restore()}
  ctx.restore()}
function palha_punho(x,y,q){risco([[x-q*4,y-19],[x,y],[x+q*6,y+19]],INK,11);risco([[x-q*4,y-19],[x,y],[x+q*6,y+19]],'#c7a265',5.4)}
function* n_palha(b){b.arm=1;for(let i=0;i<14;i++){sp(rnd(60,W-60),-16,Math.PI/2,rnd(120,160),{r:9,col:pick([PALHA,C.orange])});yield .26}yield .9}
function* n_leque(b){for(let k=0;k<3;k++){b.arm=1;A.warn&&A.warn();yield .5;const a=aim(b.x,b.y+60);for(let i=-3;i<=3;i++)sp(b.x,b.y+60,a+i*.2,185,{r:8,col:C.orange});yield .8}yield .5}
function* n_roda(b){for(let k=0;k<2;k++){b.arm=1;ring(b.x,b.y+54,16,140,k*.2,{r:8,col:PALHA});yield 1.1}yield .5}
function mkNon(){return{id:3,name:'PALHABRÁS',sub:'O ESPANTALHO DO TRIGAL',col:PALHA,theme:3,music:'calm',max:330,hp:330,hpShow:0,x:480,y:190,t:0,phase:0,flash:0,arm:0,enter:0,piso:1,phaseAt:[],
  update(dt){this.x=480+Math.sin(this.t*.6)*(TT.passo>5?90:34);this.y=190+Math.sin(this.t*1.4)*5;this.arm=Math.max(0,this.arm-dt*1.5);if(this.hp<this.piso)this.hp=this.piso},
  weak(){return{x:this.x,y:this.y+54,r:38}},hitTest(x,y){if(dist(x,y,this.x,this.y+54)<38)return 2;return Math.abs(x-this.x)<74&&y>this.y-90&&y<this.y+130?1:0},
  onHit(z,d){if(z===2)TT.crit++;if(d>=10)TT.lan++},draw(){drawNon(this)},
  attacks:[[n_palha,n_leque,n_roda]],quips:['','' ],idle:['Mais perto do coração. Não tenho outro.','Não peça desculpa. Atire.','Já vi soldado durar menos.'],retry:[''],intro:[],defeat:[]}}
MK[3]=mkNon;
function startTreino(){G.bi=3;G.scene='fight';resetFight();menu([]);boss.climax=true;boss.tough=99;TT.on=true;TT.txt=null;TT.alvo=null;TT.passo=0;F.state='dlg';Music.play('calm');const n=t=>({w:boss.name,c:PALHA,p:1.2,t});
  say([NAR('A lanterna se quebrou no meio do trigal. Perto dali, *Palhabrás*, o espantalho, agita os braços sem parar.'),n('Não chegue perto. Você é fogo, eu sou palha, e não consigo sair daqui.'),n('Se vai entrar na cidade, precisa saber lutar. Lá dentro ninguém vai ter paciência. *Eu tenho. É só o que eu tenho.*')],()=>{F.state='enter';F.t=0})}
function passo(s,n=1){TT.txt=parseAcc(s);TT.ln=null;TT.t=0;TT.k=0;TT.n=n;TT.crit=0;TT.lan=0;TT.passo++;A.pick()}
function feito(){A.ready();ringFx(P.x,P.y,C.yellow,10,150,.5);spawnMotes(boss.x,boss.y+60,6);floatText(P.x,P.y-40,pick(['ISSO','CERTO','MELHOR']),C.yellow,24,1)}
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
  b.hp=Math.max(b.hp,b.max*.62);b.piso=0;passo('Agora sem lição. *Lute até eu parar.*',0);yield 1.4;threads.push({gen:director(b,.2),wait:0})}
function treinoFim(pula){TT.on=false;TT.alvo=null;boss.climax=true;clearAll(!pula);threads.length=0;bubbles.length=0;P.beam=0;Object.assign(G,{score:0,scoreBase:0,combo:0,comboT:0,hits:0,grazes:0,time:0,perf:0,gift:0});
  if(pula){D.on=false;menu([]);goStage('m0');return}
  boss.hp=0;F.state='treinado';F.t=0;G.slowmo=.6;G.flash=.5;G.flashCol=C.yellow;A.win();Music.sting('victory');chips(boss.x,boss.y+60,40,[PALHA,C.yellow,BONE],420);const n=t=>({w:boss.name,c:PALHA,p:1.2,t});
  say([n('Meus braços pararam. *Faz ideia de como doíam?*'),n('Lá dentro é igual. Eles não querem lutar com você. Não conseguem parar sozinhos.'),n('O do portão se chama Bragamonte. Ele vai dizer que cumpria ordens. É verdade, e não resolve nada.'),NAR('Palhabrás se senta no trigo. Um corvo pousa no ombro dele, *e ele deixa*.')],()=>goStage('m0'))}
function drawTreino(){if(!TT.on||!TT.txt||F.state!=='play')return;TT.t+=1/60;if(!TT.ln)TT.ln=wrapChars(TT.txt,640,21);const a=seg(TT.t,0,.4),y=372;
  ctx.save();ctx.globalAlpha=.62*a;ctx.fillStyle='#0f0c0b';ctx.fillRect(130,y-30,700,TT.ln.length*30+(TT.n>1?46:24));ctx.restore();drawRuns(TT.ln,W/2,y,30,21,TT.t*50,BONE,C.yellow,'center');
  if(TT.n>1)for(let i=0;i<TT.n;i++){const x=W/2+(i-(TT.n-1)/2)*(TT.n>8?18:30),yy=y+TT.ln.length*30+2,on=i<TT.k;if(on)flame(x,yy+4,5,C.yellow,G.t+i);else{ctx.fillStyle='rgba(241,230,205,.35)';ctx.beginPath();ctx.arc(x,yy,3,0,TAU);ctx.fill()}}
  if(TT.alvo){const q=TT.alvo,x=q.x+Math.sin(G.t*3)*6,yy=q.y+Math.cos(G.t*2.3)*6;dGlow(x,yy,60,C.yellow,.8+.2*Math.sin(G.t*8));flame(x,yy,8,C.yellow,G.t)}
  if(!TOUCH)T('S pula o treino',W-24,H-12,14,BONE,'right',.5)}
