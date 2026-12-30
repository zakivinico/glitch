/* Glitch 3: o apartamento, as peças, a ordem da noite e a porta. Fotos: FOTOS=<pasta> node testes/tudo.mjs a:glitch3:foto */
export default({ok,ajuda})=>{
  const h=`const limpa=(ids)=>{localStorage.clear();SAGA=lerSaga();g.toTitle();SAGA.g1=SAGA.g2=true;SAGA.papeis=ids==='todas'?Object.keys(G3P).filter(i=>i!=='g3-gravador'):(ids||[]).slice();saveSaga()};
   const quadro=(n=1)=>{g.step(n);g.render()};
   const alvo=id=>g3Alvos().find(a=>a.id===id);
   const cl=id=>{g.render();const a=alvo(id);ok(a,'sem o alvo '+id+' em '+G3.fase+'/'+G3.v+': '+g3Alvos().map(q=>q.id));g.In.mx=a.x+a.w/2;g.In.my=a.y+a.h/2;g.In.click=true;g.step(1)};
   const entra=()=>{irCena('glitch3');ok(G3.fase==='capa','capa');quadro(2);cl('entrar');quadro(80)};
   const ir=v=>{cl('v-'+v);quadro(80)};
   const fimMinuto=()=>{if(G3.fase==='minuto'){quadro(5);cl('pular');quadro(2)}};
   const por=id=>{const v=G3P[id].v;if(G3.v!==v)ir(v);cl('p-'+id);ok(G3.fase==='peca'&&G3.peca===id,'segurar '+id);quadro(20);cl('por');ok(G3S.postos.includes(id),'pôs '+id);quadro(80);fimMinuto();quadro(80)};
   const momentos=()=>G3S.ordem.join();
   const ate=(f,max=4000,m='esperou demais')=>{let n=0;while(!f()){g.step(5);ok((n+=5)<max,m)}};
   const atePorta=()=>{ir('porta');ok(g3Pronto(),'pronto');cl('porta');ok(G3.fase==='porta','porta');ok(g3Hora()==='21:54','hora');let bate=0;const f=g3Som;g3Som=(t,s)=>{if(t==='bate')bate++;f(t,s)};quadro(1);
     ate(()=>g.G.scene!=='glitch3');g3Som=f;ok(bate===3,'três batidas '+bate);ok(g.G.scene==='mesa','voltou ao computador: '+g.G.scene);ok(!SAGA.g3&&!lerSaga().g3,'não marca o fim')};`;
  const L=[
  ['todas-as-pecas',ok+h+`limpa('todas');entra();ok(g.G.scene==='glitch3'&&CENAS.glitch3.pausa,'cena');ok(g3Hora()==='--:--','sem hora');
    for(const m of G3M){for(const id of[...m.chaves,...m.extras])por(id);ok(G3S.acesos.includes(m.id),'aceso '+m.id);ok(g3Hora()===m.h,'relógio '+m.h+' '+g3Hora())}
    ok(G3S.postos.length===Object.keys(G3P).length,'todas postas '+G3S.postos.length);ok(G3S.acesos.length===7&&g3Certa(),'ordem '+momentos());atePorta();return{postas:G3S.postos.length,momentos:G3S.acesos.length}`],
  ['minimo-uma-peca',ok+h+`limpa(['doc-bilhete']);entra();ok(g3Alcance().map(m=>m.id).join()==='novemeia,tomada','alcance '+g3Alcance().map(m=>m.id));
    por('g3-gravador');ok(!g3Pronto(),'ainda falta o bilhete');ir('porta');ok(!alvo('porta'),'porta calada');por('doc-bilhete');ok(G3.fase==='andar'&&!g3Certa(),'fora de ordem');
    cl('noite');cl('c-0');cl('c-1');ok(g3Certa(),'trocou');cl('volta');atePorta();return{momentos:G3S.acesos.length}`],
  ['nenhuma-peca',ok+h+`limpa([]);entra();ok(g3Alcance().length===1,'só o gravador');ir('porta');ok(!alvo('porta'),'sem nada, a porta não chama');
    ir('piano');g.render();cl('p-fita-ensaio');ok(G3.fase==='vazio'&&G3.aviso.onde.includes('VÍDEOS'),'dica de onde achar');quadro(2);cl('volta');por('g3-gravador');atePorta();
    irCena('glitch3');quadro(2);cl('entrar');quadro(80);ok(g3Pronto(),'dá para rever a porta');return{momentos:1}`],
  ['ordem-errada',ok+h+`limpa('todas');entra();por('fita-vinteduas');por('fita-ensaio');ok(momentos()==='voltei,ensaio'&&g3Falso(),'falsa');ok(G3.msg.includes('falsa'),'avisa');quadro(3);
    cl('noite');ok(g3Alvos().filter(a=>a.carta!==undefined).length===2,'duas cartas');cl('passar');ate(()=>!G3.noite.passa);ok(G3.noite.erro===1&&G3.noite.msg.includes('não soa'),'soa falso: '+G3.noite.msg);g.render();ok(!alvo('irporta'),'sem porta');
    cl('c-1');cl('esq');ok(momentos()==='ensaio,voltei'&&g3Certa(),'corrigida');cl('passar');ate(()=>!G3.noite.passa);ok(G3.noite.certa&&G3.noite.erro<0,'soa certa');ok(!g3Pronto()&&!alvo('irporta'),'ainda há minutos fora');
    cl('volta');for(const id of['doc-bilhete','g3-gravador','fita-javolto','g2-porteiro','g2-olho'])por(id);ok(!g3Certa(),'nova desordem');
    cl('noite');for(let k=0;k<60&&!g3Certa();k++){const l=G3S.ordem,i=l.findIndex((id,j)=>j&&g3M(l[j-1]).h>g3M(id).h);cl('c-'+i);cl('c-'+(i-1))}ok(g3Certa(),'arrumou '+momentos());
    cl('passar');ate(()=>!G3.noite.passa);ok(G3.noite.certa&&g3Pronto(),'certa');G3.sel=-1;cl('irporta');ok(G3.fase==='porta','foi à porta');return{ordem:momentos()}`],
  ['continuar',ok+h+`limpa(['fita-ensaio','doc-foto']);entra();por('doc-foto');ok(G3.msg.includes('Ainda falta'),'detalhe antes do minuto');por('fita-ensaio');ir('gravador');
    g.toTitle();SAGA=lerSaga();irCena('glitch3');quadro(2);ok(alvo('entrar').label==='CONTINUAR','continuar');cl('entrar');quadro(80);ok(G3.v==='gravador','mesmo lugar '+G3.v);ok(G3S.postos.join()==='doc-foto,fita-ensaio'&&momentos()==='ensaio','guardado '+G3S.postos);
    SAGA.marca.glitch3={postos:['x','doc-bilhete'],acesos:'?',ordem:[1],v:'nada'};g3Go();ok(!G3S.postos.length&&!G3S.ordem.length&&G3.v==='sala','estado estragado não quebra');cl('sair');ok(g.G.scene==='mesa','sai para o computador');return{ok:true}`],
  ['sair-sem-computador',ok+h+`limpa([]);const m=CENAS.mesa;delete CENAS.mesa;irCena('glitch3');quadro(2);cl('sair');const s=g.G.scene;CENAS.mesa=m;ok(s==='title','tela inicial '+s);return{ok:true}`],
  ['cada-peca-tem-lugar',ok+h+`const sem=PAPEIS.filter(p=>/^(doc|fita|g2|mesa)-/.test(p.id)&&!G3P[p.id]).map(p=>p.id);ok(!sem.length,'papel sem lugar '+sem);ok(Object.keys(G3P).every(i=>i==='g3-gravador'||papel(i)),'lugar sem papel');
    ok(G3M.length>=6&&G3M.length<=8,'momentos');const usadas=G3M.flatMap(m=>[...m.chaves,...m.extras]);ok(new Set(usadas).size===usadas.length&&usadas.length===Object.keys(G3P).length,'cada peça num momento só');
    for(const m of G3M)ok([...m.chaves,...m.extras].every(i=>G3P[i].v===m.v),'peças de um momento no mesmo canto '+m.id);
    limpa([]);entra();let menor=999,n=0;for(const v of G3V){ir(v.id);const l=g3Lugares(),todos=Object.values(G3P).filter(p=>p.v===v.id);ok(l.length===todos.length,v.id+' mostra '+l.length+' de '+todos.length+': '+todos.filter(p=>!l.some(q=>q.id===p.id)).map(p=>p.id));n+=l.length;
      for(const a of l)for(const b of l)if(a!==b){const d=dist(a.x,a.y,b.x,b.y);if(d<menor)menor=d;ok(d>=44,v.id+' encavalados '+a.id+' '+b.id+' '+d.toFixed(0))}}return{lugares:n,maisPerto:Math.round(menor)}`],
  ['textos-cabem',ok+ajuda+h+`await document.fonts.load('500 20px Alegreya');const n=(s,w,z)=>wrapChars(parseAcc(s),w,z).length,ruim=[];
    for(const m of G3M){for(const q of m.leg)if(n(q[2],800,22)>2)ruim.push(q[2]);ok(m.leg.every((q,i)=>q[0]<q[1]&&(!i||q[0]>=m.leg[i-1][1])),'legendas encavaladas '+m.id)}
    for(const p of Object.values(G3P)){if(n(p.d,800,22)>2||n(p.onde,500,21)>3)ruim.push(p.id);const t=g3Info(p.id).t.replace(/\\n+/g,' ');if(n(t,820,17)*23>190)ruim.push('texto da peça '+p.id)}
    ok(!ruim.length,ruim.join(' | '));
    limpa('todas');entra();por('fita-ensaio');G3S.acesos=G3M.map(m=>m.id);G3S.ordem=G3S.acesos.slice();cl('noite');const T_=grava();g.render();T_.fim();
    for(const a of g3Alvos())ok(a.x>=0&&a.x+a.w<=960&&a.y>=0&&a.y+a.h<=640,'botão fora '+a.id);const vis=T_.R.map(x=>x.t).join(' ');ok(!/constru|em breve|TODO/i.test(vis),'aviso de obra');return{ok:true}`],
  ['nada-de-culpado',ok+h+`const t=JSON.stringify([G3M,Object.values(G3P),G3_PORTA]);ok(!/culpad|assassin|matou|sangue|corpo|arma/i.test(t),'pista proibida');ok(G3_FIM===null,'fim em aberto');return{ok:true}`],
  ['desfecho-preenchido',ok+h+`limpa([]);entra();por('g3-gravador');let tocou=0;const f=g3Som;g3Som=(t,s)=>{if(t==='nota'&&s===2)tocou++;f(t,s)};G3_DESFECHO={falas:[[0,'uma'],[2,'duas']],ultimaNota:{s:2,em:1},creditos:['fim']};
    ir('porta');cl('porta');ate(()=>G3.fase==='fim');quadro(60);ate(()=>g.G.scene!=='glitch3');g3Som=f;G3_DESFECHO=G3_FIM;ok(tocou===1,'última nota '+tocou);ok(SAGA.g3&&lerSaga().g3,'marca o fim');return{ok:true}`],
  ['teclado',ok+h+`limpa(['fita-ensaio']);const tecla=(k,up=true)=>{dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));g.step(1);if(up){dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true}));g.step(1)}};
    const foca=id=>{for(let i=0;i<40;i++){tecla('Tab');g.render();const a=g3Alvos()[G3.sel];if(a&&a.id===id)return tecla('Enter')}ok(false,'teclado não alcança '+id)};
    irCena('glitch3');quadro(2);tecla('Enter');ok(G3.fase==='andar','Enter entra');quadro(80);tecla('2');quadro(80);ok(G3.v==='piano','número troca de lugar '+G3.v);
    const ry=G3.ry;tecla('ArrowLeft',false);g.step(15);dispatchEvent(new KeyboardEvent('keyup',{key:'ArrowLeft'}));ok(G3.ry<ry,'seta olha');g.render();
    foca('p-fita-ensaio');ok(G3.fase==='peca','abre');quadro(10);foca('por');ok(G3S.postos.includes('fita-ensaio'),'pôs');quadro(20);tecla('s');ok(G3.fase==='andar','S pula o minuto');return{ok:true}`],
  ['pausa',ok+h+`limpa(['fita-ensaio']);entra();ir('piano');cl('p-fita-ensaio');quadro(10);cl('por');quadro(60);const t=G3.t;ok(G3.fase==='minuto'&&canPause(),'minuto pausável');g.setPaused(true);g.step(120);g.render();ok(G3.t===t,'parado');g.setPaused(false);g.step(30);ok(G3.t>t,'voltou a andar');return{ok:true}`],
  ['menos-movimento',ok+h+`limpa(['fita-ensaio']);g.CFG.red=true;entra();cl('v-porta');g.step(2);ok(G3.ct===1&&G3.cam.z===g3V('porta').z,'câmera sem passeio');g.In.mx=0;const a=g3Cam().ry;g.In.mx=960;ok(g3Cam().ry===a,'sem balanço');ir('gravador');por('g3-gravador');cl('noite');cl('volta');ir('porta');return{ok:true}`],
  ['toque',ok+ajuda+h+`tocar();await aparelho(844,390);await sl(300);limpa('todas');const c=document.getElementById('c'),f=campo();
    const pe=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{pointerType:'touch',pointerId:7,clientX:f.left+x*f.k,clientY:f.top+y*f.k,bubbles:true,cancelable:true}));
    const toca=id=>{g.render();const a=alvo(id);ok(a,'sem '+id);const x=a.x+a.w/2,y=a.y+a.h/2;pe('pointerdown',x,y);g.step(1);pe('pointerup',x,y);g.step(1)};
    irCena('glitch3');quadro(3);let menor=99;const mede=()=>{for(const a of g3Alvos()){const m=Math.min(a.w,a.h)*f.k;menor=Math.min(menor,m);ok(m>=43.5,'toque pequeno '+a.id+' '+m.toFixed(0));ok(a.x>=-1&&a.x+a.w<=961&&a.y>=-1&&a.y+a.h<=641,'fora '+a.id)}};
    mede();toca('entrar');ok(G3.fase==='andar','entrou no dedo');quadro(80);
    const R_=grava();for(const v of G3V){toca('v-'+v.id);quadro(80);mede();ok(G3.v===v.id,'aba '+v.id)}
    toca('v-piano');quadro(80);const ry=G3.ry;pe('pointerdown',480,330);g.step(1);pe('pointermove',600,330);g.step(2);pe('pointerup',600,330);g.step(1);ok(G3.ry!==ry&&G3.fase==='andar','arrastar olha em volta '+G3.ry);G3.ry=0;quadro(2);
    toca('p-fita-ensaio');ok(G3.fase==='peca','segurar no dedo');quadro(30);mede();const gi=G3.giro;pe('pointerdown',480,180);g.step(1);pe('pointermove',620,180);g.step(2);pe('pointerup',620,180);g.step(1);ok(G3.giro!==gi,'girar no dedo');
    toca('por');quadro(100);mede();toca('pular');quadro(5);toca('noite');quadro(3);mede();R_.fim();
    const miudo=R_.R.filter(x=>x.t.trim().length>1&&x.css<11.9);ok(!miudo.length,'letra miúda '+JSON.stringify(miudo.slice(0,5).map(x=>[x.t,x.css.toFixed(1)])));return{menorToque:+menor.toFixed(1)}`,[844,390]],
  ['quadros',ok+h+`limpa('todas');entra();G3S.postos=Object.keys(G3P);const conta=async ms=>await new Promise(k=>{let n=0,t0=performance.now();const f=()=>{const d=performance.now()-t0;n++;d<ms?requestAnimationFrame(f):k(Math.round(n/d*1000))};requestAnimationFrame(f)});
    g3Go();g3Entrar();await new Promise(k=>setTimeout(k,1500));const sala=await conta(2500);g3Minuto('voltei');await new Promise(k=>setTimeout(k,1500));const minuto=await conta(2500);G3.fase='andar';g3Ir('porta',true);G3S.acesos=G3M.map(m=>m.id);G3S.ordem=G3S.acesos.slice();g3Porta();G3.t=15;const porta=await conta(2500);
    ok(sala>=45&&minuto>=45&&porta>=45,'quadros por segundo '+[sala,minuto,porta]);return{sala,minuto,porta}`]];
  if(process.env.FOTOS){const D=process.env.FOTOS.replace(/\\/g,'/'),
    foto=(n,c,cel)=>L.push(['foto-'+n,ok+h+(cel?ajuda+`tocar();await aparelho(844,390);await sl(300);`:'')+`await document.fonts.load('900 30px "Londrina Solid"');await document.fonts.load('500 20px Alegreya');const vai=(n=50)=>{for(let i=0;i<n;i++){g.setPaused(false);g.step(3);g.render()}};`+c+`vai(20);return{png:document.getElementById('c').toDataURL('image/jpeg',.82),arq:'${D}/glitch3-${n}.jpg'}`,cel?[844,390,1]:undefined]);
    const base=`limpa('todas');irCena('glitch3');g3Entrar();G3S.postos=Object.keys(G3P).filter((i,n)=>n%3!==1);G3.msgT=0;`,vazio=`limpa(['fita-ensaio','doc-foto','doc-bilhete']);irCena('glitch3');g3Entrar();G3.msgT=0;`;
    foto('capa',`limpa(['fita-ensaio']);irCena('glitch3');`);
    for(const v of['sala','piano','gravador','janela','cozinha','porta'])foto(v,base+`g3Ir('${v}',true);`);
    foto('vazio',vazio+`g3Ir('piano',true);`);
    foto('peca',base+`g3Ir('cozinha',true);g3Abrir('doc-bilhete');`);
    for(const[id,t]of[['ensaio',21],['javolto',9],['novemeia',12],['tomada',14],['interfone',7],['passos',17],['voltei',14]])foto('min-'+id,base+`G3S.postos=Object.keys(G3P);g3Minuto('${id}');vai(3);G3.t=${t};`);
    foto('noite',base+`G3S.acesos=['voltei','ensaio','tomada','javolto','passos'];G3S.ordem=G3S.acesos.slice();g3Noite();`);
    foto('porta-mao',base+`G3S.acesos=G3M.map(m=>m.id);G3S.ordem=G3S.acesos.slice();g3Porta();vai(3);G3.t=13;`);
    foto('porta-abre',base+`G3S.acesos=G3M.map(m=>m.id);G3S.ordem=G3S.acesos.slice();g3Porta();vai(3);G3.t=20.5;`);
    foto('cel-sala',base+`g3Ir('sala',true);`,1);foto('cel-porta',base+`g3Ir('porta',true);`,1);foto('cel-peca',base+`g3Ir('cozinha',true);g3Abrir('doc-bilhete');`,1);foto('cel-min',base+`g3Minuto('tomada');vai(3);G3.t=14;`,1);foto('cel-noite',base+`G3S.acesos=G3M.map(m=>m.id);G3S.ordem=G3S.acesos.slice();g3Noite();`,1);foto('cel-capa',`limpa(['fita-ensaio']);irCena('glitch3');`,1)}
  return L};
