'use strict';
/* GLITCH — Glitch 3: o apartamento 6, de noite. Sem luta. Cada papel achado nos jogos anteriores é uma coisa
   que volta para o lugar e acende um minuto da noite de 14/11/1998. O jogo para na porta, às 21:54.

   >>> O FIM É DO AUTOR. Enquanto G3_FIM for null, a porta começa a abrir, escurece e volta ao computador,
   sem marcar SAGA.g3. Para preencher, troque o null por:
     {falas:[[segundo,'texto'],...],        // o desfecho, uma frase por vez, sobre o escuro
      cena:(ctx,t)=>{},                     // opcional: o que se desenha atrás das falas (campo 960x640)
      ultimaNota:{s:12,em:3},               // a oitava nota: semitons acima do sol (392 Hz) e segundo em que toca
      creditos:['linha','linha']}           // sobem depois da última fala; ao fim grava SAGA.g3 e volta */
const G3_FIM=null;
let G3_DESFECHO=G3_FIM; // os testes trocam esta cópia para conferir o caminho do desfecho
function g3Final(){
  if(!G3_DESFECHO){g3Sair();return}
  G3.fase='fim';G3.t=0;G3.fim={n:false};G3.cap=null}

/* ---------- os lugares de onde se olha. ry 0 = norte (piano e janela) ---------- */
const G3V=[
  {id:'sala',n:'SALA',x:-228,y:-370,z:62,ry:.52,rx:.44},
  {id:'piano',n:'PIANO',x:-90,y:-245,z:330,ry:0,rx:.17},
  {id:'gravador',n:'GRAVADOR',x:110,y:-255,z:300,ry:Math.PI/2,rx:.27},
  {id:'janela',n:'JANELA',x:235,y:-220,z:350,ry:.06,rx:.15},
  {id:'cozinha',n:'COZINHA',x:-110,y:-240,z:390,ry:-Math.PI/2,rx:.16},
  {id:'porta',n:'PORTA',x:-140,y:-225,z:392,ry:Math.PI,rx:.14}];
const g3V=id=>G3V.find(v=>v.id===id);

/* ---------- os sete momentos. chaves: qualquer uma acende. leg: [de,até,texto] · som: [quando,tipo,semitom] ---------- */
const g3Canto=(de,passo,n=7)=>[0,4,7,12,9,7,4].slice(0,n).map((s,i)=>[de+i*passo,'nota',s]);
const G3M=[
  {id:'ensaio',h:'20:55',n:'O ENSAIO',v:'piano',chaves:['fita-ensaio','doc-fita'],extras:['doc-foto','doc-partitura'],
   leg:[[0,4,'A lâmpada da sala está acesa. Chove desde cedo.'],[4.5,7.5,'IVO: Tá gravando.'],[8,11,'LINA: Então para de falar.'],[12,19,'(sete notas)'],[20,23,'IVO: E a última?'],[23.5,29,'LINA: A última é a mais difícil. Fica para depois.']],
   som:g3Canto(12,1)},
  {id:'javolto',h:'21:10',n:'JÁ VOLTO',v:'porta',chaves:['fita-javolto'],extras:['doc-recibo','doc-carta'],
   leg:[[0,4,'Ele tira o casaco do gancho.'],[4.5,7,'LINA: Aonde você vai?'],[7.5,11,'IVO: Buscar uma coisa. Já volto.'],[12,15.5,'LINA: Vai. Eu começo sem você.'],[17,20,'(a porta fecha)'],[21,25,'O gancho balança até parar.']],
   som:[[1,'range'],[5,'passo'],[14,'passo'],[15,'porta'],[17,'fecha'],[18,'passo'],[19,'passo']]},
  {id:'novemeia',h:'21:30',n:'NOVE E MEIA',v:'cozinha',chaves:['doc-bilhete','doc-relogio'],extras:[],
   leg:[[0,4,'Ela lê o bilhete em pé, ao lado da geladeira.'],[5,8.5,'Pega outra caneta e escreve embaixo.'],[10,13.5,'LINA: Começo sim. Nove e meia.'],[15,19,'Olha o relógio. Olha a porta.'],[20,24,'Apaga a luz da cozinha e vai para o piano.']],
   som:[[1,'tic'],[2,'tic'],[5.5,'caneta'],[6.4,'caneta'],[7.2,'caneta'],[15,'tic'],[16,'tic'],[20,'passo'],[21,'passo'],[22,'passo']]},
  {id:'tomada',h:'21:32',n:'TOMADA SETE',v:'gravador',chaves:['g3-gravador','fita-tomada7','g2-gravacao','doc-tomada'],extras:[],
   leg:[[0,3.5,'A luz vermelha acende. A fita começa a andar.'],[4,7,'LINA: Tomada sete.'],[8,10.5,'(o banco arrasta)'],[11,18,'(piano e voz)'],[19,23,'Ela canta de costas para a porta.'],[24,29,'Ninguém interrompe. Por enquanto, a noite é dela.']],
   som:[[.5,'clique'],[8.4,'range'],...g3Canto(11,1)]},
  {id:'interfone',h:'21:47',n:'O INTERFONE',v:'janela',chaves:['g2-porteiro','fita-portaria','doc-portaria'],extras:['doc-chave','mesa-carta'],
   leg:[[0,4,'Lá embaixo, a luz da portaria está acesa.'],[5,8,'(o interfone toca, longe)'],[9,13,'Aqui em cima, o piano continua.'],[14,17,'(o interfone toca de novo)'],[18,22,'Um rádio. Ninguém se levanta.'],[23,27,'(o interfone para)']],
   som:[[5,'fone'],[6.5,'fone'],...g3Canto(9,.8,4),[14,'fone'],[15.5,'fone'],[18,'fone']]},
  {id:'passos',h:'21:52',n:'PASSOS',v:'porta',chaves:['g2-olho','fita-olho','doc-caderno'],extras:[],
   leg:[[0,3.5,'(passos na escada)'],[5,9,'Do outro lado do corredor, um olho mágico escurece.'],[10,14,'Uma sombra corta a luz por baixo da porta.'],[15,19,'(o piano, ao longe, sem perceber)'],[20,26,'A sombra para. E fica.']],
   som:[[.5,'passo'],[1.4,'passo'],[2.3,'passo'],[3.2,'passo'],[10,'passo'],[11,'passo'],...g3Canto(15,.9,5)]},
  {id:'voltei',h:'22:40',n:'A VOLTA',v:'sala',de:'porta',vira:13.5,chaves:['fita-vinteduas','g2-arquivo','doc-tecla'],extras:['doc-estudio','doc-oficio','doc-recorte'],
   leg:[[0,4,'A porta está aberta.'],[5,9,'(uma tecla do piano, sem parar)'],[10,13,'IVO: Voltei. Demorei, eu sei.'],[15,17,'IVO: Lina?'],[19,23,'O banco está vazio. A fita ainda gira.'],[25,28,'IVO: Lina?']],
   som:[[.5,'passo'],[1.6,'passo'],[2.8,'passo'],...Array.from({length:33},(_,i)=>[4+i*.75,'tecla'])]}];
const g3M=id=>G3M.find(m=>m.id===id);

/* ---------- cada peça: lugar no apartamento (mundo), em pé ou deitada, o detalhe que traz e onde se acha ----------
   [id, x,y,z, deitada, detalhe, onde]. O momento é o que a lista acima diz */
const G3P={};
{const P=(id,x,y,z,deit,d,onde)=>{const m=G3M.find(q=>q.chaves.includes(id)||q.extras.includes(id));G3P[id]={id,x,y,z,deit,d,onde,m:m.id,v:m.v}},
  MAPA='No mapa do GLITCH: ',TRIGO=MAPA+'o trigal, fora dos muros.',CIDADE=MAPA+'a cidade de Candúrnia.',JARDIM=MAPA+'o jardim do rei.',PC='No computador, pasta VÍDEOS.';
  P('fita-ensaio',-182,-168,668,0,'A câmera estava em cima do piano. Ninguém olha para ela.',PC);
  P('doc-fita',-2,-168,668,0,'Seis tomadas guardadas. A sétima ela ainda ia fazer.',TRIGO);
  P('doc-foto',-215,-268,712,0,'Em outubro, neste mesmo banco, ela ria de boca aberta.',TRIGO);
  P('doc-partitura',-92,-196,664,0,'No lugar da última nota, o papel tem um furo de agulha.',JARDIM);
  P('fita-javolto',25,-112,44,1,'A câmera ficou ligada, filmando a porta.',PC);
  P('doc-recibo',98,-112,44,1,'Um jogo de cordas, pago em dinheiro às 21:24.',CIDADE);
  P('doc-carta',62,-212,8,0,'Anos depois, ele ainda não sabia escrever alguém que volta a tempo.',JARDIM);
  P('g2-olho',-298,-112,44,1,'A câmera do corredor marca os passos. Ninguém olha a tela.','GLITCH 2: vença o OLHO.');
  P('doc-caderno',-372,-112,44,1,'Ela anota a hora antes de olhar. Depois, olha.',CIDADE);
  P('fita-olho',-335,-212,8,0,'O vidrinho da porta da frente escurece: alguém encostou o olho.',PC);
  P('doc-bilhete',-412,-186,548,0,'O ímã segura o bilhete torto. Ela não endireita.',TRIGO);
  P('doc-relogio',-470,-258,330,0,'O relógio da cozinha anda. Ainda não sabe que vai parar em 21:54.',CIDADE);
  P('g3-gravador',400,-140,300,0,'É o mesmo gravador. A fita está no começo.','Já está aqui.');
  P('fita-tomada7',385,-105,398,1,'O banco range. Ela ajeita o microfone um dedo para a esquerda.',PC);
  P('g2-gravacao',385,-105,202,1,'O prédio guardou o horário: início às 21:32.','Termine o GLITCH 2.');
  P('doc-tomada',474,-228,388,0,'Tem café esfriando do lado. Ela não vai parar para beber.',JARDIM+' A casa das cinco janelas.');
  P('doc-chave',188,-126,704,0,'A chave reserva ficava lá embaixo. «Se eu não atender, sobe.»',TRIGO);
  P('fita-portaria',318,-126,704,0,'Lá embaixo o rádio passa o jogo. O café continua na mão.',PC);
  P('doc-portaria',186,-66,668,1,'A coluna «quem era» vai ficar em branco.',CIDADE+' O interfone da portaria.');
  P('mesa-carta',318,-66,668,1,'O prédio inteiro ouviu alguma coisa esta noite.','Na lixeira do computador do Ivo.');
  P('g2-porteiro',420,-222,712,0,'O sistema marca o toque. Motivo para não atender: não consta.','GLITCH 2: vença o PORTEIRO.');
  const C0=[40,385],R0=[.87,-.5],F0=[.5,.87],Q=(a,b)=>[C0[0]+R0[0]*a+F0[0]*b,-74,C0[1]+R0[1]*a+F0[1]*b];
  P('fita-vinteduas',...Q(-108,-62),1,'A câmera sobe a escada tremendo e para na soleira.',PC);
  P('g2-arquivo',...Q(0,-62),1,'22:40, no relatório: porta aberta, uma nota soando.','GLITCH 2: vença O ARQUIVO.');
  P('doc-tecla',...Q(108,-62),1,'Debaixo da tecla presa, um grampo de cabelo.',TRIGO+' O piano.');
  P('doc-estudio',...Q(-108,62),1,'No dia seguinte, tudo ainda assim. O contador parado em 0217.',JARDIM);
  P('doc-oficio',...Q(0,62),1,'Três semanas depois, a fita anexada ainda não terá sido ouvida.',JARDIM);
  P('doc-recorte',...Q(108,62),1,'O jornal vai dizer que a porta estava fechada.',CIDADE)}
const G3_TOTAL=Object.keys(G3P).length-1; // o gravador não é papel
const G3_TIPO={'g2-porteiro':'transcricao','g2-olho':'transcricao','g2-arquivo':'oficio','g2-gravacao':'fita','mesa-carta':'carta','g3-gravador':'fita'};
const g3Tipo=id=>G3_TIPO[id]||(id.startsWith('fita-')?'fita':(papel(id)||{}).tipo)||'bilhete';
const g3Tem=id=>id==='g3-gravador'||temPapel(id);
const g3Info=id=>id==='g3-gravador'?{n:'O GRAVADOR DE ROLO',t:'Continua em cima da mesa. Aperte e a fita anda.'}:papel(id);

/* ---------- estado e progresso ---------- */
const G3={fase:'capa',t:0,cam:null,de:null,ct:1,v:'sala',ry:0,rx:0,sel:-1,peca:null,aviso:null,min:null,cap:null,noite:null,porta:null,fim:null,
  k:null,baixo:false,px:0,py:0,arr:false,giro:0,msg:'',msgT:0,rT:0,tT:0,nT:6,ni:0};
let G3S;
function g3Ler(){const o=SAGA.marca.glitch3||{},ids=(l,f)=>Array.isArray(l)?[...new Set(l.filter(f))]:[];
  G3S={postos:ids(o.postos,i=>G3P[i]&&g3Tem(i)),acesos:ids(o.acesos,g3M),ordem:[],v:g3V(o.v)?o.v:'sala',visto:!!o.visto,entrou:!!o.entrou};
  G3S.ordem=ids(o.ordem,i=>G3S.acesos.includes(i));for(const i of G3S.acesos)if(!G3S.ordem.includes(i))G3S.ordem.push(i)}
function g3Salvar(){SAGA.marca.glitch3={...G3S,v:G3.v};saveSaga()}
/* os momentos que dá para acender com o que se tem; o resto é lacuna */
const g3Alcance=()=>G3M.filter(m=>m.chaves.some(g3Tem));
const g3Certa=()=>G3S.ordem.every((id,i,l)=>!i||g3M(l[i-1]).h<g3M(id).h);
const g3Pronto=()=>g3Alcance().every(m=>G3S.acesos.includes(m.id))&&g3Certa();
const g3Falso=()=>!g3Certa();
function g3Sair(){g3Salvar();if(CENAS.mesa)irCena('mesa');else toTitle()}

/* ---------- som, todo sintetizado: passa por A.sfx, então respeita volume e mudo ---------- */
const g3Hz=s=>392*Math.pow(2,s/12);
function g3Som(tipo,s=0){if(!A.ctx)return;const t=A.ctx.currentTime;
  if(tipo==='nota'){const f=g3Hz(s),d=g3Falso()&&G3.fase!=='porta'?1.03:1;A.tone(f*d,1.5,'triangle',.11);A.tone(f*2,.7,'sine',.03);A.tone(f/2,1.8,'sine',.05);A.tone(f*1.003,1.2,'sine',.04,t+.03)}
  else if(tipo==='tic'){A.tone(1500,.025,'sine',.02)}
  else if(tipo==='caneta'){A.nz(.18,.03,2600)}
  else if(tipo==='clique'){A.tone(240,.06,'square',.05);A.nz(.05,.06,1800)}
  else if(tipo==='pousa'){A.nz(.08,.09,0,0,0,900);A.tone(170,.12,'sine',.08,0,.7)}
  else if(tipo==='bate'){A.tone(92,.2,'sine',.5,0,.5);A.tone(188,.07,'triangle',.14);A.nz(.07,.2,0,0,0,800)}
  else fitaToca([0,tipo,0])}
/* chuva, relógio e, de longe em longe, uma nota da canção. A oitava não vem */
function g3Ambiente(dt){
  if((G3.rT-=dt)<=0){G3.rT=.13;if(A.ctx){A.nz(.42,.011,0,0,0,1500);if(Math.random()<.35)A.nz(.03,.012,3200+Math.random()*2500)}}
  if((G3.tT-=dt)<=0){G3.tT=1;if(A.ctx&&G3.fase!=='porta')A.tone(1150,.02,'sine',.012)}
  if(G3.fase==='andar'&&(G3.nT-=dt)<=0){G3.nT=7;const n=[0,4,7,12,9,7,4][G3.ni++%7];g3Som('nota',n)}}

/* ---------- entrar ---------- */
function g3Go(){
  Music.play(null);Mus.play(null);g3Ler();
  Object.assign(G3,{fase:'capa',t:0,v:G3S.v,ry:0,rx:0,ct:1,sel:-1,peca:null,aviso:null,min:null,cap:null,noite:null,porta:null,fim:null,baixo:false,arr:false,msg:'',msgT:0,nT:5,ni:0});
  G3.cam=G3.de={...g3V(G3.v)};G3.k=null}
function g3Entrar(){G3.fase='andar';G3.t=0;
  if(!G3S.entrou){G3S.entrou=true;G3.v='sala';g3Salvar();g3Diz(TOUCH?'Toque num contorno. Arraste para olhar em volta.':'Clique num contorno. Arraste, ou use as setas, para olhar em volta.',9)}
  g3Ir(G3.v,true)}
function g3Ir(v,ja){if(!g3V(v))return;if(v!==G3.v)A.nz(.16,.04,0,0,0,700);G3.de={...G3.cam};G3.v=v;G3.ry=G3.rx=0;G3.ct=ja||CFG.red?1:0;if(G3.ct)G3.cam={...g3V(v)};G3.sel=-1;g3Salvar()}
function g3Diz(s,d=4){G3.msg=s;G3.msgT=d}

/* ---------- pegar, girar, pôr no lugar ---------- */
function g3Abrir(id){const p=G3P[id];if(!g3Tem(id)){G3.fase='vazio';G3.aviso=p;G3.t=0;G3.sel=-1;A.tick();return}
  G3.fase='peca';G3.peca=id;G3.t=0;G3.giro=0;G3.sel=-1;A.pick();A.nz(.16,.05,2600)}
function g3Por(id){if(!g3Tem(id)||G3S.postos.includes(id))return;G3S.postos.push(id);g3Som('pousa');const p=G3P[id],m=g3M(p.m),aceso=G3S.acesos.includes(m.id);
  if(m.chaves.includes(id)&&!aceso){G3S.acesos.push(m.id);G3S.ordem.push(m.id);g3Salvar();g3Minuto(m.id);return}
  g3Salvar();G3.fase='andar';g3Diz(p.d+(aceso?'':'  Ainda falta o que acende este minuto.'),6)}

/* ---------- um minuto daquela noite ---------- */
function g3Minuto(id){const m=g3M(id),leg=m.leg.slice();let t=leg[leg.length-1][1]+1;
  for(const i of[...m.chaves,...m.extras])if(G3S.postos.includes(i)){leg.push([t,t+4.5,G3P[i].d]);t+=5}
  const de=m.de||m.v;if(G3.v!==de)g3Ir(de);G3.ry=G3.rx=0;G3.fase='minuto';G3.t=0;G3.min={m,leg,dur:t+.5,s:0,l:-1};G3.cap=null;G3.sel=-1;A.tone(196,1.6,'sine',.07,0,1.5)}
function g3FimMinuto(){if(G3.min&&G3.v!==G3.min.m.v)g3Ir(G3.min.m.v);G3.fase='andar';G3.min=null;G3.cap=null;G3.sel=-1;
  if(g3Falso())g3Diz('A noite soa falsa. Abra A NOITE e ponha em ordem.',7);
  else if(g3Pronto())g3Diz('Só falta um minuto. A porta.',7);
  else g3Diz('Há mais coisas fora do lugar.',4)}

/* ---------- a noite: pôr os minutos em ordem ---------- */
function g3Noite(){G3.fase='noite';G3.t=0;G3.sel=-1;G3.noite={esc:-1,passa:null,msg:'',erro:-1,certa:false}}
function g3Troca(a,b){const l=G3S.ordem;if(a<0||b<0||a>=l.length||b>=l.length||a===b)return;[l[a],l[b]]=[l[b],l[a]];const N=G3.noite;if(N){N.erro=-1;N.msg='';N.certa=false;N.passa=null}g3Salvar();A.tick()}
function g3Passar(){const N=G3.noite;N.passa={i:-1,t:0};N.erro=-1;N.esc=-1;N.msg='';N.certa=false}
function g3NoiteAnda(dt){const N=G3.noite,P=N.passa;if(!P)return;if((P.t-=dt)>0)return;const l=G3S.ordem;P.i++;P.t=.85;
  if(P.i>=l.length){N.passa=null;N.certa=true;N.msg=g3Pronto()?'A noite soa certa. Falta um minuto: 21:54.':'Soa certa, até onde vai. Ainda há coisas fora do lugar.';if(g3Pronto())g3Som('nota',7);return}
  if(P.i&&g3M(l[P.i]).h<g3M(l[P.i-1]).h){N.passa=null;N.erro=P.i;N.msg='Assim não soa: «'+g3M(l[P.i]).n+'» não veio depois de «'+g3M(l[P.i-1]).n+'».';
    A.tone(233,1.1,'sawtooth',.05,0,.92);A.tone(247,1.1,'sawtooth',.05,0,1.07);return}
  g3Som('nota',[0,4,7,12,9,7,4][P.i%7])}

/* ---------- a porta, 21:54 ---------- */
function g3Porta(){G3.fase='porta';G3.t=0;G3.porta={s:0};G3.cap=null;G3.sel=-1;G3.msg='';G3.msgT=0;g3Ir('porta')}
const G3_PORTA=[[.6,3,'(o piano para na sétima nota)'],[6.2,8.6,'LINA: Ué, já? Um minuto.']];
const G3_PSOM=[...g3Canto(.3,.42),[3.8,'bate'],[4.6,'bate'],[5.4,'bate'],[8.8,'range'],[9.8,'passo'],[11,'passo'],[13.6,'clique'],[15,'porta'],...g3Canto(16,.95)];
const G3_PDUR=25.5;
function g3PortaAnda(){const t=G3.t,P=G3.porta;while(P.s<G3_PSOM.length&&G3_PSOM[P.s][0]<=t){const[,tipo,n]=G3_PSOM[P.s++];g3Som(tipo,n);if(tipo==='bate'&&!CFG.red)G.shake=7}
  const l=G3_PORTA.find(q=>t>=q[0]&&t<q[1]);G3.cap=l?{t:l[2],de:l[0]}:null;
  if(t>=G3_PDUR){G3S.visto=true;g3Salvar();g3Final()}}

/* ---------- o pintor desta cena: a mesma talha, com luz de cor e passagem macia (lâmpada quente, noite azul) ---------- */
const G3_RGB={},g3Rgb=c=>G3_RGB[c]||(G3_RGB[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
/* camadas: paredes e chão, depois o que se deita neles (tapete, sombras), depois móveis, gente e coisas.
   luz: [x,y,z,alcance,força,[r,g,b]] · na peça: liso (sem risco), al (transparência), vies (passa à frente do móvel em que está), tex (desenho do papel) */
function g3Pinta(x,camadas,k,luz,amb){
  x.lineJoin='round';x.lineWidth=1;
  for(const ps of camadas){for(const p of ps)p.z=vista(p.m,k)[2]-(p.vies||0);
    for(const p of ps.filter(p=>p.z>-60&&p.z<k.far).sort((a,b)=>b.z-a.z)){let ok=true;const q=p.v.map(v=>{const a=vista(v,k);if(a[2]<k.near)ok=false;return a});if(!ok)continue;
      const s=q.map(a=>[W/2+a[0]/a[2]*k.f,H*k.h+a[1]/a[2]*k.f]);
      for(let i=0;i<p.f.length;i++){const f=p.f[i],c=p.c[i],n=p.n[i],v=(k.x-c[0])*n[0]+(k.y-c[1])*n[1]+(k.z-c[2])*n[2];if(v<=0&&!p.flat)continue;
        let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const j of f){const u=s[j];if(u[0]<x0)x0=u[0];if(u[0]>x1)x1=u[0];if(u[1]<y0)y0=u[1];if(u[1]>y1)y1=u[1]}
        if(x1<-4-VX||x0>W+4+VX||y1<-4-VY||y0>H+4+VY)continue;
        let R,G_,B;if(p.e){R=G_=B=p.e}else{R=amb*1.06;G_=amb*.94;B=amb;const sinal=p.flat&&v<0?-1:1;
          for(const l of luz){const a=l[0]-c[0],b=l[1]-c[1],e=l[2]-c[2],d=Math.hypot(a,b,e)||1,nd=(n[0]*a+n[1]*b+n[2]*e)/d*sinal,t=d/l[3],I=l[4]*(.22+.78*Math.max(0,nd))/(1+t*t*t),cor=l[5];R+=I*cor[0];G_+=I*cor[1];B+=I*cor[2]}}
        const base=g3Rgb(p.col[i]),cor=`rgb(${Math.min(255,base[0]*R)|0},${Math.min(255,base[1]*G_)|0},${Math.min(255,base[2]*B)|0})`;
        x.beginPath();for(const j of f){const u=s[j];x.lineTo(u[0],u[1])}x.closePath();
        if(p.tex){const o=s[f[0]],u=s[f[1]],w=s[f[3]],d=DC_FORMA[p.tex],redondo=p.tex==='relogio',luzm=(R+G_+B)/3;
          if(!redondo){x.fillStyle=cor;x.fill()}x.save();x.transform((u[0]-o[0])/d.w,(u[1]-o[1])/d.w,(w[0]-o[0])/d.h,(w[1]-o[1])/d.h,o[0],o[1]);x.translate(d.w/2,d.h/2);
          x.beginPath();if(redondo)x.arc(0,0,86,0,TAU);else x.rect(-d.w/2,-d.h/2,d.w,d.h);x.clip();dcArte(x,p.tex);
          if(luzm<1){x.globalAlpha=(1-luzm)*.85;x.fillStyle='#160c10';x.fillRect(-d.w/2,-d.h/2,d.w,d.h)}x.restore();
          if(!redondo){x.strokeStyle=INK;x.stroke()}}
        else{if(p.al)x.globalAlpha=p.al;x.fillStyle=cor;x.fill();if(!p.al){x.strokeStyle=p.liso?cor:'rgba(14,7,9,.55)';x.stroke()}}
        x.globalAlpha=1}}}}

/* ---------- o apartamento, entalhado ---------- */
let G3Q=null;
function g3Quad(a,b,c,d,col,o){return chapa([a,b,c,d],col,o)}
/* parede em ladrilhos (para a luz variar e nada sumir quando passa perto da câmera): de (x0,z0) a (x1,z1) */
function g3Parede(l,x0,z0,x1,z1,y0,y1,c1,c2){const n=Math.max(1,Math.round(Math.hypot(x1-x0,z1-z0)/48)),m=Math.max(1,Math.round((y1-y0)/50));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i/n,b=(i+1)/n,ya=y0+(y1-y0)*j/m,yb=y0+(y1-y0)*(j+1)/m,X=q=>x0+(x1-x0)*q,Z=q=>z0+(z1-z0)*q,
    lambri=y1===0&&ya>=-110,q=g3Quad([X(a),ya,Z(a)],[X(b),ya,Z(b)],[X(b),yb,Z(b)],[X(a),yb,Z(a)],lambri?(i%2?'#6a4430':'#62402d'):i%2?c1:c2);q.liso=true;l.push(q)}}
function g3Sombra(l,x,z,rx,rz){for(const[q,al]of[[1.15,.16],[.95,.2],[.72,.24]]){const p=[];for(let i=0;i<14;i++){const a=i/14*TAU;p.push([x+Math.cos(a)*rx*q,-.6,z+Math.sin(a)*rz*q])}const c=chapa(p,'#120806',{e:1});c.al=al;l.push(c)}}
function g3Casa(){if(G3Q)return G3Q;
  const chao=[],moveis=[],tapete=[],panos=[[],[],[]],r=mb(1998),madeira=['#7a4e32','#6e452c','#855838','#66402a'];
  for(let j=0;j<16;j++){let x=-480-r()*90;while(x<480){const w=80+r()*60,a=Math.max(-480,x),b=Math.min(480,x+w),z=j*45;if(b>a+4)chao.push(g3Quad([a,0,z],[b,0,z],[b,0,z+45],[a,0,z+45],madeira[r()*4|0]));x+=w}}
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){const x=-240+i*66,z=-150+j*50;chao.push(g3Quad([x,0,z],[x+66,0,z],[x+66,0,z+50],[x,0,z+50],madeira[(i+j*2)%4]))}
  const A_='#7c5a4c',B_='#75544a',Y=-350;
  g3Parede(chao,-480,720,480,720,Y,0,A_,B_);g3Parede(chao,480,720,480,0,Y,0,'#6f5246','#6a4d44');g3Parede(chao,-480,0,-480,720,Y,0,'#6c5a48','#665444');
  g3Parede(chao,-480,0,-240,0,Y,0,A_,B_);g3Parede(chao,-40,0,480,0,Y,0,A_,B_);g3Parede(chao,-240,0,-40,0,Y,-300,A_,B_);
  g3Parede(chao,-240,-150,-240,0,-300,0,'#5e463c','#59423a');g3Parede(chao,-40,0,-40,-150,-300,0,'#5e463c','#59423a');g3Parede(chao,-240,-150,-40,-150,-300,0,'#64493d','#5f463b');
  /* rodapés e a cimalha */
  for(let x=-420;x<480;x+=120){chao.push(bloco(120,18,6,x,-9,717,'#3f2a20'),bloco(120,10,6,x,-345,717,'#4a3226'));if(x<-260||x>-40)chao.push(bloco(120,18,6,x,-9,3,'#3f2a20'))}
  for(let z=60;z<720;z+=120)chao.push(bloco(6,18,120,477,-9,z,'#3f2a20'),bloco(6,18,120,-477,-9,z,'#3f2a20'));
  /* tapete */
  for(const[x0,z0,x1,z1,c,y]of[[-190,240,250,530,'#7a2f2a',-.2],[-165,262,225,508,'#a5583a',-.4],[-140,284,200,486,'#6e2a28',-.6]])for(let i=0;i<6;i++){const a=x0+(x1-x0)*i/6,b=x0+(x1-x0)*(i+1)/6;for(let j=0;j<4;j++){const c0=z0+(z1-z0)*j/4,c1=z0+(z1-z0)*(j+1)/4,q=g3Quad([a,y,c0],[b,y,c0],[b,y,c1],[a,y,c1],c);q.liso=true;panos[y<-.5?2:y<-.3?1:0].push(q)}}
  g3Sombra(tapete,-90,650,160,60);g3Sombra(tapete,40,385,180,150);g3Sombra(tapete,410,300,90,170);g3Sombra(tapete,-430,400,70,170);g3Sombra(tapete,-90,562,60,34);
  /* o piano de armário */
  const M='#4a2c1e';moveis.push(bloco(240,150,50,-90,-75,696,M),bloco(252,10,66,-90,-155,690,'#5e3a26'),bloco(240,14,46,-90,-88,650,'#5e3a26'),bloco(12,88,46,-206,-44,650,M),bloco(12,88,46,26,-44,650,M),bloco(224,6,30,-90,-97,644,BONE),
    bloco(92,6,8,-90,-168,664,'#5e3a26'),bloco(10,40,6,-150,-30,668,'#c9993f'),bloco(10,40,6,-30,-30,668,'#c9993f'));
  for(let i=0;i<22;i++)if(![2,6,9,13,16,20].includes(i))moveis.push(bloco(6,5,17,-196+i*10,-101,651,INK));
  /* o banco, afastado */
  moveis.push(bloco(84,12,40,-90,-62,560,'#6b3a30'),...[[-35,-14],[35,-14],[-35,14],[35,14]].map(([a,b])=>bloco(7,56,7,-90+a,-28,560+b,M)));
  /* a lâmpada de pé */
  moveis.push(torno(8,24,20,6,-300,0,660,'#6a5236'),bloco(7,230,7,-300,-118,660,'#8a6a42'),torno(10,44,24,52,-300,-228,660,'#e8b36a',{e:1.06}));
  /* mesa de centro */
  moveis.push(...poe([bloco(330,10,226,0,-66,0,'#633e2a'),bloco(300,2,196,0,-72,0,'#4f3226'),...[[-148,-96],[148,-96],[-148,96],[148,96]].map(([a,b])=>bloco(11,62,11,a,-31,b,'#432618'))],40,0,385,1,.52));
  /* mesa de gravação, luminária, microfone, cadeira */
  moveis.push(bloco(120,10,300,420,-95,300,'#6b4430'),...[[-48,-138],[48,-138],[-48,138],[48,138]].map(([a,b])=>bloco(10,90,10,420+a,-45,300+b,'#4a2c1e')),
    torno(8,18,14,6,440,-100,440,'#3f5f57'),bloco(5,80,5,440,-145,440,'#6b7a70'),torno(8,30,14,28,436,-180,436,'#ffdca0',{e:1.02}),
    torno(8,12,10,5,372,-100,246,'#2a2a30'),bloco(3,48,3,372,-128,246,'#6b6f74'),torno(8,6,8,8,372,-150,246,'#4a4a52'),torno(8,8,8,9,372,-158,246,'#9a9a9e'),torno(8,8,4,5,372,-167,246,'#9a9a9e'),
    torno(8,8,9,17,366,-100,335,'#8fa89c'),torno(8,7,7,1,366,-117,335,'#2a1a14'),bloco(3,10,4,366,-108,346,'#8fa89c'),...poe(cadeira('#6e4a36'),300,0,210,1,-1.2));
  /* cozinha: bancada, armário, geladeira, chaleira */
  moveis.push(bloco(70,100,220,-445,-50,330,'#6a7a68'),bloco(78,10,232,-443,-105,330,'#b8a68a'),bloco(50,80,220,-455,-300,330,'#6a7a68'),
    ...[-72,0,72].map(d=>bloco(4,64,62,-408,-52,330+d,'#7a8a76')),...[-55,55].map(d=>bloco(4,66,100,-428,-300,330+d,'#7a8a76')),
    bloco(70,240,100,-445,-120,540,'#b4ac98'),bloco(5,4,96,-408,-158,540,'#8a8a80'),bloco(8,54,8,-405,-122,500,'#8a8f94'),
    torno(10,20,15,28,-440,-110,385,'#a5402f'),bloco(8,8,30,-440,-148,385,'#3a2a24'),torno(8,9,10,16,-430,-110,285,'#e4d6b8'),torno(8,9,10,16,-448,-110,262,'#8fa89c'));
  /* luz pendente da cozinha */
  moveis.push(bloco(3,90,3,-390,-305,430,INK),torno(8,36,14,28,-390,-236,430,'#e0a45a',{e:1}));
  /* janela: caixilho, vidro escuro, cortinas e peitoril */
  moveis.push(g3Quad([160,-290,716],[360,-290,716],[360,-132,716],[160,-132,716],'#22304e',{e:.55}),bloco(224,12,14,260,-296,710,'#4a3226'),bloco(12,170,14,154,-211,710,'#4a3226'),bloco(12,170,14,366,-211,710,'#4a3226'),bloco(6,160,8,260,-211,712,'#4a3226'),bloco(200,6,8,260,-214,712,'#4a3226'),
    bloco(232,10,36,260,-125,700,'#8a6a4a'),bloco(34,200,14,130,-204,702,'#7a3a34'),bloco(34,200,14,390,-204,702,'#7a3a34'),bloco(290,8,8,260,-308,698,'#8a6a42'));
  moveis.push(bloco(190,8,70,252,-56,672,'#5e3a26'),bloco(8,52,60,165,-26,672,'#4a2c1e'),bloco(8,52,60,340,-26,672,'#4a2c1e'));
  /* entrada: aparadores, gancho com casaco, interfone, capacho */
  for(const x of[62,-335]){moveis.push(bloco(160,10,66,x,-103,46,'#6b4430'),bloco(10,100,54,x-70,-50,46,'#4a2c1e'),bloco(10,100,54,x+70,-50,46,'#4a2c1e'),bloco(140,8,50,x,-40,46,'#4a2c1e'));g3Sombra(tapete,x,50,100,46)}
  moveis.push(bloco(8,8,70,-46,-218,-60,'#8a6a42'),bloco(20,70,26,-48,-216,-112,'#d9c9a4'),bloco(10,54,12,-60,-214,-112,'#2a2226'));
  chao.push(g3Quad([-205,-1,-132],[-75,-1,-132],[-75,-1,-40],[-205,-1,-40],'#7a5a3a',{e:.28}));
  /* quadros nas paredes */
  for(const[x,y,z,w,h,lado]of[[40,-255,716,60,74,0],[-372,-232,716,70,56,0],[476,-250,520,56,70,1],[280,-232,4,80,60,0]]){moveis.push(lado?bloco(8,h,w,x,y,z,'#8a6a42'):bloco(w,h,8,x,y,z,'#8a6a42'));
    moveis.push(lado?bloco(4,h-14,w-14,x-5,y,z,'#3f5560'):bloco(w-14,h-14,4,x,y,z+(z>300?-5:5),'#4a5a4a'))}
  return G3Q={chao,panos,tapete,moveis}}

/* gente: silhueta sem rosto, sentada ou de pé, olhando para ry */
function g3Gente(x,z,ry,roupa,senta,bal=0){const h=senta?26:0,l=[];
  if(senta)l.push(torno(8,30,24,22,0,-62,0,roupa),bloco(40,16,30,0,-70,14,roupa));else l.push(torno(8,34,19,104,0,0,0,roupa),bloco(12,8,22,-9,-4,8,INK),bloco(12,8,22,9,-4,8,INK));
  const y=senta?-84:-104;const cab='#3a241a',ela=roupa==='#7a2f34';
  l.push(torno(10,19,25,54,0,y,0,roupa),torno(8,7,6,10,0,y-54,0,'#b98a6c'),torno(10,9,14,8,bal,y-62,0,cab),torno(10,14,14,11,bal,y-70,0,cab),torno(10,14,6,9,bal,y-81,0,cab),...(ela?[torno(8,7,8,7,bal,y-78,-16,cab),torno(8,8,3,6,bal,y-85,-16,cab)]:[]),
    ...poe([bloco(9,46,10,0,23,0,roupa)],-27,y-50,0,1,0,senta?.75:0,.14),...poe([bloco(9,46,10,0,23,0,roupa)],27,y-50,0,1,0,senta?.75:0,-.14));
  return poe(l,x,0,z,h?1.02:1,ry)}
/* o que se mexe: ponteiros, rolos, porta, gente, sombras e a mão */
function g3Vivo(chao,l){const t=G.t,m=G3.fase==='minuto'?G3.min.m:null,mt=m?G3.t:0,porta=G3.fase==='porta',pt=porta?G3.t:0,mv=CFG.red?0:1;
  /* rolos do gravador */
  const gira=m&&['tomada','voltei','passos','interfone'].includes(m.id)||porta?t*2.6:0;
  l.push(bloco(34,46,92,412,-123,300,'#5a5550'),bloco(4,14,76,394,-108,300,'#cfc3a0'));
  for(const d of[-25,25]){l.push(...poe([torno(12,23,23,6,0,0,0,'#8a8578'),torno(12,8,8,8,0,0,0,'#2a2226')],394,-130,300+d,1,0,0,Math.PI/2));l.push(...poe([bloco(3,36,6,0,0,0,'#d9c9a4')],386,-130,300+d,1,0,gira+d))}
  const grava=m&&(m.id==='tomada'||m.id==='passos'||m.id==='interfone')||porta&&pt<9;
  l.push(bloco(4,7,7,393,-108,262,grava?'#ff5038':'#5a201a',{e:grava?1.3:.3}));
  /* a porta, com a dobradiça do lado de x=-205. Atrás dela, a luz do corredor do prédio */
  const ab=m&&m.id==='voltei'?1.25:m&&m.id==='javolto'?.95*Math.max(0,Math.min(seg(mt,14.6,1.1,Ez.io),1-seg(mt,17,.5,Ez.in))):porta?.46*seg(pt,15,7,Ez.io):0;
  if(ab>0)l.push(bloco(128,266,3,-140,-133,-147,'#ffd890',{e:1.25}));
  const F_=[bloco(130,268,8,65,-134,0,'#6e4430'),bloco(92,92,3,65,-190,6,'#5e3a28'),bloco(92,108,3,65,-70,6,'#5e3a28'),
    bloco(9,9,4,65,-190,8,'#c9993f',{e:.45}),bloco(5,5,3,65,-190,11,INK),torno(10,7,7,11,112,-128,9,'#d9a84a',{e:.55})];
  if(porta&&pt>13.6)F_.pop(),F_.push(...poe([torno(10,7,7,11,0,0,0,'#d9a84a',{e:.55}),bloco(3,16,3,0,-6,0,'#8a6a2c')],112,-128,9,1,0,0,seg(pt,13.6,.8)*.9));
  l.push(...poe(F_,-205,0,-142,1,-ab),bloco(12,284,20,-211,-142,-138,'#4a2c1e'),bloco(12,284,20,-69,-142,-138,'#4a2c1e'),bloco(154,12,20,-140,-278,-138,'#4a2c1e'));
  if(ab>0){const w=Math.min(1,ab);chao.push(g3Quad([-140,-1.6,-138],[-78,-1.6,-138],[-78+110*w,-1.6,120*w],[-140-40*w,-1.6,120*w],'#e8b86a',{e:.28+.5*w}))}
  else{l.push(Object.assign(g3Quad([-200,-6,-136],[-80,-6,-136],[-80,0,-136],[-200,0,-136],'#ffd890',{e:1.1}),{vies:6}));
    const sb=m&&m.id==='passos'?mt>9.5?lerp(-215,-140,seg(mt,9.5,6,Ez.io)):null:porta&&pt>3?-140:null;
    if(sb!==null)for(const q of[-20,20])l.push(Object.assign(bloco(26,6,3,sb+q,-3,-134,'#0a0605',{e:.05}),{vies:12}))}
  /* casaco no gancho (some quando ele sai) */
  if(!(m&&(m.id==='javolto'&&mt>3||['novemeia','tomada','interfone','passos'].includes(m.id)))&&!porta&&!(m&&m.id==='voltei'))
    l.push(torno(7,28,11,92,-48,-118,-48,'#2f3b4c'),bloco(10,20,20,-48,-214,-48,'#2f3b4c'));
  /* gente */
  const lina='#7a2f34',ivo='#2f3b4c',resp=Math.sin(t*2.2)*1.4*mv;
  if(m){if(m.id==='ensaio'||m.id==='tomada'||m.id==='interfone'||m.id==='passos')l.push(...g3Gente(-90,560,0,lina,true,resp));
    else if(m.id==='javolto'){l.push(...g3Gente(-90,560,Math.PI,lina,true));
      if(mt<17.2){const q=seg(mt,3,9,Ez.io),s=seg(mt,14.6,2.4,Ez.io);l.push(...g3Gente(lerp(-10,-120,q)-s*20,lerp(150,20,q)-s*150,Math.PI,ivo,false,Math.sin(mt*5)*2*mv))}}
    else if(m.id==='novemeia'){const q=seg(mt,20,4.5,Ez.io);l.push(...g3Gente(lerp(-355,-210,q),lerp(528,560,q),lerp(-Math.PI/2,.9,q),lina,false,resp))}
    else if(m.id==='voltei'){const q=seg(mt,1,8,Ez.io),s=seg(mt,17,6,Ez.io);l.push(...g3Gente(lerp(-140,-185,q)+s*70,lerp(-90,210,q)+s*180,lerp(0,.5,s),ivo,false,resp))}}
  if(porta&&pt<9.4)l.push(...g3Gente(-90,560,0,lina,true,resp));
  /* a mão na maçaneta: vem de quem abre, do lado de cá */
  if(porta&&pt>11){const q=seg(pt,11,2.4,Ez.io),vira=seg(pt,13.6,.8),pele='#c99a7c',a=-ab,cx=-205+Math.cos(a)*112,cz=-142-Math.sin(a)*112+9;
    const H=[bloco(26,30,12,6,0,8,pele),bloco(34,8,9,-6,-11,3,pele),bloco(36,8,9,-7,-2,2,pele),bloco(34,8,9,-6,7,3,pele),bloco(30,7,9,-4,15,4,mixH(pele,INK,.1)),bloco(10,24,10,10,-20,5,pele),
      ...poe([bloco(19,18,34,0,0,17,pele),...poe([torno(10,11,15,62,0,0,0,lina)],0,0,32,1,0,-Math.PI/2)],6,7,12,1,-.9,-.35),
      ...poe([...poe([torno(10,15,18,96,0,0,0,lina)],0,0,0,1,0,-Math.PI/2)],-62,32,66,1,-.55,-.75)];
    l.push(...poe(H,cx+(1-q)*130,-128+(1-q)*120,cz+(1-q)*210,.92,0,0,-vira*.5))}
  /* a tecla presa */
  const presa=m&&m.id==='voltei'&&mt>4;l.push(bloco(9,5,30,-60,-100+(presa?5:0),643,presa?'#d9c3a0':BONE,presa?{e:.9}:undefined))}

/* ---------- luz de cada hora: [quente, cozinha, gravador, luar, corredor, ambiente] ---------- */
const G3_LUZ={ensaio:[1.25,.7,.65,.35,.5,.2],javolto:[1,.55,.5,.4,1,.17],novemeia:[.7,1.15,.5,.4,.5,.16],tomada:[.75,.15,1.15,.45,.35,.14],interfone:[.6,.1,.8,1.1,.3,.13],passos:[.45,.1,.6,.55,.9,.1],voltei:[.35,0,.45,.55,1.1,.1]};
function g3Luz(){const a=G3S.acesos.length/G3M.length,m=G3.fase==='minuto'?G3.min.m.id:null;let v=m?G3_LUZ[m].slice():[1.1-.45*a,.7-.35*a,.65-.2*a,.55,.6-.2*a,.19-.05*a];
  if(G3.fase==='porta'){const q=seg(G3.t,0,12,Ez.io);v=[.75-.3*q,.05,.5-.3*q,.45,.8-.2*q,.13-.02*q]}
  const pisca=CFG.red?0:Math.sin(G.t*9.7)*.012+Math.sin(G.t*23)*.008,[q,c,g,lu,co,amb]=v;
  const Q_=[1.12,.8,.5],C_=[1.1,.9,.62],N_=[.34,.52,1],P_=[.95,.82,.66];
  return{amb:amb*1.7,l:[[-285,-250,590,300,(q+pisca)*1.05,Q_],[-370,-230,420,230,c*.6,C_],[395,-200,390,220,g,Q_],[250,-210,630,240,lu*.8,N_],[-140,-270,30,220,co*.9,P_],[0,-330,300,460,q*.42,Q_]],v}}
const g3Cam=()=>{const c={...G3.cam};c.ry+=G3.ry;c.rx+=G3.rx;if(!TOUCH&&!CFG.red&&G3.fase==='andar'){c.ry+=(In.mx-W/2)/W*.035;c.rx+=(In.my-H/2)/H*.02}
  if(G3.fase==='porta'){const q=seg(G3.t,1,12,Ez.io);c.z-=190*q;c.y+=28*q}
  if(G3.fase==='minuto'&&!CFG.red){const q=Ez.io(clamp(G3.t/G3.min.dur,0,1));c.z+=Math.cos(c.ry)*46*q;c.x+=Math.sin(c.ry)*46*q}
  if(G3.fase==='capa'){c.ry+=CFG.red?0:Math.sin(G.t*.11)*.16}
  return olho({x:c.x,y:c.y,z:c.z,ry:c.ry,rx:c.rx,h:.45,f:560,near:40,far:1900,fc:'#1c1216'})};
function g3Objeto(id){const l=g3Forma(id);for(const p of l)p.vies=90;return l}
function g3Forma(id){const p=G3P[id],v=g3V(p.v),base=dcPecas(g3Tipo(id)),e=g3Tipo(id)==='relogio'?.42:.3;
  const t=g3Tipo(id),f=DC_FORMA[t],z=-f.d/2-2,por=l=>p.deit?poe(l,p.x,p.y,p.z,e,v.ry,-Math.PI/2+.001):poe(l,p.x,p.y,p.z,e,v.ry);
  if(t==='chave')return por(base);
  const face=chapa([[-f.w/2,-f.h/2,z],[f.w/2,-f.h/2,z],[f.w/2,f.h/2,z],[-f.w/2,f.h/2,z]],f.c);face.tex=t;
  if(t==='relogio'){const q=por([base[0],face]);q[1].vies=8;return q}
  return por([base.find(b=>b.v.length===8),face])}
function g3Sala(){ctx.fillStyle='#1c1216';cheia();
  const m=maquete('g3',30,(x,m)=>{const k=m.k=g3Cam(),Q=g3Casa(),L=g3Luz(),chao=Q.chao.slice(),l=Q.moveis.slice();g3Vivo(chao,l);x.fillStyle=k.fc;x.fillRect(-VX,-VY,W+2*VX,H+2*VY);
    for(const id of G3S.postos)if(id!=='g3-gravador')l.push(...g3Objeto(id));
    g3Pinta(x,[chao,...Q.panos,Q.tapete,l],k,L.l,L.amb)});G3.k=m.k;return m.k}
/* ponto do mundo na tela, ou null se ficou atrás */
const g3P2=(p,k)=>{const q=tela(p,k);return q.z>k.near?q:null};
function g3Chuva(k){const q=[[160,-290,709],[360,-290,709],[360,-132,709],[160,-132,709]].map(p=>g3P2(p,k));if(q.some(p=>!p))return;
  const x0=Math.min(...q.map(p=>p.x)),x1=Math.max(...q.map(p=>p.x)),y0=Math.min(...q.map(p=>p.y)),y1=Math.max(...q.map(p=>p.y));if(x1<-VX||x0>W+VX)return;
  ctx.save();P2(q.map(p=>[p.x,p.y]));ctx.clip();
  const po=g3P2([300,-148,709],k);if(po)dGlow(po.x,po.y,60*po.k,C.orange,.55);
  const t=CFG.red?G.t*.3:G.t,w=x1-x0,h=y1-y0;ctx.strokeStyle='rgba(180,205,240,.5)';ctx.lineWidth=1.3;ctx.beginPath();
  for(let i=0;i<70;i++){const x=x0+((i*83.7+t*26)%(w+30))-15,y=y0+((i*47.3+t*(250+i%5*40))%(h+50))-30,c=9+i%4*4;ctx.moveTo(x,y);ctx.lineTo(x-c*.18,y+c)}ctx.stroke();
  ctx.fillStyle='rgba(200,220,255,.5)';for(let i=0;i<14;i++){const x=x0+(i*137)%Math.max(1,w),y=y0+((i*91+t*(6+i%3*5))%Math.max(1,h));ctx.fillRect(x,y,2,3)}
  ctx.restore()}
/* o relógio de parede: face no norte, à esquerda da janela */
function g3Relogio(k,hora){const c=g3P2([95,-292,712],k);if(!c||c.x<-VX-60||c.x>W+VX+60)return;const r=30*c.k;
  ctx.save();ctx.translate(c.x,c.y);ctx.beginPath();ctx.arc(0,0,r*1.18,0,TAU);ctx.fillStyle='#6a4a2e';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle='#e4d6b8';ctx.fill();
  ctx.strokeStyle=DC_TINTA;ctx.lineCap='round';const li=(a,c0,c1,w)=>{ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(Math.sin(a)*c0,-Math.cos(a)*c0);ctx.lineTo(Math.sin(a)*c1,-Math.cos(a)*c1);ctx.stroke()};
  for(let i=0;i<12;i++)li(i/12*TAU,r*.8,r*.92,Math.max(1,r*.05));const[h,mi]=hora;li((h%12+mi/60)/12*TAU,0,r*.5,Math.max(2,r*.11));li(mi/60*TAU,0,r*.76,Math.max(1.5,r*.07));ctx.restore()}
/* a hora que está sendo montada */
function g3Hora(){if(G3.fase==='minuto')return G3.min.m.h;if(G3.fase==='porta')return'21:54';
  if(G3.fase==='noite'&&G3.noite.passa&&G3.noite.passa.i>=0)return g3M(G3S.ordem[G3.noite.passa.i]||G3S.ordem[0]).h;
  if(!G3S.ordem.length)return'--:--';return g3M(G3S.ordem[G3S.ordem.length-1]).h}
function g3Ponteiros(){const s=g3Hora();if(s==='--:--')return[20,50];const[h,m]=s.split(':').map(Number);
  if(g3Falso()&&G3.fase==='andar'&&!CFG.red)return[h,m-(G.t*9%60)];return[h,m]}

/* ---------- alvos: tudo o que se toca, em cada tela ---------- */
const g3Min=()=>Math.max(44,MINF*44/12);
/* o contorno de uma peça na tela: quatro cantos e o centro */
function g3Contorno(id,k){const p=G3P[id],f=DC_FORMA[g3Tipo(id)],v=g3V(p.v),e=id==='g3-gravador'?.42:g3Tipo(id)==='relogio'?.42:.3,w=f.w*e/2+4,h=f.h*e/2+4,
  rx=Math.cos(v.ry),rz=-Math.sin(v.ry),fx=Math.sin(v.ry),fz=Math.cos(v.ry),
  q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>g3P2(p.deit?[p.x+rx*a*w-fx*b*h,p.y-3,p.z+rz*a*w-fz*b*h]:[p.x+rx*a*w-fx*9,p.y+b*h,p.z+rz*a*w-fz*9],k)),c=g3P2([p.x,p.y,p.z],k);
  return c&&q.every(Boolean)?{q,c}:null}
function g3Lugares(){const k=G3.k||g3Cam(),l=[];
  for(const id in G3P){const p=G3P[id];if(p.v!==G3.v)continue;const s=g3Contorno(id,k);if(!s||s.c.x<6||s.c.x>W-6||s.c.y<70||s.c.y>H-g3Min()-22)continue;l.push({id,x:s.c.x,y:s.c.y,s})}
  return l}
function g3Alvos(){const h=g3Min(),l=[],F_=G3.fase;
  const b=(id,x,y,w,hh,label,cb,o)=>l.push({id,x,y,w,h:hh,label,cb,...o});
  if(F_==='capa'){const y=452;b('entrar',W/2-170,y,340,h+10,G3S.entrou?'CONTINUAR':'ENTRAR',g3Entrar,{forte:true});b('sair',W/2-170,y+h+24,340,h,'VOLTAR AO COMPUTADOR',g3Sair)}
  else if(F_==='andar'){const y=H-h-10,w=(W-20-5*6)/6;G3V.forEach((v,i)=>b('v-'+v.id,10+i*(w+6),y,w,h,v.n,()=>g3Ir(v.id),{aba:true,ativo:v.id===G3.v,brilho:g3Falta(v.id)}));
    b('sair',W-112,10,102,h,'SAIR',g3Sair);if(G3S.acesos.length)b('noite',W-112-190,10,180,h,'A NOITE',g3Noite,{brilho:g3Falso()});
    if(G3.ct>=1){for(const q of g3Lugares()){const posto=G3S.postos.includes(q.id);b('p-'+q.id,q.x-h/2,q.y-h/2,h,h,'',()=>g3Abrir(q.id),{lugar:q,posto})}
      if(G3.v==='porta'&&g3Pronto()&&G3S.acesos.length){const c=g3P2([-140,-150,-140],G3.k||g3Cam());if(c)b('porta',c.x-95,c.y-h/2,190,h,'21:54',g3Porta,{forte:true})}}}
  else if(F_==='peca'){const id=G3.peca,posto=G3S.postos.includes(id),y=H-h-10,m=g3M(G3P[id].m);
    if(!posto){b('por',W/2-250,y,300,h,'PÔR NO LUGAR',()=>g3Por(id),{forte:true});b('volta',W/2+70,y,180,h,'VOLTAR',g3Volta)}
    else if(G3S.acesos.includes(m.id)){b('rever',W/2-250,y,300,h,'REVER O MINUTO',()=>g3Minuto(m.id),{forte:true});b('volta',W/2+70,y,180,h,'VOLTAR',g3Volta)}
    else b('volta',W/2-90,y,180,h,'VOLTAR',g3Volta)}
  else if(F_==='vazio')b('volta',W/2-90,420,180,h,'VOLTAR',g3Volta,{forte:true});
  else if(F_==='minuto')b('pular',W-150,10,140,h,'PULAR',g3FimMinuto);
  else if(F_==='noite'){const N=G3.noite,n=G3S.ordem.length,cw=Math.min(128,(W-30-(n-1)*8)/n),x0=(W-(n*cw+(n-1)*8))/2;
    G3S.ordem.forEach((id,i)=>b('c-'+i,x0+i*(cw+8),200,cw,170,g3M(id).n,()=>{if(N.esc<0){N.esc=i;A.tick()}else{if(N.esc!==i)g3Troca(N.esc,i);N.esc=-1}},{carta:i}));
    const y=H-h-10;if(N.esc>=0){b('esq',150,y-h-14,200,h,'◄ ANTES',()=>{if(N.esc>0){g3Troca(N.esc,N.esc-1);N.esc--}});b('dir',W-350,y-h-14,200,h,'DEPOIS ►',()=>{if(N.esc<G3S.ordem.length-1){g3Troca(N.esc,N.esc+1);N.esc++}})}
    if(N.certa&&g3Pronto()&&N.esc<0)b('irporta',W/2-150,y-h-14,300,h,'IR ATÉ A PORTA',()=>{g3Volta();g3Porta()},{forte:true});
    b('passar',W/2-270,y,330,h,'PASSAR A NOITE',g3Passar,{forte:true});b('volta',W/2+90,y,180,h,'VOLTAR',g3Volta)}
  return l}
const g3Volta=()=>{G3.fase='andar';G3.peca=null;G3.noite=null;G3.sel=-1;A.tick()};
/* quantas coisas ainda dá para pôr em cada lugar */
const g3Falta=v=>Object.values(G3P).some(p=>p.v===v&&g3Tem(p.id)&&!G3S.postos.includes(p.id));
/* o alvo sob o ponto: botão primeiro; entre lugares, o mais próximo */
function g3Sob(l,x,y){let m=-1,d=1e9;l.forEach((a,i)=>{if(x<a.x||x>a.x+a.w||y<a.y||y>a.y+a.h)return;const q=a.lugar?dist(x,y,a.x+a.w/2,a.y+a.h/2):-1;if(q<d){d=q;m=i}});return m}

/* ---------- o passo ---------- */
function g3Update(dt){
  if(!G3S)g3Ler();G.shake=Math.max(0,G.shake-dt*30);G3.t+=dt;G3.msgT=Math.max(0,G3.msgT-dt);g3Ambiente(dt);
  if(G3.ct<1){G3.ct=Math.min(1,G3.ct+dt/1.1);const e=Ez.io(G3.ct),a=G3.de,b=g3V(G3.v),d=Math.atan2(Math.sin(b.ry-a.ry),Math.cos(b.ry-a.ry));
    G3.cam={x:lerp(a.x,b.x,e),y:lerp(a.y,b.y,e),z:lerp(a.z,b.z,e),ry:a.ry+d*e,rx:lerp(a.rx,b.rx,e)}}else G3.cam={...g3V(G3.v)};
  const F_=G3.fase;
  if(F_==='minuto'){const M=G3.min,m=M.m,t=G3.t;while(M.s<m.som.length&&m.som[M.s][0]<=t){const[,tipo,n]=m.som[M.s++];g3Som(tipo,n)}
    const i=M.leg.findIndex(q=>t>=q[0]&&t<q[1]);G3.cap=i<0?null:{t:M.leg[i][2],de:M.leg[i][0]};if(i>=0&&i!==M.l){M.l=i;fitaFala(M.leg[i][2])}
    if(m.de&&G3.v===m.de&&t>=m.vira)g3Ir(m.v);
    if(t>=M.dur||In.skip){g3FimMinuto();return}}
  if(F_==='porta'){g3PortaAnda();if(G3.fase!=='porta')return;if(In.skip&&G3S.visto){G3.t=G3_PDUR;return}}
  if(F_==='noite')g3NoiteAnda(dt);
  if(F_==='fim'){g3FimAnda();return}
  /* olhar em volta: arrastar ou setas */
  if(F_==='andar'&&G3.ct>=1){if(SETA.x)G3.ry=clamp(G3.ry+SETA.x*dt*.9,-.5,.5);
    if(G3.baixo){const dx=In.mx-G3.px,dy=In.my-G3.py;if(G3.arr){G3.ry=clamp(G3.ry-dx*.0022,-.5,.5);G3.rx=clamp(G3.rx-dy*.0014,-.14,.2);G3.px=In.mx;G3.py=In.my}}else G3.arr=false}
  if(F_==='peca'){if(SETA.x)G3.giro+=SETA.x*dt*2.4;if(G3.baixo&&G3.arr){G3.giro+=(In.mx-G3.px)*.012;G3.px=In.mx}else if(!G3.baixo)G3.arr=false}
  if(F_==='vazio'&&In.skip){g3Volta();return}
  const l=g3Alvos();if(!l.length)return;if(G3.sel>=l.length)G3.sel=l.length-1;
  if(In.num&&F_==='andar'&&In.num<=6){g3Ir(G3V[In.num-1].id);return}
  if(In.key){const i=G3.sel<0?l.findIndex(a=>a.forte):G3.sel;if(i>=0){const a=l[i];A.tick();a.cb();if(G3.fase===F_&&F_!=='noite')G3.sel=-1}return}
  if(In.click){const i=g3Sob(l,In.mx,In.my);G3.sel=-1;if(i>=0){A.tick();l[i].cb()}else{G3.arr=true;G3.px=In.mx;G3.py=In.my}}}
addEventListener('pointerdown',()=>{G3.baixo=true});
for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>{G3.baixo=false;G3.arr=false});
addEventListener('keydown',e=>{if(G.scene!=='glitch3'||G.paused||OV.kind||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
  if(/^(Tab|Arrow| $|Enter)/.test(k))e.preventDefault();
  const d=k==='ArrowDown'||k==='Tab'&&!e.shiftKey?1:k==='ArrowUp'||k==='Tab'?-1:G3.fase!=='andar'&&G3.fase!=='peca'?k==='ArrowRight'?1:k==='ArrowLeft'?-1:0:0;
  if(d){const n=g3Alvos().length;if(n){G3.sel=((G3.sel<0?(d>0?-1:0):G3.sel)+d+n)%n;A.tick()}}});

/* ---------- desenho ---------- */
function g3Tira(s,y,size=21,cor=BONE,quem=999){const ln=wrapChars(parseAcc(s),800,size),lh=Math.max(size*1.35,MINF*1.2),h=ln.length*lh+22,y0=y-h/2;
  const g=ctx.createLinearGradient(0,y0-20,0,y0+h+20);g.addColorStop(0,'rgba(14,9,12,0)');g.addColorStop(.25,'rgba(14,9,12,.86)');g.addColorStop(.75,'rgba(14,9,12,.86)');g.addColorStop(1,'rgba(14,9,12,0)');ctx.fillStyle=g;faixa(y0-20,h+40);
  drawRuns(ln,W/2,y0+11+lh/2,lh,size,quem,cor,C.yellow,'center')}
function g3Botao(a,sel){const on=sel||a.ativo;if(a.lugar)return;
  if(a.carta!==undefined)return g3Carta(a,sel);
  paper(a.x,a.y,a.w,a.h,on?BONE:a.forte?'#e8c579':'#cbb893',sel?C.orange:INK,sel?7:4,4);
  if(a.brilho){ctx.save();ctx.fillStyle=DC_VERM;ctx.beginPath();ctx.arc(a.x+a.w-9,a.y+9,6,0,TAU);ctx.fill();ctx.restore()}
  if(a.ativo){ctx.fillStyle=DC_VERM;ctx.fillRect(a.x+12,a.y+a.h-8,a.w-24,3)}
  let s=19;ctx.font=font(s,900,FT);while(s>11&&ctx.measureText(a.label).width>a.w-14){s--;ctx.font=font(s,900,FT)}
  T(a.label,a.x+a.w/2,a.y+a.h/2+1,s,INK,'center',1,900,FT)}
function g3Carta(a,sel){const i=a.carta,N=G3.noite,m=g3M(G3S.ordem[i]),esc=N.esc===i,passa=N.passa&&N.passa.i===i,erro=N.erro===i||N.erro===i+1,y=a.y-(esc?16:0)-(passa?10:0);
  paper(a.x,y,a.w,a.h,erro?'#b9c4cf':esc||passa?BONE:PAPER,erro?C.blue:esc||sel?C.orange:INK,esc||sel?8:5,i+5);
  const hora=N.certa||passa||N.passa&&i<=N.passa.i?m.h:'?';T(hora,a.x+a.w/2,y+38,30,erro?'#3a4a6a':DC_VERM,'center',1,900,FT);
  ctx.strokeStyle='rgba(58,44,34,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a.x+12,y+64);ctx.lineTo(a.x+a.w-12,y+64);ctx.stroke();
  const p=m.n.split(' '),mt=p.length>1?[p.slice(0,Math.ceil(p.length/2)).join(' '),p.slice(Math.ceil(p.length/2)).join(' ')]:p;
  mt.forEach((s,j)=>{let z=17;ctx.font=font(z,900,FT);while(z>9&&ctx.measureText(s).width>a.w-8){z--;ctx.font=font(z,900,FT)}T(s,a.x+a.w/2,y+108+j*Math.max(26,MINF*1.15)-(mt.length-1)*12,z,INK,'center',1,900,FT)})}
function g3Marcas(l){const t=G.t;for(const a of l){if(!a.lugar)continue;const{q,c}=a.lugar.s,id=a.lugar.id,tem=g3Tem(id),posto=a.posto,sel=G3.sel>=0&&l[G3.sel]===a,sob=sel||!TOUCH&&dist(In.mx,In.my,c.x,c.y)<a.w/2;
  if(posto){if(sob){P2(q.map(p=>[p.x,p.y]));ctx.strokeStyle=C.yellow;ctx.lineWidth=2.5;ctx.stroke()}continue}
  ctx.save();if(tem)dGlow(c.x,c.y,46,C.yellow,.3+.16*Math.sin(t*3+c.x));
  P2(q.map(p=>[p.x,p.y]));ctx.fillStyle=tem?'rgba(40,20,10,.34)':'rgba(10,6,8,.55)';ctx.fill();ctx.setLineDash([7,6]);ctx.lineDashOffset=CFG.red?0:-t*(tem?14:0);
  ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle=sob?C.cyan:tem?C.yellow:'rgba(241,230,205,.6)';ctx.lineWidth=2.2;ctx.stroke();ctx.setLineDash([]);
  T(tem?'+':'?',c.x,c.y+1,22,tem?C.yellow:'#d9c3a0','center',tem?1:.8,900,FT);ctx.restore()}}
function g3Poeira(k){if(CFG.red)return;const t=G.t;for(let i=0;i<40;i++){const a=i*2.39,c=g3P2([-300+Math.cos(a)*(30+i*5)+Math.sin(t*.2+i)*30,-270+((i*37+t*7)%220),640+Math.sin(a)*90],k);if(!c)continue;
  ctx.fillStyle=`rgba(255,226,170,${.12+.1*Math.sin(t+i)})`;ctx.fillRect(c.x,c.y,2,2)}}
function g3Cena(){const k=g3Sala(),L=g3Luz(),t=G.t;g3Chuva(k);g3Relogio(k,g3Ponteiros());
  /* halos */
  for(const[x,y,z,r,f]of[[-300,-250,660,190,L.v[0]],[-390,-240,430,110,L.v[1]],[436,-188,436,90,L.v[2]]]){const c=g3P2([x,y,z],k);if(c&&f>.08&&c.k<3)dGlow(c.x,c.y,r*c.k,'#e8a04a',Math.min(.5,f*.38))}
  if(L.v[3]>.3){const a=g3P2([260,-200,700],k);if(a)dGlow(a.x,a.y,170*a.k,'#4a6aa8',.22*L.v[3])}
  if(G3.fase==='porta'&&G3.t>15){const q=seg(G3.t,15,7,Ez.io),c=g3P2([-92+q*4,-140,-140],k);if(c){dGlow(c.x,c.y,230*q*c.k,'#ffd890',.6*q);dGlow(c.x,c.y+90*c.k,120*q*c.k,'#ffd890',.4*q)}}
  g3Poeira(k)}
function g3Vinheta(){const g=ctx.createRadialGradient(W/2,H*.46,200+VX*.5,W/2,H/2,600+VX*1.2);g.addColorStop(0,'rgba(14,8,12,0)');g.addColorStop(1,'rgba(14,8,12,.82)');ctx.fillStyle=g;cheia()}
function g3Draw(){
  if(!G3S)g3Ler();if(G3.fase==='fim')return g3FimDraw();
  g3Cena();const F_=G3.fase,l=g3Alvos(),h=g3Min(),t=G.t;
  if((F_==='andar'||F_==='minuto')&&g3Falso()){ctx.fillStyle='rgba(60,80,130,.16)';cheia()}
  g3Vinheta();
  const relogio=()=>{paper(10,10,132,h,'#cbb893',INK,4,8);T(g3Hora(),76,10+h/2+1,32,g3Falso()&&F_==='andar'?'#3a4a7a':INK,'center',1,900,FT)};
  if(F_==='capa'){ctx.fillStyle='rgba(14,8,12,.62)';cheia();titleIn('GLITCH 3',W/2,170,96,C.yellow,G3.t,{gap:.08});
    T('14 de novembro de 1998. Apartamento 6.',W/2,262,23,BONE,'center',1,600);
    drawRuns(wrapChars(parseAcc('Ponha cada coisa que você achou no lugar dela.'),700,20),W/2,310,28,20,999,PAPER,C.yellow,'center');
    const n=Object.keys(G3P).filter(i=>i!=='g3-gravador'&&g3Tem(i)).length;T(n+' de '+G3_TOTAL+' coisas com você',W/2,388,18,PAPER,'center',.8)}
  else if(F_==='andar'){g3Marcas(l);relogio();if(G3.msgT>0){ctx.globalAlpha=Math.min(1,G3.msgT);g3Tira(G3.msg,H-h-58,19);ctx.globalAlpha=1}
    const p=l.find(a=>a.id==='porta');if(p){dGlow(p.x+p.w/2,p.y+p.h/2,130,C.yellow,.35+.2*Math.sin(t*2.4))}}
  else if(F_==='minuto'){const M=G3.min,a=Math.min(1,G3.t*2)*Math.min(1,(M.dur-G3.t)*1.5),bar=58;
    ctx.fillStyle='#0c0709';faixa(-VY,(bar+VY)*seg(G3.t,0,.8));faixa(H-(bar*seg(G3.t,0,.8)),bar+VY);
    TG(M.m.h+'  ·  '+M.m.n,24,32,28,C.yellow,'left');
    if(G3.cap){ctx.globalAlpha=Math.max(0,a);g3Tira(G3.cap.t,H-104,22,/^\(/.test(G3.cap.t)?'#c9b793':BONE,(G3.t-G3.cap.de)*42);ctx.globalAlpha=1}
    ctx.fillStyle=C.yellow;ctx.fillRect(0,H-4,W*clamp(G3.t/M.dur,0,1),3);
    const ent=1-seg(G3.t,0,1.2);if(ent>0){ctx.fillStyle=`rgba(255,214,150,${ent*(CFG.red?.08:.2)})`;cheia()}}
  else if(F_==='porta'){const q=G3.t,bar=58;ctx.fillStyle='#0c0709';faixa(-VY,bar+VY);faixa(H-bar,bar+VY);TG('21:54',24,32,28,C.yellow,'left');
    if(G3.cap)g3Tira(G3.cap.t,H-104,22,/^\(/.test(G3.cap.t)?'#c9b793':BONE,(q-G3.cap.de)*30);
    const esc=seg(q,22.4,2.4,Ez.io);if(esc>0){ctx.fillStyle=`rgba(4,2,3,${esc})`;cheia()}}
  else if(F_==='peca')g3PecaDraw();
  else if(F_==='vazio'){ctx.fillStyle='rgba(14,8,12,.66)';cheia();const p=G3.aviso;paper(W/2-280,150,560,330,PAPER,INK,9,4);
    T('Falta uma coisa aqui.',W/2,205,28,INK,'center',1,900,FT);drawRuns(wrapChars(parseAcc(p.onde),500,21),W/2,290,30,21,999,DC_TINTA,DC_VERM,'center')}
  else if(F_==='noite')g3NoiteDraw();
  for(let i=0;i<l.length;i++){const a=l[i];g3Botao(a,G3.sel===i||!TOUCH&&!a.lugar&&g3Sob(l,In.mx,In.my)===i)}}
/* a coisa na mão: perto, girando; arraste para virar */
function g3PecaDraw(){const id=G3.peca,tipo=g3Tipo(id),f=DC_FORMA[tipo],p=g3Info(id),t=G3.t,e=CFG.red?1:Ez.out(clamp(t/.7,0,1));
  ctx.fillStyle='rgba(14,8,12,.9)';cheia();dGlow(W/2,190,280,C.orange,.2);
  const k=olho({x:0,y:0,z:-640,h:190/H,far:9000,fc:'#151213'}),ry=(1-e)*TAU+G3.giro+(CFG.red?0:Math.sin(t*.8)*.18),rx=CFG.red?0:Math.sin(t*.6)*.05,esc=Math.min(1.35,230/f.h,320/f.w)*(.25+.75*e);
  entalha(ctx,[],poe(dcPecas(tipo),0,0,0,esc,ry,rx),k,[[-260,-380,-520,760,1.1],[320,120,-420,500,.45]],.22);
  if(Math.cos(ry)>.25){const z=-f.d/2-1.5,pt=(a,b)=>tela(poe([{v:[[a,b,z]],m:[0,0,0],c:[],n:[]}],0,0,0,esc,ry,rx)[0].v[0],k),o=pt(0,0),u=pt(20,0),w=pt(0,20);
    if(tipo!=='chave'){ctx.save();ctx.transform((u.x-o.x)/20,(u.y-o.y)/20,(w.x-o.x)/20,(w.y-o.y)/20,o.x,o.y);if(tipo==='relogio'){ctx.beginPath();ctx.arc(0,0,82,0,TAU);ctx.clip()}dcDes(tipo)(ctx,0,0,f.w,clamp((t-.45)*3,0,1));ctx.restore()}}
  TG(p.n,W/2,340,26,C.yellow,'center');const txt=p.t.replace(/\n+/g,' ');let s=19,ln=wrapChars(parseAcc(txt),820,s);const max=H-g3Min()-20-372;
  while(s>12&&ln.length*Math.max(s*1.35,MINF*1.2)>max){s--;ln=wrapChars(parseAcc(txt),820,s)}
  drawRuns(ln,W/2,380,Math.max(s*1.35,MINF*1.2),s,(t-.3)*110,BONE,C.yellow,'center')}
function g3NoiteDraw(){const N=G3.noite;ctx.fillStyle='rgba(14,8,12,.9)';cheia();dGlow(W/2,280,420,N.erro>=0?'#4a6aa8':C.orange,.14);
  TG('A NOITE',W/2,62,44,C.yellow,'center');
  T(N.certa?'14/11/1998':'Toque em duas para trocar de lugar.',W/2,112,19,PAPER,'center',.85);
  T(g3Hora(),96,56,34,N.erro>=0?'#8fb0e0':BONE,'center',1,900,FT);
  const falta=G3M.length-g3Alcance().length,fora=g3Alcance().length-G3S.acesos.length;
  const s=N.msg||(fora?'Ainda há minutos fora do lugar.':falta?(falta===1?'Há um minuto que ninguém contou.':'Há '+falta+' minutos que ninguém contou.'):'');
  if(s)drawRuns(wrapChars(parseAcc(s),780,20),W/2,414,28,20,999,N.erro>=0?'#b8ccf0':BONE,C.yellow,'center')}

/* ---------- o desfecho (só roda quando G3_FIM for preenchido) ---------- */
function g3FimDur(){const f=G3_DESFECHO,u=(f.falas||[]).at(-1);return(u?u[0]:0)+4+((f.creditos||[]).length?6+f.creditos.length*1.2:0)}
function g3FimAnda(){const f=G3_DESFECHO,u=f.ultimaNota;if(u&&!G3.fim.n&&G3.t>=u.em){G3.fim.n=true;g3Som('nota',u.s)}
  if(G3.t>=g3FimDur()||In.skip&&G3.t>1){SAGA.g3=true;saveSaga();g3Sair()}}
function g3FimDraw(){const f=G3_DESFECHO;if(!f)return;ctx.fillStyle='#0c0709';cheia();if(f.cena){ctx.save();f.cena(ctx,G3.t);ctx.restore()}
  const l=f.falas||[],fim=(l.at(-1)?l.at(-1)[0]:0)+4;let q=null;for(const x of l)if(G3.t>=x[0])q=x;
  if(q&&G3.t<fim)g3Tira(q[1],H/2,24,BONE,(G3.t-q[0])*36);
  if(G3.t>=fim)(f.creditos||[]).forEach((s,i)=>T(s,W/2,H+30+i*40-(G3.t-fim)*55,22,BONE,'center'))}

CENAS.glitch3={go:g3Go,update:g3Update,draw:g3Draw,pausa:true};
