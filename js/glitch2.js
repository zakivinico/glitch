'use strict';
/* GLITCH — Glitch 2 (NEON): a mesma noite vista pelo prédio. A chama agora é um sinal correndo nos fios.
   Estado próprio em G2; o progresso fica em SAGA.marca.glitch2 e a partida do Glitch 1 não é tocada. */
const G2D={suave:{vida:6,vel:.84,aviso:1.3,hp:.78},normal:{vida:4,vel:1,aviso:1,hp:1},cruel:{vida:3,vel:1.12,aviso:.86,hp:1.15}};
const G2={tela:'titulo',t:0,tt:0,etapa:0,dif:'normal',ajuda:false,deus:false,mortes:0,mortesAqui:0,golpes:0,tempo:0,tiros:[],meus:[],ini:[],perigos:[],fios:[],gens:[],chefe:null,p:null,
  restos:[],bts:[],sel:0,texto:null,cmd:{},eixo:{x:0,y:0},teclas:{},modo:'mouse',alvo:{x:480,y:540},dedo:null,hist:[],ht:0,volta:null,licao:null,onda:0,fila:[],aviso:'',avisoT:0,vitoria:0};

PAPEIS.push(
  {id:'g2-porteiro',jogo:2,n:'RELATÓRIO · PORTARIA',tipo:'relatório',t:'14/11/1998, 21:47. O interfone da portaria toca. Brás Monte, porteiro de plantão, não atende. O motivo não consta.'},
  {id:'g2-olho',jogo:2,n:'RELATÓRIO · CORREDOR',tipo:'relatório',t:'14/11/1998, 21:52. Passos no corredor. Dona Ozana, vizinha, olha pelo olho mágico. Declaração à polícia: "Não vi nada."'},
  {id:'g2-arquivo',jogo:2,n:'RELATÓRIO · ARQUIVAMENTO',tipo:'relatório',t:'14/11/1998, 22:40. Ivo Ermel volta ao apartamento 6. A porta está aberta e uma tecla do piano soa sem parar. 03/12: caso arquivado como acidente.'},
  {id:'g2-gravacao',jogo:2,n:'FITA · TOMADA 7',tipo:'gravação',t:'Lina Avelar, apartamento 6. Início às 21:32. Três batidas na porta às 21:54. A gravação para uma nota antes do fim.'});

const G2R={
  abre:{t:'RELATÓRIO DE SINAL  ·  EDIFÍCIO, AP. 6',s:'14/11/1998.\n21:10. Ivo Ermel sai. Diz: "já volto".\n21:32. Lina Avelar começa a gravar. Tomada 7.\n\nTrês sistemas do prédio guardaram o resto.\nVocê é o sinal. Corra pelos fios e recupere o que eles calaram.'},
  porteiro:{t:'TRECHO 1 DE 3  ·  PORTARIA',s:'21:47. O interfone toca na portaria.\nBrás Monte não atende.\nMotivo: não consta.\n\nRegistro seguinte: câmera do corredor, 6º piso.'},
  olho:{t:'TRECHO 2 DE 3  ·  CORREDOR',s:'21:52. Passos no corredor.\nDona Ozana olha pelo olho mágico.\nDeclaração à polícia: "Não vi nada."\n\nA imagem foi vista. Nada foi anotado.\nRegistro seguinte: o arquivo do caso.'},
  arquivo:{t:'TRECHO 3 DE 3  ·  ARQUIVAMENTO',s:'22:40. Ivo Ermel volta. A porta está aberta.\nUma tecla do piano soa sem parar.\n03/12. Caso arquivado como acidente.\n\nAnexo recuperado: uma fita. Tomada 7.'}
};

/* ---------- as etapas, na ordem ---------- */
const G2E=[
  {id:'f1',n:'TÉRREO  ·  A FIAÇÃO',licao:'pol',fios:[],mus:'g2a',ondas:[['ronda',4],['ronda',3,'torre',1],['ronda',5,'torre',2],['cerco',1,'ronda',3],['torre',3,'ronda',4],['ronda',6,'torre',2],['cerco',1,'torre',2,'ronda',4]]},
  {id:'b1',n:'PORTEIRO',chefe:'porteiro',fios:[],mus:'g2b',hp:1150},
  {id:'f2',n:'6º PISO  ·  OS CABOS',licao:'fio',fios:[{h:true,p:430},{h:true,p:590},{h:false,p:150},{h:false,p:810}],mus:'g2c',ondas:[['corta',2,'ronda',3],['semea',1,'ronda',5],['corta',2,'torre',2],['cerco',1,'semea',1,'ronda',3],['torre',3,'corta',2],['semea',2,'ronda',6],['cerco',2,'torre',2],['corta',3,'semea',1,'ronda',5]]},
  {id:'b2',n:'OLHO',chefe:'olho',fios:[{h:true,p:430},{h:true,p:590},{h:false,p:150},{h:false,p:810}],mus:'g2d',hp:1450},
  {id:'f3',n:'SUBSOLO  ·  OS REGISTROS',licao:'volta',fios:[{h:true,p:520},{h:false,p:220},{h:false,p:740}],mus:'g2c',ondas:[['ronda',6,'torre',2],['corta',3,'semea',1],['cerco',2,'ronda',4],['semea',2,'torre',3],['corta',3,'torre',2,'ronda',4],['cerco',2,'semea',1,'torre',2],['ronda',8,'corta',2],['cerco',2,'torre',3,'semea',2],['corta',3,'torre',3,'ronda',6]]},
  {id:'b3',n:'O ARQUIVO',chefe:'arquivo',fios:[{h:true,p:520},{h:false,p:220},{h:false,p:740}],mus:'g2e',hp:1850}
];
const G2CH={porteiro:{nome:'PORTEIRO',sub:'o interfone que ninguém atendeu',r:92,y:168},olho:{nome:'OLHO',sub:'a câmera do corredor',r:92,y:168},arquivo:{nome:'O ARQUIVO',sub:'quem deu o caso por encerrado',r:120,y:180}};

/* ---------- música: sintetizador pulsante ---------- */
Object.assign(Mus.tr,{
  g2t:{bpm:92,root:33,pad:.055,prog:[0,-4,3,-2],chord:[0,3,7],bass:'1000001010000010',wave:'sawtooth',bv:.07,arpStep:2,arp:[0,1,2,3,2,1,2,1],kick:'1000000010000000',gl:.15},
  g2a:{bpm:118,root:33,pad:.035,prog:[0,0,-4,-2],chord:[0,3,7],bass:'1011101110111011',wave:'sawtooth',bv:.09,arpStep:2,arp:[0,2,1,2,3,2,1,2],kick:'1000100010001000',snare:'0000100000001000',hat:'0010001000100010',gl:.2},
  g2b:{bpm:126,root:31,pad:.03,prog:[0,1,0,-2],chord:[0,3,6],bass:'1101101011011010',wave:'square',bv:.08,arpStep:2,arp:[0,1,2,1,3,1,2,1],kick:'1000100010001000',snare:'0000100000001001',hat:'1010101010101010',gl:.3},
  g2c:{bpm:132,root:36,pad:.035,prog:[0,-2,-5,-4],chord:[0,3,7],bass:'1010101110101011',wave:'sawtooth',bv:.09,arpStep:1,arp:[0,1,2,3,2,1,0,1],kick:'1000100010001000',snare:'0000100000001000',hat:'0111011101110111',gl:.25},
  g2d:{bpm:140,root:29,pad:.035,prog:[0,0,6,5],chord:[0,3,6],bass:'1001001110010010',wave:'sawtooth',bv:.1,arpStep:1,arp:[0,2,3,2,1,2,3,2],kick:'1000100010001010',snare:'0000100000001000',hat:'1010101110101011',gl:.3},
  g2e:{bpm:150,root:28,pad:.045,prog:[0,3,-2,-1],chord:[0,3,7],bass:'1111101011111010',wave:'sawtooth',bv:.09,arpStep:1,arp:[0,1,2,3,2,3,1,2],kick:'1000100010001000',snare:'0000100000001001',hat:'1111111111111111',gl:.35}});
function g2Musica(n){Music.play(null);Mus.play(n)}

/* ---------- progresso ---------- */
const g2Prog=()=>SAGA.marca.glitch2||null;
function g2Salvar(){SAGA.marca.glitch2={e:G2.etapa,d:G2.dif,m:G2.mortes,s:Math.round(G2.tempo),a:G2.ajuda};saveSaga()}
function g2DifDoUm(){const o=loadSave();return o&&G2D[o.soul.diff]?o.soul.diff:'normal'}
const g2K=()=>{const d=G2D[G2.dif];return G2.ajuda?{vida:d.vida+2,vel:d.vel*.86,aviso:d.aviso*1.2,hp:d.hp*.85}:d};

/* ---------- telas e botões ---------- */
function g2Bts(l){G2.bts=l;G2.sel=0;G2.tt=0}
function g2Titulo(){
  G2.tela='titulo';g2Musica('g2t');
  const pr=g2Prog(),l=[],x=300,w=360;
  if(pr&&pr.e>0&&pr.e<=G2E.length)l.push({label:'CONTINUAR',sub:pr.e<G2E.length?G2E[pr.e].n:'a fita',col:N2.cor[0],cb:()=>{G2.dif=G2D[pr.d]?pr.d:'normal';G2.mortes=pr.m||0;G2.tempo=pr.s||0;G2.ajuda=!!pr.a;G2.mortesAqui=0;g2Etapa(pr.e)}});
  l.push({label:pr&&pr.e>0?'NOVO SINAL':'CONECTAR',col:N2.cor[1],cb:g2Novo},
    {label:DIFFS[G2.dif].n,sub:'toque para mudar a dificuldade',col:N2.cor[2],cb:()=>{const o=['suave','normal','cruel'];G2.dif=o[(o.indexOf(G2.dif)+1)%3];const s=G2.sel;g2Titulo();G2.sel=s;G2.tt=1}},
    {label:'SAIR',col:N2.apagado,cb:g2Sair});
  const topo=H-14-l.length*84;l.forEach((b,i)=>Object.assign(b,{x,y:topo+i*84,w,h:76}));g2Bts(l)}
function g2Sair(){if(CENAS.mesa)irCena('mesa');else toTitle()}
function g2Novo(){G2.mortes=G2.mortesAqui=G2.tempo=G2.golpes=0;G2.ajuda=false;G2.etapa=0;g2Salvar();g2Texto(G2R.abre,()=>g2Etapa(0))}
function g2Texto(r,cb){G2.tela='texto';G2.texto={...r,cb,n:0};g2Bts([])}
function g2TextoSegue(){const T_=G2.texto;if(T_.n<T_.s.length){T_.n=T_.s.length;return}if(G2.tt<.35)return;A.pick();T_.cb()}

/* ---------- preparar uma etapa ---------- */
function g2Limpa(){G2.tiros.length=G2.meus.length=G2.ini.length=G2.perigos.length=G2.gens.length=0;G2.hist.length=0;G2.restos.length=0;G2.volta=null;G2.chefe=null;G2.fila=[];G2.vitoria=0}
function g2NovoSinal(){return{x:480,y:540,px:480,py:540,hp:g2K().vida,inv:1.2,pol:0,fio:null,imp:0,cd:0,tiro:0,carga:100,rastro:[]}}
function g2Etapa(i,onda=0){
  if(i>=G2E.length){g2Fim();return}
  const E_=G2E[i];G2.etapa=i;if(E_.chefe&&c3Chefe('g2-'+E_.chefe,()=>{G.scene='glitch2';g2Etapa(i,onda)})){g2Salvar();return} // a apresentação, só na primeira vez
  g2Limpa();G2.fios=E_.fios;G2.p=g2NovoSinal();G2.alvo={x:480,y:540};G2.tela='jogo';G2.onda=onda;G2.t=0;G2.licao=null;fx.length=floats.length=0;g2Bts([]);g2Salvar();g2Musica(E_.mus);
  if(E_.chefe){const c=G2CH[E_.chefe],hp=Math.round(E_.hp*g2K().hp);G2.chefe={c:E_.chefe,...c,x:480,y:-160,yb:c.y,hp,max:hp,fase:0,cor:1,t:0,entra:2.4,flash:0,quebra:0,fala:0,fecha:0};g2Aviso(c.nome+'  ·  '+c.sub,3)}
  else{g2Aviso(E_.n,3);if(E_.licao&&!onda)G2.licao={k:E_.licao,passo:0,t:0,ok:0};else g2Onda()}}
function g2Aviso(s,t=2.4){G2.aviso=s;G2.avisoT=t}

/* ---------- inimigos ---------- */
const G2I={ronda:{hp:16,r:17},torre:{hp:34,r:21},elo:{hp:9,r:14},corta:{hp:26,r:20},semea:{hp:48,r:22}};
function g2Inimigo(k,o={}){const d=G2I[k],hp=Math.round(d.hp*g2K().hp),e={k,x:rnd(90,870),y:rnd(60,210),vx:0,vy:0,r:d.r,hp,max:hp,cor:Math.random()<.5?0:1,t:0,aviso:1*g2K().aviso,cd:rnd(1.2,2.2),flash:0,mira:0,ma:0,...o};G2.ini.push(e);return e}
function g2Cerco(){const P=G2.p,cx=clamp(P.x,200,760),cy=clamp(P.y,300,500),cor=Math.random()<.5?0:1,n=10,vao=rndi(0,n-1);
  for(let i=0;i<n;i++)if(i!==vao&&i!==(vao+1)%n)g2Inimigo('elo',{cor,cx,cy,ang:i/n*TAU,raio:230,x:cx+Math.cos(i/n*TAU)*230,y:cy+Math.sin(i/n*TAU)*230,aviso:1.1*g2K().aviso})}
function g2Onda(){const o=G2E[G2.etapa].ondas[G2.onda];if(!o)return;const l=[];for(let i=0;i<o.length;i+=2)for(let j=0;j<o[i+1];j++)l.push(o[i]);shuffle(l);G2.fila=l.map((k,i)=>({k,em:.6+i*1.15}));G2.ondaT=0;g2Aviso('ONDA '+(G2.onda+1)+' / '+G2E[G2.etapa].ondas.length,1.6)}
function g2UpdIni(dt){
  const P=G2.p,v=g2K().vel;
  for(let i=G2.ini.length-1;i>=0;i--){const e=G2.ini[i];e.t+=dt;e.flash=Math.max(0,e.flash-dt);const x=e.x,y=e.y;
    if(e.k==='elo'){if(e.t>e.aviso){const q=e.t-e.aviso;e.raio=q<3.6?lerp(230,54,q/3.6):54+(q-3.6)*230;e.ang+=dt*.5;if(e.raio>520){G2.ini.splice(i,1);continue}}e.x=e.cx+Math.cos(e.ang)*e.raio;e.y=e.cy+Math.sin(e.ang)*e.raio}
    else if(e.t>e.aviso){
      if(e.k==='ronda'){const a=Math.atan2(P.y-e.y,P.x-e.x),s=(108+(e.cd%1)*40)*v;e.x+=Math.cos(a)*s*dt;e.y+=Math.sin(a)*s*dt;
        for(const q of G2.ini)if(q!==e&&q.k==='ronda'){const d=dist(e.x,e.y,q.x,q.y);if(d<34&&d>0){e.x+=(e.x-q.x)/d*60*dt;e.y+=(e.y-q.y)/d*60*dt}}}
      else if(e.k==='torre'){e.x+=Math.sin(e.t*.8+e.max)*40*dt;e.y+=Math.sin(e.t*1.7)*12*dt;e.cd-=dt;
        if(e.cd<=.75*g2K().aviso){e.mira=1;if(e.cd>.22)e.ma=Math.atan2(P.y-e.y,P.x-e.x)}else e.mira=0;
        if(e.cd<=0){e.cd=2.6;e.mira=0;for(let j=0;j<3;j++)g2Tiro(e.x,e.y,e.ma,(235+j*45)*v,e.cor);A.tone(300,.14,'sawtooth',.05,0,.5)}}
      else if(e.k==='corta'){const tx=clamp(P.x+(P.x-P.px)*26+Math.sin(e.t*1.3+e.max)*230,40,920),ty=clamp(P.y-170,60,400);e.x=lerp(e.x,tx,1-Math.exp(-1.5*dt));e.y=lerp(e.y,ty,1-Math.exp(-1.5*dt));e.cd-=dt;
        if(e.cd<=0){e.cd=3.2;const ax=clamp(P.x+(P.x-P.px)*22,30,930),ay=clamp(P.y+(P.y-P.py)*22,240,610),a=Math.atan2(ay-e.y,ax-e.x);g2Perigo({k:'linha',x:e.x,y:e.y,ang:a,vr:0,w:12,cor:2,aviso:1,dura:.4})}}
      else{e.x+=Math.cos(e.t*.55+e.max)*130*v*dt;e.y+=Math.sin(e.t*.9)*30*dt;e.cd-=dt;
        if(e.cd<=0){e.cd=1.7;const mx=clamp(e.x+rnd(-30,30),40,920),my=clamp(P.y+rnd(-90,90),250,600);if(dist(mx,my,P.x,P.y)>70)g2Perigo({k:'circ',x:mx,y:my,r:42,cor:2,aviso:1.1,dura:2.4})}}
      e.x=clamp(e.x,24,936);e.y=clamp(e.y,24,616)}
    e.vx=(e.x-x)/dt;e.vy=(e.y-y)/dt}}

/* ---------- tiros e perigos ---------- */
function g2Tiro(x,y,a,v,cor,o){const b={x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:cor===2?8:7,cor,id:0,...o};G2.tiros.push(b);return b}
function g2Perigo(o){const h={t:0,cor:2,...o};h.aviso*=g2K().aviso;G2.perigos.push(h);if(G2.chefe)G2.chefe.avisa=Math.max(G2.chefe.avisa||0,h.aviso);A.warn();return h}
/* posição de um perigo móvel no instante t (é função do tempo: dá para rebobinar e prever) */
function g2Pos(h,t){const q=Math.max(0,t-h.aviso);return[h.x+(h.vx||0)*q,h.y+(h.vy||0)*q]}
/* o ponto (x,y) é ferido por h no instante t, para um sinal de polaridade pol? */
function g2Dentro(h,x,y,t,pol,noFio){
  if(t<h.aviso||t>=h.aviso+h.dura||h.cor===pol)return false;const m=7;
  if(h.k==='circ')return dist(x,y,h.x,h.y)<h.r+m-3;
  if(h.k==='piso')return!noFio;
  if(h.k==='linha'){const a=h.ang+h.vr*(t-h.aviso);return segDist(x,y,h.x,h.y,h.x+Math.cos(a)*1300,h.y+Math.sin(a)*1300)<h.w/2+m}
  const[hx,hy]=g2Pos(h,t);
  if(h.k==='parede')return y>hy-m&&y<hy+h.h+m&&!(h.vao!=null&&Math.abs(x-h.vao)<h.larg/2-m);
  return x>hx-m&&x<hx+h.w+m&&y>hy-m&&y<hy+h.h+m}

/* ---------- levar golpe, morrer ---------- */
function g2Golpe(){
  const P=G2.p;if(G2.deus||P.inv>0||G2.volta)return;
  G2.golpes++;P.hp--;P.inv=1.5;P.dor=.45;G.shake=12;G.aberr=.8;G.glitch=.35;G.flash=.3;G.flashCol='#ff3048';G.slowmo=.25;A.hurt();burst(P.x,P.y,'#ffffff',18,300,.6,3);ringFx(P.x,P.y,'#ff3048',8,120,.45);
  if(G2.licao&&P.hp<1)P.hp=1;
  if(P.hp<=0){G2.restos.push({e:{x:P.x,y:P.y,cor:P.pol},sinal:true,t:0,dur:1.2,vx:0,vy:-60});G2.mortes++;G2.mortesAqui++;A.die();G.glitch=.9;burst(P.x,P.y,N2.cor[P.pol],60,520,1,4);ringFx(P.x,P.y,N2.cor[P.pol],10,300,.7);g2Morte()}}
function g2Morte(){
  G2.tela='morte';Mus.play(null);const x=300,w=360,l=[{label:'RECONECTAR',col:N2.cor[0],cb:()=>g2Etapa(G2.etapa,G2.onda)}];
  if(G2.mortesAqui>=2&&!G2.ajuda)l.push({label:'RECONECTAR COM AJUDA',sub:'mais sinal e golpes mais lentos',col:N2.cor[2],cb:()=>{G2.ajuda=true;g2Etapa(G2.etapa,G2.onda)}});
  l.push({label:'SAIR PARA O MENU',col:N2.apagado,cb:g2Titulo});l.forEach((b,i)=>Object.assign(b,{x,y:348+i*88,w,h:76}));g2Bts(l)}

/* ---------- comandos ---------- */
const g2Vivo=()=>G.scene==='glitch2'&&!G.paused&&!OV.kind&&!GIRE.matches;
const G2BT=[{k:'troca',x:878,y:556,r:54,n:'TROCAR'},{k:'impulso',x:758,y:588,r:44,n:'IMPULSO'},{k:'volta',x:892,y:436,r:44,n:'VOLTAR'}];
const G2MOV={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!g2Vivo())return;const k=e.key.toLowerCase();
  if(G2MOV[k]){G2.teclas[k]=1;e.preventDefault()}
  if(e.repeat)return;
  if(G2.tela==='jogo'){if(k===' '||k==='z'||k==='q'||k==='j')G2.cmd.troca=true;if(k==='x'||k==='shift'||k==='k')G2.cmd.impulso=true;if(k==='r'||k==='e'||k==='l')G2.cmd.volta=true}
  else{if(G2MOV[k]&&G2.bts.length){const d=G2MOV[k][1]||G2MOV[k][0];G2.sel=(G2.sel+d+G2.bts.length)%G2.bts.length;A.tick()}if(k===' '||k==='enter')G2.cmd.ok=true}});
addEventListener('keyup',e=>{delete G2.teclas[e.key.toLowerCase()]});
addEventListener('blur',()=>{G2.teclas={};G2.dedo=null});
function g2Ponto(e){const r=cv.getBoundingClientRect(),u=pxU(r);return{x:(e.clientX-r.left)/u-VX,y:(e.clientY-r.top)/u-VY,u}}
addEventListener('pointerdown',e=>{
  if(!g2Vivo()||(e.target.closest&&e.target.closest('#pad')))return;const q=g2Ponto(e);
  if(e.pointerType!=='touch'){if(G2.tela!=='jogo')return;G2.modo='mouse';if(e.button===0)G2.cmd.troca=true;if(e.button===2)G2.cmd.volta=true;if(e.button===1)G2.cmd.impulso=true;return}
  G2.modo='toque';if(G2.tela!=='jogo')return;
  for(const b of G2BT)if(dist(q.x,q.y,b.x,b.y)<=b.r+8){G2.cmd[b.k]=true;b.ap=.18;return}
  if(!G2.dedo){G2.dedo={id:e.pointerId,x:e.clientX,y:e.clientY};G2.alvo.x=G2.p.x;G2.alvo.y=G2.p.y}});
addEventListener('pointermove',e=>{
  if(G.scene!=='glitch2')return;
  if(e.pointerType!=='touch'){G2.modo='mouse';return}
  const d=G2.dedo;if(!d||e.pointerId!==d.id||!g2Vivo())return;const k=1.35/pxU(cv.getBoundingClientRect());
  G2.alvo.x=clamp(G2.alvo.x+(e.clientX-d.x)*k,10,950);G2.alvo.y=clamp(G2.alvo.y+(e.clientY-d.y)*k,10,630);d.x=e.clientX;d.y=e.clientY});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(G2.dedo&&e.pointerId===G2.dedo.id)G2.dedo=null});

/* ---------- o sinal ---------- */
function g2FioPerto(x,y,max=34){let m=null,d=max;for(const f of G2.fios){const q=Math.abs((f.h?y:x)-f.p);if(q<d&&(f.h||y>190)){d=q;m=f}}return m}
function g2Sinal(dt){
  const P=G2.p,c=G2.cmd;P.px=P.x;P.py=P.y;P.inv=Math.max(0,P.inv-dt);P.dor=Math.max(0,(P.dor||0)-dt);P.cd=Math.max(0,P.cd-dt);P.carga=Math.min(100,P.carga+dt*3.4);
  if(c.troca){P.pol^=1;A.tone(P.pol?330:494,.09,'square',.06,0,1.5);ringFx(P.x,P.y,N2.cor[P.pol],8,44,.22)}
  let ax=G2.eixo.x,ay=G2.eixo.y;for(const k in G2.teclas){ax+=G2MOV[k]?G2MOV[k][0]:0;ay+=G2MOV[k]?G2MOV[k][1]:0}ax=clamp(ax,-1,1);ay=clamp(ay,-1,1);
  if(ax||ay)G2.modo='tecla';
  if(P.fio){if(P.fio.h)ay=0;else ax=0} // no fio só se anda ao longo dele
  if(c.impulso){
    if(P.fio){P.fio=null;P.cd=.2;A.tone(620,.08,'sine',.06,0,.6)}
    else{const f=g2FioPerto(P.x,P.y);
      if(f){P.fio=f;if(f.h)P.y=f.p;else P.x=f.p;A.tone(880,.1,'square',.06,0,1.3);ringFx(P.x,P.y,'#ffffff',4,36,.25)}
      else if(P.cd<=0){P.imp=.14;P.cd=1.1;P.inv=Math.max(P.inv,.22);let dx=ax,dy=ay;if(!dx&&!dy){dx=P.ux||0;dy=P.uy||-1}const d=Math.hypot(dx,dy)||1;P.ix=dx/d;P.iy=dy/d;A.nz(.12,.08,2200)}}}
  let x=P.x,y=P.y;const vel=P.fio?760:430;
  if(G2.modo==='tecla'){const d=Math.hypot(ax,ay)||1;x+=ax/d*vel*dt;y+=ay/d*vel*dt;G2.alvo.x=x;G2.alvo.y=y}
  else{const q=G2.modo==='toque'?G2.alvo:{x:In.mx,y:In.my},k=1-Math.exp(-30*dt),dx=(q.x-x)*k,dy=(q.y-y)*k,d=Math.hypot(dx,dy),mx=(P.fio?1500:1100)*dt,s=d>mx?mx/d:1;x+=dx*s;y+=dy*s}
  if(P.imp>0){P.imp-=dt;x+=P.ix*900*dt;y+=P.iy*900*dt;if(G2.modo==='toque'){G2.alvo.x=x;G2.alvo.y=y}}
  if(P.fio){if(P.fio.h)y=P.fio.p;else{x=P.fio.p;y=Math.max(196,y)}}
  P.x=clamp(x,10,950);P.y=clamp(y,10,630);
  const mvx=P.x-P.px,mvy=P.y-P.py;if(Math.hypot(mvx,mvy)>.8){const d=Math.hypot(mvx,mvy);P.ux=mvx/d;P.uy=mvy/d}
  P.rastro.push(P.x,P.y);if(P.rastro.length>36)P.rastro.splice(0,2);
  if(c.volta)g2Voltar();
  /* o sinal emite sozinho, no mais perto */
  P.tiro-=dt;if(P.tiro<=0){P.tiro=.12;let a=null,d=1e9;for(const e of G2.ini)if(e.t>e.aviso){const q=dist(P.x,P.y,e.x,e.y);if(q<d){d=q;a=e}}const b=G2.chefe;if(b&&b.entra<=0&&dist(P.x,P.y,b.x,b.y)<d+80){a=b}
    if(a){const an=Math.atan2(a.y-P.y,a.x-P.x);G2.meus.push({x:P.x,y:P.y,vx:Math.cos(an)*1050,vy:Math.sin(an)*1050,cor:P.pol});A.shoot()}}}

/* ---------- rebobinar: volta cerca de 2 segundos o sinal e os perigos (o dano que você causou fica) ---------- */
const G2VOLTA=45; // carga gasta
function g2Foto(){const P=G2.p;return{x:P.x,y:P.y,hp:P.hp,pol:P.pol,fio:P.fio,tiros:G2.tiros.map(b=>({...b})),perigos:G2.perigos.map(h=>({...h})),ini:G2.ini.map(e=>({e,x:e.x,y:e.y,t:e.t,raio:e.raio,ang:e.ang,cd:e.cd}))}}
function g2Voltar(){
  const P=G2.p;if(G2.volta||G2.hist.length<8)return false;if(P.carga<G2VOLTA){g2Aviso('SEM CARGA PARA REBOBINAR',1);A.lock();return false}
  P.carga-=G2VOLTA;G2.volta={l:G2.hist.splice(0),t:0};A.tone(180,.55,'sawtooth',.09,0,4);A.nz(.5,.06,3000);return true}
function g2UpdVolta(dt){
  const V=G2.volta,P=G2.p;V.t+=dt;const n=V.l.length,k=clamp(V.t/.55,0,1),i=Math.round((n-1)*(1-k)),s=V.l[i];
  P.x=P.px=s.x;P.y=P.py=s.y;P.pol=s.pol;P.fio=s.fio;P.hp=Math.max(P.hp,s.hp);G2.tiros=s.tiros.map(b=>({...b}));G2.perigos=s.perigos.map(h=>({...h}));for(const q of s.ini){const e=q.e;e.x=q.x;e.y=q.y;e.t=q.t;e.raio=q.raio;e.ang=q.ang;e.cd=q.cd}
  P.rastro.push(P.x,P.y);if(P.rastro.length>60)P.rastro.splice(0,2);G2.meus.length=0;
  if(k>=1){G2.volta=null;P.inv=Math.max(P.inv,.7);G2.alvo.x=P.x;G2.alvo.y=P.y;P.rastro.length=0;A.tone(520,.12,'sine',.07)}}

/* ---------- ataques dos guardiões (cada um avisa e tem saída) ---------- */
const g2A={
  *chamada(b){b.fala=1;b.avisa=.7;let vao=rndi(0,25);for(let i=0;i<4+b.fase;i++){const n=30,cor=i%2;A.tone(cor?660:880,.16,'square',.07);vao=(vao+rndi(-3,3)+n)%n;for(let j=0;j<n;j++){const d=(j-vao+n)%n;if(d>3)g2Tiro(b.x,b.y+30,j/n*TAU,(150+b.fase*16)*g2K().vel,cor)}yield .85}b.fala=0;yield 1.4},
  *botoes(b){for(let r=0;r<3;r++){const livre=[];for(let c=0;c<6;c++)livre.push(rndi(0,2));for(let c=0;c<6;c++)for(let l=0;l<3;l++)if(l!==livre[c]&&!(b.fase<1&&(c+l+r)%3===0))g2Perigo({k:'rect',x:c*160+6,y:250+l*128+6,w:148,h:116,cor:2,aviso:1.25-b.fase*.1,dura:.45,rot:'AP '+(1+(c+l*6)%18)});yield 1.75-b.fase*.15}},
  *tranca(b){let cor=rndi(0,1);for(let i=0;i<5+b.fase;i++){g2Perigo({k:'parede',x:0,y:190,h:24,vy:(215+b.fase*25)*g2K().vel,cor,aviso:.8,dura:2.6});cor^=1;yield 1.05-b.fase*.08}yield 1.6},
  *cortes(b){for(let i=0;i<5+b.fase*2;i++){g2Perigo({k:'rect',x:G2.p.x-55,y:0,w:110,h:640,cor:2,aviso:.9-b.fase*.05,dura:.3});yield .62-b.fase*.06}yield .8},
  *foco(b){for(let i=0;i<6+b.fase*2;i++){b.fecha=0;g2Perigo({k:'circ',x:G2.p.x,y:G2.p.y,r:80,cor:2,aviso:1,dura:.35,rot:'REC'});yield .62-b.fase*.05}yield .9},
  *varredura(b){const s=Math.random()<.5?1:-1,n=4;for(let r=0;r<2;r++){const cor=(r+b.fase)%2,vr=(r%2?-s:s)*(.34+b.fase*.05)*g2K().vel;for(let i=0;i<n;i++)g2Perigo({k:'linha',x:b.x,y:b.y+14,ang:i/n*TAU+r*.7,vr,w:18,cor,aviso:1.3,dura:3});yield 4.6}},
  *quadros(b){let d=Math.random()<.5?1:-1;for(let i=0;i<5+b.fase;i++){const livre=rndi(0,2),v=(300+b.fase*35)*g2K().vel;for(let l=0;l<3;l++)if(l!==livre)g2Perigo({k:'rect',x:d>0?-150:960,y:250+l*128+10,w:150,h:108,vx:d*v,cor:2,aviso:.9,dura:4,rot:'QUADRO '+(2150+i)});d=-d;yield 1.55-b.fase*.1}yield 2},
  *piso(b){for(let i=0;i<1+(b.fase>1);i++){g2Perigo({k:'piso',cor:2,aviso:2,dura:.8});yield 3.6}},
  *gavetas(b){for(let i=0;i<5+b.fase;i++){const vao=rndi(0,3),e=Math.random()<.5;for(let l=0;l<4;l++)if(l!==vao)g2Perigo({k:'rect',x:(l+i)%2?0:e?0:260,y:250+l*97+4,w:(l+i)%2?960:700,h:89,cor:2,aviso:1.15-b.fase*.08,dura:.55,rot:'GAVETA '+(l+1)});yield 1.8-b.fase*.1}yield .6},
  *carimbo(b){for(let i=0;i<8+b.fase*3;i++){const P=G2.p;g2Perigo({k:'circ',x:i%3===0?P.x:rnd(80,880),y:i%3===0?P.y:rnd(260,590),r:92,cor:2,aviso:1,dura:.35,rot:'ARQUIVADO'});yield .46-b.fase*.05}yield 1},
  *papelada(b){b.avisa=1;let d=rndi(0,1);for(let i=0;i<13+b.fase*2;i++){for(let c=0;c<12;c++){const cor=((c>>1)+(i>>3)+d)%2;g2Tiro(40+c*80,196,Math.PI/2,(205+b.fase*20)*g2K().vel,cor)}if(i%4===0)A.tone(240,.06,'square',.04);yield .34}yield 2},
  *apaga(b){let vao=rnd(200,760);for(let i=0;i<4+b.fase;i++){vao=clamp(vao+(Math.random()<.5?-1:1)*rnd(120,230),120,840);g2Perigo({k:'parede',x:0,y:190,h:30,vy:(190+b.fase*25)*g2K().vel,vao,larg:190,cor:2,aviso:.9,dura:3});yield 1.35-b.fase*.08}yield 2}
};
const G2AT={porteiro:[['chamada','botoes'],['tranca','cortes','chamada'],['botoes','tranca','cortes','chamada']],
  olho:[['foco','varredura'],['quadros','foco','piso'],['varredura','quadros','piso','foco']],
  arquivo:[['gavetas','carimbo','papelada'],['apaga','gavetas','piso'],['papelada','apaga','carimbo','piso','gavetas']]};
function*g2Diretor(b){yield 1;let saco=[],ult=null;while(true){if(!saco.length){saco=shuffle(G2AT[b.c][b.fase].slice());if(saco.length>1&&saco[saco.length-1]===ult)saco.reverse()}ult=saco.pop();yield*g2A[ult](b);
  /* entre um ataque e outro, o chão limpa: nunca dois golpes grandes juntos */
  while(G2.perigos.some(h=>h.t<h.aviso+h.dura))yield .2;yield .7-b.fase*.15}}
function g2Threads(dt){for(let i=G2.gens.length-1;i>=0;i--){const th=G2.gens[i];th.w-=dt;let n=0;while(th.w<=0&&n++<50){const r=th.g.next();if(r.done){G2.gens.splice(i,1);break}th.w+=r.value}}}
function g2Ataque(gen,w=0){G2.gens.push({g:gen,w})}

/* ---------- o guardião ---------- */
function g2UpdChefe(dt){
  const b=G2.chefe;b.t+=dt;b.flash=Math.max(0,b.flash-dt);b.quebra=Math.max(0,b.quebra-dt);b.avisa=Math.max(0,(b.avisa||0)-dt);
  b.x=480+Math.sin(b.t*.45)*(b.c==='arquivo'?60:170);b.y=lerp(b.y,b.yb+Math.sin(b.t*1.1)*8,1-Math.exp(-3*dt));
  b.cor=Math.floor(b.t/(6-b.fase))%2;
  if(b.entra>0){b.entra-=dt;if(b.entra<=0){g2Ataque(g2Diretor(b));A.boom();G.shake=10}return}
  const q=b.hp/b.max,f=q<=.33?2:q<=.66?1:0;
  if(f>b.fase){b.fase=f;b.quebra=1.2;G2.tiros.length=G2.perigos.length=G2.gens.length=0;b.fala=0;G.flash=.5;G.flashCol='#ffffff';G.shake=18;G.glitch=.5;A.phase();A.boom();ringFx(b.x,b.y,N2.cor[b.cor],30,460,.8);burst(b.x,b.y,N2.cor[b.cor],50,500,1,4);
    G2.p.carga=100;g2Aviso(['','O SINAL DELE FALHA','ÚLTIMA DEFESA'][f],2);g2Ataque(g2Diretor(b),1)}
  if(b.hp<=0){G2.tiros.length=G2.perigos.length=G2.gens.length=0;G2.vitoria=2.6;A.boom();A.win();Mus.play(null);G.flash=.8;G.flashCol='#ffffff';G.shake=26;G.glitch=.8}}
function g2Venceu(){const c=G2E[G2.etapa].chefe,i=G2.etapa+1;acharPapel('g2-'+c);G2.etapa=i;G2.mortesAqui=0;g2Salvar();g2Musica('g2t');g2Texto(G2R[c],()=>g2Etapa(i))}

/* ---------- lições: uma mecânica de cada vez ---------- */
function g2Licao(dt){
  const L=G2.licao,P=G2.p;L.t+=dt;const acaba=()=>{G2.licao=null;A.ready();g2Onda()};
  if(L.k==='pol'){ /* três barreiras, uma de cada cor */
    if(L.passo===0&&L.t>2.2){L.passo=1;L.t=9;L.gol=G2.golpes}
    else if(L.passo===1&&L.t>.2&&!G2.perigos.length){if(L.cor!=null){if(G2.golpes===L.gol)L.ok++;else P.hp=g2K().vida}
      if(L.ok>=3)return acaba();L.cor=L.cor==null?1:L.cor^1;L.gol=G2.golpes;g2Perigo({k:'parede',x:0,y:212,h:30,vy:190,cor:L.cor,aviso:1.4,dura:3.6});L.t=0}}
  else if(L.k==='fio'){ /* o piso carrega: só o fio salva */
    if(!G2.perigos.length&&L.t>(L.passo?1.4:3)){if(L.passo){if(G2.golpes===L.gol)L.ok++;else P.hp=g2K().vida}if(L.ok>=2)return acaba();L.passo=1;L.gol=G2.golpes;g2Perigo({k:'piso',cor:2,aviso:3.2,dura:.8});L.t=0}
    if(G2.perigos.length)L.t=0}
  else{ /* rebobinar: uma chuva âmbar, e a saída é voltar no tempo (ou desviar) */
    if(L.passo===0&&L.t>2){L.passo=1;L.t=0;for(let i=0;i<9;i++)g2Tiro(P.x-200+i*50,60,Math.PI/2,200,2)}
    else if(L.passo===1&&L.usou){if(!G2.volta){L.passo=2;L.t=0}}
    else if(L.passo===1&&L.t>4){L.passo=0;L.t=1;P.carga=100;P.hp=g2K().vida}
    else if(L.passo===2&&L.t>2.4)return acaba()}}

/* ---------- um passo do jogo ---------- */
function g2Jogo(dt){
  const P=G2.p,c=G2.cmd;G2.t+=dt;G2.tempo+=dt;G2.avisoT=Math.max(0,G2.avisoT-dt);for(const b of G2BT)b.ap=Math.max(0,(b.ap||0)-dt);
  if(G2.volta){g2UpdVolta(dt);return}
  if(c.volta&&G2.licao&&G2.licao.k==='volta')G2.licao.usou=true;
  g2Sinal(dt);if(G2.volta)return;
  g2Threads(dt);g2UpdIni(dt);if(G2.chefe&&G2.vitoria<=0)g2UpdChefe(dt);
  /* perigos */
  for(let i=G2.perigos.length-1;i>=0;i--){const h=G2.perigos[i],antes=h.t<h.aviso;h.t+=dt;if(antes&&h.t>=h.aviso){if(h.k==='piso'||h.w>=600||h.r>60){G.shake=Math.max(G.shake,7);A.boom()}else A.laser()}
    if(g2Dentro(h,P.x,P.y,h.t,P.pol,!!P.fio))g2Golpe();if(h.t>h.aviso+h.dura+.25)G2.perigos.splice(i,1)}
  if(G2.tela!=='jogo')return;
  /* tiros inimigos: a mesma cor atravessa e carrega o rebobinar */
  for(let i=G2.tiros.length-1;i>=0;i--){const b=G2.tiros[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<-40-VX||b.x>1000+VX||b.y<-60-VY||b.y>690+VY){G2.tiros.splice(i,1);continue}
    if(dist(b.x,b.y,P.x,P.y)<b.r+5){if(b.cor===P.pol){G2.tiros.splice(i,1);P.carga=Math.min(100,P.carga+1.6);A.absorb();burst(P.x,P.y,N2.cor[b.cor],3,110,.3,2)}else if(P.inv<=0&&!G2.deus){G2.tiros.splice(i,1);g2Golpe();if(G2.tela!=='jogo')return}}}
  /* encostar em inimigo da outra cor fere */
  for(const e of G2.ini)if(e.t>e.aviso&&e.cor!==P.pol&&dist(e.x,e.y,P.x,P.y)<e.r+3)g2Golpe();
  const B=G2.chefe;if(B&&B.entra<=0&&G2.vitoria<=0&&dist(B.x,B.y,P.x,P.y)<B.r*.8)g2Golpe();
  if(G2.tela!=='jogo')return;
  /* os meus: na cor contrária valem dobrado */
  for(let i=G2.meus.length-1;i>=0;i--){const m=G2.meus[i];m.x+=m.vx*dt;m.y+=m.vy*dt;let foi=m.x<-60||m.x>1020||m.y<-60||m.y>700;
    for(let j=G2.ini.length-1;j>=0&&!foi;j--){const e=G2.ini[j];if(e.t>e.aviso&&dist(m.x,m.y,e.x,e.y)<e.r+8){foi=true;e.hp-=m.cor!==e.cor?2:1;e.flash=.045;A.bossHit();
      if(e.hp<=0){G2.ini.splice(j,1);G2.restos.push({e:{...e},t:0,dur:.75,vx:m.vx*.03,vy:m.vy*.04-60});burst(e.x,e.y,N2.cor[e.cor],18,320,.6,3);ringFx(e.x,e.y,N2.cor[e.cor],8,70,.3);A.tone(rnd(160,200),.18,'sawtooth',.07,0,.4);P.carga=Math.min(100,P.carga+4)}}}
    if(!foi&&B&&B.entra<=0&&G2.vitoria<=0&&dist(m.x,m.y,B.x,B.y)<B.r){foi=true;B.hp=Math.max(0,B.hp-(m.cor!==B.cor?1.5:1));B.flash=.045;A.bossHit();if(Math.random()<.4)burst(m.x,m.y,N2.cor[m.cor],3,200,.3,2)}
    if(foi)G2.meus.splice(i,1)}
  /* história da etapa */
  if(G2.licao)g2Licao(dt);
  else if(!B){const E_=G2E[G2.etapa];G2.ondaT+=dt;
    for(let i=G2.fila.length-1;i>=0;i--)if(G2.ondaT>=G2.fila[i].em){const k=G2.fila[i].k;G2.fila.splice(i,1);if(k==='cerco')g2Cerco();else{const e=g2Inimigo(k);if(dist(e.x,e.y,P.x,P.y)<150)e.x=clamp(960-e.x,90,870)}}
    if(G2.vitoria<=0&&!G2.fila.length&&!G2.ini.length&&G2.ondaT>1.5){G2.onda++;P.carga=Math.min(100,P.carga+20);
      if(G2.onda>=E_.ondas.length){G2.vitoria=1.6;A.win()}else{if(G2.onda%3===0&&P.hp<g2K().vida){P.hp++;floatText(P.x,P.y-30,'+1 SINAL',N2.cor[0],18,1.2)}g2Onda()}}}
  if(G2.vitoria>0){G2.vitoria-=dt;if(B)B.queda=clamp(1-(G2.vitoria+.1)/2.2,0,1);G2.perigos.length=G2.tiros.length=0;P.inv=Math.max(P.inv,.5);
    if(B){B.avisa=0;if(Math.random()<dt*22){burst(B.x+rnd(-110,110),B.y+rnd(-80,80),pick(N2.cor),14,360,.7,3);A.tone(rnd(90,300),.12,'sawtooth',.06,0,.5)}if(Math.random()<dt*5)B.flash=.09;B.quebra=1}
    if(G2.vitoria<=0){if(B)g2Venceu();else{const i=G2.etapa+1;G2.mortesAqui=0;g2Etapa(i)}}return}
  G2.ht+=dt;if(G2.ht>=.05){G2.ht=0;G2.hist.push(g2Foto());if(G2.hist.length>40)G2.hist.shift()}}

/* ---------- o fim: a gravação até a batida na porta ---------- */
const G2NOTAS=[...MEL,...MEL.slice(0,-1)]; // a canção de Avelim duas vezes; na segunda falta a última
const G2FALAS=[[0,'21:32  ·  tomada 7'],[4,'(voz e piano)'],[21,'21:47  ·  ao longe, o interfone'],[25,'(ninguém atende)'],[30,'21:52  ·  passos no corredor'],[36,'21:54'],[37,'três batidas na porta']];
function g2Fim(){G2.tela='fim';G2.etapa=G2E.length;g2Limpa();g2Salvar();Music.play(null);Mus.play(null);G2.fim={t:0,n:0,b:0,i:0};g2Bts([])}
function g2UpdFim(dt){
  const F_=G2.fim;F_.t+=dt;
  const nota=F_.t>=6&&F_.n<G2NOTAS.length?Math.floor((F_.t-6)/1)+1:F_.n;
  if(nota>F_.n&&F_.n<G2NOTAS.length){const k=G2NOTAS[F_.n++],f=392*Math.pow(2,k/12);A.tone(f,1.15,'triangle',.16,0,0,A.mus);A.tone(f/2,1.3,'sine',.09,0,0,A.mus);A.tone(f*2,.5,'sine',.03,0,0,A.mus)}
  const bt=[37,37.9,38.8];if(F_.b<3&&F_.t>=bt[F_.b]){F_.b++;A.tone(70,.28,'sine',.6,0,.55);A.nz(.14,.3,0,0,0,300);G.shake=10}
  if(Math.random()<dt*7&&F_.t<40)A.nz(.02,.015,5000);
  if(F_.t>=43&&!F_.pronto){F_.pronto=true;acharPapel('g2-gravacao');SAGA.g2=true;saveSaga();g2Bts([{label:'SAIR DA FITA',x:300,y:540,w:360,h:76,col:N2.cor[0],cb:g2Sair}])}}

/* ---------- desenho ---------- */
function g2Hud(){
  const P=G2.p,k=g2K(),E_=G2E[G2.etapa],B=G2.chefe;
  /* sinal (vida) e carga de rebobinar */
  for(let i=0;i<k.vida;i++){const x=16+i*24,on=i<P.hp;ctx.fillStyle=on?(P.hp===1?'#ff3048':N2.cor[P.pol]):'rgba(140,170,230,.22)';ctx.beginPath();ctx.moveTo(x+7,14);ctx.lineTo(x+18,14);ctx.lineTo(x+11,42);ctx.lineTo(x,42);ctx.closePath();ctx.fill()}
  n2Icone('volta',28,62,P.carga>=G2VOLTA?N2.claro:N2.apagado,.7);for(let i=0;i<2;i++){const q=clamp((P.carga-i*50)/G2VOLTA,0,1);ctx.fillStyle='rgba(140,170,230,.22)';ctx.fillRect(48+i*46,56,40,11);ctx.fillStyle=q>=1?'#eaf6ff':'#6f86b8';ctx.fillRect(48+i*46,56,40*q,11)}
  if(B&&B.entra<2){const w=420,x=480-w/2;n2T(B.nome,480,20,20,N2.claro,'center',900);ctx.fillStyle='rgba(3,5,12,.85)';ctx.fillRect(x-3,33,w+6,15);ctx.fillStyle=N2.cor[B.cor];ctx.fillRect(x,36,w*clamp(B.hp/B.max,0,1),9);ctx.fillStyle=N2.ink;for(const q of[.33,.66])ctx.fillRect(x+w*q-1.5,33,3,15);ctx.save();ctx.translate(x-18,40);n2Forma(ctx,B.cor,8);ctx.fillStyle=N2.cor[B.cor];ctx.fill();ctx.restore()}
  else if(!B&&!G2.licao&&E_.ondas)n2T(E_.n+'  ·  '+Math.min(G2.onda+1,E_.ondas.length)+'/'+E_.ondas.length,480,22,18,'#b8ccf5','center',700);
  if(G2.ajuda)n2T('com ajuda',16,88,14,N2.cor[2],'left',600);
  if(G2.avisoT>0&&G2.aviso){const al=clamp(G2.avisoT*2,0,1),y=G2.licao?74:B?344:62;if(B){/* abaixo do guardião, com tarja: o nome não briga com o corpo dele */ctx.save();ctx.globalAlpha=al*.82;ctx.fillStyle='#04060f';ctx.fillRect(110,y-20,740,40);ctx.globalAlpha=al;ctx.fillStyle=N2.cor[2];ctx.fillRect(110,y-20,740,2);ctx.fillRect(110,y+18,740,2);ctx.restore()}n2T(G2.aviso,480,y,22,N2.claro,'center',900,al)}
  if(TOUCH)for(const b of G2BT){const on=b.k!=='volta'||P.carga>=G2VOLTA,col=b.k==='troca'?N2.cor[P.pol^1]:b.k==='impulso'?(P.fio||g2FioPerto(P.x,P.y)?'#ffffff':'#8fb4ff'):'#eaf6ff';ctx.globalAlpha=on?.82:.35;ctx.fillStyle=b.ap>0?hexA(col,.5):'rgba(4,8,22,.7)';ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,TAU);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();
    n2Icone(b.k==='impulso'&&(P.fio||g2FioPerto(P.x,P.y))?'fio':b.k,b.x,b.y-10,col,1.1);n2T(b.k==='impulso'&&P.fio?'SOLTAR':b.k==='impulso'&&g2FioPerto(P.x,P.y)?'ENCAIXAR':b.n,b.x,b.y+20,13,N2.claro,'center',800);ctx.globalAlpha=1}
  if(G2.licao)g2DesenhaLicao()}
function g2DesenhaLicao(){
  const L=G2.licao,tq=TOUCH,tx={
    pol:['POLARIDADE  '+L.ok+'/3',tq?'Toque em TROCAR: atravesse o que tem a sua cor.':'Espaço ou clique troca a cor. Atravesse a sua cor.',tq?'Arraste o dedo para mover o sinal.':'Mova com o mouse, setas ou WASD.'],
    fio:['OS FIOS  '+L.ok+'/2',tq?'Chegue num fio e toque em ENCAIXAR.':'Chegue num fio e aperte X (ou Shift) para encaixar.','Quando o piso carregar, só o fio protege.'],
    volta:['REBOBINAR',tq?'Toque em VOLTAR: o tempo recua 2 segundos.':'Aperte R (ou botão direito): o tempo recua 2 segundos.',L.passo===2?'É isso. A carga volta aos poucos.':'O âmbar fere nas duas cores. Use agora.']}[L.k];
  n2Painel(130,100,700,96,N2.cor[0],'rgba(4,8,22,.84)');n2T(tx[0],480,119,17,N2.cor[0],'center',800);n2T(tx[1],480,147,18,N2.claro,'center',700);n2T(tx[2],480,175,16,'#a9bde6','center',500)}
function g2DesenhaJogo(){
  const P=G2.p,E_=G2E[G2.etapa]||G2E[5];n2Cena(E_.id,VT,CFG.red);
  n2Fios(G2.fios,P,VT,G2.perigos.some(h=>h.k==='piso'&&h.t<h.aviso));
  for(const h of G2.perigos)if(h.k!=='piso')n2Perigo(h,P.pol,VT);
  if(G2.chefe&&G2.tela==='jogo')n2Chefe(G2.chefe,VT,P);
  for(const e of G2.ini)n2Inimigo(e,VT,P);
  n2Restos(G2.restos,VT);n2Meus(G2.meus);n2Tiros(G2.tiros,P.pol);
  for(const h of G2.perigos)if(h.k==='piso')n2Perigo(h,P.pol,VT);
  drawFx();
  if(G2.tela==='jogo'&&!(P.inv>0&&Math.floor(P.inv*14)%2===0&&!G2.volta))n2Sinal(P,VT,P.pol);
  else if(G2.tela==='jogo')n2Sinal(P,VT,P.pol,.4);
  bloom(.3);
  if(G2.volta){ctx.fillStyle='rgba(120,150,255,.13)';cheia();ctx.fillStyle='rgba(234,246,255,.14)';for(let y=-VY+((VT*700)%26);y<H+VY;y+=26)faixa(y,2);n2T('◀◀ REBOBINANDO',480,320,34,'#fff','center',900,.9)}
  if(G2.tela==='jogo')g2Hud()}
function g2Desenha(){
  const s=G2.tela;
  if(s==='jogo')g2DesenhaJogo();
  else if(s==='morte'){g2DesenhaJogo();ctx.fillStyle='rgba(2,3,10,.78)';cheia();n2Titulo('SINAL PERDIDO',480,214,58,'center',2);n2T(G2E[G2.etapa].n+(G2.chefe?'  ·  restava '+Math.ceil(G2.chefe.hp/G2.chefe.max*100)+'%':'  ·  onda '+(G2.onda+1)),480,272,18,'#a9bde6');n2T(g2Dica(),480,310,16,N2.cor[0],'center',600)}
  else if(s==='titulo'){n2Cena('titulo',VT,CFG.red);
    const q={x:480+Math.sin(VT*.9)*330,y:272+Math.sin(VT*2.3)*16,rastro:[]};for(let i=17;i>=0;i--){const t=VT-i*.03;q.rastro.push(480+Math.sin(t*.9)*330,272+Math.sin(t*2.3)*16)}n2Sinal(q,VT,Math.floor(VT/2.4)%2);
    n2Titulo('GLITCH 2',480,128,118);bloom(.3)}
  else if(s==='texto'){const T_=G2.texto;n2Cena(G2E[Math.min(G2.etapa,5)].id,VT,CFG.red);ctx.fillStyle='rgba(2,4,12,.66)';cheia();
    n2Painel(90,56,780,500,N2.cor[0]);n2T(T_.t,126,104,22,N2.cor[0],'left',900);ctx.fillStyle=N2.cor[1];ctx.fillRect(126,128,120,3);
    let size=20,l=n2Quebra(T_.s,708,size);while(l.length*Math.max(30,n2Fs(size)*1.25)>330&&size>15)l=n2Quebra(T_.s,708,--size);const lh=Math.max(30,n2Fs(size)*1.25);
    let resta=Math.floor(T_.n),y=166;for(const ln of l){if(resta<=0)break;n2T(ln.slice(0,resta),126,y,size,N2.claro,'left',500);resta-=ln.length+1;y+=lh}
    if(T_.n>=T_.s.length)n2T(TOUCH?'▶ toque para seguir':'▶ clique ou Enter para seguir',480,528,18,N2.cor[0],'center',700,.6+.4*Math.sin(VT*4))}
  else if(s==='fim')g2DesenhaFim();
  G2.bts.forEach((b,i)=>n2Botao(b,i===G2.sel));}
const g2Dica=()=>{const E_=G2E[G2.etapa];return E_.chefe==='porteiro'?'Os anéis têm uma abertura, e a sua cor atravessa.':E_.chefe==='olho'?'Com o piso carregando, encaixe num fio antes do fim da barra.':E_.chefe==='arquivo'?'Procure a gaveta que ficou fechada. Guarde o rebobinar.':'Atirar na cor contrária fere em dobro.'};
function g2DesenhaFim(){
  const F_=G2.fim,t=F_.t;n2Cena('fim',VT,true);ctx.fillStyle='rgba(2,3,10,.8)';cheia();
  n2Titulo('FITA  ·  TOMADA 7',480,70,34);n2T('ap. 6  ·  14/11/1998',480,112,18,'#a9bde6');
  /* a onda da voz: para quando a porta bate */
  const toca=t>6&&t<21+.4;ctx.strokeStyle=N2.cor[0];ctx.lineWidth=3;ctx.beginPath();for(let x=90;x<=870;x+=6){const q=(x-90)/780,amp=toca?46*Math.sin(q*Math.PI)*(1-((t-6)%1)*.7):F_.b?0:3,y=260+Math.sin(x*.07-t*9)*amp*Math.sin(x*.023+t*2);x===90?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();dGlow(480,260,toca?160:70,N2.cor[0],.3);
  for(let i=0;i<16;i++){const x=150+i*44,on=i<F_.n;ctx.save();ctx.translate(x,348);n2Forma(ctx,0,11);ctx.fillStyle=on?N2.cor[0]:N2.ink;ctx.fill();ctx.strokeStyle=i===15?N2.cor[1]:on?N2.claro:'#3b4a7a';ctx.lineWidth=2.5;if(i===15)ctx.setLineDash([4,4]);ctx.stroke();ctx.restore()}
  let fala='';for(const[em,s]of G2FALAS)if(t>=em)fala=s;n2T(fala,480,410,22,N2.claro,'center',700);
  for(let i=0;i<F_.b;i++){const x=400+i*80;dGlow(x,462,44,N2.cor[2],.6);n2T('TUM',x,462,24,N2.cor[2],'center',900)}
  if(t>40.5)n2T('A gravação para uma nota antes do fim.',480,506,20,N2.cor[1],'center',800,clamp(t-40.5,0,1));
  if(!F_.pronto)n2T(TOUCH?'toque para adiantar':'clique para adiantar',480,612,14,N2.apagado,'center',500)}

/* ---------- a cena ---------- */
CENAS.glitch2={pausa:true,aoSair:'o Glitch 2 volta do começo desta etapa',
  go(){G2.dif=(g2Prog()&&G2D[g2Prog().d])?g2Prog().d:g2DifDoUm();G2.teclas={};G2.cmd={};G2.dedo=null;G2.modo=TOUCH?'toque':'mouse';fx.length=floats.length=0;G.shake=G.flash=G.glitch=G.aberr=G.zoom=G.slowmo=G.hitstop=0;g2Titulo()},
  update(dt){
    G2.tt+=dt;updateFx(dt);const c=G2.cmd;for(let i=G2.restos.length-1;i>=0;i--){const r=G2.restos[i];r.t+=dt;if(r.t>r.dur)G2.restos.splice(i,1)}
    if(G2.tela==='jogo'){g2Jogo(dt)}
    else{
      const b=G2.bts,sobre=b.findIndex(q=>In.mx>=q.x&&In.mx<=q.x+q.w&&In.my>=q.y&&In.my<=q.y+q.h);
      if(sobre>=0&&(In.click||In.mx!==G2.mx||In.my!==G2.my))G2.sel=sobre;G2.mx=In.mx;G2.my=In.my;
      let usou=false;
      if(b.length&&G2.tt>(G2.tela==='morte'?.6:.25)){const q=In.click&&sobre>=0?b[sobre]:(c.ok||(In.num&&b[In.num-1]))?b[In.num?In.num-1:G2.sel]:null;if(q){A.pick();usou=true;q.cb()}}
      if(!usou&&G2.tela==='texto'){const T_=G2.texto;T_.n+=dt*46;if(Math.floor(T_.n)%3===0&&T_.n<T_.s.length)A.blip(.8);if(In.click||c.ok)g2TextoSegue()}
      if(!usou&&G2.tela==='fim'){g2UpdFim(dt);if((In.click||c.ok)&&!G2.fim.pronto&&G2.tt>.5){G2.tt=0;G2.fim.t=Math.min(43,[6,21,36,43].find(x=>x>G2.fim.t+.5)||43);G2.fim.n=Math.max(G2.fim.n,Math.min(G2NOTAS.length,Math.floor(G2.fim.t-6)))}}}
    G2.cmd={}},
  draw(){g2Desenha();if(G2.tela!=='jogo'&&G2.modo!=='toque'&&!G.paused){dGlow(In.mx,In.my,16,N2.cor[0],.8);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(In.mx,In.my);ctx.lineTo(In.mx+14,In.my+10);ctx.lineTo(In.mx+6,In.my+11);ctx.lineTo(In.mx+2,In.my+19);ctx.closePath();ctx.fill()}}
};
