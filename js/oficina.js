'use strict';
/* GLITCH — oficina: o painel de teste (Alt+Ctrl+Shift abre e fecha).
   >>> QUEM PODE ABRIR. Troque só esta linha:
       'endereco' = só quem abre o jogo com #oficina no fim do endereço
       'todos'    = qualquer jogador, com Alt+Ctrl+Shift
   Isto esconde, não tranca: o código é público e quem procurar acha. */
const OFICINA_ABERTA_A='endereco';

/* Desligada, a oficina é um ouvinte de teclado e mais nada: não há laço, painel nem estilo na página.
   Ao mexer em qualquer coisa começa uma sessão: daí em diante o que o jogo salva vai para uma cópia na memória,
   e o progresso de verdade não é mais escrito. Recarregar a página encerra a sessão e devolve tudo. */
(()=>{
const O={dlg:null,aba:null,aberto:false,sessao:false,mem:null,imortal:false,energia:false,clarao:false,dano:1,vel:1,ver:false,pula:false,vt:0};
const pode=()=>OFICINA_ABERTA_A==='todos'||/oficina/.test(location.hash);
const jogoAnda=updateGame; // o passo do jogo, guardado para devolver
const $=(s,r=O.dlg)=>r.querySelector(s);

/* ---------- a cópia do progresso ---------- */
function sessao(){
  if(O.sessao)return;O.sessao=true;O.mem=new Map();
  try{const nosso=k=>/^glitch_/.test(k),S_=Storage.prototype,{getItem,setItem,removeItem}=S_,m=O.mem,L=localStorage;
    for(let i=0;i<L.length;i++){const k=L.key(i);if(nosso(k))m.set(k,getItem.call(L,k))}
    O.solta=()=>Object.assign(S_,{getItem,setItem,removeItem});
    S_.getItem=function(k){return this===L&&nosso(k)?m.has(k)?m.get(k):null:getItem.call(this,k)};
    S_.setItem=function(k,v){if(this===L&&nosso(k))m.set(k,String(v));else setItem.call(this,k,v)};
    S_.removeItem=function(k){if(this===L&&nosso(k))m.delete(k);else removeItem.call(this,k)}}catch(_){} // sem armazenamento, não há o que guardar
  aba()}
/* um botão que não coube agora não mudou nada: a sessão que ele abriu se desfaz */
function desfaz(){O.sessao=false;O.mem=null;if(O.solta)O.solta();aba()}

/* ---------- o passo do jogo, só enquanto o painel está aberto ou há sessão ---------- */
function anda(dt){
  if(O.aberto)return;
  if(O.pula){O.pula=false;In.skip=true}
  const passos=O.vel>1?O.vel:1,d=O.vel>1?dt:dt*O.vel;
  for(let i=0;i<passos;i++){
    if(O.energia){P.en=100;P.lock=false;P.cds={};if(G2.p)G2.p.carga=100}
    if(O.clarao&&G.scene==='fight'&&F.state==='play'&&!TT.on&&!(P.beam>0))P.bl=100;
    const c=G2.chefe,h=c?c.hp:0;
    jogoAnda(d);
    if(O.dano>1&&c&&c===G2.chefe&&c.hp<h&&c.hp>0)c.hp=Math.max(0,c.hp-(h-c.hp)*(O.dano-1));
    if(i<passos-1)clearIn()} // cada clique vale uma vez, mesmo com o jogo acelerado
  if(O.dano>1)S.dmg=calcStats().dmg*O.dano;
  if(O.ver&&(O.vt-=dt)<=0){O.vt=.25;const e=O.aba.lastChild,s=linha();if(e.textContent!==s)e.textContent=s}}
function prende(){updateGame=O.aberto||O.sessao?anda:jogoAnda}

/* ---------- o que está acontecendo ---------- */
const NOMES={title:'Tela inicial',cut:'Cena',test:'Perguntas do começo',cross:'Travessia',mapa:'Mapa',canto:'A canção',relic:'Relíquia',fight:'Batalha',result:'Nota da batalha',skill:'Escolha de dom',final:'O quarto de cima',end:'Final',lanterna:'Abertura da lanterna',mesa:'Computador 3D',glitch2:'GLITCH 2',glitch3:'GLITCH 3'};
const ESTADO={dlg:'conversa',enter:'começando',play:'lutando',choice:'decisão',dying:'morrendo',dead:'morto',win:'vencida',treinado:'vencida'};
function onde(){const s=G.scene;let t=NOMES[s]||s;
  if(s==='fight')t+=': '+boss.name+' ('+(ESTADO[F.state]||F.state)+')';
  else if(s==='mapa')t+=': '+['o trigal','a cidade','o jardim do rei'][MP.z];
  else if(s==='cross')t+=': '+['a rua das lanternas','a escada dos espelhos'][CR.i];
  else if(s==='glitch2')t+=': '+(G2.tela==='jogo'?G2E[G2.etapa].n:{titulo:'início',texto:'relatório',morte:'morto',fim:'a fita'}[G2.tela]||G2.tela);
  else if(s==='glitch3')t+=': '+({capa:'capa',andar:'andando',peca:'peça na mão',vazio:'peça que falta',minuto:'um minuto da noite',noite:'a ordem da noite',porta:'a porta',fim:'desfecho'}[G3.fase]||G3.fase);
  return t}
const pct=(a,b)=>Math.max(0,Math.ceil(a/b*100))+'%';
const qps=()=>Math.round(1/(BLM.ms||.016));
function linha(){let t=onde();if(G.scene==='fight')t+=', guardião '+pct(boss.hp,boss.max)+', máscaras '+P.hp;else if(G.scene==='glitch2'&&G2.tela==='jogo')t+=(G2.chefe?', guardião '+pct(G2.chefe.hp,G2.chefe.max):', onda '+(G2.onda+1))+', sinal '+G2.p.hp;return t+', '+qps()+' quadros/s'}
function estado(){const n=v=>v?'sim':'não',l=[['Agora',onde()]];
  if(G.scene==='fight')l.push(['Guardião',pct(boss.hp,boss.max)+', fase '+(boss.phase+1)]);
  l.push(['Jornada',DIFFS[G.soul.diff].n.toLowerCase()+', '+SOULS[G.soul.type].n.toLowerCase()+', '+G.deaths+' mortes, '+Math.round(G.time)+' s de luta']);
  l.push(['Dons',G.skills.map(k=>SK[k].n).join(', ')||'nenhum']);
  l.push(['Selos',BN.map((b,i)=>b[0]+b.slice(1).toLowerCase()+' '+({kill:'derrotado',mercy:'poupado',devour:'devorado'}[G.outcomes[i]]||'de pé')).join(', ')]);
  l.push(['Memórias',G.mem.length+' de 9']);
  l.push(['Documentos',SAGA.papeis.filter(papel).length+' de '+PAPEIS.length]);
  l.push(['Terminados','GLITCH '+n(SAGA.g1)+', GLITCH 2 '+n(SAGA.g2)+', GLITCH 3 '+n(SAGA.g3)]);
  l.push(['Finais vistos',loadEnds().join(', ')||'nenhum']);
  l.push(['Tela',innerWidth+' x '+innerHeight+', '+qps()+' quadros por segundo']);
  return l}

/* ---------- vencer e pular ---------- */
function vencer(o){
  if(G.scene==='glitch2'&&G2.tela==='jogo'){if(G2.vitoria>0)return'Já está vencida.';
    G2.licao=null;G2.volta=null;G2.fila=[];G2.ini.length=G2.tiros.length=G2.perigos.length=G2.gens.length=0;
    if(G2.chefe){G2.chefe.entra=0;G2.chefe.hp=0}else{G2.onda=G2E[G2.etapa].ondas.length-1;G2.ondaT=9}return''}
  if(G.scene!=='fight')return'Não há batalha agora.';
  if(F.state==='win'||F.state==='treinado')return'Já está vencida.';
  menu([]);D.on=false;D.q=[];D.cb=null;D.ch=null;P.dead=false;if(P.hp<1)P.hp=S.masks;boss.enter=1;
  if(boss.id===3){treinoFim();return''}
  G.talked=true;boss.climax=true;boss.hp=0;G.karma+=o==='mercy'?2:o==='devour'?-2:0;bossWin(o);return''}
function pular(){
  if(D.on){const cb=D.cb;D.on=false;D.q=[];D.cb=null;D.ch=null;menu([]);if(G.scene==='fight'&&TT.on)treinoFim(true);else if(cb)cb();return''}
  if(G.scene==='glitch3'){if(G3.fase==='minuto'||G3.fase==='fim'){O.pula=true;return''}if(G3.fase==='porta'){G3.t=G3_PDUR;return''}return'Nada para pular aqui.'}
  if(G.scene==='mesa'){if(MS.modo!=='saida')return'Nada para pular aqui.';mFimSaida();return''}
  if(G.scene==='glitch2'&&G2.tela==='texto'){G2.texto.cb();return''}
  if(G.scene==='glitch2'&&G2.tela==='fim'){G2.fim.t=Math.max(G2.fim.t,43);G2.fim.n=G2NOTAS.length;G2.fim.b=3;return''}
  if(!['cut','cross','mapa','relic','canto','lanterna'].includes(G.scene))return'Nada para pular aqui. Em batalha, use Vencer.';
  if(G.scene==='mapa'){MP.ver=MP.foco=null}
  if(G.scene==='lanterna'){LN.porta=false;LN.t=Math.max(LN.t,1)}
  O.pula=true;return''}

/* ---------- ir para qualquer lugar ---------- */
function limpa(){if(G.paused||OV.kind){G.paused=false;OV.kind='';OV.items=[]}G.credOpen=false;D.on=false;D.q=[];D.cb=null;D.ch=null;CUT.cb=null;TT.on=false;menu([]);clearIn();mZum(false);lnCala();A.setBarrier(false);Mus.play(null);eb.length=pb.length=lasers.length=haz.length=threads.length=bubbles.length=0;G.hitstop=G.slowmo=G.slow=0}
const VENCIDOS={treino:0,m0:0,b0:0,s0:1,m1:1,t0:1,b1:1,s1:2,m2:2,d:2,s2:2,b2:2,final:3};
/* a jornada chega à fase como se tivesse passado pelas outras: mantém dom, alma, karma e dificuldade */
function fase(k){const n=VENCIDOS[k],neutro=MESA_SAIDA==='kill'?'devour':'kill';limpa();
  for(let i=0;i<3;i++){if(i>=n){G.outcomes[i]=null;G.ranks[i]=null}else if(!G.outcomes[i])G.outcomes[i]=neutro;G.frags[i]=i<n}
  if(k==='final'&&G.outcomes[2]===MESA_SAIDA)G.outcomes[2]=neutro;
  G.talked=false;checkpoint(k);continueRun()}
function g2(f){limpa();SAGA.g1=true;irCena('glitch2');f()}
function g3(f){limpa();SAGA.g1=SAGA.g2=true;irCena('glitch3');f()}
function g3Tudo(){for(const id in G3P)if(id!=='g3-gravador')acharPapel(id);G3S.postos=Object.keys(G3P);G3S.acesos=G3M.map(m=>m.id);G3S.ordem=G3S.acesos.slice().sort((a,b)=>g3M(a).h<g3M(b).h?-1:1);G3S.entrou=true;g3Salvar();G3.fase='andar'}
const LUGARES=[
  ['GLITCH: caminho',[
    ['Tela inicial',()=>{limpa();toTitle()}],
    ['Abertura da lanterna',()=>{limpa();irCena('lanterna')}],
    ['História do começo',()=>{limpa();newRun()}],
    ['Perguntas do começo',()=>{limpa();resetRun();startTest()}],
    ...Object.keys(VENCIDOS).filter(k=>!/^b/.test(k)&&k!=='treino').map(k=>[STAGES[k].n.replace(/ +· +/g,': '),()=>fase(k)])]],
  ['GLITCH: batalhas',[['Treino: Palhabrás',()=>fase('treino')],...[0,1,2].map(i=>['Selo '+(i+1)+': '+BN[i][0]+BN[i].slice(1).toLowerCase(),()=>fase('b'+i)])]],
  ['GLITCH: finais',[
    ['A canção (antes do final verdadeiro)',()=>{limpa();startCanto(()=>startEnding('luz'))}],
    ['Final verdadeiro',()=>{limpa();if(G.mem.length===9)G.mem.pop();startEnding('luz')}],
    ['Final verdadeiro com as 9 memórias',()=>{limpa();G.mem=MEMS.map((_,i)=>i);startEnding('luz')}],
    ['A vigília',()=>{limpa();startEnding('selo')}],
    ['A coroa',()=>{limpa();startEnding('vazio')}],
    ['Sair do jogo (poupar Ermengar)',()=>{limpa();irCena('mesa',{saida:true})}],
    ['Computador 3D',()=>{limpa();SAGA.g1=true;irCena('mesa')}]]],
  ['GLITCH 2',[['Início',()=>g2(()=>{})],...G2E.map((e,i)=>[(e.chefe?'Guardião: ':'Fase: ')+e.n.replace(/ +· +/g,', '),()=>g2(()=>{G2.mortesAqui=0;g2Etapa(i)})]),['A fita (fim)',()=>g2(g2Fim)]]],
  ['GLITCH 3',[['Capa',()=>g3(()=>{})],['Apartamento com todas as peças',()=>g3(g3Tudo)],...G3M.map(m=>['Minuto '+m.h+', '+m.n.toLowerCase(),()=>g3(()=>{g3Tudo();g3Minuto(m.id)})]),
    ['A ordem da noite',()=>g3(()=>{g3Tudo();G3S.ordem.reverse();g3Noite()})],['A porta, 21:54',()=>g3(()=>{g3Tudo();g3Porta()})]]]];

/* ---------- documentos, enigmas e fitas ---------- */
const lugarDe=id=>{const p=papel(id);if(p.x!=null)return{z:p.z,x:p.x,y:p.y};const e=DC_ENIGMAS.find(q=>q.doc===id);return e?{z:e.z,x:e.x,y:e.y-120}:null};
const fitaDe=id=>FITAS.find(f=>'fita-'+f.id===id);
function lerDoc(id){acharPapel(id);if(!canPause()){fase('m'+((lugarDe(id)||{z:0}).z))}setPaused(true);MN.aba='papeis';MN.sel=id;MN.pag=Math.max(0,mnPaginas().findIndex(g=>g.l.some(p=>p.id===id)));mnLer(id);mnRefaz()}
function irDoc(id){const f=fitaDe(id),l=lugarDe(id);
  if(f){limpa();SAGA.g1=true;irCena('mesa');MS.modo='usar';MS.a=1;mAbrir('player',f);return''}
  if(!l)return'Este documento não fica em um lugar do mapa. Use Ler.';
  const i=SAGA.papeis.indexOf(id);if(i>=0)SAGA.papeis.splice(i,1);saveSaga(); // volta ao chão, para ser achado de novo
  vai(l);return''}
function vai(l){fase('m'+l.z);MP.x=l.x;MP.y=l.y;MP.vx=MP.vy=0}

/* ---------- valores ---------- */
const naLuta=()=>G.scene==='fight'&&!!boss,noG2=()=>G.scene==='glitch2'&&G2.tela==='jogo';
const opc=o=>Object.entries(o);
const VALORES=[
  {n:'Máscaras (vida)',se:()=>!noG2(),min:1,max:20,le:()=>P.hp,poe:v=>{if(v>S.masks){G.extraMasks+=v-S.masks;S=calcStats()}P.hp=v}},
  {n:'Alma',se:()=>!noG2(),min:0,max:100,le:()=>Math.round(P.en),poe:v=>P.en=v},
  {n:'Anel do clarão',se:naLuta,min:0,max:100,le:()=>Math.round(P.bl),poe:v=>P.bl=v},
  {n:'Vida do guardião (%)',se:()=>naLuta()&&F.state==='play',min:1,max:100,le:()=>Math.ceil(boss.hp/boss.max*100),poe:v=>boss.hp=boss.max*v/100},
  {n:'Karma',se:()=>!noG2(),min:-9,max:9,le:()=>G.karma,poe:v=>G.karma=v},
  {n:'Pontos',se:()=>!noG2(),min:0,max:9999999,le:()=>G.score,poe:v=>G.score=G.scoreBase=v},
  {n:'Memórias',se:()=>!noG2(),min:0,max:9,le:()=>G.mem.length,poe:v=>G.mem=MEMS.map((_,i)=>i).slice(0,v)},
  {n:'Dificuldade',se:()=>!noG2(),op:()=>opc(DIFFS).map(([k,d])=>[k,d.n]),le:()=>G.soul.diff,poe:v=>{G.soul.diff=v;setDiff();P.hp=Math.min(P.hp,S.masks)}},
  {n:'Tipo de alma',se:()=>!noG2(),op:()=>opc(SOULS).map(([k,d])=>[k,d.n]),le:()=>G.soul.type,poe:v=>{G.soul.type=v;S=calcStats()}},
  {n:'Sinal (vida)',se:noG2,min:1,max:20,le:()=>G2.p.hp,poe:v=>G2.p.hp=v},
  {n:'Carga para rebobinar',se:noG2,min:0,max:100,le:()=>Math.round(G2.p.carga),poe:v=>G2.p.carga=v},
  {n:'Vida do guardião (%)',se:()=>noG2()&&!!G2.chefe&&G2.vitoria<=0,min:1,max:100,le:()=>Math.ceil(G2.chefe.hp/G2.chefe.max*100),poe:v=>G2.chefe.hp=G2.chefe.max*v/100},
  {n:'Onda',se:()=>noG2()&&!G2.chefe&&G2.vitoria<=0,min:1,max:()=>G2E[G2.etapa].ondas.length,le:()=>G2.onda+1,poe:v=>{G2.licao=null;G2.ini.length=G2.tiros.length=G2.perigos.length=0;G2.onda=v-1;g2Onda()}},
  {n:'Dificuldade',se:()=>G.scene==='glitch2',op:()=>opc(DIFFS).map(([k,d])=>[k,d.n]),le:()=>G2.dif,poe:v=>{G2.dif=v;if(G2.p)G2.p.hp=Math.min(G2.p.hp,g2K().vida);if(G2.tela==='titulo')g2Titulo()}}];

/* ---------- o painel ---------- */
const CSS=`
#ofi{box-sizing:border-box;position:fixed;inset:0 0 0 auto;width:min(100vw,460px);max-width:none;height:100dvh;max-height:none;margin:0;padding:0 max(16px,env(safe-area-inset-right)) 16px 16px;border:0;border-left:4px solid #120e0d;background:#e4d6b8;color:#120e0d;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;font:500 17px/1.35 Alegreya,Georgia,serif;user-select:none}
#ofi::backdrop{background:rgba(15,12,11,.45)}
#ofi *{box-sizing:border-box}
#ofi header{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:12px;margin:0 -16px;padding:10px 16px;background:#120e0d;color:#f1e6cd}
#ofi header div{flex:1;min-width:0}
#ofi h2,#ofi h3{margin:0;font:900 24px/1.1 "Londrina Solid","Arial Narrow",Arial,sans-serif;letter-spacing:.02em}
#ofi h3{margin:22px 0 8px;padding-top:12px;border-top:2px solid #120e0d;font-size:21px}
#ofi header p{margin:2px 0 0;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ofi button,#ofi select,#ofi input[type=number]{min-height:44px;border:2px solid #120e0d;border-radius:4px;background:#f1e6cd;color:#120e0d;font:inherit;padding:6px 12px}
#ofi button{font:400 18px/1.15 "Londrina Solid","Arial Narrow",Arial,sans-serif;cursor:pointer}
#ofi button:hover{background:#eec463}
#ofi button[aria-pressed=true]{background:#8d2818;color:#fff6e2}
#ofi button.f{background:#eec463}#ofi button.f:hover{background:#f7d684}
#ofi :focus-visible{outline:3px solid #1f5e78;outline-offset:2px}
#ofi .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#ofi .g3{grid-template-columns:repeat(3,minmax(0,1fr))}#ofi .g5{grid-template-columns:repeat(5,minmax(0,1fr))}
#ofi .l{display:flex;gap:8px}#ofi .l>*{flex:1;min-width:0}#ofi .l>.c{flex:0 0 auto}
#ofi label.v{display:flex;flex-direction:column;gap:3px;font-size:16px}#ofi label.v>*{width:100%}
#ofi label.d{display:flex;align-items:center;gap:8px;min-height:44px;font-size:16px;line-height:1.15}#ofi label.d input{width:22px;height:22px;flex:none;accent-color:#8d2818}
#ofi p{margin:8px 0}#ofi .s{margin:14px 0 6px;font-weight:700}
#ofi .r{min-height:24px;margin:8px 0 0;font-weight:700;color:#8d2818}
#ofi dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0 0 10px;font-size:16px}#ofi dt{font-weight:700}#ofi dd{margin:0;overflow-wrap:anywhere}
#ofiAba{position:fixed;z-index:5;left:0;top:0;bottom:0;height:fit-content;margin:auto 0;display:flex;align-items:center;gap:6px;padding:0;border:0;background:none;color:#f1e6cd;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;padding-left:env(safe-area-inset-left);user-select:none;-webkit-user-select:none}
#ofiAba b{padding:12px 4px;border:2px solid #f1e6cd;border-left:0;border-radius:0 6px 6px 0;background:#120e0d;font:400 15px/1 "Londrina Solid","Arial Narrow",Arial,sans-serif;letter-spacing:.06em;writing-mode:vertical-rl}
#ofiAba.on b{background:#8d2818}
#ofiAba:focus-visible b{outline:3px solid #eec463}
#ofiAba i{position:fixed;left:max(0px,env(safe-area-inset-left));top:0;padding:3px 10px;background:#120e0d;font:500 14px/1.3 Alegreya,Georgia,serif;white-space:pre;pointer-events:none}#ofiAba i:empty{display:none}
@media (pointer:coarse){#ofiAba{min-width:44px;min-height:100px}}
@media (orientation:portrait) and (pointer:coarse){#ofiAba{display:none}}`;
const VEL=[[.25,'1/4'],[.5,'1/2'],[1,'1x'],[2,'2x'],[4,'4x']];
const cria=(tag,html,o)=>Object.assign(document.createElement(tag),{innerHTML:html||''},o);
const so=(e,l)=>{for(const n of l)e.addEventListener(n,q=>q.stopPropagation())}; // nada do painel chega ao jogo
const TODOS=['pointerdown','pointermove','pointerup','pointercancel','wheel','keydown','keyup'];
function estilo(){if(!O.css){O.css=cria('style');O.css.textContent=CSS;document.head.append(O.css)}}

/* a aba na beirada: com a chave no endereço fica sempre à mão (no celular não há teclado); com sessão, é o aviso */
function aba(){
  if(!O.sessao&&!/oficina/.test(location.hash)){if(O.aba){O.aba.remove();O.aba=null}return}
  estilo();if(!O.aba){O.aba=cria('button','<b></b><i></i>',{id:'ofiAba',type:'button'});so(O.aba,TODOS);O.aba.onclick=()=>{O.aba.blur();abre()};document.body.append(O.aba)}
  O.aba.classList.toggle('on',O.sessao);O.aba.firstChild.textContent=O.sessao?'MODO DE TESTE':'TESTE';O.aba.setAttribute('aria-label','Abrir o painel de teste');
  if(!O.ver)O.aba.lastChild.textContent=''}

function monta(){
  estilo();const d=O.dlg=cria('dialog',`
<header><div><h2>MODO DE TESTE</h2><p id="ofiOnde"></p></div><button id="ofiX" type="button">FECHAR</button></header>
<p class="r" role="status"></p>
<div class="g"><button type="button" data-liga="imortal">IMORTAL</button><button type="button" data-liga="energia">ALMA SEM FIM</button><button type="button" data-liga="clarao">CLARÃO SEMPRE CHEIO</button><button type="button" id="ofiDano">DANO 5 VEZES MAIOR</button></div>
<p class="s">Velocidade do jogo</p><div class="g g5">${VEL.map(([v,n])=>`<button type="button" data-vel="${v}">${n}</button>`).join('')}</div>
<h3>Batalha e cena</h3>
<div class="g g3"><button type="button" class="f" data-vence="kill">VENCER</button><button type="button" data-vence="mercy">VENCER E POUPAR</button><button type="button" data-vence="devour">VENCER E DEVORAR</button></div>
<div class="g" style="margin-top:8px"><button type="button" id="ofiPula">PULAR CENA OU CONVERSA</button><button type="button" id="ofiCheio">ENCHER A VIDA</button></div>
<h3>Ir para</h3><div class="l"><select id="ofiIr" aria-label="Fase, batalha ou final">${LUGARES.map(([g,l],i)=>`<optgroup label="${g}">${l.map((x,j)=>`<option value="${i}.${j}">${x[0]}</option>`).join('')}</optgroup>`).join('')}</select><button type="button" class="f c" id="ofiVai">IR</button></div>
<h3>Documentos, fitas e memórias</h3><select id="ofiDoc" aria-label="Documento, fita ou memória" style="width:100%"></select>
<div class="g" style="margin-top:8px"><button type="button" id="ofiLer">LER</button><button type="button" id="ofiAte">IR ATÉ O LUGAR</button><button type="button" id="ofiTodos">ACHAR TODOS</button><button type="button" id="ofiNenhum">ESQUECER TODOS</button></div>
<h3>Valores</h3><div class="g" id="ofiVal"></div><p class="s">Dons</p><div class="g" id="ofiDons"></div>
<h3>Estado do jogo</h3><dl></dl><button type="button" data-liga="ver">MOSTRAR NA TELA DURANTE O JOGO</button>
<h3>Terminar o teste</h3><p>Desliga tudo, joga fora o que aconteceu no teste e volta ao seu progresso de antes.</p><button type="button" class="f" id="ofiFim" style="width:100%">VOLTAR TUDO AO NORMAL</button>`,{id:'ofi'});
  d.setAttribute('aria-label','Modo de teste');so(d,TODOS);document.body.append(d);
  d.addEventListener('close',()=>{if(!d.open)fechou()});d.addEventListener('cancel',e=>{e.preventDefault();fecha()});d.addEventListener('contextmenu',e=>e.stopPropagation());
  d.addEventListener('click',e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)fecha()}); // clique fora fecha
  $('#ofiX').onclick=fecha;
  for(const b of d.querySelectorAll('[data-liga]'))b.onclick=()=>{sessao();const k=b.dataset.liga;O[k]=!O[k];if(k==='imortal')G.god=G2.deus=O.imortal;aba();mostra()};
  $('#ofiDano').onclick=()=>{sessao();O.dano=O.dano>1?1:5;S=calcStats();S.dmg*=O.dano;mostra()};
  for(const b of d.querySelectorAll('[data-vel]'))b.onclick=()=>{sessao();O.vel=+b.dataset.vel;mostra()};
  for(const b of d.querySelectorAll('[data-vence]'))b.onclick=()=>faz(()=>vencer(b.dataset.vence));
  $('#ofiPula').onclick=()=>faz(pular);
  $('#ofiCheio').onclick=()=>{sessao();P.hp=S.masks;P.en=100;P.lock=false;if(G2.p){G2.p.hp=Math.max(G2.p.hp,g2K().vida);G2.p.carga=100}mostra('Vida cheia.')};
  $('#ofiVai').onclick=()=>faz(()=>{const[i,j]=$('#ofiIr').value.split('.');LUGARES[i][1][j][1]();return''});
  $('#ofiLer').onclick=()=>faz(()=>{const id=$('#ofiDoc').value;if(id[0]==='#')return'Memória se lê no lugar. Use Ir até o lugar.';lerDoc(id);return''});
  $('#ofiAte').onclick=()=>faz(()=>{const id=$('#ofiDoc').value;if(id[0]!=='#')return irDoc(id);const i=+id.slice(1),m=MEMS[i];G.mem=G.mem.filter(q=>q!==i);vai({z:m.z,x:m.x,y:m.y});return''});
  $('#ofiTodos').onclick=()=>{sessao();for(const p of PAPEIS)acharPapel(p.id);G.mem=MEMS.map((_,i)=>i);mostra('Todos os documentos e memórias estão com você.')};
  $('#ofiNenhum').onclick=()=>{sessao();SAGA.papeis=[];SAGA.pistas=[];G.mem=[];saveSaga();mostra('Nenhum documento, nenhuma memória.')};
  $('#ofiFim').onclick=()=>location.reload()}

/* age no jogo e fecha o painel; se não couber agora, diz por quê e fica aberto */
function faz(f){const era=G.paused;if(era)setPaused(false);const antes=O.sessao;sessao();const m=f();if(m){if(!antes)desfaz();if(era)setPaused(true);mostra(m);return}fecha()}
function mostra(msg=''){
  $('.r').textContent=msg;$('#ofiOnde').textContent=onde();
  for(const b of O.dlg.querySelectorAll('[data-liga]'))b.setAttribute('aria-pressed',O[b.dataset.liga]);
  $('#ofiDano').setAttribute('aria-pressed',O.dano>1);for(const b of O.dlg.querySelectorAll('[data-vel]'))b.setAttribute('aria-pressed',O.vel===+b.dataset.vel);
  const s=$('#ofiDoc'),era=s.value,g={};for(const p of PAPEIS){const k=fitaDe(p.id)?'Fitas':'Documentos do GLITCH'+(p.jogo>1?' '+p.jogo:'');(g[k]=g[k]||[]).push([p.id,p.n+(temPapel(p.id)?' (achado)':'')])}
  g['Memórias']=MEMS.map((m,i)=>['#'+i,m.n+(G.mem.includes(i)?' (achada)':'')]);
  s.innerHTML=Object.entries(g).map(([n,l])=>`<optgroup label="${n}">${l.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</optgroup>`).join('');if(era)s.value=era;
  const V=$('#ofiVal');V.textContent='';
  for(const v of VALORES){if(!v.se())continue;const l=cria('label','',{className:'v'}),c=v.op?cria('select',v.op().map(([k,n])=>`<option value="${k}">${n}</option>`).join('')):cria('input','',{type:'number',min:v.min,max:typeof v.max==='function'?v.max():v.max,step:1,inputMode:'numeric'});
    l.append(v.n,c);c.value=v.le();c.onchange=()=>{const q=v.op?c.value:Math.round(+c.value);if(!v.op&&(c.value===''||!Number.isFinite(q))){c.value=v.le();return}sessao();v.poe(v.op?q:clamp(q,+c.min,+c.max));mostra(v.n+': '+(v.op?c.selectedOptions[0].text:v.le()))};V.append(l)}
  const N=$('#ofiDons');N.textContent='';for(const k in SK){const l=cria('label','',{className:'d'}),c=cria('input','',{type:'checkbox',checked:G.skills.includes(k)});l.append(c,SK[k].n);
    c.onchange=()=>{sessao();G.skills=G.skills.filter(q=>q!==k);if(c.checked)G.skills.push(k);const a=actives();if(!a.includes(G.active))G.active=a[0]||null;S=calcStats();if(O.dano>1)S.dmg*=O.dano;P.hp=Math.min(P.hp,S.masks);$('.r').textContent=SK[k].n+(c.checked?': com você':': tirado')};N.append(l)}
  $('dl').innerHTML=estado().map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}

function abre(){
  if(!O.dlg)monta();if(O.aberto)return;O.aberto=true;prende();
  In.l=In.r=In.kz=In.kx=false;clearIn();G2.teclas={};G2.dedo=null;SETA.x=SETA.y=0;A.setBarrier(false);
  mostra();O.dlg.showModal();O.dlg.scrollTop=0}
function fecha(){O.dlg.close();fechou()} // o evento 'close' chega depois; o jogo não espera por ele
function fechou(){if(!O.aberto)return;O.aberto=false;prende();clearIn();if(document.activeElement)document.activeElement.blur();
  if(O.sessao&&G.scene==='fight'&&F.state==='play')P.inv=Math.max(P.inv,.6); // um fôlego ao voltar, como na pausa
  aba()}

/* ---------- Alt+Ctrl+Shift ---------- */
let soltar=false;
addEventListener('keydown',e=>{
  const gr=e.getModifierState&&e.getModifierState('AltGraph'); // o Alt da direita, no teclado brasileiro
  if(!e.shiftKey||!(e.ctrlKey&&e.altKey||gr)||e.repeat||!/^(Shift|Control|Alt|AltGraph)$/.test(e.key)||!pode())return;
  e.preventDefault();e.stopImmediatePropagation();soltar=true;if(O.aberto)fecha();else abre()},true);
addEventListener('keyup',e=>{if(!soltar)return;if(/^Alt/.test(e.key))e.preventDefault();if(!e.altKey&&!e.ctrlKey&&!e.shiftKey)soltar=false},true); // soltar o Alt não leva o foco ao menu do navegador
addEventListener('hashchange',aba);
aba();
})();
