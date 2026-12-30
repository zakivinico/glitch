/* a saída do jogo, o computador e as fitas */
export default({ok,ajuda})=>{
  /* ajudantes que rodam na página: clicar pelo id na área de trabalho e chegar até a tela */
  const h=`const ms=()=>MS,limpa=()=>{localStorage.clear();SAGA=lerSaga();g.toTitle()};
   const acha=id=>MS.jan.length&&mItens(mTopo()).find(i=>i.id===id)||mBase().find(i=>i.id===id);
   const cl=id=>{const i=acha(id);ok(i,'sem o item '+id);const R=mRet(),s=mEsc();g.In.mx=R.x+(i.x+i.w/2)*s;g.In.my=R.y+(i.y+i.h/2)*s;g.In.click=true;g.step(1)};
   const tecla=k=>{dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));g.step(1)};
   const usa=()=>{irCena('mesa');g.step(2);mUsar();g.step(90);ok(MS.modo==='usar','não chegou à tela')};
   const ultima=()=>{g.resetRun();g.setDiff();g.G.talked=true;g.STAGES.b2.go();g.step(130);ok(g.F.state==='play','em luta');g.G.god=true;g.boss.hp=g.boss.max*.09;g.step(2);ok(g.F.state==='choice','decisão')};`;
  const fim=(end,final,karma)=>`ultima();g.G.karma=${karma};const r=T_.play({end:'${end}',god:true,pula:true,final:${final},max:60000,ms:40000});`;
  return[
  ['poupar-sai',ok+h+`limpa();${fim('mercy',1,0)}ok(r.ok&&r.end==='mesa'&&g.G.scene==='mesa','saiu: '+JSON.stringify(r));ok(SAGA.saiu===1&&SAGA.g1&&lerSaga().g1&&lerSaga().saiu===1,'saga '+JSON.stringify(SAGA));ok(!SAGA.finais.length,'não conta como final');ok(!g.loadSave(),'jornada encerrada');
    ok(MS.modo==='saida'&&!CENAS.mesa.pausa,'sequência');let meio=1;for(let i=0;i<700&&MS.modo==='saida';i++){g.step(1);if(i%12===0){g.render();if(MS.t>7.5)meio=Math.min(meio,MS.a)}}ok(meio<.5,'a câmera não recuou antes do fim: '+meio);ok(MS.modo==='sala','a câmera recua até a sala: '+MS.modo);g.render();ok(CENAS.mesa.pausa,'na sala dá para pausar');
    g.setPaused(true);g.step(10);g.render();g.setPaused(false);return{epilogo:r.cenas.includes('relic'),modo:MS.modo}`],
  ['pular-a-saida',ok+h+`limpa();g.resetRun();g.G.outcomes=['mercy','mercy','mercy'];g.startFinal();ok(g.G.scene==='mesa'&&MS.modo==='saida','saída');g.step(70);tecla('Enter');ok(MS.modo==='sala','Enter pula');
    g.resetRun();g.G.outcomes=['kill','kill','kill'];g.startFinal();ok(g.G.scene==='final','quem não poupou vê o quarto de cima');return{ok:true}`],
  ['final-cancao',ok+h+`limpa();${fim('fight',1,3)}ok(r.ok&&r.end==='luz','canção: '+JSON.stringify(r));ok(SAGA.finais.includes('luz')&&!SAGA.saiu,'saga');return{fim:r.end}`],
  ['final-vigilia',ok+h+`limpa();${fim('fight',0,0)}ok(r.ok&&r.end==='selo','vigília: '+JSON.stringify(r));return{fim:r.end}`],
  ['final-coroa',ok+h+`limpa();${fim('devour',2,-4)}ok(r.ok&&r.end==='vazio','coroa: '+JSON.stringify(r));return{fim:r.end}`],
  ['programas',ok+h+`limpa();SAGA.g1=true;usa();
    for(const[ic,tipo]of[['glitch','glitch'],['videos','videos'],['notas','notas'],['desenho','desenho'],['lixo','lixo']]){cl('ic-'+ic);ok(mTopo()&&mTopo().tipo===tipo,'abre '+tipo);g.step(20);g.render();cl('fechar');ok(!MS.jan.length,'fecha no × '+tipo);cl('ic-'+ic);tecla('Escape');ok(!MS.jan.length,'fecha no esc '+tipo)}
    cl('ic-notas');for(const id of['leia','gente','tarefas','noite']){cl('txt-'+id);ok(mTopo().tipo==='texto','texto '+id);g.render();tecla('Escape')}
    cl('ic-lixo');ok(!temPapel('mesa-carta'),'carta ainda não');cl('txt-carta');g.render();ok(mTopo().arg.t.includes('GLITCH 2')&&temPapel('mesa-carta'),'a lixeira revela o GLITCH 2');tecla('Escape');tecla('Escape');tecla('Escape');ok(!MS.jan.length,'tudo fechado');
    /* arrastar pela barra de título e trazer para a frente */
    cl('ic-notas');cl('ic-desenho');ok(mTopo().tipo==='desenho','desenho na frente');const w=mTopo(),R=mRet(),s=mEsc(),x0=w.x,y0=w.y,c=document.getElementById('c'),r=c.getBoundingClientRect(),u=r.width/960;
    const pe=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{pointerType:'mouse',pointerId:1,button:0,buttons:t==='pointerup'?0:1,clientX:r.left+(R.x+x*s)*u,clientY:r.top+(R.y+y*s)*u,bubbles:true}));
    pe('pointerdown',w.x+60,w.y+12);g.step(1);pe('pointermove',w.x+10,w.y+52);g.step(1);pe('pointerup',w.x+10,w.y+52);g.step(1);ok(Math.abs(w.x-x0+50)<2&&Math.abs(w.y-y0-40)<2,'arrastou '+[w.x-x0,w.y-y0]);
    cl('aba-notas');ok(mTopo().tipo==='notas','a barra traz para a frente');cl('aba-desenho');
    /* desenhar com o mouse e com as setas */
    const q=mFolhaRet(w),d=()=>mFolha().toDataURL(),a=d();pe('pointerdown',q.x+40,q.y+40);g.step(1);pe('pointermove',q.x+200,q.y+90);g.step(1);pe('pointerup',q.x+200,q.y+90);g.step(1);ok(d()!==a,'risco do mouse');
    cl('limpar');const b=d();cl('cor1');cl('setas');for(let i=0;i<4;i++)tecla('ArrowRight');ok(d()!==b,'risco pelas setas');tecla('Escape');ok(!MS.pena&&mTopo().tipo==='desenho','esc larga o lápis');tecla('Escape');tecla('Escape');ok(!MS.jan.length,'fechou tudo');
    /* só teclado: ícone, janela e volta para a sala */
    MS.foco=0;tecla('ArrowDown');tecla('Enter');ok(mTopo()&&mTopo().tipo==='videos','abre pelo teclado');g.render();tecla('Enter');ok(mTopo().tipo==='player','toca a primeira fita');tecla('Escape');tecla('Escape');tecla('Escape');g.step(90);ok(MS.modo==='sala','esc afasta da tela');
    const ry=MS.olha.ry;tecla('ArrowLeft');ok(MS.olha.ry<ry,'olha em volta');g.render();tecla('Enter');g.step(90);ok(MS.modo==='usar','Enter volta à tela');return{ok:true}`],
  ['fitas',ok+h+`limpa();SAGA.g1=true;SAGA.g2=true;SAGA.finais=['selo','vazio'];usa();const seg={};
    for(const f of FITAS){ok(f.dur>=20&&f.dur<=40,'duração '+f.id);ok(f.abre(),'aberta '+f.id);cl('ic-videos');cl('fita-'+f.id);ok(MS.player&&MS.player.f===f,'player '+f.id);g.step(60);const t=MS.player.t;cl('toca');g.step(60);ok(MS.player.t<t+.05,'pausa '+f.id);cl('toca');cl('adianta');ok(MS.player.t>t+4.9,'adianta');cl('volta');ok(MS.player.t<t+1,'volta');
      let n=0;while(!MS.player.fim&&n++<60*45){g.step(1);if(n%90===0){g.render()}}ok(MS.player.fim&&temPapel('fita-'+f.id),'fim e papel '+f.id);g.render();seg[f.id]=f.dur;cl('fechar');ok(!MS.player,'fechou');cl('fechar')}
    ok(FITAS.length>=5&&FITAS.length<=6,'quantidade');return seg`],
  ['bloqueios',ok+h+`limpa();usa();const abertas=()=>FITAS.filter(f=>f.abre()).map(f=>f.id).join();ok(abertas()==='ensaio,javolto','começo: '+abertas());
    cl('ic-videos');cl('fita-vinteduas');ok(mTopo().tipo==='aviso'&&mTopo().arg.includes('Arquivo danificado'),'danificado');g.render();cl('ok');cl('fechar');
    PAPEIS.push({id:'a1'},{id:'a2'},{id:'a3'});SAGA.papeis=['a1','a2','a3','fita-ensaio'];ok(abertas()==='ensaio,javolto,portaria','3 documentos: '+abertas());SAGA.papeis=[];PAPEIS.splice(-3);
    SAGA.finais=['selo'];ok(abertas()==='ensaio,javolto,portaria,olho','1 final: '+abertas());SAGA.finais=['selo','luz'];ok(abertas().includes('tomada7')&&!abertas().includes('vinteduas'),'2 finais');SAGA.g2=true;ok(abertas().includes('vinteduas'),'g2');
    /* GLITCH 2 e 3 */
    const g2=CENAS.glitch2,g3=CENAS.glitch3;delete CENAS.glitch2;delete CENAS.glitch3;SAGA.g1=false;SAGA.g2=false;ok(!mBase().some(i=>i.id==='ic-glitch3'),'GLITCH 3 escondido');
    cl('ic-glitch2');ok(mTopo().arg.includes('terminou o primeiro'),'trancado sem g1');g.render();cl('ok');let foi=0;CENAS.glitch2={go:()=>foi=2,update(){},draw(){}};cl('ic-glitch2');ok(!foi&&mTopo().tipo==='aviso','sem g1 não abre');cl('ok');
    SAGA.g1=true;delete CENAS.glitch2;cl('ic-glitch2');ok(mTopo().arg.includes('instalado'),'sem a cena, aviso');cl('ok');CENAS.glitch2={go:()=>foi=2,update(){},draw(){}};cl('ic-glitch2');ok(foi===2&&g.G.scene==='glitch2'&&!MS.zum,'abre GLITCH 2');
    SAGA.g2=true;CENAS.glitch3={go:()=>foi=3,update(){},draw(){}};usa();cl('ic-glitch3');ok(foi===3&&g.G.scene==='glitch3','abre GLITCH 3');
    delete CENAS.glitch2;delete CENAS.glitch3;if(g2)CENAS.glitch2=g2;if(g3)CENAS.glitch3=g3;return{ok:true}`],
  ['volta-ao-titulo',ok+h+`limpa();SAGA.g1=true;saveEnd('selo');usa();cl('ic-glitch');ok(mFinais().length===1,'1 de 3');g.render();cl('titulo');ok(g.G.scene==='title'&&!MS.zum,'tela inicial pelo programa');g.step(30);g.render();
    usa();cl('sair');ok(g.G.scene==='title','tela inicial pela barra');usa();cl('ic-glitch');cl('denovo');ok(g.G.scene==='cut'&&!g.loadSave(),'jornada nova: '+g.G.scene);g.step(10);
    usa();cl('afastar');g.step(90);ok(MS.modo==='sala','afasta');g.setPaused(true);g.OV.items.at(-1).cb();ok(g.G.scene==='title','pausa volta ao título');return{ok:true}`],
  ['toque',ok+ajuda+h+`tocar();await aparelho(844,390);await sl(300);limpa();SAGA.g1=true;irCena('mesa');g.step(5);g.render();const c=document.getElementById('c'),f=campo();
    const pe=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{pointerType:'touch',pointerId:7,clientX:f.left+x*f.k,clientY:f.top+y*f.k,bubbles:true,cancelable:true}));
    const toca=(x,y)=>{pe('pointerdown',x,y);g.step(1);pe('pointerup',x,y);g.step(1)},item=id=>{const i=acha(id),R=mRet(),s=mEsc();ok(i,'item '+id);toca(R.x+(i.x+i.w/2)*s,R.y+(i.y+i.h/2)*s)};
    const ry=MS.olha.ry;pe('pointerdown',200,500);g.step(1);pe('pointermove',320,500);g.step(1);pe('pointerup',320,500);g.step(2);ok(MS.olha.ry!==ry&&MS.modo==='sala','arrastar olha em volta sem abrir');
    MS.olha.ry=MS.olha.rx=0;g.step(1);const p=mCantos(mCam());toca((p[0].x+p[2].x)/2,(p[0].y+p[2].y)/2);ok(MS.modo==='indo','toque na tela aproxima');g.step(90);ok(MS.modo==='usar','usar');g.render();
    /* tudo com dedo: pelo menos 40 px de verdade */
    let menor=99;const mede=()=>{const k=px()*mEsc();for(const i of(MS.jan.length?mItens(mTopo()):[]).concat(mBase())){const t=Math.min(i.w,i.h)*k;menor=Math.min(menor,t);ok(t>=43.5,'toque pequeno '+i.id+' '+t.toFixed(0))}};
    const R_=grava();for(const id of['glitch','videos','notas','desenho','lixo']){item('ic-'+id);g.step(20);mede();g.render();item('fechar');ok(!MS.jan.length,'fechou '+id)}
    item('ic-videos');item('fita-ensaio');g.step(300);mede();g.render();item('toca');ok(!MS.player.toca,'pausou no dedo');item('fechar');item('fechar');item('ic-notas');item('txt-gente');g.step(20);g.render();R_.fim();
    const miudo=R_.R.filter(x=>x.t.trim().length>1&&x.css<11.9&&!x.t.startsWith('14/11')&&x.t!=='► REPR');ok(!miudo.length,'letra miúda '+JSON.stringify(miudo.slice(0,5).map(x=>[x.t,x.css.toFixed(1)])));
    item('fechar');const w=mTopo(),y0=w.y,R=mRet(),s=mEsc();pe('pointerdown',R.x+(w.x+100)*s,R.y+(w.y+20)*s);g.step(1);pe('pointermove',R.x+(w.x+140)*s,R.y+(w.y+50)*s);g.step(1);pe('pointerup',0,0);g.step(1);ok(w.y!==y0,'arrasta no dedo');return{menorToque:+menor.toFixed(1)}`,[844,390]],
  ['laterais',ok+ajuda+h+`tocar();await aparelho(844,390);await sl(300);limpa();irCena('mesa');g.step(3);const c=document.getElementById('c'),q=c.getContext('2d'),r={};
    for(const[n,ry]of[['frente',0],['esquerda',-.6],['direita',.6]]){MS.olha.ry=ry;g.step(1);g.render();const D=q.getImageData(0,0,c.width,c.height).data;for(const x of[4,c.width-5]){const s=new Set();for(let y=4;y<c.height;y+=9){const i=(y*c.width+x)*4;s.add((D[i]>>2)+','+(D[i+1]>>2)+','+(D[i+2]>>2))}r[n+x]=s.size;ok(s.size>4,n+' lateral chapada '+s.size)}}return r`,[844,390]],
  ['quadros-computador',ok+h+`limpa();SAGA.g1=true;const conta=async(ms,f)=>await new Promise(k=>{let n=0,t0=performance.now();const q=()=>{f(n);const d=performance.now()-t0;n++;d<ms?requestAnimationFrame(q):k(Math.round(n/d*1000))};requestAnimationFrame(q)});
    irCena('mesa');await new Promise(k=>setTimeout(k,1200));const sala=await conta(2500,n=>{g.In.mx=480+Math.sin(n/30)*400;g.In.my=200;MS.olha.ry=Math.sin(n/40)*.5});
    const recuo=await conta(2500,n=>{MS.modo='voltando';MS.a=.5+Math.sin(n/25)*.49});MS.modo='usar';MS.a=1;mAbrir('player',FITAS[4]);const fita=await conta(2500,()=>{});
    ok(sala>30&&recuo>30&&fita>30,'quadros por segundo '+[sala,recuo,fita]);return{sala,recuo,fita}`]]};
