'use strict';
/* GLITCH — os vídeos caseiros guardados no computador: fitas animadas em código, 320x240, com cara de VHS.
   Contam pedaços da noite de 14/11/1998. Nunca mostram o crime nem dizem quem é a visita: só o que faltou */
const FITA_W=320,FITA_H=240,FITA_TOM=[392,494,587,784,659,587,494]; // as sete notas; a oitava não vem
const fitaDocs=()=>SAGA.papeis.filter(i=>!/^(fita|mesa)-/.test(i)).length;
const fitaFinais=()=>['luz','selo','vazio'].filter(e=>SAGA.finais.includes(e)||loadEnds().includes(e));

/* ---------- peças de cena (x é o contexto da fita) ---------- */
const fr=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const fp=(x,c,...p)=>{x.fillStyle=c;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()};
const fc=(x,c,a,b,r,ry=r)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,ry,0,0,TAU);x.fill()};
const fluz=(x,a,b,r,c,al=1)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,hexA(c,.55*al));g.addColorStop(1,hexA(c,0));x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)};
function fitaQuarto(x,t,{luz=1,parede='#6a5a52',papel='#76655a',chao='#4a3226'}={}){
  fr(x,parede,-160,-20,640,190);for(let i=-150;i<480;i+=26)fr(x,papel,i,-20,9,190);
  fp(x,chao,-160,168,480,168,480,260,-160,260);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let i=-7;i<=16;i++){x.beginPath();x.moveTo(i*30+40,168);x.lineTo(i*62-70,260);x.stroke()}
  if(luz<1){x.fillStyle=`rgba(6,5,10,${1-luz})`;x.fillRect(-160,-20,640,280)}}
function fitaJanela(x,t,a,b,w=62,h=70){fr(x,'#2b2028',a-5,b-5,w+10,h+10);fr(x,'#1b2742',a,b,w,h);x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.strokeStyle='rgba(170,200,230,.55)';x.lineWidth=1;
  for(let i=0;i<26;i++){const px=a+((i*37+t*14)%(w+20))-10,py=b+((i*53+t*190)%(h+30))-20;x.beginPath();x.moveTo(px,py);x.lineTo(px-3,py+11);x.stroke()}x.restore();fr(x,'#2b2028',a+w/2-2,b,4,h);fr(x,'#2b2028',a,b+h/2-2,w,4)}
function fitaPiano(x,px,py,tecla=-1){ // px,py: canto de cima
  fr(x,'#1d1312',px,py,124,86);fr(x,'#35211c',px+4,py+4,116,34);fr(x,'#c9a85a',px+52,py+16,20,3);fr(x,'#120c0b',px-6,py+44,136,9);
  for(let i=0;i<14;i++){fr(x,i===tecla?'#e8b44a':'#e9e0c8',px-3+i*9.4,py+53+(i===tecla?2:0),8.4,10)}for(let i=0;i<13;i++)if(i%7!==2&&i%7!==6)fr(x,'#161010',px+3+i*9.4,py+53,5,6);
  fr(x,'#1d1312',px,py+63,9,30);fr(x,'#1d1312',px+115,py+63,9,30);fr(x,'#d9d0b4',px+38,py-13,30,13);for(let i=0;i<4;i++)fr(x,'#6a5a52',px+42,py-11+i*3,22,1);
  fr(x,'#8a6a3a',px+98,py-20,4,20);fp(x,'#c8913c',px+86,py-19,px+114,py-19,px+108,py-34,px+92,py-34);fluz(x,px+100,py-14,70,'#f0b84a')}
function fitaGravador(x,a,b,t,girando=true){fr(x,'#2a2726',a,b,58,34);fr(x,'#8d877a',a+3,b+3,52,19);for(const q of[15,41]){fc(x,'#1a1716',a+q,b+12,9);for(let k=0;k<3;k++){const g=(girando?t*4:0)+k*TAU/3;fr(x,'#b9b2a2',a+q+Math.cos(g)*5-1,b+12+Math.sin(g)*5-1,3,3)}}
  fr(x,'#5a1c16',a+6,b+25,8,5);fr(x,girando&&(t*2|0)%2?'#ff5a3c':'#5a1c16',a+47,b+26,5,4)}
function fitaBanco(x,a,b){fr(x,'#4a2c20',a-22,b,44,9);fr(x,'#6b4230',a-22,b-2,44,4);for(const q of[-19,14])fr(x,'#3a2219',a+q,b+9,5,30)}
/* Lina de costas: cabelo preso e vestido. Nunca o rosto */
function fitaLina(x,a,b,t,canta){const s=canta?Math.sin(t*2.2)*1.6:0;fp(x,'#7a2f34',a-22,b+44,a+22,b+44,a+15,b+2,a-15,b+2);fp(x,'#8b3a3c',a-15,b+2,a+15,b+2,a+10,b-14,a-10,b-14);
  fr(x,'#c99a7c',a-4+s,b-20,8,8);fc(x,'#2a1a15',a+s,b-28,12,13);fc(x,'#2a1a15',a+7+s,b-37,7,6);
  for(const q of[-1,1]){x.strokeStyle='#8b3a3c';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(a+q*12,b-6);x.lineTo(a+q*24,b+12);x.lineTo(a+q*15,b+2+(canta?Math.sin(t*7+q*2)*2:0));x.stroke()}}
function fitaPorta(x,a,b,w,h,abre=0,num='6'){fr(x,'#2c1d18',a-5,b-5,w+10,h+5);if(abre>0){fr(x,'#e8c777',a,b,w,h);fluz(x,a+w/2,b+h/2,90,'#f0c65a',abre)}
  const l=w*(1-abre*.72);fr(x,'#6e4430',a,b,l,h);for(const q of[10,h*.52]){x.strokeStyle='#4c2d20';x.lineWidth=2;x.strokeRect(a+l*.14,b+q,l*.72,h*.34)}fc(x,'#d9a84a',a+l*.84,b+h*.53,3);
  if(abre<.3){x.fillStyle='#e8d5a0';x.font='bold 13px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(num,a+l/2,b+h*.46)}}
function fitaTexto(x,s,a,b,tam,c,al='center'){x.fillStyle=c;x.font=`bold ${tam}px "Courier New",monospace`;x.textAlign=al;x.textBaseline='middle';x.fillText(s,a,b)}

/* ---------- as seis fitas ---------- */
const canto=(de,passo)=>FITA_TOM.map((f,i)=>[de+i*passo,'nota',i]);
const FITAS=[
  {id:'ensaio',nome:'ENSAIO',data:'14/11/1998',hora:'20:55:00',dur:26,dica:'',abre:()=>true,
   t:'Lina ensaia a canção ao piano, de costas para a câmera. Canta sete notas e para. A voz de Ivo pergunta pela última. "A última é a mais difícil. Fica para depois."',
   leg:[[1,4,'IVO: Tá gravando.'],[4.4,7,'LINA: Então para de falar.'],[8,16,'(ela canta: la, la, la...)'],[17,20,'IVO: E a última?'],[20.5,25,'LINA: A última é a mais difícil. Fica para depois.']],
   som:[...canto(8,1.1)],
   pinta(x,t){fitaQuarto(x,t);fitaJanela(x,t,22,34);fitaPiano(x,134,96,t>8&&t<16?[2,4,6,9,8,6,4][Math.min(6,(t-8)/1.1|0)]:-1);fitaGravador(x,46,150,t,true);fr(x,'#4a3226',40,184,70,6);fitaBanco(x,196,190);fitaLina(x,196,156,t,t>8&&t<16)}},
  {id:'javolto',nome:'JÁ VOLTO',data:'14/11/1998',hora:'21:10:00',dur:22,dica:'',abre:()=>true,
   t:'Às 21:10 alguém tira o casaco do gancho e abre a porta do apartamento 6. "Já volto." A voz de Lina responde: "Vai. Eu começo sem você." A porta fecha. A câmera fica filmando a porta.',
   leg:[[2,4.5,'LINA: Aonde você vai?'],[5,8,'IVO: Buscar uma coisa. Já volto.'],[9,12.5,'LINA: Vai. Eu começo sem você.'],[16,21,'(a câmera ficou ligada em cima da mesa)']],
   som:[[3.6,'passo'],[8.4,'porta'],[13,'fecha'],[14.4,'passo'],[15,'passo'],[18,'nota',0]],
   pinta(x,t){fitaQuarto(x,t,{parede:'#5c5448',papel:'#665d50'});const ab=clamp((t-8.4)*1.2,0,1)*(1-clamp((t-12.6)*3,0,1));fitaPorta(x,174,44,70,126,ab);
     fr(x,'#3a241c',70,48,4,122);fr(x,'#3a241c',56,54,32,4);fc(x,'#4a3a2e',86,62,8,5);if(t<6){fp(x,'#2f3b4c',62,60,84,60,92,128,52,128);fp(x,'#26303e',62,60,52,100,58,128,66,72)}
     else if(t<12.8){const k=clamp((t-6)/3.4,0,1),cx=lerp(72,206,k),cy=lerp(60,70,k)+Math.abs(Math.sin(t*6))*3;fc(x,'#1c1412',cx,cy-4,11,12);fp(x,'#2f3b4c',cx-14,cy+8,cx+14,cy+8,cx+22,cy+86,cx-22,cy+86);fr(x,'#1a1718',cx-14,cy+86,9,18);fr(x,'#1a1718',cx+5,cy+86,9,18)}
     fr(x,'#5a3c2a',-20,206,150,50);fc(x,'#d9d0b4',52,204,12,5);fr(x,'#d9d0b4',40,190,24,15);x.strokeStyle='#d9d0b4';x.lineWidth=2;x.beginPath();x.arc(66,197,6,-1.3,1.3);x.stroke()}},
  {id:'portaria',nome:'PORTARIA',data:'14/11/1998',hora:'21:47:00',dur:24,dica:'Guarde 3 documentos no mapa, ou veja um final.',abre:()=>fitaDocs()>=3||fitaFinais().length>=1,
   t:'21:47. O interfone da portaria toca seis vezes. O porteiro, Brás Monte, olha para o aparelho, aumenta o rádio e continua o café. "Depois eu vejo." O interfone para.',
   leg:[[1,3.5,'(rádio: futebol, muito baixo)'],[4,7,'(o interfone toca)'],[9,12,'BRÁS: Agora não.'],[14,17.5,'BRÁS: Essa hora... depois eu vejo.'],[19.5,23,'(o interfone para)']],
   som:[[4,'fone'],[5.8,'fone'],[7.6,'fone'],[12.4,'fone'],[14.2,'fone'],[18,'fone']],
   pinta(x,t){fitaQuarto(x,t,{parede:'#47584e',papel:'#506257',chao:'#3a302a',luz:.95});const toca=[4,5.8,7.6,12.4,14.2,18].some(q=>t>q&&t<q+1);
     fr(x,'#d9d0b4',34,30,64,44);for(let i=0;i<12;i++)fr(x,'#3a2a22',40+(i%4)*15,38+(i/4|0)*11,9,6);fc(x,'#e9e0c8',270,46,21);fc(x,'#e9e0c8',270,46,21);x.strokeStyle='#201815';x.lineWidth=2;x.beginPath();x.moveTo(270,46);x.lineTo(283,47);x.moveTo(270,46);x.lineTo(262,35);x.stroke();
     const s=toca?Math.sin(t*60)*1.5:0;fr(x,'#b8ab8a',144+s,56,40,70);fr(x,'#1c1716',150+s,62,11,56);fc(x,'#1c1716',156+s,66,8);fc(x,'#1c1716',156+s,114,8);fc(x,toca&&(t*6|0)%2?'#ff6a45':'#5a2018',174+s,70,5);for(let i=0;i<4;i++)fr(x,'#5a5044',168+s,84+i*8,11,3);
     fr(x,'#5a3c2a',-20,168,360,90);fr(x,'#6e4a34',-20,164,360,9);fr(x,'#8a5a34',222,142,62,24);fc(x,'#2a1c16',238,154,8);for(let i=0;i<5;i++)fr(x,'#c9a85a',252+i*6,148,2,12);
     const gole=t>14.5&&t<19?Math.sin((t-14.5)/4.5*Math.PI):0,cx=96+gole*14,cy=152-gole*44;fr(x,'#e9e0c8',cx,cy,22,18);x.strokeStyle='#e9e0c8';x.lineWidth=3;x.beginPath();x.arc(cx+23,cy+9,6,-1.3,1.3);x.stroke();
     fp(x,'#2f4058',-20,260,40,200,cx-6,cy+10,cx+2,cy+22,56,234,60,260);fc(x,'#b98a6c',cx+3,cy+13,9,7)}},
  {id:'olho',nome:'OLHO MÁGICO',data:'14/11/1998',hora:'21:52:00',dur:28,dica:'Veja um final da história.',abre:()=>fitaFinais().length>=1,
   t:'21:52. Dona Ozana encosta a câmera no olho mágico. O corredor está vazio. Uma sombra atravessa o chão até a porta do 6. Às 21:54, três batidas. Ela baixa a câmera: "Não é da minha conta."',
   leg:[[1,4,'OZANA: Passos na escada.'],[5,8.5,'OZANA: Tarde para visita.'],[14,16.5,'(três batidas)'],[18,21,'(uma porta se abre)'],[22.5,27,'OZANA: Não é da minha conta.']],
   som:[[1,'passo'],[2,'passo'],[3,'passo'],[4,'passo'],[14,'bate'],[14.7,'bate'],[15.4,'bate'],[18,'porta']],
   pinta(x,t){fr(x,'#050404',-20,-20,360,280);
     if(t<21.5){x.save();x.beginPath();x.arc(160,120,104,0,TAU);x.clip();const fraca=t>10&&t<12?(Math.sin(t*40)>0?.35:.8):1;
       fr(x,'#6f6a4e',40,0,240,240);fp(x,'#59543e',40,0,118,62,118,162,40,240);fp(x,'#59543e',280,0,202,62,202,162,280,240);fp(x,'#453128',40,240,118,162,202,162,280,240);for(let i=0;i<6;i++)fr(x,'rgba(0,0,0,.22)',40,170+i*i*3,240,2);
       const ab=clamp((t-18)*.7,0,.55);fitaPorta(x,136,82,48,80,ab);fc(x,'#ffe2a0',160,40,8,5);fluz(x,160,44,110,'#ffd47a',fraca);if(fraca<1){x.fillStyle=`rgba(0,0,0,${1-fraca})`;x.fillRect(40,0,240,240)}
       if(t>6&&t<19){const k=clamp((t-6)/7,0,1),sx=lerp(300,166,k),sy=lerp(236,166,k);x.save();x.globalAlpha=.62*(1-clamp((t-17.5)/1.5,0,1));fp(x,'#0a0605',sx-30,sy+44,sx+24,sy+46,sx+4,sy,sx-8,sy);fc(x,'#0a0605',sx-2,sy-2,10,5);x.restore()}
       x.restore();x.strokeStyle='#b8862e';x.lineWidth=7;x.beginPath();x.arc(160,120,107,0,TAU);x.stroke();const g=x.createRadialGradient(160,120,60,160,120,106);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.85)');x.fillStyle=g;x.beginPath();x.arc(160,120,104,0,TAU);x.fill()}
     else{const k=clamp((t-21.5)*2,0,1);x.save();x.translate(0,(1-k)*-60);fitaQuarto(x,t,{luz:.45});fr(x,'#4a3226',-20,60,360,200);for(let i=0;i<9;i++)fr(x,'#3a261c',-20,66+i*24,360,2);for(const q of[108,184]){fc(x,'#8a4a5a',q,184,24,42);fc(x,'#a86070',q,166,19,20);fc(x,'#6a3444',q,206,15,17)}x.restore()}}},
  {id:'tomada7',nome:'TOMADA 7',data:'14/11/1998',hora:'21:32:00',dur:34,dica:'Veja dois finais diferentes.',abre:()=>fitaFinais().length>=2,
   t:'Tomada 7. O gravador começa às 21:32. Lina canta. Na sétima nota batem três vezes à porta. "Ué, já? Um minuto." Ela se levanta e sai do quadro. O banco fica vazio. A fita do gravador continua girando.',
   leg:[[1,4,'LINA: Tomada sete. Vinte e um e trinta e dois.'],[5,15,'(ela canta)'],[18,20,'(o interfone, longe, lá embaixo)'],[22.5,24.5,'(três batidas)'],[25,28,'LINA: Ué, já? Um minuto.'],[30,33,'(a oitava nota não vem)']],
   som:[...canto(5,1.4),[18,'fone'],[22.6,'bate'],[23.3,'bate'],[24,'bate'],[27,'range'],[27.8,'passo'],[28.6,'passo']],
   hora2:t=>t<16.5?'21:32:'+String(t|0).padStart(2,'0'):t<21?'21:47:'+String(t-16.5|0).padStart(2,'0'):'21:54:'+String(Math.max(0,t-22|0)).padStart(2,'0'),
   pinta(x,t){fitaQuarto(x,t);fitaJanela(x,t,246,30);fitaPiano(x,96,94,t>5&&t<14.8?[2,4,6,9,8,6,4][Math.min(6,(t-5)/1.4|0)]:-1);
     fr(x,'#e9e0c8',24,62,58,36);fitaTexto(x,'TOMADA',53,73,11,'#201815');fitaTexto(x,'7',53,88,17,'#8a2a1c');
     fitaGravador(x,30,156,t,true);fr(x,'#4a3226',24,190,72,6);fitaBanco(x,158,190);
     if(t<26.5)fitaLina(x,158,156,t,t>5&&t<15);else if(t<29){const k=(t-26.5)/2.5;x.save();x.globalAlpha=1-k*.6;fitaLina(x,158+k*190,150-Math.min(1,k*3)*24,t,false);x.restore()}}},
  {id:'vinteduas',nome:'22:40',data:'14/11/1998',hora:'22:40:00',dur:30,dica:'Termine o GLITCH 2.',abre:()=>SAGA.g2,
   t:'22:40. A câmera sobe a escada na mão de Ivo. A porta do 6 está aberta. Uma tecla do piano soa sem parar. O banco está vazio e o gravador ainda gira. "Lina? Voltei." A fita acaba.',
   leg:[[2,5,'IVO: Voltei. Demorei, eu sei.'],[8,11,'(uma tecla do piano, sem parar)'],[13,15.5,'IVO: Lina?'],[20,23,'IVO: A porta estava aberta...'],[25,29,'IVO: Lina?']],
   som:[[1,'passo'],[2.1,'passo'],[3.2,'passo'],[4.3,'passo'],[5.4,'passo'],...Array.from({length:30},(_,i)=>[7+i*.75,'tecla'])],
   pinta(x,t){if(t<9){fr(x,'#171311',-20,-20,360,280);const av=clamp(t/9,0,1);x.save();x.translate(160,120+Math.abs(Math.sin(t*3.4))*7);x.scale(1+av*.9,1+av*.9);x.translate(-160,-120);
       fr(x,'#3c3a30',60,0,200,170);for(let i=0;i<7;i++){const y=166+i*13,w=90+i*20;fr(x,i%2?'#4a3428':'#59402f',160-w,y,w*2,13)}fitaPorta(x,132,60,56,104,.25+clamp((t-6)/3,0,.55));x.restore()}
     else{const pan=clamp((t-10)/10,0,1);x.save();x.translate(70-pan*120,0);fitaQuarto(x,t,{luz:.9});fitaPorta(x,-44,46,64,122,1);fitaJanela(x,t,262,30);fitaPiano(x,116,94,(t*1.33%1)<.6?7:-1);fitaGravador(x,286,150,t,true);fr(x,'#4a3226',280,184,74,6);fitaBanco(x,178,190);x.restore();
       if(t>28.6){x.fillStyle='#000';x.fillRect(-20,-20,360,280)}}}}
];
/* cada fita assistida até o fim vira um papel no diário */
for(const f of FITAS)PAPEIS.push({id:'fita-'+f.id,jogo:1,n:'FITA: '+f.nome,tipo:'fita',t:f.t});

/* ---------- quadro: cena, mão que treme e os defeitos da fita ---------- */
function fitaHora(f,t){if(f.hora2)return f.hora2(t);const[h,m]=f.hora.split(':');return h+':'+m+':'+String(t|0).padStart(2,'0')}
function fitaQuadro(x,f,t){
  x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';fr(x,'#000',0,0,FITA_W,FITA_H);
  const calma=CFG.red?.35:1,sx=(Math.sin(t*2.3)*2.4+Math.sin(t*5.7)*1.1)*calma,sy=(Math.cos(t*1.9)*1.8+Math.sin(t*7.3)*.7)*calma;
  x.save();x.translate(160,120);x.rotate(Math.sin(t*.9)*.008*calma);x.scale(1.07+Math.sin(t*.35)*.02,1.07+Math.sin(t*.35)*.02);x.translate(-160+sx,-120+sy);f.pinta(x,t);x.restore();
  const r=mb((t*20|0)+7);x.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<70;i++)x.fillRect(r()*320,r()*240,1+r()*2,1);
  for(let y=0;y<240;y+=3)fr(x,'rgba(0,0,0,.2)',0,y,320,1);
  const by=(t*38)%300-30;if(by>0&&by<232){const c=x.canvas;x.drawImage(c,0,by*c.height/240,c.width,8*c.height/240,CFG.red?3:9,by,320,8);x.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<24;i++)x.fillRect(r()*320,by+r()*8,6+r()*22,1)}
  fr(x,'rgba(200,220,255,.12)',0,232,320,8);for(let i=0;i<30;i++)fr(x,'rgba(255,255,255,.45)',r()*320,233+r()*7,3+r()*14,1);
  const g=x.createRadialGradient(160,120,90,160,120,200);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(0,0,320,240);
  const txt=(s,a,b,al)=>{fitaTexto(x,s,a+1,b+1,14,'#000',al);fitaTexto(x,s,a,b,14,'#f2eed0',al)};
  txt(f.data+'  '+fitaHora(f,t),10,219,'left');txt('SP',310,16,'right');txt('► REPR',10,16,'left');
  x.restore()}

/* ---------- som da fita: sintetizado, respeita volume e mudo (tudo passa por A.sfx) ---------- */
function fitaToca(c){const[,tipo,n]=c;if(!A.ctx)return;const t=A.ctx.currentTime;
  if(tipo==='nota'){A.tone(FITA_TOM[n],.9,'triangle',.11);A.tone(FITA_TOM[n]*2,.4,'sine',.035);A.tone(FITA_TOM[n]*1.004,.8,'sine',.05,t+.05)}
  else if(tipo==='tecla'){A.tone(392,.7,'triangle',.1);A.tone(785,.3,'sine',.03)}
  else if(tipo==='bate'){A.tone(95,.16,'sine',.4,0,.5);A.nz(.07,.18,0,0,0,900)}
  else if(tipo==='fone')for(let i=0;i<10;i++)A.tone(i%2?1180:940,.045,'square',.035,t+i*.07);
  else if(tipo==='porta'){A.tone(190,.55,'sawtooth',.025,0,1.7);A.nz(.12,.08,0,t+.55,0,700)}
  else if(tipo==='fecha'){A.tone(70,.3,'sine',.3,0,.6);A.nz(.15,.14,0,0,0,600)}
  else if(tipo==='range')A.tone(330,.5,'sawtooth',.02,0,.6);
  else if(tipo==='passo')A.nz(.09,.11,0,0,0,420)}
/* um sopro na voz de quem fala, a cada legenda nova */
function fitaFala(s){if(!A.ctx||s[0]==='(')return;const alto=/^(LINA|OZANA)/.test(s),t=A.ctx.currentTime;for(let i=0;i<5;i++)A.tone((alto?300:150)*(1+Math.sin(i*2.7)*.12),.07,'triangle',.03,t+i*.09)}
