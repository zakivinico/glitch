'use strict';
/* GLITCH — perigos, chefes e ataques (reino de Candúrnia) */
function updateHaz(dt,canHit){
  let hit=false;
  for(let i=haz.length-1;i>=0;i--){const h=haz[i];h.upd(h,dt);if(h.dead){haz.splice(i,1);continue}
    if(canHit&&P.inv<=0&&h.hit&&h.hit(h))hit=true}
  if(hit)hurt();
}
function drawHaz(){for(const h of haz)h.draw(h)}
function maskPath(){ctx.beginPath();ctx.moveTo(0,-14);ctx.bezierCurveTo(12,-14,14,-2,10,6);ctx.bezierCurveTo(8,12,3,15,0,16);ctx.bezierCurveTo(-3,15,-8,12,-10,6);ctx.bezierCurveTo(-14,-2,-12,-14,0,-14);ctx.closePath()}

/* --- BRAGAMONTE: palma de ferro --- */
function slamHaz(x){
  haz.push({k:'slam',x,w:130,t:0,warn:.95,on:.24,fired:false,
    upd(h,dt){h.t+=dt;if(!h.fired&&h.t>=h.warn){h.fired=true;A.boom();G.shake=18;G.flash=.35;G.flashCol=C.orange;
        for(let i=0;i<16;i++)sp(h.x+rnd(-50,50),H-70,-Math.PI/2+rnd(-1.1,1.1),rnd(230,400),{r:5,col:pick([C.orange,C.pink,C.yellow]),ay:430,k:1});
        ringFx(h.x,H-70,C.orange,20,200,.5)}
      if(h.t>h.warn+h.on+.3)h.dead=true},
    hit(h){return h.t>=h.warn&&h.t<=h.warn+h.on&&Math.abs(P.x-h.x)<h.w/2+HIT},
    draw(h){const pr=Math.min(1,h.t/h.warn);ctx.save();
      if(h.t<h.warn){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.08+.12*pr;ctx.fillStyle=C.orange;ctx.fillRect(h.x-h.w/2,0,h.w,H);
        ctx.globalAlpha=.4+.4*(Math.sin(h.t*30)>0?1:.3);ctx.strokeStyle=C.orange;ctx.lineWidth=2;ctx.setLineDash([12,8]);ctx.strokeRect(h.x-h.w/2,0,h.w,H);ctx.setLineDash([]);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
        drawHand(h.x,lerp(-110,70,pr*pr),1.15,C.orange,.6+.4*pr)}
      else{const f=Math.max(0,1-(h.t-h.warn-h.on)/.3);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.9*f;ctx.fillStyle=C.orange;ctx.fillRect(h.x-h.w/2,0,h.w,H);ctx.globalAlpha=f;ctx.fillStyle='#f1e6cd';ctx.fillRect(h.x-h.w*.07,0,h.w*.14,H);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
        drawHand(h.x,H-150,1.15,'#f1e6cd',f)}
      ctx.restore()}})}

/* --- OZMINDA: vitrais quebrados --- */
function tileHaz(x,y,col){
  haz.push({k:'tile',x,y,w:48,t:0,warn:.85,on:.7,col,
    upd(h,dt){h.t+=dt;if(h.t>h.warn+h.on)h.dead=true},
    hit(h){return h.t>=h.warn&&P.x>h.x-HIT&&P.x<h.x+h.w+HIT&&P.y>h.y-HIT&&P.y<h.y+h.w+HIT},
    draw(h){ctx.save();
      if(h.t<h.warn){const pr=h.t/h.warn;ctx.globalAlpha=.1+.15*pr;ctx.fillStyle=h.col;ctx.fillRect(h.x,h.y,h.w,h.w);
        ctx.globalAlpha=.4+.5*(Math.sin(h.t*34)>0?1:.2);ctx.strokeStyle=h.col;ctx.lineWidth=2;ctx.strokeRect(h.x+2,h.y+2,h.w-4,h.w-4);
        ctx.beginPath();ctx.moveTo(h.x+8,h.y+30);ctx.lineTo(h.x+22,h.y+8);ctx.lineTo(h.x+30,h.y+26);ctx.lineTo(h.x+42,h.y+14);ctx.stroke()}
      else{const f=Math.min(1,(h.warn+h.on-h.t)/.2);ctx.globalAlpha=f;ctx.fillStyle='#130e10';ctx.fillRect(h.x,h.y,h.w,h.w);
        for(let i=0;i<4;i++){ctx.fillStyle=pick(['#f1e6cd',C.cyan,C.pink,h.col]);ctx.beginPath();const bx=h.x+rnd(0,h.w),by=h.y+rnd(0,h.w);ctx.moveTo(bx,by);ctx.lineTo(bx+rnd(-18,18),by+rnd(-18,18));ctx.lineTo(bx+rnd(-18,18),by+rnd(-18,18));ctx.fill()}
        ctx.strokeStyle='#f1e6cd';ctx.lineWidth=2;ctx.strokeRect(h.x,h.y,h.w,h.w)}
      ctx.restore()}})}

/* --- ERMENGAR: garras, máscaras, lanças --- */
function cursorHaz(x,y){
  haz.push({k:'cur',x,y,t:0,st:0,
    upd(h,dt){h.t+=dt;
      if(h.st===0){const k=1-Math.exp(-3.4*dt);h.x+=(P.x-h.x)*k;h.y+=(P.y-h.y)*k;if(h.t>1.15){h.st=1;h.t=0;A.warn()}}
      else if(h.st===1){if(h.t>.7){h.st=2;h.t=0;A.boom();G.shake=12;ringFx(h.x,h.y,'#a984a6',10,100,.4);ring(h.x,h.y,8,200,rnd(0,TAU),{r:6,col:C.pink})}}
      else if(h.st===2){if(h.t>.14){h.st=3;h.t=0}}
      else if(h.t>.4)h.dead=true},
    hit(h){return h.st===2&&dist(P.x,P.y,h.x,h.y)<58+HIT},
    draw(h){ctx.save();const a=h.st===3?Math.max(0,1-h.t/.4):1,V='#a984a6';
      ctx.globalCompositeOperation='source-over';
      if(h.st===1){const pr=h.t/.7;ctx.strokeStyle=V;ctx.globalAlpha=.9;ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,lerp(120,58,pr),0,TAU);ctx.stroke();
        ctx.globalAlpha=.12+.1*Math.sin(h.t*40);ctx.fillStyle=V;ctx.beginPath();ctx.arc(h.x,h.y,58,0,TAU);ctx.fill();ctx.globalAlpha=.7;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(h.x,h.y,58,0,TAU);ctx.stroke();ctx.setLineDash([])}
      else if(h.st===0){ctx.globalAlpha=.25;ctx.strokeStyle=V;ctx.lineWidth=2;ctx.setLineDash([4,8]);ctx.beginPath();ctx.arc(h.x,h.y,58,0,TAU);ctx.stroke();ctx.setLineDash([])}
      else if(h.st===2){ctx.fillStyle='#f1e6cd';ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(h.x,h.y,58,0,TAU);ctx.fill()}
      ctx.globalCompositeOperation='source-over';
      ctx.translate(h.x,h.y);ctx.globalAlpha=a;const op=h.st>=2?.15:1;
      const claw=()=>{ctx.beginPath();ctx.rect(-84,-250,168,64);for(let i=-2;i<=2;i++){ctx.moveTo(i*30-10,-186);ctx.lineTo(i*30+10,-186);ctx.lineTo(i*10*(.3+.7*op),Math.abs(i)===2?-26:0);ctx.closePath()}};
      cut(claw,'#130f10',V,2.5);ctx.restore()}})}
function winHaz(x){
  const w=rnd(96,126),hh=w*1.2;
  haz.push({k:'win',x,y:-70,w,h:hh,vy:rnd(62,92),hp:6,t:0,fireT:rnd(.7,1.4),fl:0,
    upd(h,dt){h.y+=h.vy*dt;h.t+=dt;h.fl=Math.max(0,h.fl-dt);h.fireT-=dt;
      if(h.fireT<=0&&h.y>0&&h.y<H-200){h.fireT=1.6;const bx=h.x,by=h.y-h.h*.05;sp(bx,by,aim(bx,by),190,{col:C.pink,r:6})}
      if(h.y>H+90)h.dead=true},
    hit(h){return Math.abs(P.x-h.x)<h.w/2*.8+HIT&&Math.abs(P.y-h.y)<h.h/2*.8+HIT},
    shot(h,b){if(Math.abs(b.x-h.x)<h.w/2&&Math.abs(b.y-h.y)<h.h/2){h.hp--;h.fl=.1;A.bossHit();burst(b.x,b.y,'#f1e6cd',2,120,.3,2);
        if(h.hp<=0){h.dead=true;burst(h.x,h.y,'#f1e6cd',26,320,.7,3);A.pick();P.en=Math.min(100,P.en+4);spawnMotes(h.x,h.y,5);addCombo(4);addScore(200);G.zoom=Math.max(G.zoom,.4);G.shake=Math.max(G.shake,5);floatText(h.x,h.y,'partida',C.cyan,18)}return true}return false},
    draw(h){ctx.save();ctx.translate(h.x,h.y);ctx.scale(h.w/28,h.h/32);
      maskPath();ctx.fillStyle=h.fl>0?'#fffdf4':'#e2d3b0';ctx.fill();
      ctx.lineWidth=2.2*28/h.w;ctx.strokeStyle='#a984a6';ctx.stroke();
      ctx.fillStyle='#161114';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*9,-4);ctx.lineTo(s*2,-1);ctx.lineTo(s*4,4);ctx.closePath();ctx.fill()}
      ctx.strokeStyle=C.pink;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(1,-8);ctx.lineTo(-2,-3);if(h.hp<5){ctx.lineTo(3,4);ctx.lineTo(0,9)}if(h.hp<3){ctx.moveTo(-8,-6);ctx.lineTo(-3,2)}ctx.stroke();
      ctx.restore()}})}
function delHaz(i,fireAt,gapDecor){
  const x=i*80+40;
  haz.push({k:'del',x,t:0,warn:fireAt,on:.3,gap:!!gapDecor,
    upd(h,dt){h.t+=dt;if(h.t>(h.gap?fireAt+.3:h.warn+h.on+.2))h.dead=true;
      if(!h.fired&&!h.gap&&h.t>=h.warn){h.fired=true;A.laser();G.shake=Math.max(G.shake,5)}},
    hit(h){return !h.gap&&h.t>=h.warn&&h.t<=h.warn+h.on&&Math.abs(P.x-h.x)<40+HIT},
    draw(h){ctx.save();const V='#a984a6';
      if(h.gap){ctx.globalAlpha=.4+.3*Math.sin(h.t*8);ctx.strokeStyle=C.cyan;ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.strokeRect(h.x-38,4,76,H-8);ctx.setLineDash([]);ctx.globalCompositeOperation='source-over';dGlow(h.x,H/2,70,C.cyan,.25)}
      else if(h.t<h.warn){const pr=h.t/h.warn;ctx.globalCompositeOperation='source-over';ctx.fillStyle=V;ctx.globalAlpha=.1+.18*pr;ctx.fillRect(h.x-40,0,80,H);
        ctx.globalAlpha=.3+.5*(Math.sin(h.t*30)>0?1:.3);ctx.strokeStyle=V;ctx.lineWidth=2;ctx.strokeRect(h.x-40,2,80,H-4);
        ctx.globalAlpha=.5*pr+.2;ctx.lineWidth=3;ctx.beginPath();for(let y=H+36-((h.t*140)%36);y>0;y-=36){ctx.moveTo(h.x-22,y);ctx.lineTo(h.x,y-16);ctx.lineTo(h.x+22,y)}ctx.stroke()}
      else{const f=Math.max(0,1-(h.t-h.warn-h.on)/.2);ctx.globalCompositeOperation='source-over';ctx.fillStyle=V;ctx.globalAlpha=.9*f;ctx.fillRect(h.x-40,0,80,H);ctx.fillStyle='#f1e6cd';ctx.globalAlpha=f;ctx.fillRect(h.x-4,0,8,H);
        ctx.beginPath();for(let y=0;y<H;y+=40){ctx.moveTo(h.x-40,y);ctx.lineTo(h.x-56,y+20);ctx.lineTo(h.x-40,y+40);ctx.moveTo(h.x+40,y);ctx.lineTo(h.x+56,y+20);ctx.lineTo(h.x+40,y+40)}ctx.fillStyle=V;ctx.fill()}
      ctx.restore()}})}

/* ---------- ataques: BRAGAMONTE ---------- */
function* a1_rain(b){const n=Math.floor((6+b.phase)/.2);
  for(let i=0;i<n;i++){
    const sw=(q)=>{q.vx=Math.sin(q.age*3+q.sd)*45};
    sp(rnd(30,W-30),-20,Math.PI/2,rnd(150,205),{r:10,col:pick([C.orange,C.pink,C.yellow]),sd:rnd(0,6),upd:sw});
    if(i%2===0||b.phase>0)sp(clamp(P.x+rnd(-80,80),30,W-30),-20,Math.PI/2,175,{r:10,col:C.orange,sd:rnd(0,6),upd:sw});
    yield .2}
  yield .8}
function* a1_ring(b){
  for(let i=0;i<6;i++){b.mouth=1;const mx=b.x,my=b.y+62;
    ring(mx,my,22,185+b.phase*22,i*.27,{r:6,col:i%2?C.pink:C.orange},j=>j%7===0);
    if(b.phase>0)sp(mx,my,aim(mx,my),270,{col:C.yellow,r:7});
    A.tone(160,.2,'sawtooth',.1,0,.4);yield .55;b.mouth=.4;yield .25}
  b.mouth=0;yield .6}
function* a1_scan(b){
  const rounds=3+b.phase,bits=l=>{for(let x=40;x<W;x+=75)sp(x,l.y,(Math.random()<.5?1:-1)*Math.PI/2,rnd(50,100),{k:1,r:5,col:C.orange})};
  for(let i=0;i<rounds;i++){
    const y=i%2===0?clamp(P.y+rnd(-40,40),300,600):rnd(300,600);
    beamH(y,36,.95,.35,C.orange,{onFire:bits});
    if(b.phase>=1&&i%2===1)beamV(clamp(P.x+rnd(-170,170),60,W-60),36,.95,.35,C.pink);
    yield 1.25}
  yield .6}
function* a1_slam(b){
  const n=3+(b.phase>1?1:0);
  for(let i=0;i<n;i++){slamHaz(clamp(P.x+rnd(-40,40),90,W-90));yield 1.4}
  yield .8}
function* a1_spiral(b){
  b.mouth=1;let a=0;
  for(let i=0;i<100;i++){a+=.38;const x=b.x,y=b.y+62;
    sp(x,y,a,175,{col:C.orange});sp(x,y,a+TAU/3,175,{col:C.pink});sp(x,y,a+2*TAU/3,175,{col:C.violet});yield .06}
  b.mouth=0;yield 1}

/* ---------- ataques: OZMINDA ---------- */
const RGB=[C.red,C.green,C.blue];
function* a2_spiral(b){
  let a=rnd(0,TAU),dir=1;
  for(let i=0;i<90;i++){a+=.21*dir;for(let k=0;k<3;k++)sp(b.x,b.y,a+k*TAU/3,165,{col:RGB[k]});if(i===45)dir=-1;yield .07}
  yield 1}
function* a2_fan(b){
  const n=5+b.phase;
  for(let i=0;i<n;i++){const a=aim(b.x,b.y);
    for(let j=0;j<7;j++)sp(b.x,b.y,a+(j-3)*.19,220,{col:RGB[j%3]});
    sp(b.x,b.y,a,290,{col:C.yellow,r:8,k:1});yield 1}
  yield .5}
function* a2_beams(b){
  for(let i=0;i<4;i++){
    const offs=shuffle([-1,0,1]).map(k=>k*rnd(150,230));
    for(let k=0;k<3;k++)beamV(clamp(P.x+offs[k],50,W-50),44,1+k*.12,.45,RGB[k]);
    yield 1.7}
  yield .4}
function* a2_rotor(b){
  const dir=Math.random()<.5?1:-1,a0=aim(b.x,b.y+10)+Math.PI/3,sp2=b.phase>1?.52:.46;
  for(let k=0;k<3;k++)beam({k:'line',x:b.x,y:b.y+10,ang:a0+k*TAU/3,len:1100,w:22,warn:1.3,on:2.8,rot:dir*sp2,col:RGB[k]});
  yield 4.6}
function* a2_dead(b){
  const waves=4+b.phase;
  for(let w=0;w<waves;w++){
    const set=new Set(),pc=Math.floor(P.x/48),pr=clamp(Math.floor(P.y/48),0,13);
    set.add(pc+','+pr);
    for(let i=0;i<3+Math.floor(w/2);i++)set.add(clamp(pc+rndi(-2,2),0,19)+','+clamp(pr+rndi(-2,2),0,13));
    for(let i=0;i<6;i++)set.add(rndi(0,19)+','+rndi(5,13));
    for(const s of set){const [c,r]=s.split(',').map(Number);tileHaz(c*48,r*48,pick(RGB))}
    A.warn();yield 1.1}
  yield .8}
function* a2_tears(b){
  const n=10+b.phase*3;
  for(let i=0;i<n;i++){const ty=rnd(300,540);
    sp(b.x+rnd(-120,120),b.y+40,Math.PI/2+rnd(-.5,.5),rnd(150,220),{r:11,col:C.blue,upd(q){if(q.y>=ty&&!q.pop){q.pop=1;q.dead=1;ring(q.x,q.y,10,170,rnd(0,TAU),{r:5,col:C.green});ringFx(q.x,q.y,C.green,6,50,.3)}}});
    yield .42}
  yield .8}

/* ---------- ataques: ERMENGAR ---------- */
function* a3_cursors(b){
  const n=3+b.phase;
  for(let i=0;i<n;i++){cursorHaz(b.x+rnd(-260,260),rnd(190,260));A.warn();yield .75}
  yield 1.9}
function* a3_windows(b){
  const n=6+2*b.phase;
  for(let i=0;i<n;i++){winHaz(rnd(130,W-130));yield .95}
  yield 2.2}
function* a3_delete(b){
  const waves=2+b.phase;
  for(let w=0;w<waves;w++){
    const g=rndi(1,10),dir=Math.random()<.5?1:-1;
    for(let i=0;i<12;i++){const ord=dir>0?i:11-i;if(i===g||i===g+1)delHaz(i,1.2,true);else delHaz(i,1.2+ord*.045)}
    A.warn();yield 2.3}
  yield .6}
function* a3_undo(b){
  const rings=5+b.phase;
  for(let r=0;r<rings;r++){const n=22,off=r*.31,s0=200+r*8;
    for(let i=0;i<n;i++){if(i%6===0)continue;const a=off+i/n*TAU;
      sp(b.x,b.y+40,a,s0,{r:6,col:'#a984a6',upd(q){
        if(q.age>1.15&&q.age<1.5){q.vx=q.vy=0;q.col='#f1e6cd'}
        else if(q.age>=1.5&&!q.rv){q.rv=1;q.col=C.yellow;q.vx=-Math.cos(a)*s0*1.15;q.vy=-Math.sin(a)*s0*1.15}}})}
    A.tone(500,.12,'square',.06,0,2);yield .5}
  yield 2.6}

/* ---------- chefes ---------- */
const NAR=t=>({t,c:'#5f8a9c',p:.8});
/* ---------- ataques novos ---------- */
function* a1_nail(b){
  const n=3+(b.phase>0?1:0)+(b.phase>1?1:0);
  for(let i=0;i<n;i++){
    const hx=b.x+300,hy=b.y+170,ang=Math.atan2(P.y-hy,P.x-hx)+rnd(-.1,.1);
    b.swing=1;
    beam({k:'line',x:hx,y:hy,ang,len:1300,w:34,warn:.9,on:.28,col:C.orange,onFire:l=>{for(let q=1;q<=9;q++){const d=q*110;sp(l.x+Math.cos(l.ang)*d,l.y+Math.sin(l.ang)*d,l.ang+Math.PI/2*(q%2?1:-1),90,{k:1,r:5,col:C.yellow})}}});
    if(b.phase>1)beam({k:'line',x:hx,y:hy,ang:ang+.45,len:1300,w:26,warn:1,on:.25,col:C.pink});
    yield 1.2}
  yield .6}
function* a3_shards(b){
  const n=5+b.phase*2;
  for(let i=0;i<n;i++){
    const x=clamp(P.x+rnd(-230,230),40,W-40);
    beamV(x,8,.8,.02,C.yellow,{onFire:l=>{for(let q=0;q<6;q++)sp(l.x+rnd(-6,6),-30-q*70,Math.PI/2,430,{k:1,r:6,col:C.yellow})}});
    yield .5}
  yield 1.4}
function* a3_singular(b){
  sp(b.x,b.y+90,Math.PI/2,0,{r:22,col:'#a984a6',k:4,pierce:1,upd(q,dt){
    const a=Math.atan2(P.y-q.y,P.x-q.x);q.vx=lerp(q.vx,Math.cos(a)*70,dt*1.2);q.vy=lerp(q.vy,Math.sin(a)*70,dt*1.2);
    q.em=(q.em||0)-dt;if(q.em<=0){q.em=.75;ring(q.x,q.y,8,150,q.age*2,{r:5,col:C.pink})}
    if(q.age>5&&!q.dead){q.dead=1;ring(q.x,q.y,24,190,0,{r:6,col:C.yellow});ringFx(q.x,q.y,'#a984a6',20,220,.6)}}});
  yield 5.6}

const NAR_=0;
function mkOrd(){return{id:0,name:'BRAGAMONTE',sub:'O PORTEIRO DE CANDÚRNIA',col:C.orange,theme:0,music:'b1',max:800,hp:800,hpShow:0,x:480,y:186,t:0,phase:0,flash:0,mouth:0,enter:0,swing:0,phaseAt:[.66,.33],
  update(dt){this.x=480+Math.sin(this.t*.7)*70;this.y=186+Math.sin(this.t*1.3)*9;this.swing=Math.max(0,this.swing-dt*1.6);
    if(Math.random()<dt*(3+this.phase*3))fx.push({k:0,x:this.x+rnd(-170,170),y:this.y+rnd(-20,120),vx:0,vy:rnd(40,90),life:.9,max:.9,col:C.orange,r:3})},
  weak(){return{x:this.x,y:this.y+62,r:42}},
  hitTest(x,y){if(dist(x,y,this.x,this.y+62)<42)return 2;if(Math.abs(x-this.x)<180&&Math.abs(y-this.y)<125)return 1;return 0},
  draw(){drawOrd(this)},
  attacks:[[a1_rain,a1_ring,a1_nail],[a1_scan,a1_ring,a1_wall,a1_rain,a1_nail],[a1_slam,a1_scan,a1_spiral,a1_wall,a1_nail]],
  quips:['Não olhe para o meu peito. Olhe para o prego.','Eu ouvi todos eles. Pelo nome.'],
  idle:['Pararam de bater ao amanhecer.','A ordem era fechar. Ninguém deu a ordem de abrir.','Você luta como quem ainda tem para onde ir.','Meu irmão estava do lado de fora.'],
  retry:['Levante. Já vi gente menor levantar.','Eu avisei antes. Avisarei de novo.','O portão continua fechado.','Descanse. Eu não saio daqui.'],
  intro:[NAR('Um portão de ferro no fim do trigal. A armadura diante dele é da altura de uma igreja e não se mexe há muito tempo.'),
    NAR('*Bragamonte*, o porteiro. A Teima o prendeu no gesto de *fechar*.'),
    {w:'BRAGAMONTE',c:C.orange,p:.5,t:'Candúrnia está fechada. Volte por onde veio.'},
    {w:'BRAGAMONTE',c:C.orange,p:.5,t:'Na noite da trinca eu fechei este portão com quarenta e duas pessoas do lado de fora. Eram as ordens.'},
    {w:'BRAGAMONTE',c:C.orange,p:.5,t:'Bateram até de manhã. Eu conhecia as vozes.'},
    NAR('Ele arranca do chão um prego do tamanho de um mastro. Um ninho seco cai do elmo.'),
    {w:'BRAGAMONTE',c:C.orange,p:.5,t:'Se eu abrir agora, terei de explicar por que não abri antes.'}],
  defeat:[{w:'BRAGAMONTE',c:C.orange,p:.5,t:'Então ele abre. Era só empurrar.'},
    {w:'BRAGAMONTE',c:C.orange,p:.5,t:'Quarenta e duas pessoas. Diga ao rei que eu contei.'},
    NAR('Você recebeu o *SELO DO PORTÃO*.')]}}

function mkAlva(){return{id:1,name:'OZMINDA',sub:'A VIGIA DA LANTERNA',col:C.cyan,theme:1,music:'b2',max:1080,hp:1080,hpShow:0,x:480,y:175,t:0,phase:0,flash:0,open:1,glow:0,enter:0,ix:480,iy:175,phaseAt:[.66,.33],
  update(dt){this.x=480+Math.sin(this.t*.5)*40;this.y=175+Math.sin(this.t*1.1)*8;
    const tg=(this.t%5.5)<.16?.12:1;this.open=lerp(this.open,tg,1-Math.exp(-25*dt))},
  weak(){return{x:this.ix,y:this.iy,r:36}},
  hitTest(x,y){if(dist(x,y,this.ix,this.iy)<36)return 2;const a=(x-this.x)/205,c=(y-this.y)/105;return a*a+c*c<1?1:0},
  draw(){const b=this,t=b.t,x=b.x,y=b.y;ctx.save();ctx.translate(x,y);
    ctx.globalCompositeOperation='source-over';dGlow(0,0,360,C.cyan,.17);
    ctx.strokeStyle=C.cyan;ctx.lineWidth=2;
    for(let i=0;i<14;i++){const a=i/14*TAU+t*.15;ctx.globalAlpha=.1+.07*Math.sin(t*2+i);ctx.beginPath();ctx.moveTo(Math.cos(a)*120,Math.sin(a)*120);ctx.lineTo(Math.cos(a)*420,Math.sin(a)*420);ctx.stroke()}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    for(const s of[-1,1]){
      const tips=[[330,-190],[395,-95],[410,10],[370,112],[295,178]];
      tips.forEach(([tx,ty],k)=>{const fl=Math.sin(t*1.3+k+s)*10;
        const p=()=>{ctx.beginPath();ctx.moveTo(s*120,-8+k*8);ctx.quadraticCurveTo(s*tx*.5,ty*.3-34+fl,s*tx,ty+fl);ctx.quadraticCurveTo(s*tx*.62,ty*.72+34,s*140,24+k*8);ctx.closePath()};
        cut(p,`rgba(143,196,178,${.07+k*.012})`,k%2?C.cyan:'#dfe0c8',2)});
      const ex=s*300,ey=-30;ctx.globalCompositeOperation='source-over';
      for(let r=3;r>0;r--){ctx.strokeStyle=r===2?C.pink:C.cyan;ctx.globalAlpha=.8;ctx.lineWidth=3;ctx.beginPath();ctx.arc(ex,ey,r*9+Math.sin(t*2)*2,0,TAU);ctx.stroke()}
      dGlow(ex,ey,34,'#f1e6cd',.5);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
      ctx.save();ctx.strokeStyle=C.pink;ctx.lineWidth=3;ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.7+.3*Math.sin(t*4+s);
      ctx.beginPath();ctx.moveTo(s*190,-80);ctx.lineTo(s*230,-52);ctx.lineTo(s*214,-20);ctx.lineTo(s*262,12);ctx.lineTo(s*246,48);ctx.stroke();ctx.restore();
      const an=()=>{ctx.beginPath();ctx.moveTo(s*30,-100);ctx.bezierCurveTo(s*70,-130,s*110,-150,s*100+Math.sin(t*2)*6,-168)};neon(C.cyan,2.5,an);
      for(let k=0;k<3;k++){const tn=()=>{ctx.beginPath();ctx.moveTo(s*(40+k*26),70+k*6);ctx.quadraticCurveTo(s*(70+k*34),130+Math.sin(t*2+k)*14,s*(60+k*48),190+Math.sin(t*1.7+k)*12)};neon(k%2?C.pink:C.cyan,1.8,tn);
        ctx.globalCompositeOperation='source-over';dGlow(s*(60+k*48),190+Math.sin(t*1.7+k)*12,10,C.cyan,.9);ctx.globalCompositeOperation='source-over'}
    }
    ctx.globalCompositeOperation='source-over';
    for(let r=0;r<2;r++){ctx.save();ctx.rotate(t*(r?-.5:.35));ctx.strokeStyle=r?C.pink:C.cyan;ctx.globalAlpha=.75;ctx.lineWidth=r?2:3;ctx.setLineDash(r?[30,16]:[8,14,60,14]);ctx.beginPath();ctx.arc(0,0,r?168:190,0,TAU);ctx.stroke();ctx.restore()}
    ctx.setLineDash([]);ctx.globalCompositeOperation='source-over';
    for(let i=0;i<9;i++){const a=t*.9+i/9*TAU,R=232+Math.sin(t*2+i)*8;ctx.fillStyle=RGB[i%3];ctx.fillRect(Math.cos(a)*R-5,Math.sin(a)*R*.62-5,10,10)}
    const op=b.open,eye=()=>{ctx.beginPath();ctx.moveTo(-215,0);ctx.quadraticCurveTo(0,-240*op,215,0);ctx.quadraticCurveTo(0,240*op,-215,0);ctx.closePath()};
    eye();ctx.fillStyle='#111515';ctx.fill();
    ctx.save();eye();ctx.clip();
    const g=ctx.createRadialGradient(0,0,10,0,0,220);g.addColorStop(0,'#5b766b');g.addColorStop(1,'#111616');ctx.fillStyle=g;ctx.fillRect(-220,-130,440,260);
    ctx.fillStyle='rgba(143,196,178,.07)';for(let yy=-130;yy<130;yy+=6)ctx.fillRect(-220,yy,440,2);
    const ix=clamp((P.x-x)/6,-60,60),iy=clamp((P.y-y)/12,-26,26);b.ix=x+ix;b.iy=y+iy;
    ctx.globalCompositeOperation='source-over';const off=4+b.glow*8;
    dGlow(ix-off,iy,96,C.red,.9);dGlow(ix,iy,96,C.green,.9);dGlow(ix+off,iy,96,C.blue,.9);ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle='#f1e6cd';ctx.globalAlpha=.7;ctx.lineWidth=2;ctx.beginPath();ctx.arc(ix,iy,72,0,TAU);ctx.stroke();ctx.globalAlpha=1;
    ctx.save();ctx.translate(ix,iy);ctx.rotate(Math.PI/4+Math.sin(t)*.05);ctx.fillStyle='#0f0c0b';ctx.fillRect(-26,-26,52,52);ctx.strokeStyle='#f1e6cd';ctx.lineWidth=2;ctx.strokeRect(-26,-26,52,52);ctx.restore();
    if(Math.sin(t*7)>.6){ctx.fillStyle=pick(RGB);ctx.fillRect(ix+rnd(-30,30),iy+rnd(-30,30),rnd(4,14),3)}
    ctx.restore();neon(C.cyan,4,eye);ctx.restore()},
  attacks:[[a2_spiral,a2_fan,a2_moths],[a2_beams,a2_dead,a2_tears,a2_fan,a2_moths],[a2_rotor,a2_dead,a2_spiral,a2_tears,a2_beams,a2_moths]],
  quips:['Cuidado. Isso que você quebrou tinha oitocentos anos.','Eu ainda poderia fechar os olhos. É isso que me ofende.'],
  idle:['Fale mais alto. Eu enxergo pelo som.','Fui bonita. Digo isso como quem informa a hora.','Você cheira a trigo. Há quanto tempo não chove lá fora?','Não me poupe. Ninguém me poupou.'],
  retry:['Todos caem na primeira vez. Eu caí de mais alto.','Recomponha-se. Eu espero.','Você olhou direto para mim. É sempre esse o erro.','De novo, por favor. Faz tempo que não recebo visita.'],
  intro:[NAR('O salão dos vitrais, às escuras. Alguma coisa muito grande vira a cabeça na sua direção.'),
    NAR('*Ozminda*, a vigia da lanterna. A Teima a prendeu no gesto de *olhar*.'),
    {w:'OZMINDA',c:C.cyan,p:1.5,t:'Entre. Limpe os pés, se tiver pés.'},
    {w:'OZMINDA',c:C.cyan,p:1.5,t:'O rei me pediu para vigiar a lanterna mais antiga da cidade. Enquanto alguém olhasse para ela, não se apagaria.'},
    {w:'OZMINDA',c:C.cyan,p:1.5,t:'Ele não mentiu. Disse que eu perderia a vista. Eu perguntei em quanto tempo.'},
    {w:'OZMINDA',c:C.cyan,p:1.5,t:'Fiquei porque quis. Todos preferem achar que fui enganada.'},
    {w:'OZMINDA',c:C.cyan,p:1.5,t:'Agora chegue mais perto. Quero saber se você vale o que me custou.'}],
  defeat:[{w:'OZMINDA',c:C.cyan,p:1.5,t:'Está escuro. Que alívio.'},
    {w:'OZMINDA',c:C.cyan,p:1.5,t:'Passei trezentos anos com medo de que isto acontecesse. Não é nada. É só escuro.'},
    NAR('Você recebeu o *SELO DO VIDRO*.')]}}

function mkRei(){return{id:2,name:'ERMENGAR',sub:'O REI QUE NÃO VOLTOU',col:'#a984a6',theme:2,music:'b3',max:1500,hp:1500,hpShow:0,x:480,y:150,t:0,phase:0,flash:0,enter:0,bsod:false,bsodT:0,phaseAt:[.66,.33],
  update(dt){this.x=480+Math.sin(this.t*.5)*90;this.y=150+Math.sin(this.t*1.2)*6;this.bsodT=Math.max(0,this.bsodT-dt);
    if(this.phase>=1&&Math.random()<dt*4)fx.push({k:0,x:this.x+rnd(-200,200),y:rnd(180,340),vx:0,vy:rnd(-60,-20),life:1.2,max:1.2,col:this.phase>1?C.pink:'#a984a6',r:3})},
  weak(){return{x:this.x,y:this.y,r:42}},
  hitTest(x,y){const hy=this.y;if(Math.abs(x-this.x)<88&&Math.abs(y-hy)<78)return dist(x,y,this.x,hy)<42?2:1;
    if(y>=200&&y<=366&&Math.abs(x-this.x)<176+(y-200)*.3)return 1;return 0},
  draw(){drawRei(this)},
  onPhase(p){if(p===2){this.bsod=true;this.bsodT=2.2}},
  attacks:[[a3_cursors,a3_windows,a3_shards],[a3_delete,a3_cursors,a3_undo,a3_windows,a3_roda],[a3_undo,a3_delete,a3_singular,a3_roda,a3_cursors,a3_shards]],
  quips:['Ela está acordando. Saia daqui enquanto sou eu que falo.','PAREI AQUI PAREI AQUI PAREI AQUI'],
  idle:['Eu ia voltar. Escreva isso em algum lugar.','Não é a coroa que me prende. É a vergonha.','Essa voz não é a minha. Ela aprendeu comigo.','Que idade ela teria hoje? Não responda.'],
  retry:['Vá embora. Já basta o que eu fiz.','Ela gosta de quem insiste. Cuidado.','Você também não sabe a hora de parar.','Eu disse a mesma coisa ontem. Ou há cem anos.'],
  intro:[NAR('A escada acaba na sala do trono. O rei está sentado, com o manto por cima de quase nada.'),
    NAR('*Ermengar*. Há trezentos anos ele prende a Teima dentro do corpo. *Ela ocupou quase tudo.*'),
    {w:'ERMENGAR',c:'#a984a6',p:.35,t:'Se você veio me agradecer, vá embora. Se veio me julgar, sente-se.'},
    {w:'ERMENGAR',c:'#a984a6',p:.35,t:'Contam que me sacrifiquei. Eu estava cantando para a minha filha dormir. Bateram à porta e parei uma nota antes do fim.'},
    {w:'ERMENGAR',c:'#a984a6',p:.35,t:'Eu disse *já volto*. Foi essa nota que ficou presa. A Teima é minha.'},
    {w:'ERMENGAR',c:'#a984a6',p:.35,t:'Trancar-me aqui foi mais fácil do que subir e contar a ela.'},
    {w:'ERMENGAR',c:'#a984a6',p:.35,t:'Agora se afaste, faísca. Ela já percebeu você.'},
    NAR('A máscara se parte. O que respira ali atrás não é o rei.')],
  defeat:[{w:'ERMENGAR',c:'#a984a6',p:.35,t:'Ela parou. Dá para ouvir a casa.'},
    {w:'ERMENGAR',c:'#a984a6',p:.35,t:'Eu devia ter subido. Eram só vinte degraus.'},
    NAR('Você recebeu o *SELO DO TRONO*.')]}}

const MK=[mkOrd,mkAlva,mkRei];
