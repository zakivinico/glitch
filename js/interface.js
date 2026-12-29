'use strict';
/* ---------- diálogo estilo Undertale ---------- */
const D={on:false,q:[],cb:null,chars:[],lines:null,shown:0,done:false,w:'',c:'#f1e6cd',p:1,mode:'box',free:false,size:22};
function parseAcc(s){const o=[];let a=false;for(const ch of s){if(ch==='*'){a=!a;continue}o.push({ch,acc:a})}return o}
function wrapChars(chars,maxW,size){
  ctx.font=font(size);const lines=[];let line=[],lw=0,i=0;const spw=ctx.measureText(' ').width;
  while(i<chars.length){
    if(chars[i].ch==='\n'){lines.push(line);line=[];lw=0;i++;continue}
    let j=i;while(j<chars.length&&chars[j].ch!==' '&&chars[j].ch!=='\n')j++;
    const word=chars.slice(i,j),ww=ctx.measureText(word.map(c=>c.ch).join('')).width;
    if(line.length&&lw+spw+ww>maxW){lines.push(line);line=[];lw=0}
    if(line.length){line.push({ch:' ',acc:false});lw+=spw}
    line.push(...word);lw+=ww;i=j+(chars[j]&&chars[j].ch===' '?1:0)
  }
  if(line.length)lines.push(line);return lines}
function drawRuns(lines,x,y,lh,size,shown,base,acc,al,ga=1){
  ctx.font=font(size);ctx.textBaseline='middle';ctx.textAlign='left';if(ga!==1)ctx.globalAlpha=ga;let n=0,tot=0;for(const l of lines)tot+=l.length;
  const live=shown<tot,TAIL=6; // as últimas letras ainda estão caindo no papel
  for(const ln of lines){const n0=n,vis=clamp(Math.ceil(shown-n),0,ln.length);n+=ln.length;if(vis<=0)continue;
    let cx=x;if(al==='center')cx=x-ctx.measureText(ln.map(c=>c.ch).join('')).width/2;
    const calm=live?clamp(Math.floor(shown-TAIL)-n0,0,vis):vis;
    let i=0;while(i<calm){let j=i;const a=ln[i].acc;while(j<calm&&ln[j].acc===a)j++;
      const s=ln.slice(i,j).map(c=>c.ch).join('');ctx.fillStyle=a?acc:base;ctx.fillText(s,cx,y);cx+=ctx.measureText(s).width;i=j}
    for(;i<vis;i++){const k=clamp((shown-n0-i)/TAIL,0,1),e=Ez.out(k);ctx.globalAlpha=e*ga;ctx.fillStyle=ln[i].acc?acc:base;ctx.fillText(ln[i].ch,cx,y-(1-e)*9);cx+=ctx.measureText(ln[i].ch).width}
    ctx.globalAlpha=ga;y+=lh}}
function say(lines,cb,mode='box'){D.q=lines.slice();D.cb=cb;D.mode=mode;D.on=true;D.t0=G.t;D.tw=G.t;D.w=null;nextLine()}
function nextLine(){
  const L=D.q.shift();
  if(!L){D.on=false;const cb=D.cb;D.cb=null;if(cb)cb();return}
  if(D.w!==(L.w||''))D.tw=G.t;D.tl=G.t;D.w=L.w||'';D.c=L.c||'#f1e6cd';D.p=L.p||1;D.chars=parseAcc(L.t);D.shown=0;D.done=false;D.lines=null;D.free=!!L.free;D.acc=L.acc||C.cyan;D.ch=L.ch||null;D.chShown=false;D.prompt=L.prompt||'O QUE VOCÊ DIZ?';D.icon=L.icon||null;
  if(L.fn)L.fn();
}
function dialogUpdate(dt){
  if(!D.on)return;
  if(!D.done){const b=Math.floor(D.shown);D.shown+=dt*44;if(Math.floor(D.shown)>b&&Math.floor(D.shown)%2===0&&D.chars[Math.floor(D.shown)-1]&&D.chars[Math.floor(D.shown)-1].ch!==' ')A.blip(D.p);
    if(D.shown>=D.chars.length){D.shown=D.chars.length;D.done=true}}
  if(D.done&&D.ch&&!D.chShown){D.chShown=true;const n=D.ch.length;
    menu(D.ch.map((o,j)=>({x:36,y:H-224-14-(n-j)*58,w:W-72,h:50,label:o.t,col:D.c==='#f1e6cd'?C.cyan:D.c,fs:19,cb:()=>{
      G.karma+=o.k||0;if(o.fn)o.fn(o);if(o.r)D.q.unshift(o.r);D.ch=null;nextLine()}})))}
  if(In.click||In.key){if(!D.done){D.shown=D.chars.length;D.done=true}else if(!D.ch)nextLine()}
}
function drawPortrait(who,x,y,w,h,col,t){
  ctx.save();ctx.fillStyle='#140f11';ctx.fillRect(x,y,w,h);
  const g=ctx.createRadialGradient(x+w/2,y+h*.5,4,x+w/2,y+h*.5,w*.75);g.addColorStop(0,hexA(col,.4));g.addColorStop(1,'rgba(15,12,11,0)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();const tk=D.on&&!D.done&&who;ctx.translate(x+w/2,y+h*.56+Math.sin(t*1.6)*2-(tk?Math.abs(Math.sin(t*15))*4:0));ctx.rotate(Math.sin(t*.9)*.03);{const z=1+Math.sin(t*1.6)*.015+(tk?.02:0);ctx.scale(z,z)}
  if(who==='ORDÁLIO'){
    for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*30,-62);ctx.bezierCurveTo(q*60,-70,q*80,-80,q*84,-96);ctx.bezierCurveTo(q*70,-84,q*52,-66,q*34,-52);ctx.closePath();ctx.fillStyle='#d8c4c0';ctx.fill()}
    const m=()=>{ctx.beginPath();ctx.moveTo(0,-66);ctx.bezierCurveTo(38,-66,56,-44,52,-18);ctx.bezierCurveTo(48,6,24,22,0,26);ctx.bezierCurveTo(-24,22,-48,6,-52,-18);ctx.bezierCurveTo(-56,-44,-38,-66,0,-66);ctx.closePath()};
    m();const mg=ctx.createLinearGradient(0,-66,0,26);mg.addColorStop(0,BONE);mg.addColorStop(1,'#cdb98d');ctx.fillStyle=mg;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();
    for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*40,-34);ctx.lineTo(q*10,-22);ctx.lineTo(q*14,-8);ctx.lineTo(q*36,-16);ctx.closePath();ctx.fillStyle='#141012';ctx.fill();ctx.globalCompositeOperation='source-over';dGlow(q*24,-18,12,C.orange,.9);ctx.globalCompositeOperation='source-over'}
    ctx.strokeStyle=C.orange;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(6,-66);ctx.lineTo(0,-50);ctx.lineTo(9,-38);ctx.stroke();
  }else if(who==='ALVA'){
    ctx.globalCompositeOperation='source-over';dGlow(0,-4,70,C.cyan,.35);ctx.globalCompositeOperation='source-over';
    for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*30,-10);ctx.lineTo(q*74,-52);ctx.lineTo(q*70,12);ctx.lineTo(q*30,10);ctx.closePath();ctx.fillStyle=hexA(C.cyan,.14);ctx.fill();ctx.strokeStyle=C.cyan;ctx.lineWidth=1.6;ctx.stroke()}
    const e=()=>{ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(0,-60,40,0);ctx.quadraticCurveTo(0,60,-40,0);ctx.closePath()};
    e();ctx.fillStyle='#111515';ctx.fill();ctx.strokeStyle=C.cyan;ctx.lineWidth=2.4;ctx.stroke();
    ctx.globalCompositeOperation='source-over';dGlow(-3,0,22,C.red,.7);dGlow(0,0,22,C.green,.7);dGlow(3,0,22,C.blue,.7);ctx.globalCompositeOperation='source-over';
    ctx.fillStyle='#0f0c0b';ctx.save();ctx.rotate(Math.PI/4);ctx.fillRect(-7,-7,14,14);ctx.restore();
  }else if(who==='O REI VAZIO'){
    ctx.globalCompositeOperation='source-over';dGlow(0,-10,80,'#a984a6',.4);ctx.globalCompositeOperation='source-over';
    for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*14-4,-52);ctx.lineTo(i*16,-82+Math.abs(i)*8);ctx.lineTo(i*14+4,-52);ctx.fillStyle=C.yellow;ctx.fill()}
    const m=()=>{ctx.beginPath();ctx.moveTo(0,-58);ctx.bezierCurveTo(32,-58,44,-30,38,-4);ctx.bezierCurveTo(34,22,14,42,0,44);ctx.bezierCurveTo(-14,42,-34,22,-38,-4);ctx.bezierCurveTo(-44,-30,-32,-58,0,-58);ctx.closePath()};
    m();const mg=ctx.createLinearGradient(0,-58,0,44);mg.addColorStop(0,BONE);mg.addColorStop(1,'#cdb98d');ctx.fillStyle=mg;ctx.fill();ctx.strokeStyle='#a984a6';ctx.lineWidth=2.4;ctx.stroke();
    for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*6,-16);ctx.lineTo(q*28,-24);ctx.lineTo(q*25,-2);ctx.closePath();ctx.fillStyle='#130f10';ctx.fill();ctx.globalCompositeOperation='source-over';dGlow(q*20,-12,10,'#a984a6',.9);ctx.globalCompositeOperation='source-over'}
    ctx.strokeStyle=C.pink;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,-58);ctx.lineTo(3,-36);ctx.lineTo(-2,-18);ctx.lineTo(2,0);ctx.stroke();
  }else{ // narração: pequena lanterna
    ctx.globalCompositeOperation='source-over';dGlow(0,-8,60,'#db8f32',.45+Math.sin(t*3)*.08);dGlow(0,-8,22,'#f1e6cd',.8);ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle='#db8f32';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-14,-30);ctx.lineTo(14,-30);ctx.lineTo(18,-4);ctx.lineTo(-18,-4);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(-8,-36);ctx.lineTo(8,-36);ctx.moveTo(0,-36);ctx.lineTo(0,-44);ctx.stroke()}
  ctx.restore();
  }
function drawIcon(k,x,y){
  ctx.save();ctx.translate(x,y);
  if(k==='move'){wisp0(0,0,1.4);for(const q of[-1,1]){ctx.strokeStyle='rgba(205,218,195,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(q*46,0);ctx.lineTo(q*76,0);ctx.lineTo(q*68,-7);ctx.moveTo(q*76,0);ctx.lineTo(q*68,7);ctx.stroke()}}
  else if(k==='mouse'){
    const body=()=>{ctx.beginPath();ctx.moveTo(-34,-26);ctx.quadraticCurveTo(-34,-52,0,-52);ctx.quadraticCurveTo(34,-52,34,-26);ctx.lineTo(34,30);ctx.quadraticCurveTo(34,54,0,54);ctx.quadraticCurveTo(-34,54,-34,30);ctx.closePath()};
    ctx.fillStyle='#171115';body();ctx.fill();
    ctx.save();body();ctx.clip();ctx.fillStyle=hexA(C.cyan,.55);ctx.fillRect(-36,-54,36,46);ctx.fillStyle=hexA(C.pink,.55);ctx.fillRect(0,-54,36,46);ctx.restore();
    neon('#f1e6cd',2,body);ctx.strokeStyle='#f1e6cd';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-34,-8);ctx.lineTo(34,-8);ctx.moveTo(0,-52);ctx.lineTo(0,-8);ctx.stroke();
    pbDot(-104,-26);ctx.save();ctx.translate(108,-26);ctx.strokeStyle=C.pink;ctx.lineWidth=3;ctx.rotate(G.t*.8);ctx.beginPath();for(let i=0;i<=6;i++)ctx.lineTo(Math.cos(i/6*TAU)*20,Math.sin(i/6*TAU)*20);ctx.stroke();ctx.restore();
    ctx.strokeStyle=C.cyan;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-82,-24);ctx.lineTo(-26,-30);ctx.stroke();ctx.strokeStyle=C.pink;ctx.beginPath();ctx.moveTo(82,-24);ctx.lineTo(26,-30);ctx.stroke()}
  else if(k==='bar'){wick(0,0,260,.45+.4*Math.sin(G.t*1.4),C.cyan);}
  else if(k==='masks'){for(let i=0;i<3;i++){ctx.save();ctx.translate((i-1)*60,0);ctx.scale(2.2,2.2);maskPath();ctx.fillStyle='#ecdfca';ctx.fill();ctx.strokeStyle=C.cyan;ctx.lineWidth=.8;ctx.stroke();ctx.restore()}}
  else if(k==='ring'){const q=(G.t*.45)%1.35;wisp0(0,0,1.8);lightRing(0,0,40,Math.min(1,q))}
  ctx.restore()}
function wisp0(x,y,s){ctx.globalCompositeOperation='source-over';dGlow(x,y,24*s,C.cyan,.9);ctx.globalCompositeOperation='source-over';flame(x,y,7*s,C.cyan,VT);ctx.fillStyle=BONE;ctx.beginPath();ctx.arc(x,y,4.6*s,0,TAU);ctx.fill();eyes(x,y,.95*s)}
function pbDot(x,y){for(let i=0;i<3;i++){const q=(VT*1.6+i/3)%1;dGlow(x,y+26-q*52,12,C.cyan,1-q);ctx.fillStyle=BONE;ctx.globalAlpha=1-q;ctx.fillRect(x-1.6,y+18-q*52,3.2,14);ctx.globalAlpha=1}}
function drawDialog(){
  if(!D.on)return;
  const t=G.t;
  if(D.mode==='center'){
    const hasI=!!D.icon;
    ctx.fillStyle='rgba(18,14,14,.5)';ctx.fillRect(0,0,W,H);
    if(!D.lines)D.lines=wrapChars(D.chars,700,25);
    const lh=40,y0=(hasI?H/2+40:H/2)-(D.lines.length-1)*lh/2-10;
    if(hasI)drawIcon(D.icon,W/2,170);
    ctx.strokeStyle='rgba(187,196,187,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(W/2-60,y0-34);ctx.lineTo(W/2+60,y0-34);ctx.stroke();
    drawRuns(D.lines,W/2,y0,lh,25,D.shown,'#e5dec9',D.acc,'center');
    if(D.done)flame(W/2,H-50+Math.sin(t*3)*3,6,C.yellow,t);
    return}
  const nar=!D.w,col=nar?'#5f8a9c':D.c,e=seg(t,D.t0,.5,Ez.back),up=(1-e)*250,bw=W-72;
  ctx.fillStyle=`rgba(18,14,13,${(D.ch&&D.chShown?.66:.26)*clamp((t-D.t0)*4,0,1)})`;ctx.fillRect(0,0,W,H);
  if(nar){ // narração: sem moldura, só a voz no escuro
    const g=ctx.createLinearGradient(0,H-250,0,H-110);g.addColorStop(0,'rgba(15,12,11,0)');g.addColorStop(1,'rgba(15,12,11,.95)');ctx.fillStyle=g;ctx.fillRect(0,H-250,W,250);
    if(!D.lines)D.lines=wrapChars(D.chars,720,22);const y0=H-104-(D.lines.length-1)*17;
    const lw=60*seg(t,D.tl,.6);ctx.fillStyle=hexA(C.yellow,.7);ctx.fillRect(W/2-lw,y0-36,lw*2,1.6);
    drawRuns(D.lines,W/2,y0,34,22,D.shown,'#eadfc8',C.yellow,'center');
    if(D.done&&!D.ch)flame(W/2,H-24+Math.sin(t*3)*2,4.5,C.yellow,t);
  }else{const bx=36,by=H-206+up,bh=172;paper(bx,by,bw,bh,PAPER,col,8,4);
    const p=seg(t,D.tw,.45,Ez.back);ctx.save();ctx.translate(bx+92,by+bh/2-6);ctx.scale(p,p);ctx.rotate((1-p)*-.4);ctx.fillStyle=INK;ctx.beginPath();for(let i=0;i<=34;i++){const a=i/34*TAU,r=79+((i*13)%5);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.fill();ctx.save();ctx.beginPath();ctx.arc(0,0,76,0,TAU);ctx.clip();drawPortrait(D.w,-76,-82,152,164,col,t);ctx.restore();ctx.restore();
    T(D.w,bx+196,by+28,16,onPaper(col),'left',1,800,FT);
    if(!D.lines)D.lines=wrapChars(D.chars,658,22);drawRuns(D.lines,bx+196,by+62,31,22,D.shown,INK,'#a5301f','left');
    if(D.done&&!D.ch)flame(bx+bw-30,by+bh-20+Math.sin(t*3)*2,4.5,C.orange,t)}
  if(D.ch&&D.chShown&&UI.items.length)T(D.prompt,W/2,UI.items[0].y-20,16,C.yellow,'center',seg(UI.t,0,.3),800,FT);
}
function bubble(txt){bubbles.length=0;bubbles.push({t:0,txt,chars:parseAcc(txt),lines:null,life:txt.length*.05+2.4,who:boss?boss.name:'',col:boss?boss.col:'#f1e6cd'})}
function drawBubbles(){
  for(const b of bubbles){
    if(!b.lines)b.lines=wrapChars(b.chars,236,17);
    const w=270,h=b.lines.length*24+22,x=W-w-22+(1-Ez.back(clamp(b.t/.4,0,1)))*300,y=70,a=Math.min(1,(b.life-b.t)*3,b.t*8+.2);
    ctx.save();ctx.globalAlpha=a;
    ctx.fillStyle=PAPER;ctx.beginPath();ctx.moveTo(x+4,y+h*.4);ctx.lineTo(x-16,y+h*.58);ctx.lineTo(x+4,y+h*.72);ctx.fill();paper(x,y,w,h,PAPER,b.col,6,5);ctx.restore();ctx.globalAlpha=a;
    drawRuns(b.lines,x+16,y+24,24,17,b.t*48,INK,'#a5301f','left');ctx.globalAlpha=1}
}
/* ---------- HUD ---------- */
function drawMaskIcon(x,y,sc,on){ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);maskPath();
  if(on){ctx.fillStyle='#ecdfca';ctx.fill();ctx.strokeStyle=C.cyan;ctx.lineWidth=1.3;ctx.stroke();ctx.fillStyle='#161114';
    for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(q*8,-4);ctx.lineTo(q*2,-1);ctx.lineTo(q*4,3);ctx.closePath();ctx.fill()}}
  else{ctx.strokeStyle='rgba(187,196,187,.3)';ctx.lineWidth=1.3;ctx.setLineDash([3,2]);ctx.stroke()}
  ctx.restore()}
function heart(x,y,s,col,a=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=a;
  ctx.beginPath();ctx.moveTo(0,6);ctx.bezierCurveTo(-14,-4,-8,-14,0,-6);ctx.bezierCurveTo(8,-14,14,-4,0,6);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.restore();ctx.globalAlpha=1}
/* o pavio: a alma que resta, com a chama na ponta */
function wick(cx,y,w,en,col,a=1){const x0=cx-w/2,x1=x0+w*clamp(en,0,1);ctx.save();ctx.globalAlpha=.3*a;ctx.strokeStyle=BONE;ctx.lineWidth=1.4;ctx.setLineDash([2,7]);ctx.beginPath();ctx.moveTo(x1,y);ctx.lineTo(x0+w,y);ctx.stroke();ctx.setLineDash([]);
  ctx.globalAlpha=a;for(const[o,c]of[[2.4,INK],[0,col]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0-6-o,y);for(let i=0;i<=16;i++)ctx.lineTo(lerp(x0,x1,i/16),y-3-o-(i%3)*.5);for(let i=16;i>=0;i--)ctx.lineTo(lerp(x0,x1,i/16),y+3+o+(i%2)*.6);ctx.fill()}
  if(en>.01){dGlow(x1,y-5,36,col,.6*a);ctx.globalAlpha=a;flame(x1,y-4,6,col,G.t)}ctx.restore()}
const HS={score:0,en:1,hp:0,t:0};
function drawHUD(showBoss=true){
  const st=F.state,inn=G.scene!=='fight'?1:st==='enter'?seg(F.t,.5,.7,Ez.back):st==='win'?1-seg(F.t,.2,.6,Ez.in):1,dn=(1-inn)*110;
  HS.en=lerp(HS.en,P.en/100,.35);HS.score=lerp(HS.score,G.score,.18);if(Math.abs(HS.score-G.score)<2)HS.score=G.score;
  ctx.save();ctx.translate(0,dn);
  for(let i=0;i<S.masks;i++){const on=i<P.hp,last=on&&P.hp===1;drawMaskIcon(30+i*30,H-28+(last?Math.sin(G.t*9)*1.6:on?Math.sin(G.t*1.8+i*.9)*1.3:0),1.15,on)}
  const low=P.en<25,col=P.lock||low?C.red:P.en<50?C.yellow:C.cyan;wick(W/2,H-24,280,HS.en,col,P.lock?.5+.4*Math.sin(G.t*14):1);
  if(P.lock)T('respire',W/2,H-50,15,C.red,'center',1,600);
  if(G.active){const sk=SK[G.active],cx=W-46,cy=H-46,r=cdOf(G.active),rdy=r<=0&&P.en>=sk.cost,k=1-clamp(r/sk.cdt,0,1),oth=actives().filter(i=>i!==G.active);
    if(rdy)dGlow(cx,cy,58,sk.col,.3+.08*Math.sin(G.t*4));ctx.fillStyle=INK;ctx.beginPath();ctx.arc(cx,cy,25,0,TAU);ctx.fill();
    ctx.strokeStyle=rdy?sk.col:'rgba(241,230,205,.3)';ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(cx,cy,25,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke();skillIcon(sk,cx,cy,rdy?1:.4);
    oth.forEach((id,j)=>{const o=SK[id];ctx.save();ctx.translate(cx-44-j*32,cy+8);ctx.scale(.62,.62);skillIcon(o,0,0,cdOf(id)<=0?.8:.3);ctx.restore()});
    if(!TOUCH&&(G.scene!=='fight'||G.fs.t<9))T('espaço'+(oth.length?'  ·  Q troca':''),W-18,H-10,13,BONE,'right',.6)}
  ctx.restore();ctx.save();ctx.translate(0,-dn);
  if(showBoss){const tr=tier(),q=TIERS[tr];T(String(Math.round(HS.score)),25,31,22,INK,'left',1,700,FT);T(String(Math.round(HS.score)),24,30,22,BONE,'left',.92,700,FT);
    if(G.combo>=2){const pop=1+Math.min(.4,Math.max(0,G.comboT-3.0)*2),a=clamp(G.comboT*1.2,.2,1);ctx.save();ctx.translate(24,60);ctx.scale(pop,pop);T(q.n+' x'+tr,1,1,18,INK,'left',a,700,FT);T(q.n+' x'+tr,0,0,18,q.c,'left',a,700,FT);ctx.restore();
      ctx.globalAlpha=a;ctx.fillStyle=q.c;ctx.fillRect(24,74,84*(tr===5?clamp(G.comboT/3.2,0,1):(G.combo%TSTEP)/TSTEP),2.4);ctx.globalAlpha=1}}
  if(showBoss&&boss){ // a vida do guardião é um fio que encurta pelos dois lados
    const cx=W/2,y=44,w=220,r=clamp(boss.hpShow/boss.max,0,1),line=(k,h,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(cx-w*k-7,y);ctx.lineTo(cx-w*k+6,y-h);ctx.lineTo(cx+w*k-6,y-h);ctx.lineTo(cx+w*k+7,y);ctx.lineTo(cx+w*k-6,y+h);ctx.lineTo(cx-w*k+6,y+h);ctx.fill()};
    TG(boss.name,cx,22,17,BONE,'center',700);line(1,4.5,'rgba(18,14,13,.8)');line(1,.6,'rgba(241,230,205,.3)');if(boss.lag>r)line(boss.lag,2.6,BONE);if(r>.004){line(r,3.4,boss.col);ctx.globalAlpha=.4;dGlow(cx-w*r,y,24,boss.col);ctx.globalAlpha=.4;dGlow(cx+w*r,y,24,boss.col);ctx.globalAlpha=1}
    {const s=boss.stun>0?boss.stun/2.7:boss.strain||0;if(s>.01){ctx.fillStyle=INK;ctx.fillRect(cx-w*s*.5-1.5,y+9,w*s+3,5);ctx.fillStyle=boss.stun>0?BONE:C.yellow;ctx.fillRect(cx-w*s*.5,y+10.4,w*s,2.2)}}
    for(const q of boss.phaseAt)for(const d of[-1,1]){ctx.fillStyle=INK;ctx.fillRect(cx+d*w*q-1.2,y-5,2.4,10)}}
  for(let i=0;i<3;i++)if(G.frags[i]){const x=W-26-(2-i)*24,col=[C.orange,C.cyan,'#a984a6'][i];ctx.save();ctx.translate(x,28);dGlow(0,0,20,col,.4);ctx.rotate(Math.PI/4+Math.sin(G.t+i)*.12);ctx.fillStyle=INK;ctx.fillRect(-8,-8,16,16);ctx.fillStyle=col;ctx.fillRect(-6,-6,12,12);ctx.restore()}
  ctx.restore()}

