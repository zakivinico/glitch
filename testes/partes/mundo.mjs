/* documentos, enigmas e aparições no mapa */
export default({ok,ajuda,luta})=>{
/* limpa o progresso, abre o mapa z; vai(alvo) anda de verdade até a luz chegar perto */
const base=`localStorage.clear();SAGA=lerSaga();await document.fonts.load('500 20px Alegreya');await document.fonts.load('900 20px "Londrina Solid"');
 const mapa=z=>{g.resetRun();g.setDiff();g.goStage('m'+z);g.In.mx=480;g.In.my=320;const m=g.MP(),s=g.tela([m.x,0,m.y],g.mpCam());g.In.mx=s.x;g.In.my=s.y;g.step(40)};
 const vai=(q,d=80,dy=0)=>{let k=0;const alvo={x:q.x,y:q.y+dy};while(Math.hypot(g.MP().x-alvo.x,g.MP().y-alvo.y)>d&&k++<60*45){T_.anda(alvo);g.step(1)}ok(Math.hypot(g.MP().x-alvo.x,g.MP().y-alvo.y)<=d,'não alcança '+(q.id||'')+' ficou em '+[g.MP().x,g.MP().y].map(Math.round));g.In.mx=480;g.In.my=320;const m=g.MP();m.vx=m.vy=0;const s=g.tela([m.x,0,m.y],g.mpCam());g.In.mx=s.x;g.In.my=s.y;g.step(20)};
 const toca=(x,y)=>{g.In.mx=x;g.In.my=y;g.In.click=true;g.step(1)};
 const tocaObj=(x,y,z)=>{const s=g.tela([x,y,z],g.mpCam());toca(s.x,s.y)};
 const fecha=()=>{g.step(45);toca(480,320);ok(!g.MP().ver,'não fecha')};
 const botao=(e,v)=>{const i=e.bot.findIndex(b=>b.v===v),r=dcRet(e,e.bot[i],g.mpCam());toca(r.x,r.y)};`;
const L=[];const t=(n,c,tela)=>L.push(tela?[n,c,tela]:[n,c]);
t('dados',ok+base+`ok(DC_DOCS.filter(p=>p.x!==null).length===12,'12 documentos');for(const z of[0,1,2])ok(DC_DOCS.filter(p=>p.x!==null&&p.z===z).length===4,'4 na zona '+z);ok(DC_ENIGMAS.length===3,'3 enigmas');
 ok(new Set(DC_DOCS.map(p=>p.id)).size===DC_DOCS.length&&DC_DOCS.every(p=>p.id.startsWith('doc-')&&p.jogo===1&&typeof p.des==='function'),'formato');
 const x=document.createElement('canvas').getContext('2d');for(const p of DC_DOCS){p.des(x,100,100,120,1);ok(DC_FORMA[p.tipo],p.tipo)}
 for(const p of DC_DOCS)ok(g.wrapChars(g.parseAcc(p.t),780,19).length<=5,'texto comprido '+p.id+' '+g.wrapChars(g.parseAcc(p.t),780,19).length);
 ok(ENIGMA_MESTRE.pecas.length===4&&ENIGMA_MESTRE.pecas.map(p=>p.t).join(' ')==='ISTO É UM JOGO. ELA NÃO ERA.','frase');for(const p of ENIGMA_MESTRE.pecas)ok(papel(p.doc).t.includes(p.t),'peça no texto '+p.id);return{ok:true}`);
/* todos os documentos, andando e clicando; guardado não volta, nem em partida nova */
for(const z of[0,1,2])t('alcanca'+z,ok+base+`mapa(${z});const r=[];for(const p of DC_DOCS.filter(p=>p.x!==null&&p.z===${z})){vai(p,70);ok(!g.MP().ver&&!temPapel(p.id),'pegou sem clicar '+p.id);tocaObj(p.x,-14,p.y);ok(g.MP().ver&&g.MP().ver.id===p.id&&temPapel(p.id),'clique não pega '+p.id);const x=g.MP().x;g.In.mx=900;g.In.my=100;g.step(30);ok(g.MP().x===x,'andou lendo');g.render();fecha();r.push(p.id)}
 ok(lerSaga().papeis.length===4,'persistiu');g.newRun();mapa(${z});ok(!DC_DOCS.filter(p=>p.x!==null&&p.z===${z}).some(p=>dcDocsAqui().includes(p)),'voltou em partida nova');return r.length`);
t('enigmas',ok+base+`const E=i=>DC_ENIGMAS[i],abre=e=>{vai(e,90,-90);ok(!g.MP().foco,'abriu sozinho '+e.id);g.In.key=true;g.step(1);ok(g.MP().foco&&g.MP().foco.e===e,'não abre '+e.id);g.step(60);g.render()},r=[];
 mapa(0);abre(E(0));botao(E(0),9);ok(!temPapel(E(0).doc)&&g.MP().foco,'piano aceitou errado');g.step(20);toca(480,596);ok(!g.MP().foco,'não larga');g.step(20);abre(E(0));botao(E(0),2);g.step(120);ok(temPapel('doc-tecla')&&g.MP().ver,'piano certo');fecha();r.push('piano');
 mapa(1);abre(E(1));for(const v of[1,2,3,4])botao(E(1),v),g.step(8);ok(!temPapel('doc-portaria'),'interfone aceitou errado');g.step(90);ok(g.MP().foco.n==='','apaga');for(const v of[2,1,4,7])botao(E(1),v),g.step(8);g.step(130);ok(temPapel('doc-portaria'),'interfone certo');fecha();r.push('interfone');
 mapa(2);abre(E(2));botao(E(2),0);ok(g.MP().foco.seq.length===0&&g.MP().foco.msg,'janela errada apaga');for(const v of[1,3]){botao(E(2),v);g.step(5)}botao(E(2),2);ok(g.MP().foco.seq.length===0&&!temPapel('doc-tomada'),'errou no meio');for(const v of[1,3,4,0,2]){botao(E(2),v);g.step(5)}g.step(120);ok(temPapel('doc-tomada'),'janelas certo');fecha();r.push('janelas');
 ok(lerSaga().papeis.filter(i=>i.startsWith('doc-')).length===3,'persistiu');mapa(2);g.In.mx=480;vai(E(2),90,-90);g.In.key=true;g.step(2);ok(!g.MP().foco,'resolvido fica quieto');return r`);
/* teclado, S larga o enigma sem pular o mapa */
t('teclado',ok+base+`mapa(0);vai(DC_ENIGMAS[0],90,-90);g.In.key=true;g.step(30);g.In.skip=true;g.step(1);ok(!g.MP().foco&&g.G.scene==='mapa','S larga');g.In.key=true;g.step(40);g.In.num=2;g.step(1);ok(g.MP().foco.ok,'número 2');g.step(120);ok(temPapel('doc-tecla'),'guardou');return{ok:true}`);
t('mestre',ok+base+`let n=0;ouvir('mestre',()=>n++);ok(!ENIGMA_MESTRE.tentar(['m1','m2','m3','m4']),'sem peças');for(const p of ENIGMA_MESTRE.pecas)acharPapel(p.doc);ok(ENIGMA_MESTRE.pecas.every(p=>ENIGMA_MESTRE.tem(p.id)),'tem');ok(!ENIGMA_MESTRE.tentar(['m2','m1','m3','m4'])&&!ENIGMA_MESTRE.tentar(['m1','m2','m3'])&&!ENIGMA_MESTRE.tentar(null),'errado');ok(ENIGMA_MESTRE.tentar(['m1','m2','m3','m4'])&&ENIGMA_MESTRE.tentar(['m1','m2','m3','m4']),'certo');ok(n===1&&lerSaga().pistas.filter(x=>x==='mestre').length===1,'uma vez');return{ok:true}`);
/* quem ignora tudo: mesmo tempo com e sem papéis no mundo, e nada se abre */
t('direto',ok+base+`const mede=()=>[0,1,2].map(z=>{mapa(z);let k=0;while(g.G.scene==='mapa'&&k++<60*75){T_.anda();g.step(1);ok(!g.MP().ver&&!g.MP().foco,'abriu sozinho')}return k});const com=mede();DC_DOCS.forEach(p=>SAGA.papeis.push(p.id));const sem=mede();ok(com.join()===sem.join(),'tempo mudou '+com+' x '+sem);return{passos:com}`);
t('aparicoes',ok+base+`const vistas=[];const roda=(n,fn)=>{for(let i=0;i<n;i++){if(fn)fn(i);g.step(1);if(AP.at){if(vistas.at(-1)!==AP.at.id)vistas.push(AP.at.id);ok(apSeguro(),'fora de hora '+AP.at.id);if(i%6===0)g.render()}}};
 const parado=()=>{g.MP().t=Math.max(g.MP().t,9);g.MP().ler=-1;const s=g.tela([g.MP().x,0,g.MP().y],g.mpCam());g.In.mx=s.x;g.In.my=s.y};
 mapa(0);AP.esp=0;roda(60*200,parado);const n0=vistas.slice();ok(n0.join()==='cursor'||n0.join()==='cursor,palavra','nível 0: '+n0);
 g.G.outcomes=['mercy','mercy','mercy'];SAGA.saiu=1;SAGA.finais=['luz'];AP.esp=0;vistas.length=0;g.MP().y=2800;g.MP().z=2;g.MP().x=0;roda(60*520,parado);ok(vistas.length>=10,'nível 3: '+vistas+' '+[AP.at&&AP.at.id,AP.esp,apMarca().vistas,apSeguro(),g.G.scene,g.MP().t,g.MP().ler,g.MP().ent,g.MP().over,TR.on,g.G.paused]);ok(new Set(vistas).size===vistas.length,'repetiu '+vistas);ok(PORTA[2].n==='A ESCADA DO REI','nome voltou');
 /* nunca com ataque: luta inteira sem aparecer, e cancela se o ataque começar */
 apMarca().vistas=[];AP.esp=0;g.resetRun();g.G.god=true;g.G.talked=true;g.STAGES.b0.go();g.step(130);ok(g.F.state==='play','luta');let k=0;for(let i=0;i<900;i++){g.step(1);if(AP.at)k++}ok(!k,'apareceu durante o golpe');
 g.resetRun();g.setDiff();g.goStage('b0');g.UI.items=[];g.step(150);AP.esp=0;g.step(2);ok(AP.at&&AP.at.id==='olhar','olha na fala: '+(AP.at&&AP.at.id)+' '+g.F.state);g.render();g.eb.push({x:1,y:1,vx:0,vy:0,r:6,col:'#fff',k:0,ax:0,ay:0,age:0,gz:0});g.step(1);ok(!AP.at,'ataque cancela');
 g.newRun();ok(!apMarca().vistas.length&&apMarca().partidas===1,'partida nova zera');return{nivel0:n0,tudo:vistas.length}`);
/* celular deitado: toque de verdade nos papéis e nas teclas */
t('toque',ok+base+ajuda+`const c=document.getElementById('c'),dedo=(x,y)=>{const f=campo();for(const ty of['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(ty,{pointerType:'touch',pointerId:5,clientX:f.left+x*f.k,clientY:f.top+y*f.k,bubbles:true}));g.step(1)};tocar();await sl(200);
 mapa(0);const p=DC_DOCS[0];vai(p,60);let s=g.tela([p.x,-14,p.y],g.mpCam());dedo(s.x+8,s.y+8);ok(g.MP().ver,'dedo pega');g.step(45);dedo(480,300);ok(!g.MP().ver,'dedo fecha');
 const menor={};for(const[z,i]of[[0,0],[1,1],[2,2]]){mapa(z);const e=DC_ENIGMAS[i];vai(e,90,-90);const q=g.tela([e.x,-e.alt,e.y],g.mpCam());dedo(q.x,q.y);ok(g.MP().foco,'dedo abre '+e.id);g.step(60);g.render();menor[e.id]=Math.round(Math.min(...e.bot.map(b=>{const r=dcRet(e,b,g.mpCam());return Math.min(r.w,r.h)}))*campo().k);for(const b of e.bot){const r=dcRet(e,b,g.mpCam());ok(r.x>0&&r.x<960&&r.y>120&&r.y<565,'tecla fora '+e.id+' '+[r.x,r.y].map(Math.round))}const v=e.id==='piano'?0:e.id==='interfone'?5:1,r=dcRet(e,e.bot.find(b=>b.v===v),g.mpCam());dedo(r.x,r.y);ok(e.id==='piano'?g.MP().foco.msg:e.id==='interfone'?g.MP().foco.n==='5':g.MP().foco.seq.length===1,'dedo na tecla '+e.id);dedo(480,596);ok(!g.MP().foco,'voltar')}
 return{menorTeclaPx:menor}`,[844,390]);
/* fotos (pasta temporária) */
const foto=(n,c,tela)=>t('foto-'+n,ok+base+(tela?ajuda+`tocar();await sl(200);`:'')+c+`g.render();g.step(75);g.render();return{png:document.getElementById('c').toDataURL(),arq:'__DIR__/mundo-${n}.png'}`,tela);
if(process.env.FOTOS){const D=process.env.FOTOS.replace(/\\/g,'/'),antes=L.length;
 foto('mapa',`mapa(0);vai(DC_DOCS[0],70);g.step(30);`);
 foto('papel',`mapa(0);vai(DC_DOCS[0],60);tocaObj(DC_DOCS[0].x,-14,DC_DOCS[0].y);g.step(80);`);
 foto('fita-cel',`mapa(0);dcAchar('doc-fita');g.step(80);`,[844,390]);
 foto('chave',`mapa(0);dcAchar('doc-chave');g.step(80);`);
 foto('relogio',`mapa(1);dcAchar('doc-relogio');g.step(80);`);
 for(const[n,z]of[['piano',0],['interfone',1],['janelas',2]]){foto(n,`mapa(${z});vai(DC_ENIGMAS[${z}],90,-90);g.In.key=true;g.step(90);${z===2?'for(const v of[1,3]){botao(DC_ENIGMAS[2],v);g.step(5)}':z===1?'for(const v of[2,1]){botao(DC_ENIGMAS[1],v);g.step(20)}':''}g.In.mx=0;g.In.my=0;g.step(30);`);foto(n+'-cel',`mapa(${z});vai(DC_ENIGMAS[${z}],90,-90);g.In.key=true;g.step(90);g.In.mx=0;g.In.my=0;g.step(30);`,[844,390])}
 for(const id of['janela','piano','cursor','tomada','olhar'])t('foto-ap-'+id,ok+base+(id==='olhar'?`g.resetRun();g.setDiff();g.goStage('b0');g.UI.items=[];`:`mapa(1);`)+`g.render();g.step(400);g.render();const q=APS.find(a=>a.id==='${id}');if(q.onde==='mapa')g.MP().t=20;AP.at=q;AP.cena=q.onde;AP.t=q.d*.55;g.render();return{png:document.getElementById('c').toDataURL(),arq:'__DIR__/mundo-ap-${id}.png',seguro:apSeguro()}`);
 for(let i=antes;i<L.length;i++)L[i][1]=L[i][1].replace('__DIR__',D)}
/* quadros por segundo com tudo na tela */
t('quadros',ok+base+`mapa(1);g.step(300);const e=DC_ENIGMAS[1];vai(e,200,-90);g.step(30);await new Promise(k=>setTimeout(k,1500));const mede=()=>new Promise(k=>{let n=0,t0=performance.now();const f=()=>{const d=performance.now()-t0;n++;d<3000?requestAnimationFrame(f):k(n/d*1000)};requestAnimationFrame(f)});const andando=await mede();vai(e,90,-90);g.In.key=true;g.step(60);ok(g.MP().foco,'foco');const perto=await mede();ok(andando>30&&perto>30,'quadros '+andando+' '+perto);return{andando:Math.round(andando),deperto:Math.round(perto)}`);
return L};
