'use strict';
/* GLITCH — mapa: Lúmen inteira em 3D, no escuro. Você anda, a luz abre o caminho e as coisas lembram */
const MEMS=[
  {z:0,x:-520,y:520,n:'O NINHO',k:'ninho',t:'Um ninho com três penas. Todo inverno alguém trançava um novo, *com dedos de ferro*, caso Bento voltasse.'},
  {z:0,x:560,y:330,n:'O POÇO',k:'poco',t:'Você chama, e o poço responde. O barulho ouviu isso na primeira noite e achou que tinha feito *um amigo*.'},
  {z:0,x:470,y:800,n:'A SANFONA',k:'sanfona',t:'A sanfona do irmão de Ordálio. Sabia de cor a canção de ninar da cidade. *A última tecla* está gasta de tanto alguém tentar.'},
  {z:1,x:-560,y:1330,n:'ZEFA',k:'zefa',t:'A calçada da padaria afundou em meia-lua: trezentos anos de vassoura. No forno, *o pão ainda está cru*.'},
  {z:1,x:590,y:1560,n:'O SINO DE TIÃO',k:'sino',t:'Toda noite o sino tocava a canção, para as crianças dormirem. Na noite da trinca, parou *uma nota antes do fim*.'},
  {z:1,x:-480,y:1890,n:'DORA E AS GALINHAS',k:'dora',t:'Dora parou de contar no sete. A oitava galinha está bem atrás dela, há trezentos anos, *esperando a vez*.'},
  {z:2,x:540,y:2380,n:'A MESA POSTA',k:'mesa',t:'Uma mesa para dois: um prato grande e um pequeno. No pequeno, alguém desenhou um sol *com a colher*.'},
  {z:2,x:-560,y:2600,n:'O QUARTO DE LUZIA',k:'cama',t:'Uma cama de criança e um gancho na cabeceira, para a lanterna. *Luzia*, a filha do rei, tinha medo do escuro.'},
  {z:2,x:480,y:2850,n:'O GIZ NA PAREDE',k:'giz',t:'*"Papai disse já volto. Vou acender uma lanterna por noite, para ele achar o caminho."* Os riscos não acabam. A letra envelhece.'}];
const memN=z=>(G.mem||[]).filter(i=>z===undefined||MEMS[i].z===z).length;
const PORTA=[{x:0,y:955,n:'O PORTÃO',s:'b0'},{x:0,y:2050,n:'A RUA DAS LANTERNAS',s:'t0'},{x:0,y:3010,n:'A ESCADA DO REI',s:'d'}],MW=860;
const MUN=(()=>{const o=[],r=mb(77),pt=(x,z,ry,ps,hw=0,hd=0,s=1)=>o.push({x,z,hw,hd,p:poe(ps,x,0,z,s,ry)});
  const casa2=(w,h,d,c,t,l)=>{const j=[];for(let a=0;a<2;a++)for(let b=0;b<Math.floor(h/46);b++){const X=(a-.5)*w*.48,Y=-24-b*40,Z=-d/2-.8,on=l&&(a+b)%2===0;j.push(chapa([[X-8,Y-12,Z],[X+8,Y-12,Z],[X+8,Y+9,Z],[X-8,Y+9,Z]],on?'#f0c65a':'#2a211c',{e:on?1.1:.22}))}return[bloco(w,h,d,0,-h/2,0,c),telhado(w+16,w*.5,d+16,0,-h,0,t),bloco(12,30,12,w*.26,-h-w*.3,d*.2,c),...j]};
  const cedro=(h)=>[torno(5,8,6,26,0,0,0,'#5a3f2c'),torno(6,40,4,h,0,-22,0,'#4f6040'),torno(6,30,2,h*.8,0,-22-h*.45,0,'#5f7048')],feno=[torno(8,46,40,34,0,0,0,'#c9993f'),torno(8,42,4,40,0,-34,0,'#d9a84a')],cerca=[bloco(8,46,8,-50,-23,0,'#7a5a3a'),bloco(8,46,8,50,-23,0,'#7a5a3a'),bloco(130,7,5,0,-34,0,'#8a6a44'),bloco(130,7,5,0,-17,0,'#8a6a44')];
  // zona 0: o trigal
  for(const[x,z]of[[-300,250],[-700,300],[330,560],[-240,700],[730,620]])pt(x,z,r(),feno,44,40);
  for(let i=0;i<22;i++){const x=(i%2?1:-1)*(230+r()*560),z=90+r()*820;if(MEMS.every(m=>dist(x,z,m.x,m.y)>130)&&PORTA.every(m=>dist(x,z,m.x,m.y)>190))o.push({x,z,hw:0,hd:0,p:Array.from({length:5},(_,q)=>torno(3,5,1,40+r()*26,x+(q-2)*15,0,z+(r()-.5)*24,q%2?'#d9a84a':'#b8863a'))})}
  for(const s of[-1,1])for(let i=0;i<4;i++)pt(s*170,150+i*190,Math.PI/2,cerca,8,62);
  // muralha e portão
  for(let i=0;i<7;i++)for(const s of[-1,1]){const x=s*(180+i*115);pt(x,1010,0,[bloco(112,190,70,0,-95,0,i%2?'#6b4a36':'#5e4030'),bloco(34,30,70,-30,-204,0,'#7a5640'),bloco(34,30,70,30,-204,0,'#7a5640')],56,40)}
  for(const s of[-1,1])pt(s*112,1010,0,[bloco(50,280,96,0,-140,0,'#7a5236'),torno(4,44,4,70,0,-280,0,'#8a3a26')],30,48);
  // zona 1: a cidade
  const cor=['#6b4a36','#74503a','#5a4034','#7a5a3e'],tel=['#8a3a26','#94512c','#6b3424','#7a4a2c'];
  for(let q=0;q<5;q++)for(const s of[-1,1])for(let c=0;c<3;c++){const x=s*(225+c*225+r()*30),z=1190+q*190+r()*24;if(MEMS.some(m=>Math.abs(x-m.x)<130&&Math.abs(z-m.y)<120))continue;const w=100+r()*34,h=84+r()*96;pt(x,z,0,casa2(w,h,86,cor[r()*4|0],tel[r()*4|0],r()<.22),w/2+8,52)}
  for(let i=0;i<5;i++)for(const s of[-1,1])pt(s*118,1150+i*190,0,[bloco(8,92,8,0,-46,0,'#5a4a3a'),bloco(20,26,20,0,-104,0,'#8a6a3a',{e:.45}),torno(4,18,3,14,0,-117,0,'#6b4a2e')],6,6);
  pt(-560,1430,0,casa2(170,130,90,'#7a5a3e','#94512c',true),92,54);
  pt(590,1650,0,[bloco(84,300,84,0,-150,0,'#6b5a4a'),bloco(100,16,100,0,-308,0,'#8a7458'),...[[-40,-40],[40,-40],[-40,40],[40,40]].map(([a,b])=>bloco(12,70,12,a,-350,b,'#8a7458')),torno(8,26,14,34,0,-326,0,'#c9993f'),torno(4,74,3,76,0,-385,0,'#8a3a26')],50,50);
  // o salão de Alva fecha a rua
  for(const s of[-1,1]){pt(s*300,2170,0,[bloco(360,250,90,0,-125,0,'#3f5e56'),...[0,1,2,3].flatMap(a=>[0,1,2].map(b=>chapa([[-140+a*76,-60-b*62,-45.8],[-84+a*76,-60-b*62,-45.8],[-84+a*76,-110-b*62,-45.8],[-140+a*76,-110-b*62,-45.8]],VIDRO[(a+b*2)%6],{e:.72}))),telhado(380,120,110,0,-250,0,'#2f4c48')],186,52);pt(s*690,2170,0,[bloco(400,130,70,0,-65,0,'#3a544d')],206,44)}
  pt(0,2170,0,[bloco(230,60,60,0,-300,0,'#4a6b62'),telhado(250,150,80,0,-330,0,'#2f4c48')]);
  // zona 2: o jardim do palácio
  for(let i=0;i<9;i++)for(const s of[-1,1]){const x=s*(200+r()*590),z=2300+i*76;if(MEMS.every(m=>dist(x,z,m.x,m.y)>150))pt(x,z,r()*3,cedro(80+r()*60),16,16)}
  for(let i=0;i<4;i++)for(const s of[-1,1])pt(s*130,2300+i*180,0,[bloco(44,20,44,0,-10,0,'#6b5474'),torno(6,17,13,i%2?60:140,0,-20,0,'#7a6286')],24,24);
  pt(0,3130,0,[bloco(900,300,60,0,-150,40,'#4a3954'),bloco(170,190,40,0,-95,-4,'#171019'),telhado(230,120,70,0,-190,-10,'#6b5474'),torno(6,60,54,420,-330,0,30,'#54425e'),torno(6,72,3,150,-330,-420,30,'#3a2c44'),torno(6,60,54,420,330,0,30,'#54425e'),torno(6,72,3,150,330,-420,30,'#3a2c44')],450,60);
  // as coisas que lembram
  pt(560,390,0,[torno(9,48,48,44,0,0,0,'#7a6a5a'),torno(9,36,36,2,0,-44,0,'#15110f'),bloco(8,110,8,-44,-70,0,'#6b4a2e'),bloco(8,110,8,44,-70,0,'#6b4a2e'),telhado(130,44,70,0,-124,0,'#94512c')],50,46);
  pt(540,2450,0,[...mesa('#7a5b46'),...poe(cadeira('#6b4a3a'),-130,0,0,1,-1.5),...poe(cadeira('#6b4a3a'),124,0,0,.7,1.5)],110,44);
  pt(-560,2680,0,[bloco(110,26,170,0,-26,0,'#7a5b46'),bloco(104,14,120,0,-44,18,'#a5473a'),bloco(80,16,34,0,-46,-58,BONE),bloco(110,90,10,0,-55,86,'#6b4a3a')],60,86);
  pt(480,2930,0,[bloco(230,150,24,0,-75,0,'#54425e')],116,16);
  return o})();
const MOI=(()=>{const h=(x,z)=>poe([bloco(8,150,3,0,-82,0,'#d9c9a4')],x,0,z);return[torno(8,64,42,170,0,0,0,'#8a7458'),torno(8,50,4,60,0,-170,0,'#8a3a26')]})();
let MP={};
function startMapa(z){G.scene='mapa';menu([]);clearIn();clearAll(false);threads.length=0;Music.play(z===2?'soft':'calm');G.mem=G.mem||[];
  MP={z,x:0,y:[70,1090,2250][z],vx:0,vy:0,t:0,txt:null,tt:0,ler:-1,ent:0,over:false,vis:MP.vis||{},mos:0,cam:0,k:null,fl:[]};
  const r=mb(z*9+5);for(let i=0;i<14;i++)MP.fl.push({x:(r()-.5)*1400,y:[80,1100,2260][z]+r()*[820,900,720][z],on:1});
  mpSay(z?z===1?'O portão ficou aberto. *Lúmen inteira* está parada do lado de dentro.':'Atrás do salão de vidro fica o jardim do rei. Aqui o barulho *respira mais perto*.':'*Leve a sua luz perto das coisas* e elas lembram. O portão fica ao norte.')}
function mpSay(s){MP.txt=parseAcc(s);MP.ln=null;MP.tt=0}
const mpCam=()=>olho({x:MP.x*.92+PLX.x*60,y:-640,z:MP.y-560,rx:.8,h:.5,f:640,far:1750,near:40,fc:['#1d1512','#171516','#19141f'][MP.y<1010?0:MP.y<2170?1:2]});
function chaoDe(sx,sy,k){const X=(sx-W/2)/k.f,Y=(sy-H*k.h)/k.f,c=Math.cos(k.rx),s=Math.sin(k.rx),b=Y*c+s,t=-k.y/Math.max(.12,b);return[k.x+X*t,k.z+(c-Y*s)*t]}
function mpIr(){if(MP.over)return;MP.over=true;const p=PORTA[MP.z];A.boom();G.flash=.3;G.flashCol=C.yellow;G.shake=8;goStage(p.s)}
function mapaUpdate(dt){MP.t+=dt;MP.tt+=dt;updateFx(dt);P.x=In.mx;P.y=In.my;P.t+=dt;if(MP.over)return;if(In.skip){mpIr();return}
  const k=mpCam(),q=SETA.x||SETA.y?[MP.x+SETA.x*400,MP.y+SETA.y*400]:chaoDe(In.mx,In.my,k),dx=q[0]-MP.x,dy=q[1]-MP.y,d=Math.hypot(dx,dy),v=d<22||MP.t<.5?0:Math.min(265,d*1.8),e=1-Math.exp(-7*dt);
  MP.vx=lerp(MP.vx,d?dx/d*v:0,e);MP.vy=lerp(MP.vy,d?dy/d*v:0,e);let x=clamp(MP.x+MP.vx*dt,-MW,MW),y=clamp(MP.y+MP.vy*dt,30,PORTA[MP.z].y+25);
  for(const o of MUN)if(o.hw){const a=x-o.x,b=y-o.z,w=o.hw+16,h=o.hd+16;if(Math.abs(a)<w&&Math.abs(b)<h){if(w-Math.abs(a)<h-Math.abs(b))x=o.x+Math.sign(a||1)*w;else y=o.z+Math.sign(b||-1)*h}}
  MP.x=x;MP.y=y;{const a=Math.floor((x+MW)/144),b=Math.floor(y/144);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)MP.vis[(a+i)+','+(b+j)]=1}
  for(const f of MP.fl)if(f.on&&dist(f.x,f.y,x,y)<58){f.on=0;const s=tela([f.x,-40,f.y],k);A.mote(MP.mos++);burst(s.x,s.y,C.yellow,8,160,.5,3);G.gift=Math.min(24,(G.gift||0)+2);floatText(s.x,s.y-16,'+luz',C.yellow,15,.7)}
  let ler=-1;MEMS.forEach((m,i)=>{if(dist(m.x,m.y,x,y)<92)ler=i});
  if(ler>=0&&ler!==MP.ler){mpSay(MEMS[ler].t);if(!G.mem.includes(ler)){G.mem.push(ler);checkpoint('m'+MP.z);const s=tela([MEMS[ler].x,-50,MEMS[ler].y],k),n=memN(MEMS[ler].z);A.perfect();notaCasa(n+1,.12);G.flash=.18;G.flashCol=C.yellow;ringFx(s.x,s.y,C.yellow,14,240,.8);burst(s.x,s.y,C.yellow,26,280,.9,3);floatText(W/2,150,G.mem.length===9?'LÚMEN LEMBROU DE TUDO':'MEMÓRIA '+G.mem.length+' DE 9',C.yellow,30,1.8)}}
  if(ler>=0)MP.ler=ler;else if(MP.ler>=0&&MP.tt>5)MP.ler=-1;
  const p=PORTA[MP.z],on=dist(p.x,p.y,x,y)<95;MP.ent=on?MP.ent+dt/1.1:Math.max(0,MP.ent-dt*2);if(on&&(MP.ent>=1||In.click||In.key))mpIr()}
const SETA={x:0,y:0};{const m={ArrowLeft:['x',-1],ArrowRight:['x',1],ArrowUp:['y',1],ArrowDown:['y',-1]};addEventListener('keydown',e=>{const q=m[e.key];if(q){SETA[q[0]]=q[1];if(G.scene==='mapa')e.preventDefault()}});addEventListener('keyup',e=>{const q=m[e.key];if(q&&SETA[q[0]]===q[1])SETA[q[0]]=0});addEventListener('blur',()=>{SETA.x=SETA.y=0})}
const CHAO={};
function mpChao(){const l=[],z0=Math.floor((MP.y-330)/120),x0=Math.floor((MP.x-1000)/160);for(let j=0;j<14;j++)for(let i=0;i<13;i++){const a=x0+i,b=z0+j,k=a+','+b;if(!CHAO[k]){const X=a*160,Z=b*120,rua=Math.abs(X+80)<130,zn=Z<960?0:Z<2110?1:2,q=(a*7+b*13&3);CHAO[k]=chapa([[X,0,Z],[X+160,0,Z],[X+160,0,Z+120],[X,0,Z+120]],Math.abs(X+80)>960||Z<-130?'#2a2019':rua?['#8a6a48','#806040'][q&1]:[['#7a5a2e','#6b5029','#846431','#735629'],['#5a4334','#54402f','#604838','#583f30'],['#46503f','#4c5444','#404a3b','#4a4a48']][zn][q])}l.push(CHAO[k])}return l}
function drawMapa(){ctx.fillStyle=mpCam().fc;ctx.fillRect(0,0,W,H);const t=G.t;
  const m=maquete('mapa',30,(x,m)=>{const k=m.k=mpCam();m.px=MP.x;m.py=MP.y;const l=[];for(const o of MUN)if(Math.abs(o.x-MP.x)<1050+o.hw&&o.z>MP.y-420&&o.z<MP.y+1250)l.push(...o.p);
    if(MP.y<1100){l.push(...poe(MOI,-640,0,760,1));const a=t*.5;for(let i=0;i<4;i++)l.push(...poe([bloco(16,150,4,0,-84,0,'#d9c9a4')],-640,-168,690,1,0,0,a+i*Math.PI/2));
      const ab=G.outcomes[0]?1.35:0;for(const s of[-1,1])l.push(...poe([bloco(86,170,12,s*-43,-85,0,'#8a5a34'),bloco(86,10,16,s*-43,-130,0,'#b8733a'),bloco(86,10,16,s*-43,-40,0,'#b8733a')],s*87,0,1000,1,s*ab))}
    const lz=[[MP.x,-70,MP.y-10,330+20*Math.sin(t*7),1.35]];for(const i of G.mem)if(dist(MEMS[i].x,MEMS[i].y,MP.x,MP.y)<1100)lz.push([MEMS[i].x,-110,MEMS[i].y-40,190,.85]);const p=PORTA[MP.z];lz.push([p.x,-120,p.y-60,210,.7+.2*Math.sin(t*3)]);entalha(x,mpChao(),l,k,lz,.19)}),k=m.k;MP.k=k;
  // bonecos 2D recortados, de pé dentro da maquete
  const it=[];MEMS.forEach((q,i)=>{if(Math.abs(q.y-MP.y)<900)it.push([q.y,()=>{const s=tela([q.x,0,q.y],k),on=G.mem.includes(i);mpFig(q.k,s.x,s.y,s.k*1.15,t+i,on);if(!on){const b=Math.sin(t*2.4+i);dGlow(s.x,s.y-86*s.k-b*5,46*s.k+8,C.yellow,.55+.25*b);T('?',s.x,s.y-88*s.k-b*5,30*s.k,C.yellow,'center',.95,900,FT)}else dGlow(s.x,s.y-30*s.k,90*s.k,C.orange,.45)}])});
  for(const f of MP.fl)if(f.on&&Math.abs(f.y-MP.y)<800)it.push([f.y,()=>{const s=tela([f.x+Math.sin(t+f.y)*18,-40-Math.sin(t*2+f.x)*12,f.y],k);dGlow(s.x,s.y,26*s.k+6,C.yellow,.6+.3*Math.sin(t*6+f.x));ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(s.x,s.y,2.4*s.k+.6,0,TAU);ctx.fill()}]);
  const p=PORTA[MP.z];it.push([p.y,()=>{const s=tela([p.x,0,p.y],k),n=1+.12*Math.sin(t*3);ctx.save();ctx.translate(s.x,s.y);ctx.scale(1,.62);ctx.strokeStyle=C.yellow;ctx.lineWidth=3;ctx.globalAlpha=.7;ctx.setLineDash([12,10]);ctx.lineDashOffset=-t*20;ctx.beginPath();ctx.arc(0,0,82*s.k*n,0,TAU);ctx.stroke();ctx.setLineDash([]);if(MP.ent>0){ctx.globalAlpha=1;ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,82*s.k,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,MP.ent));ctx.stroke()}ctx.restore();TG(p.n,s.x,s.y-128*s.k,20,C.yellow,'center')}]);
  it.push([MP.y,()=>{const s=tela([MP.x,-30-Math.sin(t*3)*5,MP.y],k),g=tela([MP.x,0,MP.y],k);ctx.fillStyle='rgba(10,8,7,.5)';ctx.beginPath();ctx.ellipse(g.x,g.y,13,6,0,0,TAU);ctx.fill();dGlow(s.x,s.y,130,C.cyan,.3);wisp0(s.x,s.y,1.35)}]);
  it.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());drawMotes(PAPER,.35,1,.6);
  {const g=ctx.createRadialGradient(W/2,H/2,190,W/2,H/2,600);g.addColorStop(0,'rgba(10,8,8,0)');g.addColorStop(1,'rgba(10,8,8,.85)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  drawFx();bloom(.24);
  // cursor, mapa de papel e texto
  ctx.strokeStyle=hexA(BONE,.6);ctx.lineWidth=2;ctx.beginPath();ctx.arc(In.mx,In.my,7+Math.sin(t*4),0,TAU);ctx.stroke();mpPapel(t);
  if(MP.txt){const a=clamp(1-(MP.tt-MP.txt.length/42-(MP.ler>=0?60:4.5)),0,1);if(a>0){ctx.save();const g=ctx.createLinearGradient(0,H-150,0,H-50);g.addColorStop(0,'rgba(15,12,11,0)');g.addColorStop(1,`rgba(15,12,11,${.92*a})`);ctx.fillStyle=g;ctx.fillRect(0,H-150,W,150);if(!MP.ln)MP.ln=wrapChars(MP.txt,760,21);const y=H-46-(MP.ln.length-1)*29;if(MP.ler>=0)TG(MEMS[MP.ler].n,W/2,y-36,19,C.yellow,'center');drawRuns(MP.ln,W/2,y,29,21,MP.tt*42,BONE,C.yellow,'center',a);ctx.restore()}}
  if(MP.t<7)T(TOUCH?'segure o dedo onde quer ir':'a luz segue o cursor, ou as setas   ·   S vai direto',W/2,28,15,BONE,'center',.7*(1-seg(MP.t,6,1)))}
/* o mapa de papel se desenha conforme você anda */
function mpPapel(t){const w=112,h=196,x=W-w-22,y=20,q=(a,b)=>[x+10+(a+MW)/(2*MW)*(w-20),y+h-10-b/3150*(h-20)];ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(.02);ctx.translate(-x-w/2,-y-h/2);paper(x,y,w,h,PAPER,INK,5,9);
  ctx.save();ctx.beginPath();for(const c in MP.vis){const[a,b]=c.split(',').map(Number),s=q(a*144-MW,b*144+144);if(a>=0&&a<12&&b>=0&&b<22)ctx.rect(s[0]-.4,s[1]-.4,144/(2*MW)*(w-20)+.8,144/3150*(h-20)+.8)}ctx.clip();ctx.fillStyle='#cdb98d';ctx.fillRect(x,y,w,h);ctx.fillStyle='#b99f6c';{const a=q(-110,3100),b=q(110,0);ctx.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1])}ctx.fillStyle='#3a2c22';for(const o of MUN)if(o.hw>14){const a=q(o.x-o.hw,o.z+o.hd),b=q(o.x+o.hw,o.z-o.hd);ctx.fillRect(a[0],a[1],Math.max(1.5,b[0]-a[0]),Math.max(1.5,b[1]-a[1]))}ctx.restore();
  MEMS.forEach((m,i)=>{const s=q(m.x,m.y);if(G.mem.includes(i)){ctx.fillStyle='#a5301f';ctx.beginPath();ctx.arc(s[0],s[1],3.4,0,TAU);ctx.fill()}else if(m.z<=MP.z)T('?',s[0],s[1],11,'#7a5a3a','center',.9,900,FT)});
  const p=q(PORTA[MP.z].x,PORTA[MP.z].y);ctx.strokeStyle='#a5301f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p[0]-4,p[1]-4);ctx.lineTo(p[0]+4,p[1]+4);ctx.moveTo(p[0]+4,p[1]-4);ctx.lineTo(p[0]-4,p[1]+4);ctx.stroke();const e=q(MP.x,MP.y);flame(e[0],e[1]+3,4.5+Math.sin(t*5)*.6,C.cyan,t);ctx.restore();
  T('memórias '+G.mem.length+' / 9',x+w/2,y+h+18,14,BONE,'center',.85)}
/* figuras de papelão: silhueta escura, contorno de luz e um gesto que não termina (até você chegar) */
function mpFig(k,x,y,s,t,on){const g=on?Math.sin(t*1.2)*.4:Math.sin(t*2.6),f='#241a16',l=on?C.yellow:'#a88a5e';ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineJoin='round';const pe=(p,c=f)=>{P2(p);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle=l;ctx.lineWidth=1.7;ctx.stroke();P2(p);ctx.fillStyle=c;ctx.fill()},ca=(a,b,r=9)=>{ctx.fillStyle=l;ctx.beginPath();ctx.arc(a,b,r+1.6,0,TAU);ctx.fill();ctx.fillStyle='#d9c3a0';ctx.beginPath();ctx.arc(a,b,r,0,TAU);ctx.fill();ctx.fillStyle=INK;for(const q of[-3,3]){ctx.beginPath();ctx.arc(a+q,b,1.5,0,TAU);ctx.fill()}},li=(p,c,w)=>{P2(p,0);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
  ctx.fillStyle='rgba(10,8,7,.45)';ctx.beginPath();ctx.ellipse(0,1,30,8,0,0,TAU);ctx.fill();
  if(k==='zefa'){pe([[-17,0],[-10,-46],[10,-46],[17,0]],'#7a3a26');ca(0,-56);pe([[-11,-58],[0,-72],[11,-58]],BONE);li([[8,-38],[24+g*10,-26],[30+g*16,0]],'#8a6a44',4);li([[22+g*16,2],[40+g*16,2]],PALHA,7)}
  else if(k==='sino'){pe([[-13,0],[-9,-48],[9,-48],[13,0]],'#3f5e56');ca(0,-58);li([[7,-42],[20,-66+g*8],[20,-150]],'#c9b793',3);li([[-7,-42],[20,-56+g*8]],'#3f5e56',5)}
  else if(k==='dora'){pe([[-15,0],[-9,-44],[9,-44],[15,0]],'#8a6a2c');ca(0,-54);li([[8,-38],[28,-44+g*4]],'#8a6a2c',5);for(let i=0;i<8;i++){const a=i===7?-34:26+i%4*17,b=i===7?-2:(i>3?8:-6),h=Math.max(0,Math.sin(t*5+i*2))*(on?5:1);pe([[a-7,b-h],[a-8,b-9-h],[a+3,b-8-h],[a+5,b-15-h],[a+9,b-11-h],[a+4,b-h]],i===7?'#eec463':BONE)}}
  else if(k==='ninho'){for(let i=0;i<9;i++)li([[-24+i*2,-4-i%3*3],[24-i,-9+i%4*3]],i%2?PALHA:'#8a6a3a',3);for(const q of[-8,1,9])li([[q,-10],[q+5,-28]],BONE,3);if(on)bird(0,-22+Math.sin(t*3)*2,1.1,t,'#a63c26')}
  else if(k==='sanfona'){const w=20+g*8;pe([[-w-10,-36],[-w,-36],[-w,0],[-w-10,0]],'#a63c26');pe([[w,-36],[w+10,-36],[w+10,0],[w,0]],'#a63c26');for(let i=0;i<7;i++)li([[-w+i*w/3.5+2,-34],[-w+i*w/3.5+w/7,0]],i%2?BONE:'#d9c3a0',4)}
  else if(k==='giz'){ctx.save();ctx.translate(0,-62);const c=BONE;for(const[a,h]of[[-52,34],[-14,20]]){ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(a,-h,6,0,TAU);ctx.moveTo(a,-h+6);ctx.lineTo(a,-8);ctx.lineTo(a-7,2);ctx.moveTo(a,-8);ctx.lineTo(a+7,2);ctx.moveTo(a-10,-h+16);ctx.lineTo(a+10,-h+16);ctx.stroke()}for(let i=0;i<12;i++)li([[16+i%6*8,-34+(i/6|0)*20],[15+i%6*8,-20+(i/6|0)*20]],c,2);ctx.restore();flame(-33,-76,5,C.yellow,t)}
  else if(k==='mesa'||k==='cama'){lampS(k==='cama'?-46:0,-86+Math.sin(t*1.4)*3,.62,on?C.orange:null)}
  ctx.restore()}

/* ---------- a canção: toque as casas de Lúmen e termine o que o barulho começou ---------- */
let CT={};
function startCanto(cb){G.scene='canto';menu([]);clearIn();Music.play(null);CT={t:0,n:0,cb,fim:0,ac:[0,0,0,0,0,0,0,0],hv:-1,lt:0}}
const ctPos=i=>({x:130+i*100,y:330+Math.sin(i*1.3)*34});
function cantoUpdate(dt){CT.t+=dt;updatePlayer(dt,false);updateFx(dt);if(CT.over)return;if(In.skip){CT.over=true;CT.cb();return}
  if(CT.fim){CT.fim+=dt;if(CT.fim>5.2){CT.over=true;CT.cb()}return}if(CT.t<1.2)return;CT.lt+=dt;const q=ctPos(CT.n);
  if(dist(P.x,P.y,q.x,q.y)<44||In.num===CT.n+1){CT.ac[CT.n]=1;CT.lt=0;A.tone(392*Math.pow(2,MEL[CT.n]/12),.9,'triangle',.13);A.tone(196*Math.pow(2,MEL[CT.n]/12),1.1,'sine',.08);ringFx(q.x,q.y,C.yellow,12,150,.7);burst(q.x,q.y,C.yellow,16,220,.8,3);CT.n++;
    if(CT.n===8){CT.fim=.01;G.flash=.6;G.flashCol=C.yellow;G.shake=10;A.win();[0,4,7,12].forEach((n,i)=>A.ctx&&A.tone(196*Math.pow(2,(n+2)/12),2.6,'triangle',.09,A.ctx.currentTime+.4+i*.1));ringFx(W/2,320,C.yellow,40,700,1.6)}}}
function drawCanto(){ctx.fillStyle='#151213';ctx.fillRect(0,0,W,H);const l=CT.n/8;wheel('wcan',W/2,300,BG.a*2,x=>rays(x,0,0,160,800,90,'#6e3a20',.6,51),.35+.6*l);dGlow(W/2,300,520,C.orange,.1+.4*l);LUM.ac=CT.ac.map((v,i)=>v);ctx.save();ctx.globalAlpha=.75;ctx.globalAlpha=1;cidade3D({k:'c',y:-560,z:-1250,rx:.32,h:.62});ctx.restore();dGlow(W/2,520,460,C.yellow,.25*l);
  for(let i=0;i<8;i++){const q=ctPos(i),on=CT.ac[i],nx=i===CT.n&&!CT.fim,s=nx?1.2+.12*Math.sin(G.t*5):1;if(nx)dGlow(q.x,q.y,100,i===7?C.cyan:C.yellow,.6+.2*Math.sin(G.t*5));lampS(q.x,q.y+Math.sin(G.t*1.5+i)*5,s,on?C.yellow:nx?C.orange:null);if(i<7&&CT.ac[i+1]){const p=ctPos(i+1);ctx.strokeStyle=hexA(C.yellow,.5);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x,p.y);ctx.stroke()}}
  titleIn(CT.fim?'A NOTA QUE FALTAVA':'RESPONDA CANTANDO',W/2,84,40,C.yellow,CT.fim||CT.t-.3);const s=CT.fim?'O barulho para. Depois, bem baixinho, *ele canta junto*.':CT.n===7?'Aqui a canção sempre parou. *Siga em frente.*':'É a canção de ninar de Lúmen. Leve a sua luz *de lanterna em lanterna*.';drawRuns(wrapChars(parseAcc(s),760,21),W/2,150,28,21,999,BONE,C.yellow,'center');
  drawFx();drawPlayer();bloom(.28)}
