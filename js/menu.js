'use strict';
/* GLITCH — a pausa e a tela inicial interativas.
   Tela inicial: a cidade responde à chama (casas, lanternas, progresso). Pausa: um diário de papel recortado, com abas */
const MN={t:0,aba:'jogo',minf:0,sel:null,zoom:null,pag:0,pgt:0,mem:null,slots:[null,null,null,null],arr:null,segura:false,erro:-9,momento:null,virar:null,snap:null,conf:false,
  luz:{},reac:null,lant:{},nota:0,fk:0,fx:0,fy:0};
const mnM=()=>SAGA.marca.abertura||(SAGA.marca.abertura={});
const mnDedo=()=>MINF*44/12; // o menor botão que o dedo acerta, em unidades do jogo
/* texto numa linha só: encolhe até caber */
function mnCabe(s,x,y,w,fs,col,al='center',f=FT,peso=900,a=1){let z=fs;ctx.font=font(z,peso,f);while(z>8&&ctx.measureText(s).width>w){const antes=ctx.measureText(s).width;z-=1;ctx.font=font(z,peso,f);if(ctx.measureText(s).width>=antes)break}
  const tw=ctx.measureText(s).width;if(tw>w){const l=wrapChars(parseAcc(s),w,z),lh=Math.max(z*1.25,MINF*1.05);l.forEach((n,i)=>T(n.map(c=>c.ch).join(''),x,y+(i-(l.length-1)/2)*lh,z,col,al,a,peso,f));return}
  T(s,x,y,z,col,al,a,peso,f)}

/* =================== TELA INICIAL =================== */
function mnPlaca(label,cb,o={}){return{label,cb,titulo:true,col:C.cyan,...o,draw:mnDesPlaca}}
function mnDesPlaca(m,hv,i){const h=m.hq||0,up=h*4,claro=m.forte||hv;
  ctx.save();ctx.translate(0,-up+Math.sin(VT*1.3+i)*1.2);if(!claro)ctx.globalAlpha=.94;
  paper(m.x,m.y,m.w,m.h,claro?BONE:'#2b1f1c',hv?m.col:m.forte?m.col:INK,hv?8:m.forte?6:4,i+3);ctx.globalAlpha=1;
  const cx=m.x+m.w/2,cy=m.y+m.h/2,cor=claro?INK:BONE;
  if(m.sub){mnCabe(m.label,cx,cy-(MINF?14:9),m.w-24,m.fs||20,cor);mnCabe(m.sub,cx,cy+(MINF?17:14),m.w-20,13,claro?'#5a4a3e':'#cdbfa6','center',FB,500)}
  else mnCabe(m.label,cx,cy+1,m.w-18,m.fs||19,cor);
  if(!hv&&!m.forte){ctx.fillStyle=m.col;ctx.fillRect(m.x+14,m.y+m.h-6,m.w-28,2.4)}
  ctx.restore()}
function mnMenuTitulo(){const o=loadSave();MN.minf=MINF;
  const h=Math.max(50,mnDedo()),baixo=628-h-(MINF?0:10),cima=baixo-h-(MINF?16:18);
  const principal=mnPlaca(o?'CONTINUAR':'DESPERTAR',o?continueRun:newRun,{forte:true,sub:o?STAGES[o.stage].n:'',fs:24}),
    nova=o&&mnPlaca('NOVA JORNADA',askNew,{col:C.pink}),
    pc=SAGA.saiu>0&&CENAS.mesa&&mnPlaca('VOLTAR AO COMPUTADOR',()=>irCena('mesa'),{forte:true,col:C.violet,fs:22}),
    g2=SAGA.g1&&CENAS.glitch2&&mnPlaca('GLITCH 2',()=>irCena('glitch2'),{col:'#3fd0c9'}),
    g3=SAGA.g2&&CENAS.glitch3&&mnPlaca('GLITCH 3',()=>irCena('glitch3'),{col:C.orange}),
    op=mnPlaca('OPÇÕES',()=>{titleMenu();openOpt()},{col:C.violet}),cr=mnPlaca('CRÉDITOS',()=>{titleMenu();G.credOpen=true},{col:'#5f8a9c'});
  const de=(lista,y,hh,wmax,gap)=>{const w=Math.min(wmax,(920-(lista.length-1)*gap)/lista.length),tot=lista.length*w+(lista.length-1)*gap;lista.forEach((m,i)=>Object.assign(m,{x:(W-tot)/2+i*(w+gap),y,w,h:hh}))};
  de([principal,pc].filter(Boolean),cima,h+(MINF?0:6),pc?320:340,18);de([nova,g2,g3,op,cr].filter(Boolean),baixo,h,196,10);
  menu([principal,nova,pc,g2,g3,op,cr].filter(Boolean))}
/* opções: na tela inicial ganha "rever a abertura" */
function mnOpt(it){if(G.scene!=='title'||G.paused)return it;const v=it[it.length-1],x=W/2-250;v.y=548;
  it.splice(it.length-1,0,{x,y:476,w:500,h:54,label:'Rever a abertura',col:C.orange,fs:18,cb:()=>{OV.kind='';OV.items=[];irCena('lanterna')}});return it}

/* ---------- a cidade responde ---------- */
/* as lanternas de papel do céu (a mesma conta desenha e acha o toque) */
function mnLanternas(){const al=Math.ceil(VX/137),l=[];for(let i=-al;i<7+al;i++){const q=((G.t*(.028+(i+7)%7*.003)+i*.37+9)%1),x=70+i*137+Math.sin(G.t*.6+i*2)*22-PLX.x*50,y=H+40+VY-q*(H+120+2*VY);l.push({i,x,y,s:.42+.1*((i+9)%3),col:i%2?C.orange:C.yellow})}return l}
function mnDesLanternas(){for(const l of mnLanternas()){const t=MN.lant[l.i]||0,q=Math.max(0,1-(G.t-t)/1.1)*(t?1:0);if(q>0)dGlow(l.x,l.y,30+q*60,C.yellow,q*.8);lampS(l.x,l.y,l.s*(1+q*.45),q>0?BONE:l.col)}}
function mnCasas(){const k=LUM.k,l=[];if(!k)return l;VILA.forEach((q,n)=>{const A_=q.a+LUM.ang,X=Math.cos(A_)*q.R,Z=Math.sin(A_)*q.R,m=tela([X,-8-q.h*.55,Z],k),topo=tela([X,-8-q.h-q.w*.5,Z],k);
  if(m.z>k.near)l.push({n,q,X,Z,A:A_,x:m.x,y:m.y,k:m.k,z:m.z,topo:topo.y,w:q.w*m.k*1.05,h:Math.max(q.h*m.k*1.2,m.y*0+30)})});return l}
function mnSobre(px,py){let m=null;for(const c of mnCasas())if(Math.abs(px-c.x)<Math.max(c.w/2,mnDedo()/2)&&py>c.topo-6&&py<c.y+c.h*.55&&(!m||c.z<m.z))m=c;return m}
/* as janelas acesas da casa em que se passou */
function mnJanelas(c,a){const k=LUM.k,ps=poe(c.q.p,c.X,-8,c.Z,1,-c.A-Math.PI/2);ctx.save();ctx.globalAlpha=a;
  for(const p of ps){if(!p.flat)continue;const m=V3.mid(p.v),ox=m[0]-c.X,oz=m[2]-c.Z;if(ox*(k.x-m[0])+oz*(k.z-m[2])<=0)continue;
    const s=p.v.map(v=>tela(v,k));ctx.fillStyle='#ffd878';ctx.beginPath();s.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.fill();dGlow((s[0].x+s[2].x)/2,(s[0].y+s[2].y)/2,22*c.k+8,C.orange,a*.55)}
  ctx.restore()}
/* clicar numa casa: quatro coisas pequenas, cada casa a sua */
const MN_REAC=['alguem','sino','gato','nota'],MN_DUR={alguem:2.6,sino:2,gato:2.8,nota:1.8};
function mnReagir(c){const tipo=MN_REAC[c.n%4];MN.reac={n:c.n,tipo,t:G.t};const t0=A.ctx&&A.ctx.currentTime;
  if(tipo==='alguem'){A.nz(.1,.05,700);A.tone(250,.18,'sine',.05,0,1.2)}
  else if(tipo==='sino'){for(let i=0;i<3;i++){A.tone(660,.9,'sine',.08,t0&&t0+i*.38);A.tone(1584,.5,'sine',.025,t0&&t0+i*.38)}}
  else if(tipo==='gato'){A.tone(620,.22,'triangle',.07,0,1.45);A.tone(900,.4,'triangle',.07,t0&&t0+.2,.6)}
  else notaCasa(c.n%7,.14);
  return tipo}
function mnDesReac(c){const r=MN.reac;if(!r||r.n!==c.n)return;const d=MN_DUR[r.tipo],u=(G.t-r.t)/d;if(u>=1){MN.reac=null;return}const a=Math.min(1,u*6,(1-u)*5),s=clamp(c.k*2.1,.7,1.6);ctx.save();ctx.globalAlpha=a;
  if(r.tipo==='alguem'){const x=c.x,y=c.y+4;ctx.translate(x,y);ctx.scale(s,s);dGlow(0,0,60,C.orange,a*.6);ctx.fillStyle=INK;ctx.fillRect(-19,-25,38,48);ctx.fillStyle='#f0c65a';ctx.fillRect(-15,-21,30,40);
    const sb=(1-Ez.out(Math.min(1,u*4)))*24;ctx.save();ctx.beginPath();ctx.rect(-15,-21,30,40);ctx.clip();ctx.translate(0,sb);ctx.fillStyle='#2a1a16';ctx.beginPath();ctx.arc(-2,-4,8,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(-15,19);ctx.quadraticCurveTo(-2,0,11,19);ctx.fill();ctx.strokeStyle='#2a1a16';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(6,10);ctx.lineTo(11+Math.sin(u*26)*4,-8);ctx.stroke();ctx.restore();ctx.fillStyle=INK;ctx.fillRect(-1,-21,2,40)}
  else if(r.tipo==='sino'){ctx.translate(c.x,c.topo-12);ctx.scale(s,s);ctx.rotate(Math.sin(u*22)*.55*(1-u));dGlow(0,8,44,C.yellow,a*.4);ctx.fillStyle=INK;ctx.fillRect(-2,-16,4,12);ctx.beginPath();ctx.moveTo(-16,20);ctx.quadraticCurveTo(-12,-12,0,-10);ctx.quadraticCurveTo(12,-12,16,20);ctx.closePath();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.fillStyle='#d9a84a';ctx.fill();ctx.beginPath();ctx.arc(0,23,4,0,TAU);ctx.fill()}
  else if(r.tipo==='gato'){const x=c.x-c.w*.55+c.w*1.1*u,y=c.topo+Math.abs(x-c.x)/(c.w*.55)*c.w*.2-4;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#0c0908';ctx.strokeStyle=C.yellow;ctx.lineWidth=1.4;const p=Math.sin(u*40)*3;
    ctx.beginPath();ctx.ellipse(0,-9,13,7,0,0,TAU);ctx.arc(13,-17,6.5,0,TAU);ctx.moveTo(9,-21);ctx.lineTo(10,-28);ctx.lineTo(14,-23);ctx.moveTo(15,-23);ctx.lineTo(19,-27);ctx.lineTo(19,-19);ctx.fill();
    ctx.strokeStyle='#0c0908';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-11,-10);ctx.quadraticCurveTo(-24,-12,-20,-26+p);ctx.moveTo(-7,-5);ctx.lineTo(-7+p,2);ctx.moveTo(7,-5);ctx.lineTo(7-p,2);ctx.stroke();ctx.fillStyle=C.yellow;ctx.fillRect(12,-18,2,2);ctx.fillRect(16,-18,2,2)}
  else{const y=c.topo-14-u*64;ctx.translate(c.x+Math.sin(u*9)*8,y);ctx.scale(s,s);dGlow(0,0,30,C.yellow,a*.7);ctx.fillStyle=BONE;ctx.strokeStyle=BONE;ctx.beginPath();ctx.ellipse(-4,6,7,5,-.4,0,TAU);ctx.fill();ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(2,5);ctx.lineTo(2,-18);ctx.quadraticCurveTo(14,-14,10,-4);ctx.stroke()}
  ctx.restore()}

/* o que a jornada já mudou na cidade */
function mnProgresso(){const o=loadSave(),g=[0,1,2].map(i=>SAGA.finais.length>0||SAGA.g1||!!(o&&o.outcomes&&o.outcomes[i])||!!(mnM().venc||[])[i]);
  return{guard:g,finais:['luz','selo','vazio'].filter(f=>SAGA.finais.includes(f)),saiu:SAGA.saiu>0}}
ouvir('venceu',e=>{const m=mnM();m.venc=m.venc||[];m.venc[e.i]=true;saveSaga()});
ouvir('zerou',()=>{mnM().venc=[];saveSaga()});
function mnCidade(s){const P_=mnProgresso(),k=LUM.k;if(!k)return;const pronto=s>1.4,a=clamp((s-1.4)*2,0,1);
  const torre=tela([0,-262,0],k),base=tela([0,-200,0],k);
  if(!pronto)return;
  if(P_.finais.includes('luz')){ctx.save();ctx.translate(torre.x,torre.y+40);ctx.scale(1,.55);dGlow(0,0,520,C.yellow,.2*a);ctx.restore()}
  dusk(.2);
  const casas=mnCasas(),dt=1/60;
  for(const c of casas){const sobre=UI.hover<0&&mnSobre(P.x,P.y),chao=P_.finais.includes('luz')?.45:0;let v=MN.luz[c.n]||0;const on=sobre&&sobre.n===c.n;v=on?Math.min(1,v+dt*7):Math.max(0,v-dt*.55);MN.luz[c.n]=v;const luz=Math.max(v,MN.reac&&MN.reac.n===c.n?1:0,chao);if(luz>.03)mnJanelas(c,luz*a)}
  // três lampiões na torre, um para cada guardião: apagado, ou aceso com a cor dele
  [[-74,C.orange],[0,C.cyan],[74,'#a984a6']].forEach(([dx,col],i)=>{const q=tela([dx*1.15,-200+Math.abs(dx)*.3,-70],k),on=P_.guard[i];ctx.strokeStyle='#8a7458';ctx.lineWidth=1.4;ctx.globalAlpha=a;ctx.beginPath();ctx.moveTo(torre.x+dx*.1,torre.y-8);ctx.lineTo(q.x,q.y-18*q.k);ctx.stroke();ctx.globalAlpha=1;if(on)dGlow(q.x,q.y,54*q.k+14,col,.75*a);lampS(q.x,q.y,.75*q.k+.12,on?col:null)});
  if(P_.finais.includes('selo')){const q=tela([0,-206,-40],k);dGlow(q.x,q.y,66,C.cyan,.7*a);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=INK;ctx.beginPath();ctx.arc(q.x,q.y-6*q.k,7*q.k,0,TAU);ctx.fill();ctx.fillRect(q.x-9*q.k,q.y,18*q.k,16*q.k);ctx.restore()}
  if(P_.finais.includes('vazio')){const q=tela([0,-300,-55],k),z=q.k*1.1;dGlow(q.x,q.y,80,C.red,.7*a);ctx.save();ctx.globalAlpha=a;ctx.translate(q.x,q.y+Math.sin(VT*1.4)*3);ctx.scale(z,z);ctx.fillStyle=C.yellow;ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-24,10);ctx.lineTo(-26,-16);ctx.lineTo(-11,-2);ctx.lineTo(0,-24);ctx.lineTo(11,-2);ctx.lineTo(26,-16);ctx.lineTo(24,10);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}
  if(P_.saiu)mnFalha(a);
  for(const c of casas)mnDesReac(c);
  // a luz da chama sobre a cidade
  ctx.save();ctx.translate(P.x,P.y);ctx.scale(1,.8);dGlow(0,0,170,C.yellow,.28*a);dGlow(0,0,66,C.orange,.3*a);ctx.restore()}
/* quem já saiu do jogo vê que ele é um: uma janela fantasma no céu e um cursor que passeia */
function mnFalha(a){const t=VT,x=806+Math.sin(t*.23)*14,y=92+Math.sin(t*.31)*8,pisca=CFG.red?1:(t%5.3<.14?0:1);ctx.save();ctx.globalAlpha=.55*a*pisca;ctx.strokeStyle='#c9d2cc';ctx.lineWidth=2;ctx.strokeRect(x-70,y-46,140,92);ctx.fillStyle='#3f5e8a';ctx.fillRect(x-68,y-44,136,17);ctx.fillStyle='#c9d2cc';for(let i=0;i<3;i++)ctx.fillRect(x+53-i*17,y-42,13,13);
  T('glitch.exe',x-62,y-35,11,'#e8eef0','left',.8*a*pisca,700,FT);ctx.globalAlpha=.8*a;const cx=x-150+Math.sin(t*.7)*90,cy=y+60+Math.cos(t*.9)*36;ctx.translate(cx,cy);ctx.fillStyle='#fff';ctx.strokeStyle='#000';ctx.beginPath();for(const[u,v]of[[0,0],[0,20],[5,15],[9,24],[13,22],[9,14],[16,14]])ctx.lineTo(u,v);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}

/* toque na tela inicial (chamado antes do menu) */
function mnTitulo(dt){if(MN.minf!==MINF&&UI.items[0]&&UI.items[0].titulo){const t=UI.t;mnMenuTitulo();UI.t=t}
  if(!In.click||G.introT<IN.end||G.credOpen||OV.kind)return;
  if(UI.items.some(m=>In.mx>=m.x&&In.mx<=m.x+m.w&&In.my>=m.y&&In.my<=m.y+m.h))return;
  const r=Math.max(30,mnDedo()*.55),l=mnLanternas().find(l=>dist(l.x,l.y,In.mx,In.my)<r);
  if(l){MN.lant[l.i]=G.t;
    if(MN.nota<7){const f=392*Math.pow(2,MEL[MN.nota]/12);A.tone(f,.8,'triangle',.13);A.tone(f*2,.4,'sine',.04);floatText(l.x,l.y-28,'♪',C.yellow,26,.9);burst(l.x,l.y,C.yellow,8,120,.5,3);MN.nota++}
    else{A.nz(.05,.04,900);floatText(l.x,l.y-28,'...',PAPER,22,1.2);MN.nota=0} // a última não toca
    In.click=false;return}
  const c=mnSobre(In.mx,In.my);if(c){mnReagir(c);MN.luz[c.n]=1;In.click=false}}

/* a chama nunca fica em cima da palavra: ao lado do botão apontado, como uma vela */
function mnChama(){const m=G.scene==='title'&&UI.hover>=0&&!OV.kind&&UI.items[UI.hover];
  if(m){ctx.font=font(m.fs||19,900,FT);const tw=Math.min(m.w-18,ctx.measureText(m.label).width);MN.fx=Math.max(m.x+2,m.x+m.w/2-tw/2-22);MN.fy=m.y+m.h/2-(m.sub?(MINF?14:9):0)+3}
  MN.fk=lerp(MN.fk,m?1:0,.3);ctx.save();if(MN.fk>.01)ctx.translate((MN.fx-P.x)*MN.fk,(MN.fy-P.y)*MN.fk);drawPlayer();ctx.restore()}

/* =================== O DIÁRIO (pausa) =================== */
const MN_ABAS=[['jogo','JOGO'],['papeis','DOCUMENTOS'],['memorias','MEMÓRIAS'],['enigma','ENIGMA']];
const MN_ESQ={x:36,y:98,w:440,h:532},MN_DIR={x:484,y:98,w:440,h:532},MN_TINTA='#2c211b';
const mnLidos=()=>mnM().lidos||(mnM().lidos=[]);
const mnNovos=()=>PAPEIS.filter(p=>temPapel(p.id)&&!mnLidos().includes(p.id));
function mnLer(id){if(temPapel(id)&&!mnLidos().includes(id)){mnLidos().push(id);saveSaga()}}
const mnDes=p=>p.des||dcDes(DC_FORMA[p.tipo]?p.tipo:'bilhete');
/* a miniatura inteira dentro de uma caixa */
function mnMini(p,cx,cy,w,h,a=1){const f=DC_FORMA[p.tipo]||DC_FORMA.bilhete,l=Math.min(w,h*f.w/f.h);mnDes(p)(ctx,cx,cy,l,a)}
function mnSilhueta(p,cx,cy,w,h){const f=DC_FORMA[p.tipo]||DC_FORMA.bilhete,l=Math.min(w,h*f.w/f.h),a=l*f.h/f.w;ctx.save();ctx.translate(cx,cy);ctx.fillStyle='rgba(60,42,30,.3)';ctx.fillRect(-l/2,-a/2,l,a);ctx.setLineDash([6,5]);ctx.strokeStyle='rgba(60,42,30,.65)';ctx.lineWidth=2;ctx.strokeRect(-l/2,-a/2,l,a);ctx.setLineDash([]);T('?',0,2,26,'rgba(60,42,30,.75)','center',1,900,FT);ctx.restore()}
/* grupos de papéis: por jogo e, no primeiro, por onde se acha */
function mnPaginas(){const g={};for(const p of PAPEIS){const pre=p.id.split('-')[0],k=(p.jogo||1)+'|'+(p.jogo===1||!p.jogo?({fita:'fita',mesa:'mesa'}[pre]||'doc'):'');(g[k]=g[k]||[]).push(p)}
  const nome=k=>{const[j,s]=k.split('|');return j==='1'?{doc:'NO MUNDO',fita:'NAS FITAS',mesa:'NO COMPUTADOR'}[s]:'GLITCH '+j},pg=[];
  for(const k of Object.keys(g).sort())for(let i=0;i<g[k].length;i+=12)pg.push({nome:nome(k),l:g[k].slice(i,i+12),todos:g[k]});return pg}
/* corta um texto longo em páginas: nunca sobra linha de fora */
function mnFolhas(t,w,size,altura){const ln=wrapChars(parseAcc(t),w,size),lh=Math.max(size*1.4,MINF*1.2),n=Math.max(1,Math.floor(altura/lh)),f=[];for(let i=0;i<ln.length;i+=n)f.push(ln.slice(i,i+n));return{f:f.length?f:[[]],lh}}

function mnItem(x,y,w,h,draw,cb,extra){return{x,y,w,h,stay:true,still:true,draw,cb,...extra}}
/* botão do diário: tira de papel */
function mnBot(x,y,w,h,label,cb,o={}){return mnItem(x,y,w,h,(m,hv,i)=>{const d=m.hq||0;ctx.save();ctx.translate(d*4,-d*3);if(m.fraco&&!hv)ctx.globalAlpha=.45;paper(m.x,m.y,m.w,m.h,hv?BONE:m.escuro?'#2b1f1c':'#efe4c8',hv?m.col:INK,hv?7:4,i+7);
  const cor=hv?INK:m.escuro?BONE:MN_TINTA,cy=m.y+m.h/2;if(m.sub){mnCabe(m.label,m.x+m.w/2,cy-(MINF?13:10),m.w-30,m.fs||24,cor);mnCabe(m.sub,m.x+m.w/2,cy+(MINF?19:15),m.w-24,13,hv?'#5a4a3e':m.escuro?'#cdbfa6':'#6b5a4c','center',FB,500)}else mnCabe(m.label,m.x+m.w/2,cy+1,m.w-24,m.fs||24,cor);ctx.restore()},cb,{label,col:C.orange,...o})}

function mnMontar(){const it=[],aba=MN.aba,h=Math.max(76,mnDedo()+1);
  if(MN.momento){ovSet([mnItem(0,0,W,H,()=>{},()=>{if(MN.t-MN.momento.t>3.2){MN.momento=null;mnMontar()}})]);return}
  if(MN.zoom){ovSet(mnItensZoom(h));return}
  const tabs=MN_ABAS.map(([id,n],i)=>mnItem(36+i*200,4,194,h,(m,hv)=>mnDesAba(m,hv,id,n),()=>{if(MN.aba!==id)mnVirar(id)}));
  const fecha=mnItem(844,4,80,h,(m,hv)=>{ctx.save();paper(m.x,m.y+(hv?0:6),m.w,m.h-6,hv?BONE:'#7a2a22',INK,5,4);const cx=m.x+m.w/2,cy=m.y+m.h/2+3;ctx.strokeStyle=hv?INK:BONE;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-13,cy-13);ctx.lineTo(cx+13,cy+13);ctx.moveTo(cx+13,cy-13);ctx.lineTo(cx-13,cy+13);ctx.stroke();ctx.restore()},()=>setPaused(false));
  if(aba==='jogo'){const x=524,w=360,o=loadSave(),luta=G.scene==='fight'&&!!boss&&boss.id<3&&!TT.on;
    let y=116;const bt=(label,cb,alt,o2)=>{it.push(mnBot(x,y,w,alt,label,cb,o2));y+=alt+(MINF?5:10)};
    const hh=Math.max(76,mnDedo()+1);
    bt('CONTINUAR',()=>setPaused(false),MINF?hh+4:92,{col:C.cyan,fs:32});
    bt('OPÇÕES',openOpt,hh,{col:C.violet});
    if(luta)bt(MN.conf?'RECOMEÇAR MESMO?':'RECOMEÇAR A LUTA',()=>{if(!MN.conf){MN.conf=true;mnRefaz();return}MN.conf=false;setPaused(false);G.talked=true;startBoss(G.bi)},hh,{col:C.yellow,sub:MN.conf&&!MINF?'o que se ganhou nesta luta se perde':''});
    const outra=CENAS[G.scene];/* fora do primeiro jogo, a história dele não cabe aqui */if(!outra)bt('A HISTÓRIA ATÉ AQUI',openStory,hh,{col:C.yellow});
    it.push(mnBot(x,Math.min(y+(MINF?0:14),626-hh),w,hh,'VOLTAR AO TÍTULO',()=>{setPaused(false);toTitle()},{col:C.red,escuro:true,sub:outra?outra.aoSair||'':o?'':'esta jornada ainda não tem ponto salvo',fs:22}));
    const sair=it.pop();ovSet(it.concat(tabs,fecha,sair));return}
  if(aba==='papeis')it.push(...mnItensPapeis(h));else if(aba==='memorias')it.push(...mnItensMem(h));else it.push(...mnItensEnigma(h));
  ovSet(it.concat(tabs,fecha))}
function ovSet(items){ovMenu('pause',items);OV.was=undefined}
function mnRefaz(){const t=OV.t;mnMontar();OV.t=t}
function mnAbrir(aba='jogo'){MN.aba=aba;MN.zoom=null;MN.momento=null;MN.arr=null;MN.conf=false;MN.virar=null;MN.pgt=0;mnEscolhePadrao();mnMontar()}
function mnEscolhePadrao(){const pg=mnPaginas(),novo=mnNovos()[0]||PAPEIS.find(p=>temPapel(p.id));MN.sel=novo?novo.id:null;MN.pag=Math.max(0,pg.findIndex(g=>novo&&g.l.includes(novo)));if(MN.aba==='papeis'&&novo)mnLer(novo.id);
  MN.mem=G.mem.length?G.mem[G.mem.length-1]:null}
/* troca de aba: a folha velha vira */
function mnVirar(id){const de=MN_ABAS.findIndex(a=>a[0]===MN.aba),para=MN_ABAS.findIndex(a=>a[0]===id);
  if(!CFG.red){let c=MN.snap||(MN.snap=document.createElement('canvas'));c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);MN.virar={t:MN.t,dir:para>de?1:-1}}
  MN.aba=id;MN.pgt=0;MN.conf=false;if(id==='papeis'){if(MN.sel&&temPapel(MN.sel))mnLer(MN.sel);else mnEscolhePadrao()}A.nz(.22,.07,2400);A.nz(.14,.05,900);mnRefaz()}

/* ---------- o livro ---------- */
function mnLivro(t){const sombra=ctx.createRadialGradient(W/2,H*.56,100,W/2,H*.56,620);sombra.addColorStop(0,'rgba(8,6,5,.25)');sombra.addColorStop(1,'rgba(8,6,5,.82)');ctx.fillStyle=sombra;cheia();
  dGlow(W/2,H*.5,520,C.orange,.09+.012*Math.sin(VT*5));
  paper(18,84,924,552,'#5a2a22',INK,8,21);paper(24,90,912,540,'#6b3428','#3a1a14',0,22);
  for(let i=4;i>0;i--){paper(36-i*2,98+i*2.2,440,528,i%2?'#cbb98f':'#ddcda6',INK,0,30+i);paper(484+i*2,98+i*2.2,440,528,i%2?'#cbb98f':'#ddcda6',INK,0,34+i)}
  for(const[p,s]of[[MN_ESQ,31],[MN_DIR,33]])paper(p.x,p.y,p.w,p.h,PAPER,'rgba(60,40,28,.35)',0,s);
  const g=ctx.createLinearGradient(430,0,530,0);g.addColorStop(0,'rgba(70,40,24,0)');g.addColorStop(.42,'rgba(70,40,24,.3)');g.addColorStop(.5,'rgba(30,16,10,.55)');g.addColorStop(.58,'rgba(70,40,24,.3)');g.addColorStop(1,'rgba(70,40,24,0)');ctx.fillStyle=g;ctx.fillRect(430,100,100,524);
  // a fita marcadora
  ctx.fillStyle='#a5301f';ctx.beginPath();ctx.moveTo(470,624);ctx.lineTo(492,624);ctx.lineTo(494+Math.sin(VT*1.4)*3,648);ctx.lineTo(482,640);ctx.lineTo(470+Math.sin(VT*1.4)*3,650);ctx.fill()}
function mnDesAba(m,hv,id,n){const on=MN.aba===id,y=m.y+(on?0:hv?3:9),col={jogo:'#c9573a',papeis:'#d9a84a',memorias:'#6fa08a',enigma:'#8a6a9c'}[id];
  ctx.save();ctx.fillStyle=INK;ctx.beginPath();ctx.moveTo(m.x-2,y+m.h+6);ctx.lineTo(m.x+8,y-2);ctx.lineTo(m.x+m.w-8,y-2);ctx.lineTo(m.x+m.w+2,y+m.h+6);ctx.fill();
  ctx.fillStyle=on?PAPER:hv?BONE:col;ctx.beginPath();ctx.moveTo(m.x+1,y+m.h+6);ctx.lineTo(m.x+10,y+1);ctx.lineTo(m.x+m.w-10,y+1);ctx.lineTo(m.x+m.w-1,y+m.h+6);ctx.fill();
  if(on){ctx.fillStyle=col;ctx.fillRect(m.x+12,y+4,m.w-24,7)}
  mnCabe(n,m.x+m.w/2,m.y+m.h/2+(on?3:8),m.w-28,22,INK);
  if(id==='papeis'&&mnNovos().length){const x=m.x+m.w-18,yy=y+16;dGlow(x,yy,26,C.red,.8);ctx.fillStyle='#c23a2c';ctx.beginPath();ctx.arc(x,yy,8+Math.sin(VT*4),0,TAU);ctx.fill();ctx.strokeStyle=BONE;ctx.lineWidth=2;ctx.stroke()}
  ctx.restore()}

/* ---------- aba JOGO: a cidade salta do papel ---------- */
let MN_POP=null;
function mnPopPecas(){if(MN_POP)return MN_POP;const cs=[[-118,34,54,70,'#b4684a','#8a3a26'],[-62,58,46,96,'#c7a36a','#94512c'],[64,54,50,84,'#8f9c84','#6b3424'],[122,24,58,62,'#b4684a','#7a4a2c'],[-18,86,40,60,'#a9885c','#8a3a26']];
  return MN_POP={base:[chapa([[-200,0,-70],[200,0,-70],[200,0,120],[-200,0,120]],'#c3ab78',{e:.66})],
    casas:cs.map(([x,z,w,h,c,t],i)=>({x,z,i,p:casa(w,h,42,c,t,(a,b)=>(a+b+i)%3===0,i)})),
    torre:[torno(6,26,22,140,0,0,0,'#a9785a'),torno(6,32,32,9,0,-140,0,'#c7a36a'),torno(6,30,2,58,0,-149,0,'#8a3a26'),bloco(13,19,13,0,-118,-20,'#f0c65a',{e:1.1})],
    trigo:Array.from({length:26},(_,i)=>torno(3,5,1,22+i%4*7,-180+i*14.4+(i%3)*4,0,-52-(i%5)*5,i%2?'#c9993f':'#d9a84a'))}}
function mnPop(t){const P_=mnPopPecas(),u=a=>Ez.back(clamp((t-a)/.55,0,1)),l=[],k=olho({x:0,y:-250,z:-470,rx:.4,ry:CFG.red?0:Math.sin(VT*.5)*.035+(In.mx-W/2)/W*.09,h:.5,f:620,far:9000,fc:'#e4d6b8'});
  const em=(ps,x,z,a)=>{const q=u(a);l.push(...poe(ps,x,0,z,1,0,(1-q)*Math.PI/2*.98))};
  em(P_.torre,0,40,.1);P_.casas.forEach((c,i)=>em(c.p,c.x,c.z,.18+i*.07));for(const s of P_.trigo)em([s],0,0,.35);
  ctx.save();ctx.beginPath();ctx.rect(MN_ESQ.x,210,MN_ESQ.w,336);ctx.clip();ctx.translate(MN_ESQ.x+MN_ESQ.w/2-W/2,96);entalha(ctx,P_.base,l,k,[[-300,-420,-300,700,.9],[120,-200,-160,300,.4]],.3);
  const f=tela([0,-226,40],k),q=u(.55);if(q>0){dGlow(f.x,f.y,60*q,C.orange,.8);flame(f.x,f.y+6,11*q,C.yellow,VT)}ctx.restore()}
function mnOnde(){const s=G.scene;if(s==='mapa')return'Candúrnia, andando no escuro';if(s==='mesa')return'O computador de Ivo';if(s==='fight'&&boss)return TT.on?'O espantalho do trigal':boss.name;const o=loadSave();return o?STAGES[o.stage].n:'Candúrnia'}
function mnPagJogo(t){titleIn('PAUSA',MN_ESQ.x+MN_ESQ.w/2,156,48,'#7a2416',t-.05);const x=MN_ESQ.x+MN_ESQ.w/2;
  mnCabe(mnOnde(),x,200,MN_ESQ.w-60,18,MN_TINTA,'center',FB,700);mnPop(t);
  const vivo=G.scene==='fight'||G.scene==='mapa';const l=[];if(vivo&&G.mem.length)l.push('memórias '+G.mem.length+' de 9');const n=PAPEIS.filter(p=>temPapel(p.id)).length;l.push('papéis '+n+' de '+PAPEIS.length);
  mnCabe(l.join('   '),x,574,MN_ESQ.w-60,16,'#6b5a4c','center',FB,500);if(mnNovos().length)mnCabe('há papel novo em DOCUMENTOS',x,604,MN_ESQ.w-50,15,'#a5301f','center',FB,700)}

/* ---------- aba DOCUMENTOS ---------- */
const mnDocAlt=()=>MN.sel&&temPapel(MN.sel)?papel(MN.sel):null;
function mnTextoDoc(p){const y0=MINF?340:356,y1=MINF?534:542;return{y0,y1,...mnFolhas(p.t,MN_DIR.w-44,17,y1-y0)}}
function mnItensPapeis(h){const pg=mnPaginas(),it=[];MN.pag=clamp(MN.pag,0,Math.max(0,pg.length-1));const g=pg[MN.pag];if(!g)return it;
  g.l.forEach((p,i)=>{const x=52+(i%4)*104,y=146+(i/4|0)*104;it.push(mnItem(x,y,96,96,(m,hv)=>{const on=MN.sel===p.id,tem=temPapel(p.id);ctx.save();if(on||hv){paper(m.x+2,m.y+2,m.w-4,m.h-4,hv?BONE:'#f4ead0',on?'#a5301f':INK,4,i+2)}
    if(tem){mnMini(p,m.x+m.w/2,m.y+m.h/2,76,72);if(!mnLidos().includes(p.id)){ctx.fillStyle='#c23a2c';ctx.beginPath();ctx.arc(m.x+m.w-14,m.y+14,8+Math.sin(VT*4),0,TAU);ctx.fill();ctx.strokeStyle=BONE;ctx.lineWidth=2;ctx.stroke()}}
    else mnSilhueta(p,m.x+m.w/2,m.y+m.h/2,70,70);ctx.restore()},()=>{MN.sel=p.id;MN.pgt=0;mnLer(p.id);mnRefaz()},{doc:p.id}))});
  if(pg.length>1){const seta=(x,s,d)=>it.push(mnBot(x,MINF?545:556,h,Math.min(h,70+(MINF?8:0)),s,()=>{MN.pag=(MN.pag+d+pg.length)%pg.length;const l=pg[MN.pag].l,a=l.find(p=>temPapel(p.id));MN.sel=(a||l[0]).id;MN.pgt=0;mnLer(MN.sel);A.nz(.12,.05,2400);mnRefaz()},{fs:30}));seta(52,'‹',-1);seta(468-h,'›',1)}
  const p=mnDocAlt();if(p){const tx=mnTextoDoc(p),y=MINF?546:556,a=Math.min(h,76);MN.pgt=clamp(MN.pgt,0,tx.f.length-1);
    it.push(mnBot(500,y,196,a,'LER MAIOR',()=>{MN.zoom={id:p.id,i:0};mnRefaz()},{fs:22,zoom:true}));
    if(tx.f.length>1)it.push(mnBot(712,y,196,a,'MAIS TEXTO ›',()=>{MN.pgt=(MN.pgt+1)%tx.f.length;A.nz(.1,.05,2400)},{fs:22,mais:true}));
    it.push(mnItem(500,MINF?312:322,408,MINF?226:222,()=>{},()=>{MN.zoom={id:p.id,i:0};mnRefaz()},{area:true}))}
  return it}
function mnPagPapeis(){const pg=mnPaginas(),g=pg[MN.pag],x=MN_ESQ.x+MN_ESQ.w/2;if(!g)return;mnCabe(g.nome,x,122,360,26,'#7a2416');
  const tem=g.todos.filter(p=>temPapel(p.id)).length;mnCabe(tem+' de '+g.todos.length,x,pg.length>1?(MINF?590:582):590,150,17,'#6b5a4c','center',FB,700);if(pg.length>1)mnCabe((MN.pag+1)+' / '+pg.length,x,pg.length>1?612:590,120,14,'#6b5a4c','center',FB,500);
  const cx=MN_DIR.x+MN_DIR.w/2,p=mnDocAlt();
  if(!p){const q=MN.sel&&papel(MN.sel);if(q)mnSilhueta(q,cx,236,210,170);mnCabe(q?'Ainda não achado.':'Nenhum papel ainda.',cx,384,380,28,'#7a2416');
    drawRuns(wrapChars(parseAcc(q?'Ele continua onde alguém o deixou.':'Os papéis ficam pelo caminho. Nada obriga a pegar, mas *tudo o que você achar fica aqui*.'),370,18),cx,430,27,18,999,MN_TINTA,'#a5301f','center');return}
  dGlow(cx,188,170,C.orange,.18);ctx.save();ctx.translate(cx,MINF?178:188);ctx.rotate(Math.sin(VT*.9)*.018);mnMini(p,0,0,250,MINF?140:164);ctx.restore();
  mnCabe(p.n,cx,MINF?285:296,MN_DIR.w-50,26,'#7a2416');
  const tx=mnTextoDoc(p),i=clamp(MN.pgt,0,tx.f.length-1);drawRuns(tx.f[i],MN_DIR.x+22,tx.y0+10,tx.lh,17,999,MN_TINTA,'#a5301f','left');
  if(tx.f.length>1)T((i+1)+' / '+tx.f.length,MN_DIR.x+MN_DIR.w-22,MINF?312:326,13,'#6b5a4c','right',1,700)}
/* a folha ampliada */
function mnZoomTexto(){const p=papel(MN.zoom.id);return{p,...mnFolhas(p.t,720,25,MINF?250:262)}}
function mnItensZoom(h){const z=mnZoomTexto(),it=[],y=628-h-6;it.push(mnBot(W/2-130,y,260,h,'FECHAR',()=>{MN.zoom=null;mnRefaz()},{col:C.cyan}));
  if(z.f.length>1){it.push(mnBot(120,y,150,h,'‹ ANTES',()=>{MN.zoom.i=(MN.zoom.i+z.f.length-1)%z.f.length},{fs:22}));it.push(mnBot(690,y,150,h,'DEPOIS ›',()=>{MN.zoom.i=(MN.zoom.i+1)%z.f.length},{fs:22}))}
  return it}
function mnPagZoom(){const z=mnZoomTexto(),i=clamp(MN.zoom.i,0,z.f.length-1);ctx.fillStyle='rgba(10,8,8,.9)';cheia();paper(70,12,820,610,PAPER,C.orange,9,17);
  mnMini(z.p,W/2,104,240,130);mnCabe(z.p.n,W/2,212,760,32,'#7a2416');drawRuns(z.f[i],W/2-360,276,z.lh,25,999,MN_TINTA,'#a5301f','left');if(z.f.length>1)T((i+1)+' / '+z.f.length,866,240,15,'#6b5a4c','right',1,700)}

/* ---------- aba MEMÓRIAS: o mapa de Candúrnia ---------- */
const mnNoMapa=q=>[56+(q.x+860)/1720*400,612-q.y*.16];
function mnItensMem(){return G.mem.filter(i=>MEMS[i]).map(i=>{const[x,y]=mnNoMapa(MEMS[i]);return mnItem(x-37,y-37,74,74,(m,hv)=>{const on=MN.mem===i,cx=m.x+m.w/2,cy=m.y+m.h/2;ctx.save();ctx.fillStyle=on?'#a5301f':hv?C.orange:INK;ctx.beginPath();ctx.arc(cx,cy,35,0,TAU);ctx.fill();ctx.fillStyle=on?'#6a4a36':'#54402f';ctx.beginPath();ctx.arc(cx,cy,30,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(cx,cy,30,0,TAU);ctx.clip();mnFigura(i,cx,cy+22,.56);ctx.restore()},()=>{MN.mem=i;mnRefaz()},{mem:i})})}
function mnFigura(i,x,y,s){const q=MEMS[i];mpFig(q.k,x,q.k==='mesa'||q.k==='cama'?y+86*s*.55:y,s,G.t+i,true)}
function mnPagMem(){const x=MN_ESQ.x+MN_ESQ.w/2;mnCabe('MEMÓRIAS',x,120,300,26,'#7a2416');
  const rua=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo(a+30,(b+d)/2,c,d);ctx.stroke()};ctx.save();ctx.lineCap='round';ctx.strokeStyle='rgba(122,90,58,.28)';ctx.lineWidth=20;rua(x,620,x,452);rua(x,452,x,286);rua(x,286,x,138);
  ctx.strokeStyle='rgba(60,42,30,.55)';ctx.lineWidth=2;ctx.setLineDash([7,8]);for(const z of[1010,2100]){const y=612-z*.16;ctx.beginPath();ctx.moveTo(60,y);ctx.lineTo(452,y);ctx.stroke()}ctx.setLineDash([]);
  T('o trigal',60,600,15,'#6b5a4c','left',1,700);T('a cidade',60,436,15,'#6b5a4c','left',1,700);T('o jardim',60,262,15,'#6b5a4c','left',1,700);
  const zona=G.scene==='mapa'?MP.z:2;MEMS.forEach((q,i)=>{if(G.mem.includes(i)||q.z>zona||!G.mem.some(j=>MEMS[j].z===q.z))return;const[a,b]=mnNoMapa(q);T('?',a,b,24,'rgba(60,42,30,.45)','center',1,900,FT)});ctx.restore();
  const cx=MN_DIR.x+MN_DIR.w/2,q=MN.mem!==null&&G.mem.includes(MN.mem)&&MEMS[MN.mem];
  if(!q){flame(cx,256,16,C.orange,VT);mnCabe('Nada lembrado ainda.',cx,330,380,28,'#7a2416');drawRuns(wrapChars(parseAcc('Ande por Candúrnia. *Onde a sua luz chega, as coisas lembram.*'),370,18),cx,376,27,18,999,MN_TINTA,'#a5301f','center');return}
  ctx.save();ctx.fillStyle='#241a18';ctx.beginPath();ctx.arc(cx,232,104,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(cx,232,100,0,TAU);ctx.clip();dGlow(cx,232,130,C.orange,.4);mnFigura(MN.mem,cx,q.k==='sino'?330:294,q.k==='sino'?1:1.5);ctx.restore();
  mnCabe(q.n,cx,368,390,27,'#7a2416');const t=mnFolhas(q.t,390,18,200);drawRuns(t.f.flat(),MN_DIR.x+26,408,t.lh,18,999,MN_TINTA,'#a5301f','left');mnCabe(G.mem.length+' de 9 nesta jornada',cx,606,300,15,'#6b5a4c','center',FB,500)}

/* ---------- aba ENIGMA ---------- */
const MN_BANDEJA=['m3','m1','m4','m2'];
const mnVaga=i=>({x:54+i*216+(i>1?4:0),y:236,w:204,h:100}),mnSolta_=i=>({x:54+i*216+(i>1?4:0),y:436,w:204,h:100});
const mnPeca=id=>ENIGMA_MESTRE.pecas.find(p=>p.id===id);
function mnFicha(r,id,hv,rot,a=1){const p=mnPeca(id);ctx.save();ctx.translate(r.x+r.w/2,r.y+r.h/2);ctx.rotate(rot);ctx.globalAlpha=a;paper(-r.w/2+6,-r.h/2+10,r.w-12,r.h-20,hv?BONE:'#f4ead0',hv?C.orange:'#3a2a20',hv?8:5,p.id.charCodeAt(1));mnCabe(p.t,0,2,r.w-36,31,INK,'center',FT,900,a);ctx.restore()}
function mnColoca(id,vaga){const S_=MN.slots,de=S_.indexOf(id);if(vaga===undefined)vaga=S_.indexOf(null);if(vaga<0)return;const antes=S_[vaga];if(de>=0)S_[de]=antes;S_[vaga]=id;A.nz(.07,.08,1800);A.tone(330+vaga*55,.14,'triangle',.07);
  if(S_.every(Boolean)){if(ENIGMA_MESTRE.tentar(S_)){MN.momento={t:MN.t};MN.arr=null;mnRefaz()}else{MN.erro=MN.t;A.tone(150,.4,'sine',.1,0,.7);A.nz(.2,.08,700)}}}
function mnTira(i){if(MN.slots[i]){MN.slots[i]=null;A.nz(.06,.06,2600)}}
function mnPega(id,origem){if(ENIGMA_MESTRE.resolvido()||MN.t-MN.erro<.9||!ENIGMA_MESTRE.tem(id))return;
  if(MN.segura)MN.arr={id,origem,x:In.mx,y:In.my};else if(origem>=0)mnTira(origem);else if(!MN.slots.includes(id))mnColoca(id);mnRefaz()}
function mnSoltar(){const a=MN.arr;if(!a||OV.kind!=='pause')return void(MN.arr=null);MN.arr=null;
  if(Math.hypot(In.mx-a.x,In.my-a.y)<14){if(a.origem>=0)mnTira(a.origem);else if(!MN.slots.includes(a.id))mnColoca(a.id)}
  else{const v=[0,1,2,3].find(i=>{const r=mnVaga(i);return In.mx>=r.x-6&&In.mx<=r.x+r.w+6&&In.my>=r.y-30&&In.my<=r.y+r.h+30});if(v!==undefined)mnColoca(a.id,v);else if(a.origem>=0)mnTira(a.origem)}
  mnRefaz()}
function mnItensEnigma(){const it=[];if(ENIGMA_MESTRE.resolvido()){it.push(mnBot(W/2-150,470,300,Math.max(76,mnDedo()+1),'OUVIR DE NOVO',()=>{MN.momento={t:MN.t};mnRefaz()},{col:C.cyan}));return it}
  for(let i=0;i<4;i++){const r=mnVaga(i);it.push(mnItem(r.x,r.y,r.w,r.h,(m,hv)=>{const id=MN.slots[i],tre=Math.max(0,1-(MN.t-MN.erro)/.7),dx=CFG.red?0:Math.sin(MN.t*40+i)*tre*7;ctx.save();ctx.translate(dx,0);ctx.setLineDash([9,7]);ctx.lineWidth=2.5;ctx.strokeStyle=tre>0?'#c23a2c':hv?C.orange:'rgba(60,42,30,.6)';ctx.strokeRect(m.x+6,m.y+10,m.w-12,m.h-20);ctx.setLineDash([]);
      if(id&&!(MN.arr&&MN.arr.id===id))mnFicha(m,id,hv,(i%2?.02:-.02));else T(String(i+1),m.x+m.w/2,m.y+m.h/2,30,'rgba(60,42,30,.35)','center',1,900,FT);ctx.restore()},()=>{const id=MN.slots[i];if(id)mnPega(id,i)},{vaga:i}))}
  MN_BANDEJA.forEach((id,i)=>{const r=mnSolta_(i);it.push(mnItem(r.x,r.y,r.w,r.h,(m,hv)=>{const tem=ENIGMA_MESTRE.tem(id),usado=MN.slots.includes(id)||MN.arr&&MN.arr.id===id;
      if(!tem){ctx.save();ctx.setLineDash([5,6]);ctx.lineWidth=2;ctx.strokeStyle='rgba(60,42,30,.45)';ctx.fillStyle='rgba(60,42,30,.14)';ctx.beginPath();[[16,22],[m.w-30,14],[m.w-14,m.h-30],[m.w*.6,m.h-14],[24,m.h-22]].forEach(([a,b],j)=>j?ctx.lineTo(m.x+a,m.y+b):ctx.moveTo(m.x+a,m.y+b));ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();T('?',m.x+m.w/2,m.y+m.h/2,34,'rgba(60,42,30,.6)','center',1,900,FT)}
      else if(!usado)mnFicha(m,id,hv,[-.05,.04,-.02,.06][i]+Math.sin(VT*1.2+i)*.008)},()=>{if(!MN.slots.includes(id))mnPega(id,-1)},{peca:id}))});
  return it}
function mnPagEnigma(){mnCabe('O ENIGMA',MN_ESQ.x+MN_ESQ.w/2,128,380,34,'#7a2416');
  const feito=ENIGMA_MESTRE.resolvido(),faltam=ENIGMA_MESTRE.pecas.filter(p=>!ENIGMA_MESTRE.tem(p.id)).length,cx=MN_DIR.x+MN_DIR.w/2;
  drawRuns(wrapChars(parseAcc(feito?'A frase está montada. *Ela não some mais.*':'Quem escreveu cortou uma frase em pedaços e guardou cada um num papel.'),380,17),cx,128-(MINF?14:10),MINF?28:24,17,999,MN_TINTA,'#a5301f','center');
  if(feito){ENIGMA_MESTRE.certo.forEach((id,i)=>mnFicha(mnVaga(i),id,false,i%2?.02:-.02));mnCabe('ISTO É UM JOGO. ELA NÃO ERA.',W/2,392,800,30,'#7a2416');return}
  const msg=MN.t-MN.erro<1.6?'Não é essa a ordem.':faltam?(faltam===4?'Nenhum pedaço ainda. Procure nos papéis do mundo.':'Faltam '+faltam+(faltam>1?' pedaços.':' pedaço.')+' Procure nos papéis do mundo.'):'Arraste ou toque nos pedaços, na ordem.';
  mnCabe(msg,cx,198,400,17,MN.t-MN.erro<1.6?'#a5301f':'#5a4a3e','center',FB,700);mnCabe('monte a frase',MN_ESQ.x+MN_ESQ.w/2,198,300,17,'#5a4a3e','center',FB,500);
  ctx.strokeStyle='rgba(60,42,30,.25)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(60,390);ctx.lineTo(444,390);ctx.moveTo(516,390);ctx.lineTo(900,390);ctx.stroke()}
/* o momento: a frase se escreve no escuro, uma tecla presa soa, e a tela falha uma vez */
function mnPagMomento(){const u=MN.t-MN.momento.t,m=MN.momento;ctx.fillStyle=`rgba(6,5,6,${clamp(u*2.4,0,1)})`;cheia();
  const um=(k,a,fn)=>{if(u>=a&&!m[k]){m[k]=1;fn()}};
  um('n1',.5,()=>{A.tone(392,4.5,'sine',.12);A.tone(784,2.5,'sine',.03)});um('n2',2.6,()=>{A.tone(98,2.4,'triangle',.2,0,.8);A.nz(.35,.12,500);if(!CFG.red){G.aberr=.8}});um('n3',4.2,()=>A.tone(440,2.5,'sine',.08));
  const escreve=(s,y,a,col,sz)=>{const n=Math.floor(clamp((u-a)*14,0,s.length));if(!n)return;ctx.font=font(sz,900,FT);const tw=ctx.measureText(s).width;T(s.slice(0,n),W/2-tw/2,y,sz,col,'left',1,900,FT)};
  const falha=!CFG.red&&(u>2.55&&u<2.95||u%3.1<.08&&u>3);
  if(falha)for(let i=0;i<5;i++){ctx.fillStyle=hexA(i%2?C.red:C.cyan,.35);ctx.fillRect(-VX,rnd(0,H),W+2*VX,rnd(2,14))}
  ctx.save();if(falha)ctx.translate(rnd(-12,12),0);escreve('ISTO É UM JOGO.',260,.7,BONE,64);escreve('ELA NÃO ERA.',370,2.6,'#e0503c',64);ctx.restore();
  if(u>3.8){const a=clamp((u-3.8)*1.5,0,1);flame(W/2,490,12,C.cyan,VT);dGlow(W/2,490,90,C.yellow,.4*a);T((TOUCH?'toque':'clique')+' para voltar ao diário',W/2,580,17,BONE,'center',a*.8)}}

/* ---------- ligação com a pausa ---------- */
function mnDesenha(){const t=OV.t;
  if(MN.momento)return void mnPagMomento();if(MN.zoom)return void mnPagZoom();
  mnLivro(t);
  if(MN.aba==='jogo')mnPagJogo(t);else if(MN.aba==='papeis')mnPagPapeis();else if(MN.aba==='memorias')mnPagMem();else mnPagEnigma()}
/* depois dos botões: a ficha na mão e a folha virando */
function mnDepois(){if(OV.kind!=='pause')return;
  if(MN.arr)mnFicha({x:In.mx-102,y:In.my-50,w:204,h:100},MN.arr.id,true,.04);
  const v=MN.virar;if(!v)return;const k=(MN.t-v.t)/.45;if(k>=1||k<0){MN.virar=null;return}
  const pedaco=(x,w,dx,dw)=>{if(dw<.5)return;ctx.drawImage(MN.snap,(x+VX)*EP,(98+VY)*EP,w*EP,532*EP,dx,98,dw,532)},meio=480,L=444,th=Ez.io(k)*Math.PI,c=Math.cos(th),d=v.dir;
  const velhaFica=d>0?[36,L,36]:[meio,L,meio];pedaco(velhaFica[0],velhaFica[1],velhaFica[2],L); // a metade onde a folha vai pousar ainda é a velha
  if(c>0){const w=L*c;if(d>0)pedaco(meio,L,meio,w);else pedaco(36,L,meio-w,w);const g=ctx.createLinearGradient(d>0?meio:meio-w,0,d>0?meio+w:meio,0);g.addColorStop(0,'rgba(40,24,14,.05)');g.addColorStop(1,`rgba(40,24,14,${.45*(1-c)})`);ctx.fillStyle=g;ctx.fillRect(d>0?meio:meio-w,98,w,532)}
  else{const w=-L*c,x=d>0?meio-w:meio;ctx.fillStyle=PAPER;ctx.fillRect(x,98,w,532);const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(d>0?0:1,'rgba(40,24,14,.4)');g.addColorStop(d>0?1:0,'rgba(40,24,14,.04)');ctx.fillStyle=g;ctx.fillRect(x,98,w,532);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(x,98,w,532)}}
/* a chama-cursor, sem cobrir o que se lê */
function mnCursor(){const m=OV.hover>=0&&OV.items[OV.hover];
  if(MN.momento||MN.arr)return;
  if(m&&m.label){const dentro=m.w>=250;wisp0(dentro?m.x+26:m.x+6,dentro?m.y+m.h/2+3:m.y+6,.8);return}
  if(m){wisp0(Math.min(In.mx+16,W-8),Math.min(In.my+20,H-8),.6);return}
  wisp0(In.mx,In.my,.9)}
/* o relógio do diário */
function mnTique(dt){MN.t+=dt;if(OV.kind==='pause'){if(MN.t-MN.erro>.9&&MN.erro>0){MN.erro=-9;MN.slots=[null,null,null,null];mnRefaz()}if(MN.arr&&!MN.segura)mnSoltar()}}
/* ESC fecha primeiro o que está por cima */
function mnEsc(){if(OV.kind!=='pause')return false;if(MN.momento){MN.momento=null;mnRefaz();return true}if(MN.zoom){MN.zoom=null;mnRefaz();return true}return false}

/* ---------- aviso discreto de papel novo ---------- */
ouvir('porcima',()=>{if(!(G.scene==='mapa'&&!MP.ver&&!MP.foco&&MP.t>7||G.scene==='mesa'&&MS.modo==='sala')||!mnNovos().length)return;const x=26,y=26;ctx.save();paper(x,y,22,28,PAPER,INK,3,5);ctx.fillStyle='#8a7458';for(let i=0;i<3;i++)ctx.fillRect(x+4,y+7+i*6,14,2);ctx.fillStyle='#c23a2c';ctx.beginPath();ctx.arc(x+22,y+2,5+Math.sin(VT*4),0,TAU);ctx.fill();ctx.restore();
  T('papel novo no diário ('+(TOUCH?'II':'ESC')+')',x+34,y+15,13,BONE,'left',.75,700)});

/* ---------- mouse/dedo e teclado ---------- */
addEventListener('pointerdown',()=>{MN.segura=true});
addEventListener('pointerup',()=>{MN.segura=false;mnSoltar()});
addEventListener('pointercancel',()=>{MN.segura=false;MN.arr=null});
/* setas andam de botão em botão (a chama vai junto); Enter escolhe */
function mnSeta(dx,dy){const l=(OV.kind?OV.items:UI.items).filter(m=>!m.locked&&!m.area);if(!l.length)return;
  const c=m=>[m.x+m.w/2,m.y+m.h/2],aqui=l.find(m=>In.mx>=m.x&&In.mx<=m.x+m.w&&In.my>=m.y&&In.my<=m.y+m.h);let alvo=null,q=1e9;
  if(!aqui)alvo=l[0];else{const[ax,ay]=c(aqui);for(const m of l){if(m===aqui)continue;const[bx,by]=c(m),f=(bx-ax)*dx+(by-ay)*dy,o=Math.abs((bx-ax)*dy)+Math.abs((by-ay)*dx);if(f>4&&f+o*2.2<q){q=f+o*2.2;alvo=m}}
    if(!alvo){const i=l.indexOf(aqui);alvo=l[(i+(dx+dy>0?1:-1)+l.length)%l.length]}}
  [In.mx,In.my]=c(alvo)}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],diario=!!OV.kind,titulo=G.scene==='title'&&G.introT>=IN.end&&!G.credOpen;
  if(!diario&&!titulo)return;
  if(d){mnSeta(...d);e.preventDefault()}
  else if(diario&&(e.key==='Enter'||e.key===' ')&&!e.repeat){if(MN.momento)In.click=true,[In.mx,In.my]=[W/2,H/2];else if(OV.hover>=0)In.click=true}
  else if(e.key==='Tab'&&OV.kind==='pause'&&!MN.zoom&&!MN.momento){const i=MN_ABAS.findIndex(a=>a[0]===MN.aba);mnVirar(MN_ABAS[(i+(e.shiftKey?3:1))%4][0]);e.preventDefault()}});
