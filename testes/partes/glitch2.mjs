/* Testes do Glitch 2 (NEON). node testes/tudo.mjs a:glitch2 */
/* o robô: joga pelos mesmos comandos de quem joga (direção, TROCAR, IMPULSO, VOLTAR), olhando até 1,1 s à frente */
const robo=`
let rtroca=0;
const DIRS=[[0,0]];for(let i=0;i<16;i++)DIRS.push([Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)]);
const TAUS=[.02,.05,.09,.14,.2,.27,.35,.45,.57,.7,.85,1.0,1.15];
function custo(dx,dy,dur,pol,perigos,tiros,ini){const P=G2.p;let c=0,vel=P.fio?760:430;
 for(const tau of TAUS){const q=Math.min(tau,dur);let x=P.x+dx*vel*q,y=P.y+dy*vel*q;if(P.fio){if(P.fio.h)y=P.fio.p;else x=P.fio.p}x=Math.max(10,Math.min(950,x));y=Math.max(10,Math.min(630,y));const w=1/(tau+.12);
  for(const h of perigos){const t=h.t+tau;if(h.k==='piso')continue;if(g2Dentro(h,x,y,t,pol,!!P.fio))c+=100*w;else if(g2Dentro(h,x-10,y,t,pol)||g2Dentro(h,x+10,y,t,pol)||g2Dentro(h,x,y-10,t,pol)||g2Dentro(h,x,y+10,t,pol))c+=14*w}
  for(const b of tiros){if(b.cor===pol)continue;const d=Math.hypot(b.x+b.vx*tau-x,b.y+b.vy*tau-y)-b.r;if(d<9)c+=80*w;else if(d<34)c+=(34-d)*.4*w}
  for(const e of ini){if(e.cor===pol)continue;let ex=e.x+e.vx*Math.min(tau,.4),ey=e.y+e.vy*Math.min(tau,.4);const d=Math.hypot(ex-x,ey-y)-e.r;if(d<10)c+=70*w;else if(d<60)c+=(60-d)*.18*w}
  const B=G2.chefe;if(B&&Math.hypot(B.x-x,B.y-y)<B.r*.95)c+=90*w}
 const x=Math.max(10,Math.min(950,P.x+dx*vel*dur)),y=Math.max(10,Math.min(630,P.y+dy*vel*dur));
 c+=Math.abs(y-500)*.012+Math.abs(x-480)*.004+(x<60||x>900?4:0)+(y>600||y<260?5:0);return c}
function robo(dt=1/60){
 const P=G2.p;rtroca-=dt;G2.modo='tecla';
 const piso=G2.perigos.find(h=>h.k==='piso'&&h.t<h.aviso+h.dura);
 if(piso){if(!P.fio){let f=null,d=1e9;for(const q of G2.fios){const v=Math.abs((q.h?P.y:P.x)-q.p);if(v<d){d=v;f=q}}
   G2.eixo={x:f.h?0:Math.sign(f.p-P.x),y:f.h?Math.sign(f.p-P.y):0};if(d<28){G2.cmd.impulso=true;G2.eixo={x:0,y:0}}}
  else G2.eixo={x:0,y:0};}
 else if(P.fio){G2.cmd.impulso=true}
 const perigos=G2.perigos,tiros=G2.tiros.filter(b=>Math.hypot(b.x-P.x,b.y-P.y)<520),ini=G2.ini.filter(e=>e.t>e.aviso-.4&&Math.hypot(e.x-P.x,e.y-P.y)<330);
 let best=1e18,bd=[0,0],bp=P.pol;
 for(const pol of rtroca>0?[P.pol]:[P.pol,P.pol^1]){const extra=pol===P.pol?0:1.5;
  if(piso){const c=custo(0,0,0,pol,perigos,tiros,ini)+extra;if(c<best){best=c;bp=pol;bd=null}continue}
  for(const d of DIRS)for(const dur of d[0]||d[1]?[.07,.2,.45,1.1]:[0]){const c=custo(d[0],d[1],dur,pol,perigos,tiros,ini)+extra+(Math.hypot(d[0]-G2.eixo.x,d[1]-G2.eixo.y)>.5?1.6:0);if(c<best){best=c;bd=d;bp=pol}}}
 if(bd&&!piso)G2.eixo={x:bd[0],y:bd[1]};
 if(bp!==P.pol){G2.cmd.troca=true;rtroca=.1}
 return best}
const semente=n=>{let s=n*7919+13;Math.random=()=>(s=(s*16807)%2147483647)/2147483647};
const entra=()=>{localStorage.removeItem('glitch_saga');SAGA=lerSaga();irCena('glitch2');g.step(20)};
const clicaG2=rot=>{const b=G2.bts.find(q=>q.label.startsWith(rot));ok(b,'falta o botão '+rot+' em '+G2.tela+': '+G2.bts.map(q=>q.label));G2.tt=1;g.In.mx=b.x+b.w/2;g.In.my=b.y+b.h/2;g.In.click=true;g.step(1)};
const pula=()=>{for(let i=0;i<10&&G2.tela==='texto';i++){g.step(30);g.In.click=true;g.step(1)}};
const parado=()=>{G2.eixo={x:0,y:0};G2.cmd={}};
const etapa=(i,onda)=>{entra();G2.dif='normal';G2.ajuda=false;g2Etapa(i,onda);parado()};
`;
export default({ok,ajuda})=>{
const base=ok+robo;
const L=[];
L.push(['abre',base+`const s1=localStorage.getItem('glitch_save');g.checkpoint('b1');const save=localStorage.getItem('glitch_save');ok(CENAS.glitch2&&CENAS.glitch2.pausa,'cena');entra();ok(g.G.scene==='glitch2'&&G2.tela==='titulo','título');g.render();
 ok(!G2.bts.some(b=>b.label==='CONTINUAR'),'sem continuar no começo');clicaG2('CONECTAR');ok(G2.tela==='texto','relatório de abertura');g.step(400);g.render();g.In.click=true;g.step(1);ok(G2.tela==='jogo'&&G2.etapa===0&&G2.licao.k==='pol','primeira fase com lição');g.step(200);g.render();
 ok(localStorage.getItem('glitch_save')===save,'mexeu na partida do Glitch 1');ok(lerSaga().marca.glitch2.e===0,'guardou');ok(PAPEIS.filter(p=>p.jogo===2&&p.id.startsWith('g2-')).length===4,'papéis');return{ok:true}`]);
L.push(['mecanicas',base+`etapa(1);const P=G2.p,b=G2.chefe;G2.gens.length=0;b.entra=99;P.inv=0;
 /* polaridade: a mesma cor atravessa e carrega; a outra fere */
 P.carga=50;g2Tiro(P.x,P.y-40,Math.PI/2,200,P.pol);g.step(30);ok(P.hp===4&&P.carga>50,'mesma cor atravessa e carrega '+P.hp);g2Tiro(P.x,P.y-40,Math.PI/2,200,P.pol^1);g.step(30);ok(P.hp===3,'cor contrária fere '+P.hp);
 const pol=P.pol;dispatchEvent(new KeyboardEvent('keydown',{key:' '}));g.step(1);ok(P.pol!==pol,'espaço troca');P.inv=0;g2Tiro(P.x,P.y-40,Math.PI/2,200,2);g.step(30);ok(P.hp===2,'âmbar fere nas duas');
 /* teclado move */
 let x=P.x;dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft'}));g.step(30);dispatchEvent(new KeyboardEvent('keyup',{key:'ArrowLeft'}));ok(P.x<x-150,'seta move '+(x-P.x));x=P.x;g.step(10);ok(Math.abs(P.x-x)<1,'parou');
 /* mouse move e clica */
 const c=document.getElementById('c'),r=c.getBoundingClientRect(),m=(t,X,Y,bt=0)=>c.dispatchEvent(new PointerEvent(t,{pointerType:'mouse',pointerId:1,clientX:r.left+X*r.width/960,clientY:r.top+Y*r.height/640,button:bt,buttons:t==='pointerdown'?1:0,bubbles:true}));m('pointermove',700,420);g.step(60);ok(Math.hypot(P.x-700,P.y-420)<4,'segue o mouse '+[P.x,P.y]);const pm=P.pol;m('pointerdown',700,420);g.step(1);ok(P.pol!==pm,'clique troca');
 /* impulso */
 G2.modo='tecla';parado();P.ux=1;P.uy=0;x=P.x;G2.cmd.impulso=true;g.step(12);ok(P.x>x+80&&!P.fio,'impulso '+(P.x-x));
 /* fios */
 etapa(3);const Q=G2.p;G2.chefe.entra=99;Q.x=400;Q.y=445;G2.modo='tecla';G2.alvo={x:400,y:445};dispatchEvent(new KeyboardEvent('keydown',{key:'x'}));g.step(1);ok(Q.fio&&Q.y===430,'encaixou no fio '+Q.y);G2.eixo={x:1,y:1};const x0=Q.x;g.step(30);ok(Q.y===430&&Q.x>x0+330,'corre no fio mais depressa '+(Q.x-x0));parado();
 Q.inv=0;g2Perigo({k:'piso',aviso:.2,dura:.4});g.step(40);ok(Q.hp===4,'no fio o piso não pega');G2.cmd.impulso=true;g.step(1);ok(!Q.fio,'soltou');Q.y=300;G2.alvo.y=300;Q.inv=0;g2Perigo({k:'piso',aviso:.2,dura:.4});g.step(40);ok(Q.hp===3,'fora do fio o piso pega '+Q.hp);g.render();
 /* rebobinar */
 etapa(1);const R=G2.p;G2.chefe.entra=99;R.inv=0;G2.modo='tecla';G2.eixo={x:-1,y:0};g.step(120);parado();const antes=R.x;G2.eixo={x:1,y:0};g.step(60);parado();g2Tiro(R.x,R.y-30,Math.PI/2,200,R.pol^1);g.step(20);ok(R.hp===3,'levou');const hpB=G2.chefe.hp-=40,cg=R.carga;dispatchEvent(new KeyboardEvent('keydown',{key:'r'}));g.step(1);ok(G2.volta,'começou a voltar');g.step(12);g.render();g.step(30);ok(!G2.volta,'terminou');
 ok(R.hp===4,'a vida voltou '+R.hp);ok(R.x<antes+120,'a posição voltou '+[R.x,antes]);ok(G2.chefe.hp<=hpB,'o dano no guardião fica');ok(R.carga<cg-40,'gastou carga '+[cg,R.carga]);R.carga=10;g.step(60);R.carga=10;G2.cmd.volta=true;g.step(1);ok(!G2.volta,'sem carga não volta');R.carga=0;g.step(600);ok(R.carga>25&&R.carga<50,'recarrega devagar '+R.carga);return{ok:true}`]);
/* todo ataque de guardião, em toda fase em que aparece, sozinho e com 3 sorteios: o robô passa sem um golpe */
for(const[i,c]of[[1,'porteiro'],[3,'olho'],[5,'arquivo']])L.push(['saida-'+c,base+`const r={},ruim=[];for(let f=0;f<3;f++)for(const a of G2AT['${c}'][f])for(const s of[1,2,3]){semente(s*31+f*5+a.length);etapa(${i});const B=G2.chefe,P=G2.p;B.entra=99;B.fase=f;B.y=B.yb;G2.gens.length=0;P.hp=99;G2.golpes=0;g2Ataque(g2A[a](B));let k=0;
  while((G2.gens.length||G2.perigos.length||G2.tiros.length)&&k++<2400){B.t+=1/60;B.x=480+Math.sin(B.t*.45)*(B.c==='arquivo'?60:170);B.cor=Math.floor(B.t/(6-f))%2;robo();G2.meus.length=0;P.tiro=9;g.step(1);if(k%90===0)g.render()}ok(k<2400,'ataque não acaba: '+a);if(G2.golpes)ruim.push(a+' fase '+f+' sorteio '+s+': '+G2.golpes);r[a]=1}
 /* e não é de enfeite: parado, o mesmo guardião acerta */
 etapa(${i});G2.chefe.entra=0;g2Ataque(g2Diretor(G2.chefe));G2.p.hp=99;G2.golpes=0;for(let k=0;k<1500;k++){G2.modo='tecla';parado();G2.meus.length=0;g.step(1)}ok(G2.golpes>2,'parado não apanha: '+G2.golpes);ok(!ruim.length,'sem saída: '+ruim.join(' | '));return{ataques:Object.keys(r).join(),golpesParado:G2.golpes}`]);
L.push(['saida-comuns',base+`const r={},ruim=[];for(const k of['ronda','torre','cerco','corta','semea'])for(const s of[1,2]){semente(s*17+k.length);etapa(2);G2.licao=null;G2.fila=[];G2.ondaT=-999;G2.p.hp=99;G2.golpes=0;if(k==='cerco')g2Cerco();else for(let n=0;n<3;n++)g2Inimigo(k);
  for(let f=0;f<900;f++){robo();if(!G2.ini.length){G2.ondaT=-999}g.step(1);if(f%90===0)g.render()}if(G2.golpes)ruim.push(k+' '+s+': '+G2.golpes);r[k]=G2.ini.length}ok(!ruim.length,'sem saída: '+ruim.join(' | '));return{vivosAoFim:r}`]);
/* do começo ao fim, pelos menus. Invencível só nas etapas em que o robô caiu duas vezes (ditas no resultado) */
L.push(['jornada',base+`semente(5);entra();G2.dif='normal';clicaG2('CONECTAR');pula();const t={},quedas={},deus=[];let k=0,ant=0,tAnt=0,golAnt=0;const gol={};
 while(G2.tela!=='fim'&&k++<200000){
  if(G2.tela==='texto'){pula();continue}
  if(G2.tela==='morte'){const e=G2E[G2.etapa].id;quedas[e]=(quedas[e]||0)+1;if(quedas[e]>=2&&!deus.includes(e))deus.push(e);G2.tt=1;clicaG2('RECONECTAR');parado();continue}
  G2.deus=deus.includes(G2E[G2.etapa]?.id);if(G2.etapa!==ant){t[G2E[ant].id]=Math.round(G2.tempo-tAnt);gol[G2E[ant].id]=G2.golpes-golAnt;golAnt=G2.golpes;tAnt=G2.tempo;ant=G2.etapa}
  const h=G2.p.hp;robo();g.step(1);if(G2.tela==='jogo'&&G2.p.hp<h&&G2.p.carga>=45&&!G2.licao)G2.cmd.volta=true;if(G2.licao&&G2.licao.k==='volta'&&G2.licao.passo===1&&G2.licao.t>.3)G2.cmd.volta=true;if(k%600===0)g.render()}
 ok(G2.tela==='fim','não chegou ao fim: etapa '+G2.etapa+' '+G2.tela);t.b3=Math.round(G2.tempo-tAnt);ok(['porteiro','olho','arquivo'].every(c=>temPapel('g2-'+c)),'papéis');
 let n=0;while(!G2.bts.length&&n++<3000){g.step(1);if(n%300===0)g.render()}ok(SAGA.g2===true&&lerSaga().g2===true,'g2 marcado');ok(temPapel('g2-gravacao'),'fita');clicaG2('SAIR');ok(g.G.scene===(CENAS.mesa?'mesa':'title'),'saiu para '+g.G.scene);
 return{segundosPorEtapa:t,total:Math.round(Object.values(t).reduce((a,b)=>a+b,0)),golpes:gol,quedas,invencivelEm:deus}`]);
L.push(['continuar',base+`etapa(3);ok(lerSaga().marca.glitch2.e===3,'salvou');g.toTitle();SAGA=lerSaga();irCena('glitch2');g.step(20);const b=G2.bts[0];ok(b.label==='CONTINUAR'&&b.sub==='OLHO','continuar '+b.sub);clicaG2('CONTINUAR');ok(G2.tela==='jogo'&&G2.etapa===3&&G2.chefe.c==='olho','voltou no OLHO');
 /* a cada vitória, o próximo ponto */
 G2.chefe.entra=0;g.step(5);G2.chefe.hp=0;g.step(220);ok(G2.tela==='texto'&&temPapel('g2-olho'),'relatório depois da vitória');ok(lerSaga().marca.glitch2.e===4,'ponto seguinte salvo');return{ok:true}`]);
L.push(['derrota',base+`etapa(1);g.step(10);const morre=()=>{G2.p.inv=0;G2.p.hp=1;g2Golpe();g.step(5)};morre();ok(G2.tela==='morte','tela de derrota');g.render();ok(G2.bts[0].label==='RECONECTAR'&&!G2.bts.some(q=>q.label.includes('AJUDA')),'sem ajuda na primeira');g.step(50);dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));g.step(1);ok(G2.tela==='jogo'&&G2.p.hp===4&&G2.chefe.hp===G2.chefe.max,'recomeçou rápido');
 morre();g.step(50);clicaG2('RECONECTAR COM AJUDA');ok(G2.ajuda&&G2.p.hp===6,'ajuda '+G2.p.hp);etapa(0);G2.p.inv=0;G2.p.hp=1;g2Golpe();ok(G2.tela==='jogo'&&G2.p.hp===1,'na lição não se perde');for(const[d,v]of[['suave',6],['cruel',3]]){G2.dif=d;g2Etapa(1);ok(G2.p.hp===v,d+' '+G2.p.hp)}return{ok:true}`]);
L.push(['pausa',base+`etapa(1);g.step(200);const t=G2.t,n=G2.tiros.length;g.setPaused(true);g.step(60);g.render();ok(G2.t===t&&G2.tiros.length===n,'parado');const rot=g.OV.items.map(i=>i.label);ok(rot.includes('VOLTAR AO TÍTULO')&&!rot.includes('A HISTÓRIA ATÉ AQUI')&&!rot.includes('RECOMEÇAR A LUTA'),'menu de pausa sem a história do 1: '+g.OV.items.map(i=>i.label));g.setPaused(false);g.step(5);ok(G2.t>t,'andou');g.setPaused(true);g.step(1);g.render();const m=g.OV.items.find(i=>i.label==='VOLTAR AO TÍTULO');g.OV.t=1;g.In.mx=m.x+m.w/2;g.In.my=m.y+m.h/2;g.In.click=true;g.step(1);ok(g.G.scene==='title','voltou ao título');return{ok:true}`]);
/* celular deitado: arrastar move, botões dentro do campo com 44 px ou mais */
L.push(['toque',base+ajuda+`const c=document.getElementById('c'),ev=(t,x,y,id)=>c.dispatchEvent(new PointerEvent(t,{pointerType:'touch',pointerId:id,clientX:x,clientY:y,bubbles:true,cancelable:true})),em=(x,y)=>{const f=campo();return[f.left+x*f.k,f.top+y*f.k]},toca=(x,y,id=9)=>{ev('pointerdown',...em(x,y),id);ev('pointerup',...em(x,y),id)};tocar();const r={};
 for(const[l,a]of[[667,375],[844,390]]){await aparelho(l,a);await sl(200);etapa(1);const k=campo().k;G2.chefe.entra=99;g.step(5);g.render();for(const b of G2BT){ok(b.r*2*k>=44,'botão pequeno '+b.n+' '+b.r*2*k);ok(b.x-b.r>=0&&b.x+b.r<=960&&b.y-b.r>=0&&b.y+b.r<=640,'fora do campo '+b.n)}
  for(const b of G2.bts)ok(b.h*k>=44,'menu pequeno');r[l]=Math.round(G2BT[1].r*2*k);
  const P=G2.p,x=P.x,y=P.y;ev('pointerdown',...em(300,400),1);g.step(1);ok(Math.hypot(P.x-x,P.y-y)<2,'não pula para o dedo');ev('pointermove',...em(380,360),1);g.step(40);ok(P.x>x+80&&P.y<y-35,'arrasto relativo '+[P.x-x,P.y-y]);
  const pol=P.pol;toca(G2BT[0].x,G2BT[0].y,2);g.step(1);ok(P.pol!==pol,'TROCAR com o outro dedo');const xx=P.x;toca(G2BT[1].x,G2BT[1].y,3);g.step(12);ok(Math.hypot(P.x-xx,P.y-y)>30||P.cd>0,'IMPULSO');ev('pointerup',0,0,1);g.step(60);toca(G2BT[2].x,G2BT[2].y,4);g.step(1);ok(G2.volta,'VOLTAR');g.step(60)}
 etapa(3);G2.chefe.entra=99;const P=G2.p;P.y=440;G2.alvo={x:P.x,y:440};g.step(1);toca(G2BT[1].x,G2BT[1].y,5);g.step(1);ok(P.fio,'ENCAIXAR por toque');
 /* título e derrota por toque */
 entra();toca(G2.bts[0].x+100,G2.bts[0].y+30);G2.tt=1;g.step(1);ok(G2.tela==='texto'||G2.tela==='jogo','toque no título '+G2.tela);return r`,[844,390]]);
L.push(['quadros',base+`semente(3);etapa(5);const B=G2.chefe;B.entra=0;B.fase=2;g.step(1);for(const a of['papelada','carimbo','gavetas','apaga'])g2Ataque(g2A[a](B));for(const k of['ronda','torre','corta','semea'])for(let i=0;i<2;i++)g2Inimigo(k);G2.deus=true;let maxT=0;
 const mede=ms=>new Promise(k=>{let n=0,t0=performance.now();const f=()=>{B.hp=B.max*.3;while(G2.ini.length<8)g2Inimigo(['ronda','torre','corta','semea'][G2.ini.length%4],{aviso:.01});maxT=Math.max(maxT,G2.tiros.length);if(G2.gens.length<3)g2Ataque(g2A.papelada(B));const d=performance.now()-t0;n++;d<ms?requestAnimationFrame(f):k(n/d*1000)};requestAnimationFrame(f)});
 const aq=await mede(3000);/* aquecimento: as peças são pintadas uma vez */const q=await mede(4000);ok(q>45,'quadros por segundo '+q);return{fps:Math.round(q),aquecendo:Math.round(aq),tiros:maxT,inimigos:8,QS}`]);
return L};
