'use strict';
/* GLITCH — relíquias: o que cada guardião guardava. Objetos 3D para virar na mão; ao virar, um plano curto mostra o que ele fazia (js/cenas3d.js) */
const RELIQ=[
  {n:'A CHAVE DO PORTÃO',c:C.orange,a:'Bragamonte a usava no pescoço, por dentro da armadura, *onde ninguém pudesse ver*.',ins:[],plano:['pChave',6.2],b:'Ele podia ter aberto naquela noite, ou em qualquer outra. *Ele sempre soube disso.*',py:-14,pz:15,fs:21},
  {n:'A LANTERNA VIGIADA',c:C.cyan,a:'Ozminda olhou para ela por trezentos anos. Nunca pôde ler *o que estava escrito atrás*.',ins:['AVELIM','6 ANOS','DEIXAR ACESA'],plano:['pVela',5.6],b:'O rei não contou a ela *o que vigiava*.',py:0,pz:73,fs:17},
  {n:'A CAIXA DO REI',c:'#a984a6',a:'Uma caixa de música, *escondida sob o manto*.',ins:['PAREI AQUI.','CANTE O RESTO.'],plano:['pCaixa',5.6],b:'A letra é de Ermengar. Ele sabia como acabar com a Teima. *Só não conseguia fazer isso sozinho.*',py:44,pz:91,fs:23}];
const REL3=[()=>{const o='#b8863a',l=[];for(let i=0;i<10;i++){const a=i/10*TAU;l.push(...poe([bloco(46,18,20,0,0,0,o)],Math.cos(a)*62,-128+Math.sin(a)*62,0,1,0,0,a+Math.PI/2))}
    l.push(bloco(24,190,20,0,60,0,o),bloco(172,66,24,0,-14,0,'#8a5a34'),bloco(54,18,16,38,136,0,o),bloco(40,18,16,31,108,0,o),bloco(34,14,26,0,34,0,'#8a5a34'),bloco(20,20,28,0,-190,0,'#8a5a34'));return l},
  ()=>{const l=[torno(4,108,108,16,0,116,0,'#8a5a34'),bloco(96,176,96,0,8,0,'#f0b84a',{e:1.12}),torno(4,112,112,14,0,-82,0,'#8a5a34'),torno(4,104,22,56,0,-96,0,'#94512c'),bloco(112,86,10,0,0,66,'#6b4a2e'),bloco(112,86,10,0,0,-66,'#6b4a2e')];for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.push(bloco(12,184,12,a*62,8,b*62,'#6b4a2e'));for(let i=0;i<6;i++){const a=Math.PI+(i+.5)/6*Math.PI;l.push(...poe([bloco(24,8,10,0,0,0,'#b8863a')],Math.cos(a)*36,-152+Math.sin(a)*36,0,1,0,0,a+Math.PI/2))}return l},
  t=>{const l=[bloco(276,104,170,0,48,0,'#5e4668'),bloco(292,14,186,0,106,0,'#8a6a94'),...poe([bloco(276,14,170,0,0,-85,'#6f5479')],0,-8,85,1,0,-1.15+Math.sin(t*.8)*.03),...poe([torno(10,30,30,190,0,95,0,'#c9993f')],0,-22,0,1,0,t*.0,Math.PI/2)];
    for(let i=0;i<14;i++){const a=i*1.9+Math.sin(t*3)*.12;l.push(...poe([bloco(7,12,7,0,-34,0,BONE)],-82+i*12.6,-22,0,1,0,a))}for(let i=0;i<8;i++)l.push(bloco(12,5,34,-70+i*20,-8,-62,'#d9c9a4'));
    l.push(bloco(40,10,10,156,40,0,'#b8863a'),bloco(10,54,10,176,18+0,0,'#b8863a'),bloco(26,14,14,188,-8,0,'#8a5a34'));return l}];
let RL={i:0,t:0,ry:0,rx:0,f:0,ok:false,cb:null};
function startRelic(i,cb){G.scene='relic';menu([]);clearIn();RL={i,t:0,ry:0,rx:0,f:0,ok:false,cb,ft:0,tom:0};Music.play('calm')}
function relicUpdate(dt){RL.t+=dt;updatePlayer(dt,false);updateFx(dt);const k=1-Math.exp(-7*dt);RL.ry=lerp(RL.ry,(P.x/W-.5)*7.6,k);RL.rx=lerp(RL.rx,(P.y/H-.5)*-.8,k);
  const c=Math.cos(RL.ry);if(RL.t>.6)RL.f=c<-.82?RL.f+dt:Math.max(0,RL.f-dt);
  if(!RL.ok&&RL.f>.45){RL.ok=true;RL.ft=RL.t;const q=RELIQ[RL.i];A.pick();G.shake=5;G.flash=.25;G.flashCol=q.c;ringFx(W/2,270,q.c,40,360,.8);burst(W/2,270,q.c,30,340,1,4);[0,1,2].slice(0,RL.i+1).forEach(n=>A.ctx&&A.tone(392*Math.pow(2,NOTAS[n]/12),.7,'triangle',.09,A.ctx.currentTime+.15+n*.22));
    /* o que importa é mostrado; depois o objeto volta para a mão */
    c3Plano(q.plano[0],'',q.plano[1],()=>{RL.ft=RL.t;menu([{x:W/2-130,y:566,w:260,h:46,label:'GUARDAR',fs:20,col:q.c,cb:()=>{menu([]);RL.cb()}}])});return}
  if(In.skip&&RL.t>.3){menu([]);RL.cb();return}
  updateMenu(dt)}
function drawRelic(){const q=RELIQ[RL.i],t=RL.t,e=Ez.back(clamp(t/.8,0,1));ctx.fillStyle='#151213';cheia();wheel('wrel',W/2-PLX.x*20,270,BG.a*1.4,x=>rays(x,0,0,190,800,76,'#4a3b34',.6,44));dGlow(W/2,270,330,q.c,.3+.05*Math.sin(t*2));wind('papel',['#4a3324','#5e4028','#3a2c26'],.45,.6);
  const k=olho({x:0,y:0,z:-640,h:270/H,far:9000,fc:'#151213'}),ry=RL.ry+(1-e)*4,ps=poe(REL3[RL.i](VT),0,Math.sin(t*1.4)*6,0,.86*e+.01,ry,RL.rx,Math.sin(t*.9)*.03),fl=faiscaLuz(k,-330);fl[3]=520;fl[4]=.95;
  maquete('rel'+RL.i,24,x=>entalha(x,[],ps,k,[fl,[-260,-420,-420,700,.6]],.2));
  // letras gravadas atrás: seguem a peça, na perspectiva dela
  const c=Math.cos(ry);if(c<-.12&&e>.9){const y0=Math.sin(t*1.4)*6,rz=Math.sin(t*.9)*.03,pt=(a,b)=>{const z=poe([{v:[[a,b,q.pz]],m:[0,0,0],c:[],n:[]}],0,y0,0,.87,ry,RL.rx,rz)[0].v[0];return tela(z,k)},o=pt(0,q.py),u=pt(-10,q.py),v=pt(0,q.py+10);
    ctx.save();ctx.transform((u.x-o.x)/10,(u.y-o.y)/10,(v.x-o.x)/10,(v.y-o.y)/10,o.x,o.y);const n=q.ins.length;q.ins.forEach((s,i)=>{const y=(i-(n-1)/2)*q.fs*1.12;T(s,1.5,y+1.5,q.fs,INK,'center',1,900,FT);T(s,0,y,q.fs,mixH(BONE,q.c,clamp(.6-RL.f,0,.6)),'center',1,900,FT)});ctx.restore()}
  titleIn(q.n,W/2,50,34,q.c,t-.2);
  const tx=(s,y,a,col,ac)=>{if(a<=0)return;const ln=wrapChars(parseAcc(s),720,20);drawRuns(ln,W/2,y,28,20,a*46,col,ac,'center')};
  tx(q.a,456,RL.ok?99:t-.8,RL.ok?'rgba(228,214,184,.5)':'#e4d6b8',q.c);if(RL.ok)tx(q.b,520,RL.ft?t-RL.ft-.2:0,BONE,C.yellow);
  else if(t>3){const s=Math.sin(VT*2.2),a=seg(t,3,.6)*(.6+.3*Math.sin(VT*3));ctx.save();ctx.globalAlpha=a;ctx.translate(W/2,556);ctx.strokeStyle=q.c;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,58,13,0,.35,Math.PI-.35);ctx.stroke();const p=s*50;ctx.fillStyle=q.c;ctx.beginPath();ctx.arc(p,Math.sqrt(Math.max(0,1-p*p/3364))*13,6,0,TAU);ctx.fill();ctx.restore();T('vire o objeto',W/2,592,17,PAPER,'center',a)}
  drawMenu();drawFx();drawPlayer();bloom(.2)}
