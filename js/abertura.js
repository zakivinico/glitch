'use strict';
/* GLITCH — abertura: um fósforo riscado no escuro talha o nome do jogo e acende a cidade */
const IN={end:5.3,carve:[1.35,3.35],stamp:3.55,chip:0,did:{}};
const PLX={x:0,y:0}; // paralaxe suave seguindo o cursor
function parUpdate(dt){const k=1-Math.exp(-3*dt);PLX.x=lerp(PLX.x,(In.mx-W/2)/W,k);PLX.y=lerp(PLX.y,(In.my-H/2)/H,k)}
function introStart(full){G.introT=full?0:IN.end;IN.did=full?{}:{s:1,r:1,c:1};IN.carving=false}
const flameAt=t=>{const k=clamp((t-IN.carve[0])/(IN.carve[1]-IN.carve[0]),0,1);return{x:lerp(214,752,Ez.io(k)),y:205+Math.sin(k*30)*46*Math.sin(k*Math.PI)}};
function titleUpdate(dt){
  const t=G.introT+=dt;parUpdate(dt);
  if(t<IN.end){
    if((In.click||In.key||In.skip)&&t>.25){G.introT=IN.end;In.click=In.key=false;fx.length=0;P.x=In.mx;P.y=In.my;return}
    if(!IN.did.s&&t>.8){IN.did.s=1;A.nz(.35,.14,2400);G.flash=.25;G.flashCol=C.yellow;burst(214,205,C.yellow,18,260,.6,3)}
    if(!IN.did.r&&t>.45){IN.did.r=1;A.nz(.3,.08,5000)}
    const f=flameAt(t);
    if(t>IN.carve[0]&&t<IN.carve[1]){IN.chip-=dt;if(IN.chip<=0){IN.chip=.035;A.ok('goiva',.09)&&A.nz(.05,.05,rnd(1500,3200));
      const a=rnd(-2.6,-.4),v=rnd(80,320);fx.push({k:2,x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.6,1.1),max:1.1,col:Math.random()<.3?C.orange:'#d8c39a',r:rnd(3,8),a:rnd(0,6),va:rnd(-9,9)})}}
    if(!IN.did.c&&t>IN.stamp){IN.did.c=1;A.stamp();A.boom();G.shake=12;G.zoom=1.6;G.flash=.3;G.flashCol=C.orange;for(let i=0;i<34;i++){const a=rnd(0,TAU),v=rnd(120,520);fx.push({k:2,x:W/2+Math.cos(a)*200,y:205+Math.sin(a)*90,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,life:rnd(.7,1.5),max:1.5,col:pick(['#a63c26','#d8c39a',C.yellow]),r:rnd(3,9),a:rnd(0,6),va:rnd(-9,9)})}}
    return}
  updateMenu(dt)}
function titleBg(t){
  const cx=W/2,cy=205,px=-PLX.x,py=-PLX.y,s=t-IN.stamp,k=clamp(s/.5,0,1);
  ctx.fillStyle='#171516';ctx.fillRect(0,0,W,H);
  if(s<=0)return;
  ctx.save();ctx.globalAlpha=k;ctx.translate(cx+px*8,cy+py*6);ctx.rotate(Math.sin(G.t*.11)*.05);ctx.scale(1.18,1.18);ctx.translate(-cx,-cy);plate('tray',x=>rays(x,cx,cy,212,900,84,'#8a4a2c',.75,5));ctx.restore();
  const z=lerp(1.7,1,Ez.back(k))*(1+Math.sin(G.t*.9)*.006);ctx.save();ctx.translate(cx+px*14,cy+py*10);ctx.scale(z,z);ctx.globalAlpha=k;dGlow(0,0,430,C.orange,.3*k);ctx.globalAlpha=k;ctx.translate(-cx,-cy);
  plate('tsun',x=>{x.fillStyle='#a63c26';x.beginPath();for(let i=0;i<=70;i++){const a=i/70*TAU,q=232+((i*37)%7)-3;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.fill()});ctx.restore();
  // Bento, o passarinho, atravessa o sol de vez em quando
  const b=(G.t%13)/5;if(b<1)bird(lerp(-40,W+40,b),150+Math.sin(b*9)*26,1.5,G.t,INK);
  for(const[i,o,base,seed,ink,edge,win,lit,sc,am]of[[0,.6,690,7,'#241b18','#6d4a34','#eec463',.35,1.1,20],[1,.8,742,9,INK,'#8a6a48','#db8f32',.4,1.25,40]]){
    const e=Ez.back(clamp((s-o)/.8,0,1)),dx=px*am,dy=(1-e)*320+py*am*.4+6;if(s<o)continue;ctx.save();ctx.translate(dx,dy);plate('tc'+i,x=>town(x,base,seed,ink,edge,win,lit,sc));
    const on=seg(s,o+.5,1.6);for(let j=0;j<(WIN[seed]||[]).length;j+=5){const w=WIN[seed][j];if(j/WIN[seed].length<on)dGlow(w[0],w[1],22,win,.22+.14*Math.sin(G.t*1.7+j))}ctx.restore()}
  const g=ctx.createLinearGradient(0,330,0,H);g.addColorStop(0,'rgba(15,12,11,0)');g.addColorStop(.35,'rgba(15,12,11,.62)');g.addColorStop(1,'rgba(15,12,11,.8)');ctx.globalAlpha=seg(s,.8,.8);ctx.fillStyle=g;ctx.fillRect(0,330,W,H-330);ctx.globalAlpha=1;
  // lanternas de papel sobem da cidade
  for(let i=0;i<7;i++){const q=((G.t*(.028+i*.003)+i*.37)%1),x=70+i*137+Math.sin(G.t*.6+i*2)*22+px*50,y=H+40-q*(H+120);lampS(x,y,.42+.1*(i%3),i%2?C.orange:C.yellow)}
  drawMotes(C.yellow,.5*k,1,1,G.rainT)}
function bird(x,y,s,t,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;const f=Math.sin(t*15)*9;ctx.beginPath();ctx.moveTo(14,-1);ctx.lineTo(8,-4);ctx.quadraticCurveTo(0,-6,-9,0);ctx.lineTo(-17,-2);ctx.lineTo(-14,3);ctx.quadraticCurveTo(0,8,8,2);ctx.fill();ctx.beginPath();ctx.moveTo(5,-2);ctx.lineTo(-7,-3-f*1.5);ctx.lineTo(-6,1);ctx.fill();ctx.restore()}
function drawTitle(){
  const t=G.introT,cx=W/2,cy=205,f=flameAt(t),s=t-IN.stamp;
  if(t>IN.carve[0]){const j=s>0&&Math.sin(G.t*3.1)>.985?rnd(-5,5):0,gl=s>0?Math.max(0,Math.sin(G.t*.9)-.93)*60:0,m=s>0?Ez.elastic(clamp(s/.9,0,1)):0,z=(s>0?1+(1-Ez.out(clamp(s/.3,0,1)))*.16:1)+Math.sin(G.t*.8)*.004;
    ctx.save();if(s<0){ctx.beginPath();ctx.moveTo(0,0);for(let y=0;y<=420;y+=14)ctx.lineTo(f.x+((y/14)%2?7:-7),y);ctx.lineTo(0,420);ctx.clip()}
    ctx.translate(cx-PLX.x*22*(s>0?1:0),cy-PLX.y*14*(s>0?1:0));ctx.rotate(-.025);ctx.scale(z,z);
    T('GLITCH',9*m+j+gl,10*m,164,INK,'center',1,900,FT);if(s>0)T('GLITCH',-5*m-j-gl,3*m,164,C.yellow,'center',1,900,FT);T('GLITCH',0,0,164,s>0?BONE:'#c9b793','center',1,900,FT);ctx.restore()}
  if(s<1.1){ // o escuro recua da chama
    const R=t<.8?10:t<IN.stamp?lerp(70,250,Ez.out(clamp((t-.8)/1,0,1)))+Math.sin(t*13)*7:lerp(250,1500,Ez.in(clamp(s/1.1,0,1))),g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,R);g.addColorStop(0,'rgba(10,8,7,0)');g.addColorStop(.45,'rgba(10,8,7,.3)');g.addColorStop(1,'rgba(10,8,7,.985)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(t>.35&&t<.85){const k=(t-.35)/.5;for(let i=0;i<9;i++){const q=Math.max(0,k-i*.05);dGlow(lerp(120,214,q),lerp(262,205,q)+rnd(-2,2),16-i,C.yellow,.8*(1-i/9))}}
    if(t>.8){const h=s>0?clamp(s/.9,0,1):0,e=Ez.io(h),x=lerp(f.x,P.x,e),y=lerp(f.y,P.y,e)-Math.sin(h*Math.PI)*90,up=Ez.back(clamp((t-.8)/.4,0,1));dGlow(x,y-6,120*up,C.yellow,.7);if(h<1)flame(x,y,11*up,lerpCol(C.yellow,C.cyan,e),t,0)}
    if(t<IN.stamp){const a=Math.min(seg(t,1,.7),1-seg(t,3,.5));T('Trezentos anos depois, alguém acende um fósforo.',cx,430,23,BONE,'center',a*.9,500)}}
  if(s>1){T('três selos, uma cidade parada, uma faísca',cx,318+(1-seg(s,1,.6))*14,21,BONE,'center',seg(s,1,.6)*.95,600);const rc=loadRec();if(rc.score)T('maior luz  '+rc.score+'    '+rc.ranks.map(r=>r||'·').join(' '),cx,345,15,C.yellow,'center',seg(s,1.3,.6)*.85,700,FT)}
  if(t>IN.end&&!TOUCH)T('mouse move   ·   esquerdo atira   ·   direito protege   ·   F tela cheia',cx,H-20,14,BONE,'center',.5*seg(t,IN.end+.6,.8))}
