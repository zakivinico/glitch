/* Cenas em 3D: a explicação do começo, a apresentação de cada guardião e os planos curtos. node testes/tudo.mjs a:cenas */
const base=`await document.fonts.load('500 20px Alegreya');await document.fonts.load('900 20px "Londrina Solid"');C3.sem=false;
const limpa=()=>{localStorage.removeItem('glitch_saga');localStorage.removeItem('glitch_save');SAGA=lerSaga();C3.inteira=null};
/* vê a cena inteira, sem tocar em nada; devolve os segundos */
const assiste=(max=60)=>{let k=0;while(g.G.scene==='cut'&&k<max*60){g.step(1);if(k%12===0)g.render();k++}ok(g.G.scene!=='cut','a cena não acaba');return Math.round(k/60)};
`;
export default({ok,ajuda})=>{const L=[],B=ok+base;
L.push(['explicacao',B+`limpa();g.toTitle();T_.clickMenu(0);ok(g.G.scene==='cut'&&CUT.slides===g.PRO,'começa pela explicação');ok(g.PRO.map(s=>s.art).join()==='lumen,glitch,hollow,gate,eco','mesma ordem');ok(g.PRO.every(s=>ART[s.art].d3),'todas em 3D');
 ok(!CUT.pula,'aqui o clique avança, não pula tudo');
 let k=0;while(g.G.scene==='cut'&&k++<9000){g.In.click=CUT.done&&CUT.t>7&&k%30===0;g.step(1);if(k%12===0)g.render()}ok(g.G.scene==='test','segue para o teste');return{segundos:Math.round(k/60)}`]);
L.push(['guardioes',B+`const r={};for(const i of[0,1,2]){limpa();g.resetRun();g.setDiff();g.goStage('b'+i);ok(g.G.scene==='cut'&&CUT.pula,'apresentação '+i);ok(g.loadSave().stage==='b'+i,'a partida já estava guardada');
  const b=g.MK[i]();ok(CUT.slides.at(-1).title===b.name&&CUT.slides.at(-1).text===b.sub,'cartão com o nome');for(const s of CUT.slides.slice(0,-1)){ok(b.intro.some(x=>x.t===s.text),'texto que não é do roteiro: '+s.text)}for(const s of CUT.slides)ok(g.wrapChars(g.parseAcc(s.text),800,21).length<=3,'linhas');
  r['b'+i]=assiste();ok(g.G.scene==='fight'&&g.F.state==='dlg'&&g.G.bi===i,'conversa '+g.F.state);ok(lerSaga().marca.chefes['b'+i]===1,'marcou');
  g.goStage('b'+i);ok(g.G.scene==='fight','não repete');
  /* pular: antes de meio segundo não conta; depois, um clique leva direto à conversa, e a conversa vem inteira */
  limpa();g.resetRun();g.setDiff();g.goStage('b'+i);g.step(10);g.In.click=true;g.step(1);ok(g.G.scene==='cut','clique cedo demais');g.step(40);g.In.click=true;g.step(1);ok(g.G.scene==='fight'&&g.F.state==='dlg','um clique pula tudo: '+g.G.scene);ok(lerSaga().marca.chefes['b'+i]===1,'pular também marca');ok(C3.inteira===null,'quem pulou ouve tudo')}
 /* a conversa encurta só para quem viu a cena inteira */
 for(const i of[0,1,2]){g.resetRun();g.setDiff();g.G.talked=true;g.STAGES['b'+i].go();C3.inteira=null;const a=buildIntro(i).length;C3.inteira='b'+i;const c=buildIntro(i).length,d=buildIntro(i).length;ok(c<a&&d===a,'conversa '+[a,c,d]);r['falas'+i]=a+' > '+c}
 /* derrota e nova tentativa: sem cena */
 limpa();SAGA.marca.chefes={b0:1};g.resetRun();g.setDiff();g.G.talked=true;g.STAGES.b0.go();ok(g.G.scene==='fight','nova tentativa');return r`]);
L.push(['glitch2',B+`const r={};for(const[i,c]of[[1,'porteiro'],[3,'olho'],[5,'arquivo']]){limpa();irCena('glitch2');g.step(20);G2.dif='normal';g2Etapa(i);ok(g.G.scene==='cut'&&CUT.pula,'apresentação '+c);ok(lerSaga().marca.glitch2.e===i,'etapa guardada antes da cena');r[c]=assiste();ok(g.G.scene==='glitch2'&&G2.tela==='jogo'&&G2.chefe.c===c,'luta '+G2.tela);ok(lerSaga().marca.chefes['g2-'+c]===1,'marcou');g.step(30);g.render();
  g2Etapa(i);ok(g.G.scene==='glitch2','não repete');limpa();irCena('glitch2');g.step(20);g2Etapa(i);g.step(40);g.In.key=true;g.step(1);ok(g.G.scene==='glitch2'&&G2.chefe.c===c,'uma tecla pula');g2Etapa(0);ok(g.G.scene==='glitch2','fase sem guardião não tem cena')}return r`]);
L.push(['planos',B+`limpa();const r={};for(const i of[0,1,2])for(const pular of[false,true]){let f=0;g.resetRun();g.startRelic(i,()=>f=1);g.In.mx=480;g.step(60);g.In.mx=860;let k=0;while(g.G.scene==='relic'&&k++<300)g.step(1);ok(g.G.scene==='cut'&&CUT.slides[0].art===RELIQ[i].plano[0],'plano da relíquia '+i);
  if(pular){g.step(40);g.In.click=true;g.step(1)}else r[i]=assiste(12);ok(g.G.scene==='relic'&&g.RL().ok,'volta para a mão');g.step(40);g.render();ok(g.UI.items[0].label==='GUARDAR','guardar');T_.clickMenu(0);ok(f,'segue')}
 for(const pular of[false,true]){g.resetRun();g.setDiff();g.goStage('d');for(let n=0;n<2;n++){let k=0;while(g.CR().st!=='mir'&&k++<3000){g.In.click=k%20===0;g.step(1)}const c=g.CR();c.m.forEach(m=>m.v=m.want??m.v);const j=c.m.findIndex(m=>m.s);c.m[j].v=1-c.m[j].v;mirTurn(j);ok(c.st==='door','abriu '+n)}let k=0;while(g.G.scene==='cross'&&k++<200)g.step(1);ok(g.G.scene==='cut'&&CUT.slides[0].art==='pTranca','a última porta '+g.G.scene);if(pular){g.step(40);g.In.click=true;g.step(1)}else r.tranca=assiste(12);ok(g.G.scene==='skill','segue para a oferenda: '+g.G.scene)}
 /* pausa no meio de uma cena */
 limpa();g.resetRun();g.setDiff();g.goStage('b0');g.step(60);const t=CUT.t;g.setPaused(true);g.step(30);g.render();ok(CUT.t===t,'parou');g.setPaused(false);g.step(5);ok(CUT.t>t&&g.G.scene==='cut','andou');return r`]);
/* celular deitado: um toque pula, a dica fala em toque e nada passa da tela */
L.push(['toque',B+ajuda+`tocar();const c=document.getElementById('c'),r={};for(const[l,a]of[[667,375],[844,390]]){await aparelho(l,a);await sl(200);limpa();g.resetRun();g.setDiff();g.goStage('b1');g.setPaused(false);g.step(60);const G=grava();g.render();G.fim();const d=G.R.find(q=>/para pular/.test(q.t));ok(d&&/^toque/.test(d.t),'dica de toque');r[l]=+d.css.toFixed(1);ok(d.css>=11,'dica pequena '+d.css);
  for(const t of['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(t,{pointerType:'touch',pointerId:4,clientX:l/2,clientY:a/2,bubbles:true,cancelable:true}));g.step(2);ok(g.G.scene==='fight','um toque pula '+g.G.scene)}return r`,[844,390]]);
/* a história do Glitch 1 do começo ao fim, com a explicação, as apresentações e os planos, no computador e no celular */
const jorn=t=>`const r=T_.run({end:'mercy',ultimo:'mercy',reply:0,final:0,quiz:1,diff:0,god:true,cenas:true,ms:200000,max:400000});if(!r.ok)throw Error('FALHOU: '+JSON.stringify(r));for(const c of['gBrag','gOz','gRei','pChave','pVela','pCaixa','pTranca'])if(!r.cenas.includes('cut:'+c))throw Error('FALHOU: não passou por '+c+' '+r.cenas);return r`;
L.push(['jornada',jorn()]);L.push(['jornada-cel',jorn(),[844,390]]);
return L};
