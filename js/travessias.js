'use strict';
/* GLITCH — travessias: o caminho entre um guardião e outro, com um enigma em cada um
   0: a rua das lanternas (memória)   1: a escada dos espelhos (luz e reflexo) */
const LAMPS=[
  {n:'TRIGÚRCIA',t:'*Trigúrcia*, a padeira. Deixou a massa crescendo e saiu só para varrer a calçada.'},
  {n:'BADALÉM',t:'*Badalém*, o sineiro. Foi o primeiro a perceber que faltava uma nota.'},
  {n:'QUIRIANA',t:'*Quiriana* vendia galinhas e nunca errou uma conta. Está parada no sete.'},
  {n:'TOLMÉRIO',t:'*Tolmério*, o irmão do porteiro. Naquela noite, estava do lado de fora.'},
  {n:'ERMENGAR',t:'*Ermengar*. A lanterna do rei é igual às outras. Ele fez questão disso.'}];
const LX=i=>160+i*160,LY=i=>262+Math.sin(i*2.1)*20;
/* espelhos: r = '/' ou '\\' que resolve; os outros são distração */
const MIR=[
  {src:4,door:3,m:[[3,4,'/'],[3,1,'/'],[6,1,'\\'],[6,3,'\\'],[5,4,0],[1,1,0]],c:[[3,2],[5,1]],flip:[1,0,1,1,0,1]},
  {src:0,door:4,m:[[2,0,'\\'],[2,3,'\\'],[5,3,'/'],[5,1,'/'],[7,1,'\\'],[7,4,'\\'],[4,0,0],[8,3,0],[0,3,0]],c:[[2,2],[5,2],[7,3]],flip:[1,1,0,1,1,0,0,1,0]}];
const GX=c=>192+c*72,GY=r=>150+r*66;
let CR={i:0,st:'walk',t:0};
function startCross(i){G.scene='cross';menu([]);Music.play('calm');CR={i,st:'walk',t:0,rt:0,n:0,err:0,seq:[],pos:0,lit:[0,0,0,0,0],mine:0,lv:0,m:[],note:0,hint:0,rot:0};
  crSay(i?'A escada do rei desce por dentro da rocha. Alguém numerou os degraus a giz, com letra de criança. *Os números continuam com letra de adulta.*':'A rua das lanternas leva ao salão de *Ozminda*.')}
function crSay(s){CR.txt=parseAcc(s);CR.lines=null;CR.tt=0}
const crRead=()=>CR.tt*42>=CR.txt.length;
function crossEnd(skip){if(CR.over)return;CR.over=true;if(!skip){G.score+=CR.err?1500:2500;G.scoreBase=G.score}goStage(CR.i?'s2':'b1')}
/* --- lanternas --- */
function lampRound(){CR.st='show';CR.rt=-.7;CR.pos=0;CR.lit=[0,0,0,0,0];const n=3+CR.n,o=shuffle([0,1,2,3,4]);CR.seq=o.slice(0,n)}
function lampHit(i){if(CR.st!=='echo')return;CR.lit[i]=1;CR.rt=0;
  if(CR.seq[CR.pos]===i){A.tone(A.penta(i+3),.5,'triangle',.1);ringFx(LX(i),LY(i),C.yellow,14,70,.5);burst(LX(i),LY(i),C.yellow,10,160,.6,3);CR.pos++;
    if(CR.pos>=CR.seq.length){CR.n++;CR.st=CR.n>=3?'own':'name';CR.rt=0;A.win();crSay(CR.n>=3?'Há um sexto gancho, vazio. O nome gravado embaixo foi raspado pelo tempo. *Só se lê a primeira letra: A.*':LAMPS[CR.seq[CR.seq.length-1]].t)}}
  else{CR.err++;A.lock();G.shake=8;CR.st='wrong';CR.rt=0;crSay(CR.err>1?'De novo. Desta vez, *a lanterna certa vai piscar* para ajudar.':'Não foi essa a ordem. Escute de novo.')}}
/* --- espelhos --- */
function mirLoad(){const L=MIR[CR.lv];CR.st='mir';CR.rt=0;CR.m=L.m.map(([c,r,s],i)=>{const want=s==='/'?1:0,v=s?(L.flip[i]?1-want:want):L.flip[i];return{c,r,s,want,v,a:v?-Math.PI/4:Math.PI/4}});mirTrace()}
function mirTrace(){const L=MIR[CR.lv];let c=-1,r=L.src,dx=1,dy=0,n=0;const p=[[GX(-1)-60,GY(r)]],lit=new Set();
  while(n++<80){c+=dx;r+=dy;if(c<0||c>8||r<0||r>4){p.push([GX(c)+dx*(c>8?24:-10)*(dx?1:0),GY(r)+dy*-10]);break}
    L.c.forEach((q,i)=>{if(q[0]===c&&q[1]===r)lit.add(i)});const m=CR.m.find(m=>m.c===c&&m.r===r);if(m){p.push([GX(c),GY(r)]);[dx,dy]=m.v?[-dy,-dx]:[dy,dx]}}
  CR.path=p;CR.can=lit;CR.open=c>8&&r===L.door;return CR.open&&lit.size===L.c.length}
function mirTurn(i){if(CR.st!=='mir')return;const m=CR.m[i];m.v=1-m.v;CR.rot++;A.tone(300+m.r*60,.12,'triangle',.07);ringFx(GX(m.c),GY(m.r),C.cyan,10,46,.3);
  if(mirTrace()){CR.st='door';CR.rt=0;CR.lv++;A.win();G.flash=.25;G.flashCol=C.yellow;const x=GX(9)-10,y=GY(MIR[CR.lv-1].door);burst(x,y,C.yellow,40,320,1,4);ringFx(x,y,C.yellow,20,240,.8);
    if(CR.lv>1)CR.ver=.9;else crSay('Na parede, a letra do rei: *Bragamonte fecha. Ozminda vigia. Eu desço. Ninguém conta à menina.*')}}
function crossUpdate(dt){
  CR.t+=dt;CR.rt+=dt;CR.tt+=dt;parUpdate(dt);fliesUpdate(dt,Math.abs(crVel())*3);updatePlayer(dt,false);updateFx(dt);if(CR.over)return;
  if(In.skip){crossEnd(true);return}
  const go=(In.click||In.key);if(CR.ver&&(CR.ver-=dt)<=0){CR.ver=0;c3Plano('pTranca','*Está trancada por dentro.*',5.4,()=>{if(C3.sem)return;crossEnd()});return} // a última porta: as mãos de um lado, a tranca do outro
  if(CR.st==='walk'){const d=6.4;if(!CR.i){const pos=crPos();for(let k=0;k<9;k++){const x=500+k*330-pos;if(x<P.x&&!(CR.wl||(CR.wl=[]))[k]){CR.wl[k]=G.t;if(x>-40)A.mote(k)}}}
    if(go&&CR.t>.5){if(!crRead())CR.tt=99;else CR.t=Math.max(CR.t,d)}
    if(CR.t>=d){if(CR.i){crSay('Nos patamares há cacos dos vitrais de Ozminda. *Gire os espelhos* e leve a luz até a porta, passando pelas velas.');mirLoad()}else{crSay('Cada lanterna guarda um nome. *Escute a ordem* em que elas se acendem e toque nelas na mesma ordem.');lampRound()}}
    return}
  if(!CR.i){
    CR.lit=CR.lit.map((v,i)=>CR.st==='own'||CR.st==='name'?lerp(v,CR.st==='own'||CR.seq.includes(i)?.9:0,1-Math.exp(-5*dt)):Math.max(0,v-dt*2.1));
    if(CR.st==='show'&&(CR.n||CR.err||crRead()||CR.rt>0)){const st=.62,k=Math.floor(CR.rt/st);if(CR.rt>=0&&k>=CR.pos&&CR.pos<CR.seq.length){const i=CR.seq[CR.pos++];CR.lit[i]=1;A.tone(A.penta(i+3),.45,'sine',.09);ringFx(LX(i),LY(i),C.orange,10,50,.4)}
      if(CR.pos>=CR.seq.length&&CR.rt>CR.seq.length*st+.1){CR.st='echo';CR.pos=0;CR.rt=0}}
    else if(CR.st==='show')CR.rt=Math.min(CR.rt,-.3);
    else if(CR.st==='echo'){CR.hov=-1;for(let i=0;i<5;i++)if(dist(In.mx,In.my,LX(i),LY(i))<62)CR.hov=i;if(In.num&&In.num<6)lampHit(In.num-1);else if(In.click&&CR.hov>=0)lampHit(CR.hov)}
    else if(CR.st==='wrong'){if(CR.rt>1.6){CR.st='show';CR.rt=-.3;CR.pos=0}}
    else if(CR.st==='name'){if(CR.rt>.8&&((go&&crRead())||CR.rt>7))lampRound();else if(go)CR.tt=99}
    else if(CR.st==='own'){CR.mine=seg(CR.rt,1,1.4);if(CR.rt>1&&!CR.rung){CR.rung=1;A.perfect();ringFx(W/2,470,C.cyan,10,260,1)}if(CR.rt>2&&((go&&crRead())||CR.rt>11))crossEnd();else if(go)CR.tt=99}
  }else{
    for(const m of CR.m)m.a=lerp(m.a,m.v?-Math.PI/4:Math.PI/4,1-Math.exp(-14*dt));
    CR.hov=-1;CR.m.forEach((m,i)=>{if(Math.abs(In.mx-GX(m.c))<34&&Math.abs(In.my-GY(m.r))<32)CR.hov=i});
    if(CR.st==='mir'){if(In.click&&CR.hov>=0)mirTurn(CR.hov);else if(In.num&&In.num<=CR.m.length)mirTurn(In.num-1);else if(go)CR.tt=99}
    else if(CR.st==='door'&&CR.rt>.9){if((go&&crRead())||CR.rt>9){if(CR.lv>=MIR.length)crossEnd();else{mirLoad();crSay('Mais um patamar. A vela só acende se a luz *passar por ela*.')}}else if(go)CR.tt=99}
  }}
const crPos=()=>2700*Ez.io(clamp(CR.t/6.4,0,1));
function crTown(k,base,seed,sc,ink,edge,pos){const x=-(pos%W);for(const o of VX?[-W,0,W,2*W]:[0,W]){ctx.save();ctx.translate(x+o,0);plate(k,q=>town(q,base,seed,ink,edge,'#db8f32',.12,sc),false);ctx.restore()}if(VY){ctx.fillStyle=ink;faixa(H-1,VY+1)}}
function crText(y=H-56){ctx.fillStyle='rgba(15,12,11,.8)';const g=ctx.createLinearGradient(0,y-70,0,y-6);g.addColorStop(0,'rgba(15,12,11,0)');g.addColorStop(1,'rgba(15,12,11,.92)');ctx.fillStyle=g;faixa(y-70,H+VY-y+70);
  if(!CR.lines)CR.lines=wrapChars(CR.txt,800,21);drawRuns(CR.lines,W/2,y-(CR.lines.length-1)*14,30,21,CR.tt*42,'#eadfc8',C.yellow,'center')}
function drawCross(){
  if(CR.i){drawStairs();return}
  const pos=crPos(),walk=CR.st==='walk';
  ctx.fillStyle='#191819';cheia();wheel('wc',700,120,BG.a,x=>rays(x,0,0,90,800,70,'#4a3b34',.6,9));
  plate('crs',x=>{x.fillStyle='#d9c79c';x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,q=58+((i*7)%4);x.lineTo(700+Math.cos(a)*q,120+Math.sin(a)*q)}x.fill()});dGlow(700,120,230,'#eec463',.13);
  crTown('crf',470,17,.8,'#221d1c','#4f3d33',pos*.25+PLX.x*20);crTown('crn',560,23,1.25,'#16110f','#7a5a40',pos*.6+PLX.x*40);
  ctx.fillStyle=INK;faixa(556,H+VY-556);ctx.fillStyle='#6b4630';for(let i=0;i<14;i++){const x=((i*83-pos)%(W+160)+W+160)%(W+160)-80;for(const o of VX?[-W-160,0,W+160]:[0])ctx.fillRect(x+o,566+(i%4)*9,50,1.6)}
  if(walk){ // o povo, parado no último gesto
    for(let k=0;k<9;k++){const x=500+k*330-pos;if(x<-90-VX||x>W+90+VX)continue;const on=(CR.wl||[])[k],e=on?Ez.back(clamp((G.t-on)/.5,0,1)):0;ctx.strokeStyle='#6b5a4c';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,558);ctx.lineTo(x,340);ctx.lineTo(x+34,340);ctx.stroke();lampS(x+34,362,1+e*.12,on?C.yellow:null);if(on)dGlow(x+34,380,190*e,C.orange,.45);
      const fx_=x+150;dGlow(fx_,500,120,C.orange,.16);sFig(fx_,552,1.3,'#3d2b22',{hollow:true,arm:Math.sin(G.t*3+k)*1.2});if(k%3===0){ctx.strokeStyle='#5a4030';ctx.lineWidth=5;const a=Math.sin(G.t*3+k)*.25;ctx.save();ctx.translate(fx_+26,505);ctx.rotate(.25+a);ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(0,52);ctx.stroke();ctx.beginPath();ctx.moveTo(-12,62);ctx.lineTo(0,42);ctx.lineTo(12,62);ctx.fillStyle='#5a4030';ctx.fill();ctx.restore()}}
    bird(W*.2+CR.t*90,190+Math.sin(CR.t*2)*24,1.3,G.t,'#0d0a09');drawMotes(C.yellow,.4,1,1);drawFlies();drawFx();drawPlayer();bloom();crText();crSkip();return}
  const e=Ez.back(clamp((CR.t-6.4)/.7,0,1)),dy=(1-e)*-330;
  ctx.strokeStyle='#8a7458';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-VX,150-VX*.12+dy);if(VX)ctx.lineTo(0,150+dy);else ctx.moveTo(0,150+dy);for(let i=0;i<5;i++)ctx.quadraticCurveTo(LX(i)-80,186+dy,LX(i),172+dy);ctx.quadraticCurveTo(W-60,190+dy,W,150+dy);if(VX)ctx.lineTo(W+VX,150-VX*.12+dy);ctx.stroke();
  for(let i=0;i<5;i++){const x=LX(i),sw=Math.sin(G.t*1.1+i)*.05+(CR.st==='wrong'?Math.sin(CR.rt*30+i)*.12*Math.max(0,1-CR.rt):0),l=CR.lit[i],hv=CR.st==='echo'&&CR.hov===i,help=CR.st==='echo'&&CR.err>1&&CR.seq[CR.pos]===i?.25+.2*Math.sin(G.t*5):0,L=Math.max(l,help);
    ctx.save();ctx.translate(x,172+dy);ctx.rotate(sw);ctx.strokeStyle='#8a7458';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,LY(i)-200);ctx.stroke();const c=CR.st==='wrong'?C.red:C.yellow,s=1.9*(1+l*.12+(hv?.08:0));if(L>.02)dGlow(0,LY(i)-172,170,c,.75*L);lampS(0,LY(i)-172,s,L>.12?c:null);
    ctx.restore();const na=Math.max(l,hv?.75:.32);T(LAMPS[i].n,x,LY(i)+62+dy,17,BONE,'center',na,700,FT)}
  for(let i=0;i<3;i++){const x=W/2+(i-1)*30;if(i<CR.n){dGlow(x,60,40,C.yellow,.5);flame(x,64,7,C.yellow,G.t+i)}else{ctx.fillStyle='rgba(241,230,205,.3)';ctx.beginPath();ctx.arc(x,66,3,0,TAU);ctx.fill()}}
  // a sexta, caída, sem nome
  ctx.save();ctx.translate(W/2,474);ctx.rotate(lerp(1.35,0,Ez.io(CR.mine))+(1-CR.mine)*0);if(CR.mine>.02)dGlow(0,0,260*CR.mine,C.cyan,.7);lampS(0,-CR.mine*34,1.5,CR.mine>.4?C.cyan:null);ctx.restore();
  if(CR.st==='echo'&&CR.rt<2.4)T('agora você',W/2,404,22,BONE,'center',Math.min(1,CR.rt*4)*(1-seg(CR.rt,1.8,.6)),700,FT);
  wind('folha',['#5a4030','#6b4630','#3d2b22'],.5,.7);drawMotes(C.yellow,.35,1,1);drawFx();drawPlayer();bloom();crText();crSkip()}
function crSkip(){if(!TOUCH)T('S pula',W-24,24,14,BONE,'right',.4*(1-seg(CR.t,5,1)))}
function drawStairs(){
  ctx.fillStyle='#17131a';cheia();
  if(CR.st==='walk'){const u=230*Ez.io(clamp(CR.t/6.4,0,1)),f=u%1,n0=Math.floor(u),sw=112,sh=58;
    ctx.save();ctx.translate(-u*22%W,0);ctx.restore();plate('strb',x=>{x.fillStyle='#17131a';cheia(x);rays(x,480,320,120,900,80,'#3b2d47',.7,14)});
    const al=Math.ceil(VX/sw);for(let i=-6-al;i<8+al;i++){const n=n0+i,x=W/2+(i-f)*sw-60,y=390+(i-f)*sh;if(n<0)continue;ctx.fillStyle=n%2?'#1c1620':'#130f13';ctx.fillRect(x,y,sw+1,H+VY*2);ctx.fillStyle='#7d6488';ctx.fillRect(x,y,sw+1,2.4);ctx.fillRect(x,y,2,sh);
      if(n>0&&n<=200){const v=Math.abs(crVel())<9?1:.35;T(String(n),x+sw/2,y+30,24,'#e6dcc6','center',.8*v,700,FT)}if(n%8===0){lampS(x+20,y-120,.9,n<60?C.orange:null)}}
    for(let i=0;i<10;i++){const v=crVel();if(v<8)break;const y=(i*71+G.t*900)%H;ctx.fillStyle='rgba(241,230,205,.09)';ctx.save();ctx.translate((i*137)%(W+2*VX)-VX,y);ctx.rotate(.48);ctx.fillRect(0,0,v*3,2);ctx.restore()}
    drawMotes('#a984a6',.5,-1,3);drawFlies();drawFx();drawPlayer();bloom();crText();crSkip();return}
  ctx.fillStyle='#1a151d';cheia();wheel('wm',480-PLX.x*14,300,BG.a*1.4,x=>rays(x,0,0,300,800,80,'#33273d',.65,18));wind('caco',['#4a3a58','#5a4a3e','#3c5a54'],.5,.7);
  plate('mirb',x=>{x.fillStyle='#110d12';x.fillRect(120,104,720,374);x.strokeStyle='#5d4a66';x.lineWidth=3;x.strokeRect(120,104,720,374);
    x.fillStyle='#2c2333';for(let r=0;r<5;r++)for(let c=0;c<9;c++){x.beginPath();x.arc(192+c*72,150+r*66,2,0,TAU);x.fill()}});
  const L=MIR[Math.min(CR.st==='door'?CR.lv-1:CR.lv,MIR.length-1)],op=CR.st==='door'?seg(CR.rt,.1,.8):0;
  // porta
  const dx=842,dy=GY(L.door);ctx.fillStyle=INK;ctx.fillRect(dx-6,dy-46,62,92);ctx.fillStyle='#0a0807';ctx.fillRect(dx,dy-40,50,80);if(op>0||CR.open)dGlow(dx+25,dy,op?260*op:60,C.yellow,op?.8:.35);if(op>0){ctx.fillStyle='#f6e2ab';ctx.fillRect(dx,dy-40,50,80)}ctx.fillStyle='#6b4a34';ctx.fillRect(dx,dy-40,50*(1-op),80);ctx.fillStyle='#a07a50';ctx.fillRect(dx+4,dy-34,Math.max(0,42*(1-op)),3);ctx.fillRect(dx+4,dy+31,Math.max(0,42*(1-op)),3);if(op<.5){ctx.fillStyle=C.yellow;ctx.beginPath();ctx.arc(dx+38*(1-op),dy,3.4,0,TAU);ctx.fill()}
  // feixe
  const p=CR.path,draw=(w,c,a)=>{ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='round';ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke()};
  ctx.save();ctx.globalCompositeOperation='lighter';draw(26,C.orange,.07);draw(14,C.orange,.13);draw(7,C.yellow,.3);ctx.restore();draw(2.8,'#fbeec8',1);ctx.globalAlpha=1;
  let len=0;const sg=p.slice(1).map((q,i)=>{const l=Math.hypot(q[0]-p[i][0],q[1]-p[i][1]);len+=l;return l});for(let k=0;k<Math.floor(len/110)+1;k++){let d=(G.t*230+k*110)%len;for(let i=0;i<sg.length;i++){if(d<=sg[i]){const u=d/sg[i];dGlow(lerp(p[i][0],p[i+1][0],u),lerp(p[i][1],p[i+1][1],u),15,C.yellow,.9);break}d-=sg[i]}}
  lampS(92,GY(L.src),1.3,C.yellow);
  L.c.forEach((q,i)=>{const x=GX(q[0]),y=GY(q[1]),on=CR.can.has(i);ctx.fillStyle=INK;ctx.fillRect(x-7,y-2,14,22);ctx.fillStyle=on?BONE:'#7b6d5c';ctx.fillRect(x-5,y,10,18);if(on){dGlow(x,y-8,60,C.orange,.6);flame(x,y-6,6,C.orange,G.t+i)}else{ctx.fillStyle=INK;ctx.fillRect(x-1,y-6,2,6)}});
  const stuck=CR.st==='mir'&&CR.rt>40?CR.m.findIndex(m=>m.s&&m.v!==m.want):-1;
  CR.m.forEach((m,i)=>{const x=GX(m.c),y=GY(m.r),hv=CR.hov===i&&CR.st==='mir',s=hv?1.15:1;if(hv||i===stuck)dGlow(x,y,58,C.cyan,hv?.5:.3+.25*Math.sin(G.t*5));ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(m.a);ctx.fillStyle=INK;ctx.fillRect(-32,-8,64,16);ctx.fillStyle='#8fc4b2';ctx.beginPath();ctx.moveTo(-28,-4);ctx.lineTo(25,-5);ctx.lineTo(28,3);ctx.lineTo(-26,4);ctx.fill();ctx.fillStyle='#e9f1e2';ctx.fillRect(-22,-3,30,1.8);ctx.restore()});
  drawMotes('#a984a6',.4,1,.7);drawFx();drawPlayer();bloom();crText();crSkip()}
const crVel=()=>{const e=.05,g=t=>230*Ez.io(clamp(t/6.4,0,1));return(g(CR.t+e)-g(CR.t-e))/(2*e)*.3};

/* ---------- a história até aqui: resumo em língua simples, cresce com a jornada ---------- */
function storyLines(){const o=G.outcomes,L=['Em Candúrnia, cada pessoa tem uma lanterna com o próprio nome.',
  'O rei Ermengar cantava para a filha, Avelim, e parou uma nota antes do fim. A nota virou *a Teima*: quem a ouve fica preso no que estava fazendo.',
  'Ele a prendeu no corpo e se fechou atrás de três selos. Disse *já volto*. Faz trezentos anos.',
  'Você é a chama de uma lanterna que caiu no trigal. Se os selos se abrirem, alguém pode terminar a canção.'];
  const how={mercy:'foi *libertado*',devour:'foi *apagado*, e a luz dele agora é sua',kill:'caiu lutando'};
  ['*Bragamonte*, que fechou o portão com gente do lado de fora,','*Ozminda*, que aceitou ficar cega para vigiar a lanterna,','*Ermengar*, que não teve coragem de subir,'].forEach((n,i)=>{if(o[i])L.push(n+' '+(i===1?how[o[i]].replace('libertado','libertada').replace('apagado','apagada').replace('dele','dela'):how[o[i]])+'.')});
  if(memN())L.push('Memórias encontradas: *'+memN()+' de 9*.'+(memN()===9?' Você saiu da última lanterna de Avelim.':''));const s=G.scene;L.push('*Agora:* '+(s==='final'?'decida o que fazer com a Teima.':s==='end'?'a história terminou. Há outros finais.':o[2]?'suba ao quarto de Avelim.':o[1]?'desça a escada até o trono do rei.':o[0]?'atravesse a cidade até o salão de Ozminda.':'passe por Bragamonte, no portão.'));return L}
function openStory(){ovMenu('hist',[{x:W/2-150,y:566,w:300,h:46,label:'VOLTAR',fs:20,col:C.yellow,cb:openPause}])}
function drawStory(t){const e=Ez.back(clamp(t/.5,0,1));ctx.save();ctx.translate(0,(1-e)*(H+VY)+Math.sin(VT*1.2)*3);const c=MINF>0;paper(c?30:120,34,c?900:720,512,PAPER,C.orange,10,12);T('A HISTÓRIA ATÉ AQUI',W/2,76,28,INK,'center',1,900,FT);let y=c?116:122;const now=storyLines();
  now.forEach((l,i)=>{const ln=wrapChars(parseAcc(l),c?860:630,17);drawRuns(ln,c?50:165,y,24,17,999,i===now.length-1?'#7a2416':'#2c211b','#a5301f','left');y+=c?ln.length*MINF*1.2+4:ln.length*24+9});ctx.restore()}
