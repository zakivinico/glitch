'use strict';
/* GLITCH — documentos e enigmas opcionais no mapa. Nada aqui obriga: não bloqueia a porta nem conta o que falta.
   PARA O DIÁRIO (js/menu.js):
   - documentos: PAPEIS com id 'doc-...' {id,jogo:1,z,tipo,n:'NOME',t:'texto, com *destaque*',des(ctx,x,y,l,a)}.
     des desenha a miniatura com centro em (x,y), largura l, opacidade a; altura = l*DC_FORMA[tipo].h/w.
     temPapel(id) diz se foi achado.
   - enigma-mestre: ENIGMA_MESTRE={pecas:[{id,doc,t}],certo:[ids na ordem],tem(peca),resolvido(),tentar(ordem)}.
     tem(id) = o documento com a peça já foi achado. tentar(['m1',...]) devolve true/false, só aceita com todas as peças
     achadas; ao acertar grava 'mestre' em SAGA.pistas, saveSaga() e evento('mestre') (uma vez só). */

const DC_TINTA='#3a2c22',DC_VERM='#8a2a1c';
/* forma de cada tipo: tamanho da folha (w,h,d) e cor */
const DC_FORMA={bilhete:{w:190,h:150,d:8,c:'#e4d6b8'},foto:{w:200,h:160,d:6,c:'#f1e6cd'},chave:{w:200,h:120,d:14,c:'#b8863a'},fita:{w:220,h:140,d:30,c:'#3f4a52'},
  recibo:{w:110,h:220,d:4,c:'#f1e6cd'},caderno:{w:170,h:210,d:10,c:'#e4d6b8'},recorte:{w:200,h:170,d:5,c:'#c9bb98'},relogio:{w:180,h:180,d:34,c:'#7a5236'},
  oficio:{w:170,h:220,d:14,c:'#c9a86a'},carta:{w:220,h:140,d:10,c:'#e4d6b8'},partitura:{w:200,h:170,d:6,c:'#eee0c0'},tecla:{w:190,h:150,d:20,c:'#f1e6cd'},
  livro:{w:230,h:170,d:30,c:'#5a3a3a'},transcricao:{w:170,h:220,d:8,c:'#e4d6b8'}};

/* a miniatura: a mesma arte vale para o diário e para a face do objeto na mão */
function dcArte(x,tipo){const f=DC_FORMA[tipo],w=f.w,h=f.h,
  ret=(a,b,c,d,cor)=>{x.fillStyle=cor;x.fillRect(a,b,c,d)},li=(p,cor,l)=>{x.strokeStyle=cor;x.lineWidth=l;x.lineCap='round';x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()},
  o=(a,b,r,cor,fio)=>{x.beginPath();x.arc(a,b,r,0,TAU);if(cor){x.fillStyle=cor;x.fill()}if(fio){x.strokeStyle=fio;x.lineWidth=3;x.stroke()}},
  texto=(a,b,c,n,pas,cor=DC_TINTA)=>{const r=mb(w+n*7+h);for(let i=0;i<n;i++){let p=a;const fim=a+c*(.6+r()*.4);while(p<fim){const t=8+r()*16;li([[p,b+i*pas+r()*2],[Math.min(fim,p+t),b+i*pas+r()*2]],cor,2.4);p+=t+6}}};
  ret(-w/2,-h/2,w,h,f.c);
  if(tipo==='bilhete'){li([[-w/2,0],[w/2,-3]],'#b8a67e',2);li([[0,-h/2],[2,h/2]],'#b8a67e',2);texto(-78,-48,150,3,18);texto(-78,30,120,2,18,'#2f4c48');o(62,-52,14,DC_VERM);o(62,-52,6,'#eec463')}
  else if(tipo==='foto'){ret(-88,-68,176,124,'#4a3a30');ret(-70,-4,100,12,'#171019');ret(-70,8,100,48,'#241a16');o(-6,-30,17,'#c9a884');li([[-6,-13],[-14,8]],'#7a3a26',22);ret(48,-54,22,32,'#8a7458');li([[63,-48],[55,-32],[61,-28],[57,-24]],'#eec463',3);o(61,-34,7,null,'#eec463');li([[84,-80],[66,-40],[88,-6],[70,30],[92,80]],'#151213',10)}
  else if(tipo==='chave'){ret(-w/2,-h/2,w,h,'#5a3f2c');o(-52,0,30,null,'#c9993f');li([[-22,0],[58,0]],'#c9993f',12);li([[40,4],[40,24]],'#c9993f',9);li([[56,4],[56,18]],'#c9993f',9);li([[-62,24],[-40,44]],'#e4d6b8',2);ret(-42,22,70,34,'#e4d6b8');li([[8,29],[-2,37],[-2,46],[6,48],[11,42],[5,37],[-1,39]],DC_VERM,4)}
  else if(tipo==='fita'){ret(-96,-56,192,74,'#e4d6b8');texto(-86,-40,170,2,17);ret(-70,-4,140,40,'#171019');for(const q of[-40,40]){o(q,16,17,'#8a7458');o(q,16,6,'#171019')}li([[-23,30],[23,30]],'#5a3a28',3);ret(-60,46,120,22,'#2c333a')}
  else if(tipo==='recibo'){texto(-42,-90,80,2,14);li([[-46,-58],[46,-58]],DC_TINTA,2);texto(-42,-42,84,6,16);li([[-46,58],[46,58]],DC_TINTA,2);o(14,76,18,null,DC_VERM);o(17,77,21,null,DC_VERM);texto(-4,76,30,1,1);for(let i=0;i<11;i++)li([[-55+i*10,110],[-50+i*10,103],[-45+i*10,110]],'#151213',2)}
  else if(tipo==='caderno'){for(let i=0;i<9;i++)li([[-72,-80+i*20],[76,-80+i*20]],'#9ab0ac',1.4);li([[-58,-h/2],[-58,h/2]],'#c23a2c',1.6);for(let i=0;i<8;i++){o(-76,-88+i*25,5,'#151213')}texto(-50,-86,116,5,20);li([[-50,14],[58,12]],DC_TINTA,3);li([[-50,18],[58,17]],DC_TINTA,3);texto(-44,62,90,2,20,DC_VERM)}
  else if(tipo==='recorte'){ret(-92,-76,184,26,DC_TINTA);texto(-84,-63,166,1,1,f.c);texto(-90,-36,82,6,16);ret(4,-40,86,66,'#8a7a62');o(46,-12,15,'#4a3a30');li([[24,26],[46,4],[70,26]],'#4a3a30',16);texto(-90,62,174,1,1);li([[-90,70],[-30,70]],DC_VERM,3);li([[-90,76],[-30,75]],DC_VERM,3)}
  else if(tipo==='relogio'){o(0,0,80,'#e4d6b8','#171019');for(let i=0;i<12;i++){const a=i/12*TAU;li([[Math.cos(a)*66,Math.sin(a)*66],[Math.cos(a)*74,Math.sin(a)*74]],DC_TINTA,3)}
    const hr=(21%12+54/60)/12*TAU-Math.PI/2,mn=54/60*TAU-Math.PI/2;li([[0,0],[Math.cos(hr)*40,Math.sin(hr)*40]],DC_TINTA,7);li([[0,0],[Math.cos(mn)*62,Math.sin(mn)*62]],DC_TINTA,4);o(0,0,6,DC_VERM)}
  else if(tipo==='oficio'){ret(-70,-94,140,188,'#e4d6b8');texto(-56,-74,112,2,14);texto(-60,-36,118,6,15);x.save();x.translate(10,62);x.rotate(-.22);x.strokeStyle=DC_VERM;x.lineWidth=4;x.strokeRect(-52,-18,104,36);texto(-40,-6,80,2,12,DC_VERM);x.restore();ret(34,-110,30,26,'#8a8f94')}
  else if(tipo==='carta'){li([[-108,-68],[0,14],[108,-68]],'#8a7458',3);li([[-108,68],[-30,0]],'#8a7458',2);li([[108,68],[30,0]],'#8a7458',2);texto(20,38,70,2,14)}
  else if(tipo==='partitura'){for(let j=0;j<3;j++){for(let i=0;i<5;i++)li([[-86,-60+j*52+i*6],[86,-60+j*52+i*6]],'#6b5a4c',1.2);for(let i=0;i<(j<2?6:4);i++){const a=-68+i*28,b=-40+j*52-(i*5+j*3)%19;o(a,b,4.6,INK);li([[a+4,b],[a+4,b-20]],INK,2)}}o(46,66,6,null,DC_VERM)}
  else if(tipo==='tecla'){ret(-95,-75,190,150,'#4a3324');ret(-70,-56,40,108,'#f1e6cd');ret(-24,-48,40,108,'#d9c9a4');ret(22,-56,40,108,'#f1e6cd');ret(-42,-56,24,62,INK);ret(4,-56,24,62,INK);li([[-20,28],[14,14],[20,22],[-10,38]],'#8a8f94',3)}
  else if(tipo==='livro'){ret(-106,-74,104,148,'#e4d6b8');ret(2,-74,104,148,'#e4d6b8');for(let i=0;i<8;i++){li([[-100,-50+i*17],[-8,-50+i*17]],'#9ab0ac',1.2);li([[8,-50+i*17],[100,-50+i*17]],'#9ab0ac',1.2)}texto(-98,-58,86,4,17);texto(10,-58,60,3,17);li([[10,-1],[94,-3]],DC_VERM,3)}
  else{texto(-68,-90,134,1,1);texto(-68,-62,134,9,18);li([[-68,100],[30,100]],DC_VERM,4)}}
const dcDes=tipo=>(x,cx,cy,l,a=1)=>{const f=DC_FORMA[tipo],s=l/f.w;x.save();x.translate(cx,cy);x.scale(s,s);x.globalAlpha=a;dcArte(x,tipo);x.strokeStyle=INK;x.lineWidth=3;x.strokeRect(-f.w/2,-f.h/2,f.w,f.h);x.restore()};

/* ---------- os doze papéis e os três dos enigmas. x,y = lugar no mapa ---------- */
const DOC=(id,z,x,y,tipo,n,t)=>({id:'doc-'+id,jogo:1,z,x,y,tipo,n,t,des:dcDes(tipo)});
const DC_DOCS=[
  DOC('bilhete',0,128,392,'bilhete','BILHETE DE GELADEIRA','Dobrado em quatro, com a marca de um ímã. «Fui buscar uma coisa. *Já volto.* Não começa sem mim.» Embaixo, com outra caneta: «Começo sim. Nove e meia.» No verso, em letra de forma: *ISTO É*'),
  DOC('foto',0,-745,372,'foto','FOTO RASGADA','Uma mulher ao piano, rindo de boca aberta. Atrás dela, na porta, um número de metal: *6*. O rasgo leva quem estava ao lado, no mesmo banco. No verso: «L., outubro. Ela diz que a última nota é de quem ouve.»'),
  DOC('chave',0,752,905,'chave','CHAVE DO APARTAMENTO 6','Uma chave reserva. A etiqueta tem letra caprichada: *«6. Deixar na portaria. Se eu não atender, sobe.»* O gancho do quadro está torto de tanto uso. Naquela noite ninguém subiu.'),
  DOC('fita',0,-642,862,'fita','ETIQUETA DE FITA','Uma fita sem caixa. A lápis: *CANÇÃO DE NINAR, tomadas 1 a 6*. A sétima não está aqui. Embaixo, apertado: «a 7 vai ser a boa. hoje. 14/11.»'),
  DOC('recibo',1,104,1432,'recibo','RECIBO DA LOJA','*CASA DE MÚSICA DOIS TONS.* Um jogo de cordas. 14/11/1998, *21:24*. Pago em dinheiro. A hora foi circulada duas vezes, com força. Atrás: «Da loja até em casa são dez minutos.»'),
  DOC('caderno',1,-800,1682,'caderno','CADERNO DA VIZINHA','«*21:47*, o interfone berrando lá embaixo e o Brás nada. Cinco minutos depois, passos na escada. Olhei pelo olho mágico. Um casaco parado na porta do 6.» A linha seguinte está riscada: «Vi o rosto.» Embaixo, tremido: *eu não vi nada.*'),
  DOC('recorte',1,712,1868,'recorte','RECORTE DE JORNAL','*Compositora morre em queda no estúdio de casa.* «A porta estava fechada e os vizinhos não ouviram nada», informa a polícia. Alguém sublinhou «fechada» três vezes. Na margem, em letra de forma: *UM JOGO.*'),
  DOC('relogio',1,330,1282,'relogio','RELÓGIO DE COZINHA','Parado em *21:54*. A pilha foi tirada e guardada dentro do próprio relógio, com cuidado. Quem a tirou queria que ele ficasse assim, e quis poder pôr de volta.'),
  DOC('oficio',2,-778,2305,'oficio','OFÍCIO DE ARQUIVAMENTO','*Arquive-se: morte acidental.* 03/12/1998. Anexos: uma fita (não ouvida), um depoimento (vizinha: «nada»), registro de interfone (não consta). No rodapé, outra caneta: «a fita acaba antes». No verso: *ELA NÃO*'),
  DOC('carta',2,-262,3002,'carta','CARTA SEM SELO','«L., fiz você pequena, com seis anos, num lugar onde ninguém bate à porta. Tentei fazer um porteiro que abre. Uma vizinha que vê. Ainda não sei fazer *um homem que volta a tempo*.» O envelope nunca foi fechado.'),
  DOC('partitura',2,768,2625,'partitura','PARTITURA PASSADA A LIMPO','A canção inteira, até o penúltimo compasso. No lugar da última nota, um furo de agulha. Ao lado, bem pequeno, como quem termina uma frase começada longe dali: *ERA.*'),
  DOC('estudio',2,128,2545,'foto','FOTO DO ESTÚDIO','Piano, gravador, uma cadeira puxada para trás, vazia. O contador da fita marca 0217. Uma tecla está *mais funda* que as outras. No canto: 15/11, de dia. Ninguém tinha mexido em nada.'),
  DOC('tecla',0,null,null,'tecla','A TECLA PRESA','Debaixo da tecla, um grampo de cabelo e um papel: «Quando ela prendeu, a nota ficou soando.» Alguém fez a conta à margem: das *21:54* às *22:40*. São quarenta e seis minutos. Depois riscou o número.'),
  DOC('portaria',1,null,null,'livro','LIVRO DA PORTARIA','*14/11, 21:47. Interfone.* A coluna «quem era» ficou em branco. Na letra de Brás: «Deixei tocar. Estava no rádio o fim do jogo, e achei que fosse engano.» A página seguinte foi arrancada.'),
  DOC('tomada',2,null,null,'transcricao','TOMADA 7','Alguém passou a fita para o papel: «Tomada sete.» Piano e voz. Uma cadeira arrasta. Três batidas. A voz ri: «Ué, já? Um minuto.» A fita continua rodando. *A última nota não vem.*')];
PAPEIS.push(...DC_DOCS);
const dcTem=p=>temPapel(p.id);

/* ---------- a frase montada ---------- */
const ENIGMA_MESTRE={
  pecas:[{id:'m1',doc:'doc-bilhete',t:'ISTO É'},{id:'m2',doc:'doc-recorte',t:'UM JOGO.'},{id:'m3',doc:'doc-oficio',t:'ELA NÃO'},{id:'m4',doc:'doc-partitura',t:'ERA.'}],
  certo:['m1','m2','m3','m4'],
  tem(id){const p=this.pecas.find(q=>q.id===id);return!!p&&temPapel(p.doc)},
  resolvido:()=>SAGA.pistas.includes('mestre'),
  tentar(ordem){if(!Array.isArray(ordem)||ordem.join()!==this.certo.join()||!this.certo.every(i=>this.tem(i)))return false;
    if(!this.resolvido()){SAGA.pistas.push('mestre');saveSaga();evento('mestre')}return true}};

/* ---------- os três enigmas, montados no mundo ----------
   bot: teclas em coordenadas locais {v,x,y,z,w,h} (chato=true: deitadas na mesa; senão, de pé, viradas para quem olha) */
const DC_PIANO=[0,2,4,5,7,9,11,12],DC_JANELAS=['olho','saida','batidas','gravador','interfone'],DC_ORDEM=[1,3,4,0,2];
const DC_ENIGMAS=[
  {id:'piano',z:0,x:-430,y:385,doc:'doc-tecla',rx:.92,alt:44,larg:430,prof:150,nome:'O PIANO DO TRIGAL',dica:'Sete notas tocam. Falta a oitava. Riscado na madeira: «um passo acima de onde começou».',
    bot:DC_PIANO.map((s,i)=>({v:s,x:-154+i*44,y:-60,z:-6,w:40,h:104,chato:true}))},
  {id:'interfone',z:1,x:0,y:1645,doc:'doc-portaria',rx:.22,alt:106,larg:240,prof:335,nome:'O INTERFONE DA PORTARIA',dica:'DISQUE A HORA DO TOQUE QUE NINGUÉM ATENDEU. Uma vizinha anotou.',
    bot:[1,2,3,4,5,6,7,8,9,'x',0].map(v=>{const i=v==='x'?9:v===0?10:v-1;return{v,x:(i%3-1)*48,y:-142+(i/3|0)*40,z:-21,w:44,h:38}})},
  {id:'janelas',z:2,x:-335,y:2905,doc:'doc-tomada',rx:.2,alt:110,larg:460,prof:250,nome:'A CASA DAS CINCO JANELAS',dica:'Acenda as janelas na ordem em que aconteceu.',
    bot:DC_JANELAS.map((v,i)=>({v:i,x:-164+i*82,y:-100,z:-26,w:66,h:78}))}];
const dcResolvido=e=>temPapel(e.doc);

/* ---------- peças 3D ---------- */
const dcFrente=(a,b,w,h,cor,z,e)=>chapa([[a-w/2,b-h/2,z],[a+w/2,b-h/2,z],[a+w/2,b+h/2,z],[a-w/2,b+h/2,z]],cor,e?{e}:{});
/* o objeto, em pé, de frente para -z: folha com volume e uns detalhes que o distinguem de longe */
function dcPecas(tipo){const f=DC_FORMA[tipo],w=f.w,h=f.h,z=-f.d/2-1,l=[];
  if(tipo==='chave'){for(let i=0;i<10;i++){const a=i/10*TAU;l.push(...poe([bloco(22,12,14,0,0,0,'#c9993f')],-52+Math.cos(a)*32,Math.sin(a)*32,0,1,0,0,a+Math.PI/2))}
    l.push(bloco(96,14,14,26,0,0,'#c9993f'),bloco(12,26,12,48,18,0,'#c9993f'),bloco(12,20,12,70,15,0,'#c9993f'),bloco(70,40,8,-20,52,0,'#e4d6b8'));return l}
  if(tipo==='relogio'){l.push(...poe([torno(14,90,90,f.d,0,0,0,'#7a5236'),torno(14,78,78,4,0,-f.d,0,'#e4d6b8')],0,0,f.d/2,1,0,Math.PI/2),dcFrente(0,-26,7,54,INK,z-8),dcFrente(-18,6,36,9,INK,z-8));return l}
  l.push(bloco(w,h,f.d,0,0,0,f.c));
  if(tipo==='fita')for(const q of[-44,44])l.push(...poe([torno(8,22,22,8,0,0,0,'#e4d6b8')],q,14,z,1,0,Math.PI/2));
  l.push(dcFrente(0,-h*.3,w*.74,h*.09,tipo==='recorte'||tipo==='foto'?DC_TINTA:'#8a7458',z));
  if(tipo==='foto')l.push(dcFrente(0,h*.08,w*.82,h*.5,'#4a3a30',z));else if(tipo!=='fita')for(let i=0;i<3;i++)l.push(dcFrente(-w*.05,i*h*.14,w*(.66-i*.09),h*.045,'#6b5a4c',z));
  if(tipo==='oficio'||tipo==='carta')l.push(...poe([torno(8,20,18,9,0,0,0,'#a5301f')],w*.2,h*.22,z,1,0,Math.PI/2));
  if(tipo==='caderno')for(let i=0;i<6;i++)l.push(bloco(20,7,14,-w/2,-h*.4+i*h*.16,0,'#8a8f94'));
  if(tipo==='bilhete')l.push(...poe([torno(8,16,14,10,0,0,0,'#a5301f')],w*.3,-h*.34,z,1,0,Math.PI/2));
  return l}
const DC_NO_CHAO={};
function dcNoChao(p){return DC_NO_CHAO[p.id]||(DC_NO_CHAO[p.id]=poe(dcPecas(p.tipo),p.x,-12,p.y,.27,(p.x%7)*.07,-1.12))}

/* os objetos dos enigmas, no mapa e de perto */
function dcObjeto(e){const l=[],ab=MP.foco&&MP.foco.e===e?MP.foco:null,feito=dcResolvido(e);
  if(e.id==='piano'){l.push(bloco(400,30,150,0,-28,-48,'#4a3324'),bloco(400,110,28,0,-55,42,'#5a3a28'),bloco(416,12,44,0,-112,42,'#7a5236'));for(const a of[-192,192])l.push(bloco(16,44,150,a,-22,-48,'#4a3324'));
    e.bot.forEach((b,i)=>{const ap=ab&&ab.ap===i&&ab.apt>0;l.push(bloco(b.w,12,b.h,b.x,-48+(ap?5:0),-60,ap?C.yellow:feito&&i===1?'#d9c3a0':BONE,ap?{e:1.1}:undefined))});
    for(const a of[0,1,3,4,5])l.push(bloco(24,10,56,-132+a*44,-68,-34,INK))}
  else if(e.id==='interfone'){l.push(bloco(176,212,34,0,-104,0,'#6b5a4a'),bloco(196,14,48,0,-210,0,'#8a7458'),dcFrente(0,-183,148,34,'#171019',-18,.35),torno(6,7,7,7,80,-196,-20,ab&&ab.ok?'#a3a04e':'#8a3a26',{e:1}));
    for(const b of e.bot){const ap=ab&&ab.ap===e.bot.indexOf(b)&&ab.apt>0;l.push(bloco(b.w,b.h,8,b.x,b.y,-19+(ap?4:0),ap?C.yellow:'#d9c9a4',ap?{e:1.1}:undefined))}}
  else{l.push(bloco(430,190,44,0,-95,0,'#54425e'),telhado(456,84,64,0,-190,0,'#6b3424'),bloco(440,10,52,0,-44,0,'#3a2c44'));
    e.bot.forEach(b=>{const on=feito||ab&&ab.seq.includes(b.v);l.push(bloco(b.w+10,b.h+10,8,b.x,b.y,-22,'#8a6a44'),dcFrente(b.x,b.y,b.w,b.h,on?'#f0c65a':'#2a211c',-27,on?1.05:.3))})}
  return poe(l,e.x,0,e.y)}

/* ---------- ligação com o mapa (js/mapa.js chama estas) ---------- */
const dcDocsAqui=()=>DC_DOCS.filter(p=>p.x!==null&&p.z<=MP.z&&!dcTem(p)&&Math.abs(p.y-MP.y)<900);
const dcEnigmasAqui=()=>DC_ENIGMAS.filter(e=>e.z<=MP.z&&Math.abs(e.y-MP.y)<900);
function dcLista(l){for(const p of dcDocsAqui())l.push(...dcNoChao(p));for(const e of dcEnigmasAqui())l.push(...dcObjeto(e))}
function dcLuzes(lz){const f=MP.foco;if(f)lz.push([f.e.x,-200,f.e.y-220,420,1.15])}
/* de perto, o que estiver entre a câmera e o objeto sai da frente */
const dcTampa=o=>{const f=MP.foco;return!!f&&o.z<f.e.y+40&&o.z>f.e.y-700&&Math.abs(o.x-f.e.x)<520};
function dcCam(base){const f=MP.foco;if(!f)return base;const e=f.e,t=Ez.io(clamp(f.t/.6,0,1)),dist=e.larg*640/800+e.prof*.3,
  alvo={x:e.x,y:-e.alt-Math.sin(e.rx)*dist,z:e.y-(e.id==='piano'?55:20)-Math.cos(e.rx)*dist,rx:e.rx,h:e.id==='piano'?.54:.52};
  const o={...base};for(const k in alvo)o[k]=lerp(base[k],alvo[k],t);return o}
/* retângulo na tela de uma tecla (com o tamanho mínimo do dedo no celular) */
function dcRet(e,b,k){const P3=b.chato?[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>tela([e.x+b.x+i*b.w/2,-54,e.y-60+j*b.h/2],k)):[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>tela([e.x+b.x+i*b.w/2,b.y+j*b.h/2,e.y+b.z-4],k));
  const xs=P3.map(p=>p.x),ys=P3.map(p=>p.y);let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);return{x:(x0+x1)/2,y:(y0+y1)/2,w:x1-x0,h:y1-y0}}
const DC_SAIR={x:W/2-90,y:570,w:180,h:52};
/* qual botão está sob o ponto: o mais próximo, com folga de dedo. 'sair' é o último */
function dcSob(x,y){const f=MP.foco,k=mpCam(),min=Math.max(46,MINF*44/12);let m=null,q=1e9;
  if(x>=DC_SAIR.x&&x<=DC_SAIR.x+DC_SAIR.w&&y>=DC_SAIR.y-6)return f.e.bot.length;
  f.e.bot.forEach((b,i)=>{const r=dcRet(f.e,b,k),w=Math.max(r.w,Math.min(min,r.w*1.3)),h=Math.max(r.h,Math.min(min,r.h*1.3));if(Math.abs(x-r.x)<=w/2+3&&Math.abs(y-r.y)<=h/2+3){const d=dist(x,y,r.x,r.y);if(d<q){q=d;m=i}}});return m}

const dcToca=(s,d=.55,v=.12)=>{A.tone(392*Math.pow(2,s/12),d,'triangle',v);A.tone(784*Math.pow(2,s/12),d*.6,'sine',v*.35)};
function dcAbrirEnigma(e){MP.foco={e,t:0,seq:[],n:'',ap:-1,apt:0,sel:0,msg:'',fim:0,ok:false,fila:e.id==='piano'?[...DC_MELODIA]:[],ft:.7,tec:0,seta:0};A.pick();MP.vx=MP.vy=0}
const DC_MELODIA=[0,4,7,12,9,7,4];
function dcAperta(i){const f=MP.foco,e=f.e;if(i===e.bot.length){MP.foco=null;MP.solto=true;return}if(f.fim||f.t<.45)return;const b=e.bot[i];f.ap=i;f.apt=.22;f.msg='';
  if(e.id==='piano'){f.fila=[];dcToca(b.v);if(b.v===2){f.ok=true;f.fim=1.3}else{f.msg='Não é essa. Escute de novo.';f.fila=[...DC_MELODIA];f.ft=.9}}
  else if(e.id==='interfone'){if(b.v==='x')f.n='';else{if(f.n.length>=4)f.n='';f.n+=b.v;A.tone(520+b.v*46,.12,'sine',.07);A.tone(1180,.1,'sine',.03)}
    if(f.n.length===4){if(f.n==='2147'){f.ok=true;f.fim=1.6;f.msg='Desta vez, alguém atendeu.';A.tone(196,.5,'square',.05);A.tone(196,.5,'square',.05,A.ctx&&A.ctx.currentTime+.6)}else{f.msg='Chama, chama. Ninguém.';f.apaga=1.1;A.tone(170,.5,'sine',.08)}}}
  else{if(f.seq.includes(b.v))return;if(DC_ORDEM[f.seq.length]!==b.v){f.seq=[];f.msg='Apagaram todas. Comece de novo.';A.tone(150,.3,'sine',.08,0,.7);return}f.seq.push(b.v);dcToca([0,4,7,9,12][f.seq.length-1],.5);if(f.seq.length===5){f.ok=true;f.fim=1.5}}}

function dcAchar(id){MP.ver={id,t:0};MP.foco=null;acharPapel(id);MP.vx=MP.vy=0;A.pick();A.nz(.16,.07,2600)}
/* devolve true quando o mapa deve ficar parado (lendo um papel ou num enigma) */
function dcUpdate(dt){
  if(MP.ver){MP.ver.t+=dt;if(In.skip||MP.ver.t>.6&&(In.click||In.key)){MP.ver=null;MP.solto=true}return true}
  const f=MP.foco;
  if(f){f.t+=dt;f.apt-=dt;const n=f.e.bot.length+1;
    if(f.apaga&&(f.apaga-=dt)<=0){f.apaga=0;f.n=''}
    if(f.fila.length&&(f.ft-=dt)<=0){f.ft=.34;const s=f.fila.shift();dcToca(s,.5,.1);f.ap=DC_PIANO.indexOf(s);f.apt=.2}
    if(f.fim){f.fim-=dt;if(f.fim<=0){const d=f.e.doc;A.perfect();dcAchar(d)}return true}
    if(In.skip){MP.foco=null;return true}
    const s=SETA.x||-SETA.y;if(s&&s!==f.seta){f.sel=(f.sel+s+n)%n;f.tec=1;A.tick()}f.seta=s;
    if(In.num&&f.e.id==='interfone')dcAperta(f.e.bot.findIndex(b=>b.v===In.num));
    else if(In.num&&In.num<n)dcAperta(In.num-1);
    else if(In.key)dcAperta(f.sel);
    else if(In.click){f.tec=0;const i=dcSob(In.mx,In.my);if(i!==null)dcAperta(i)}
    return true}
  /* andando: o que está ao alcance */
  let perto=null,m=1e9;for(const p of dcDocsAqui()){const d=dist(p.x,p.y,MP.x,MP.y);if(d<100&&d<m){m=d;perto={p,x:p.x,y:-14,z:p.y}}}
  for(const e of dcEnigmasAqui()){if(dcResolvido(e))continue;const d=dist(e.x,e.y-60,MP.x,MP.y);if(d<170&&d<m){m=d;perto={e,x:e.x,y:-e.alt,z:e.y}}}
  MP.perto=perto;
  if(perto){const s=tela([perto.x,perto.y,perto.z],mpCam()),r=Math.max(perto.e?110:52,MINF*2.2);
    if(In.key||In.click&&dist(In.mx,In.my,s.x,s.y)<r){if(perto.p)dcAchar(perto.p.id);else dcAbrirEnigma(perto.e);MP.perto=null;return true}}
  return false}

/* ---------- desenho ---------- */
/* brilho discreto sobre o que se pode pegar (entra na ordem de fundo do mapa) */
function dcMarcas(it,k){const t=G.t;for(const p of dcDocsAqui())it.push([p.y-1,()=>{const s=tela([p.x,-16,p.y],k),b=Math.max(0,Math.sin(t*2.2+p.x));dGlow(s.x,s.y,30*s.k+4,PAPER,.12+.2*b);if(b>.9){ctx.fillStyle=BONE;ctx.globalAlpha=(b-.9)*8;ctx.fillRect(s.x+9,s.y-13,2,10);ctx.fillRect(s.x+5,s.y-9,10,2);ctx.globalAlpha=1}}]);
  for(const e of dcEnigmasAqui())it.push([e.y+80,()=>{if(dcResolvido(e))return;const s=tela([e.x,-e.alt,e.y],k);dGlow(s.x,s.y,70*s.k,C.cyan,.14+.08*Math.sin(t*2))}])}
function dcDica(k){const q=MP.perto;if(!q)return;const s=tela([q.x,q.y-(q.e?140:52),q.z],k);TG((TOUCH?'toque':'clique')+(q.p?' para pegar':' para olhar'),clamp(s.x,90,W-90),clamp(s.y,70,H-160),17,BONE,'center')}

/* o que aparece sobre a maquete, de perto: números, figuras das janelas, dica e VOLTAR */
function dcFigura(v,x,y,s,cor){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=ctx.fillStyle=cor;ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';const li=p=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke()},o=(a,b,r)=>{ctx.beginPath();ctx.arc(a,b,r,0,TAU);ctx.stroke()};
  if(v==='olho'){ctx.beginPath();ctx.moveTo(-20,0);ctx.quadraticCurveTo(0,-18,20,0);ctx.quadraticCurveTo(0,18,-20,0);ctx.stroke();o(0,0,6)}
  else if(v==='saida'){li([[-18,-20],[-18,20],[0,20],[0,-20],[-18,-20]]);o(11,-10,5);li([[11,-5],[11,8],[6,20]]);li([[11,8],[18,20]]);li([[3,2],[20,2]])}
  else if(v==='batidas'){li([[-16,-18],[-16,20]]);for(let i=0;i<3;i++){const b=-12+i*12;li([[-8,b],[2,b]]);o(9,b,2)}}
  else if(v==='gravador'){li([[-21,-14],[21,-14],[21,16],[-21,16],[-21,-14]]);o(-9,0,7);o(9,0,7);o(-9,0,1);o(9,0,1)}
  else{li([[-13,-20],[13,-20],[13,20],[-13,20],[-13,-20]]);for(let i=0;i<3;i++)li([[-6,-12+i*6],[6,-12+i*6]]);o(0,11,4)}
  ctx.restore()}
function dcFocoDesenha(){const f=MP.foco,e=f.e,k=mpCam(),g=ctx.createLinearGradient(0,0,0,150);g.addColorStop(0,'rgba(15,12,11,.94)');g.addColorStop(1,'rgba(15,12,11,0)');ctx.fillStyle=g;faixa(-VY,150+VY);
  const a=clamp((f.t-.35)*3,0,1);if(!a)return;TG(e.nome,W/2,38,26,C.yellow,'center');const ln=wrapChars(parseAcc(f.msg||e.dica),820,18);drawRuns(ln,W/2,76,23,18,999,BONE,C.yellow,'center',a);
  const hv=f.tec?f.sel:dcSob(In.mx,In.my);
  e.bot.forEach((b,i)=>{const r=dcRet(e,b,k);if(e.id==='interfone')T(b.v==='x'?'⌫':String(b.v),r.x,r.y+1,Math.min(26,r.h*.55),INK,'center',a,900,FT);
    else if(e.id==='janelas'){const on=f.seq.includes(b.v)||dcResolvido(e);dcFigura(DC_JANELAS[b.v],r.x,r.y,Math.min(1.5,r.w/62),on?INK:'#d9c3a0')}
    else T(String(i+1),r.x,r.y+r.h*.34,13,INK,'center',.6*a,700);
    if(hv===i){ctx.strokeStyle=C.cyan;ctx.lineWidth=3;ctx.strokeRect(r.x-r.w/2-3,r.y-r.h/2-3,r.w+6,r.h+6)}});
  if(e.id==='interfone'){const r=tela([e.x,-183,e.y-19],k);TG((f.n+'----').slice(0,4).replace(/(..)(..)/,'$1:$2'),r.x,r.y,30,f.ok?C.lime:C.yellow,'center')}
  const s=DC_SAIR,sh=hv===e.bot.length;paper(s.x,s.y,s.w,s.h,sh?BONE:PAPER,sh?C.orange:INK,5,7);T('VOLTAR',s.x+s.w/2,s.y+s.h/2+1,20,INK,'center',a,900,FT)}

/* o papel na mão: chega perto, gira uma volta, e o que diz aparece embaixo */
function dcVerDesenha(){const v=MP.ver,p=papel(v.id),f=DC_FORMA[p.tipo],t=v.t,e=CFG.red?1:Ez.out(clamp(t/.7,0,1));ctx.fillStyle='rgba(12,10,10,.93)';cheia();dGlow(W/2,215,300,C.orange,.16);
  const k=olho({x:0,y:0,z:-640,h:215/H,far:9000,fc:'#151213'}),ry=(1-e)*TAU+(CFG.red?0:Math.sin(t*.8)*.22+(In.mx-W/2)/W*.5),rx=CFG.red?0:Math.sin(t*.6)*.06+(In.my-H/2)/H*-.3,esc=Math.min(1.5,260/f.h,340/f.w)*(.25+.75*e);
  entalha(ctx,[],poe(dcPecas(p.tipo),0,0,0,esc,ry,rx),k,[[-260,-380,-520,760,1.1],[320,120,-420,500,.45]],.22);
  if(Math.cos(ry)>.25&&p.tipo!=='chave'){const z=-f.d/2-1.5,pt=(a,b)=>tela(poe([{v:[[a,b,z]],m:[0,0,0],c:[],n:[]}],0,0,0,esc,ry,rx)[0].v[0],k),o=pt(0,0),u=pt(20,0),w=pt(0,20);ctx.save();ctx.transform((u.x-o.x)/20,(u.y-o.y)/20,(w.x-o.x)/20,(w.y-o.y)/20,o.x,o.y);
    if(p.tipo==='relogio'){ctx.beginPath();ctx.arc(0,0,82,0,TAU);ctx.clip()}p.des(ctx,0,0,f.w,clamp((t-.45)*3,0,1));ctx.restore()}
  /* o número na plaquinha da chave */
  if(p.tipo==='chave'&&Math.cos(ry)>.25){const pt=(a,b)=>tela(poe([{v:[[a,b,-5]],m:[0,0,0],c:[],n:[]}],0,0,0,esc,ry,rx)[0].v[0],k);ctx.save();ctx.strokeStyle=DC_VERM;ctx.lineWidth=5*esc;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();[[-13,39],[-23,49],[-25,62],[-19,67],[-13,61],[-16,54],[-24,57]].forEach(([a,b],i)=>{const q=pt(a,b);i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y)});ctx.stroke();ctx.restore()}
  const a=clamp((t-.35)*3,0,1);if(!a)return;TG(p.n,W/2,378,27,C.yellow,'center');const ln=wrapChars(parseAcc(p.t),780,19),lh=Math.max(25,MINF*1.12),y=Math.min(420,590-ln.length*lh);drawRuns(ln,W/2,y,lh,19,(t-.35)*90,BONE,C.yellow,'center',a);
  if(t>.8)T((TOUCH?'toque':'clique')+' para guardar  ·  fica no diário (ESC)',W/2,H-18,13,PAPER,'center',.65)}
