/* aparência dos personagens: desenha tudo em todas as fases e estados, e confere que o jogo não mudou */
/* impressão da área de acerto (hitTest de 4 em 4 pontos) e do ponto fraco, medida ANTES do redesenho */
const ANTES=[[1496646605,540.72,256.36,42],[3934114864,472.72,208.97,36],[4194360012,541.35,155.84,42],[1336722853,506.63,248.32,38]];

export default({ok})=>[
 ['alvos',ok+`const r=[];for(let i=0;i<4;i++){g.resetRun();g.setDiff();g.G.talked=true;const b=g.MK[i]();b.t=1.5;b.update(0);g.P.x=300;g.P.y=520;b.draw();
  let h=2166136261;const mix=v=>{h=Math.imul(h^v,16777619)>>>0};for(let y=0;y<640;y+=4)for(let x=0;x<960;x+=4)mix(b.hitTest(x,y)+y*7+x);const w=b.weak();r.push([h,+w.x.toFixed(2),+w.y.toFixed(2),w.r])}
  ok(JSON.stringify(r)===${JSON.stringify(JSON.stringify(ANTES))},'área de acerto ou ponto fraco mudou: '+JSON.stringify(r));return{ok:true}`],

 ['estados',ok+`let n=0;for(let i=0;i<4;i++){g.resetRun();g.setDiff();g.G.talked=true;g.G.god=true;
   if(i===3){g.startTreino();g.D.on=false;g.F.state='enter';g.F.t=0;g.step(130);g.TT.on=false}else{g.STAGES['b'+i].go();g.step(130)}
   const b=g.boss;
   for(const ph of[0,1,2])for(const e of['parado','atordoado','dor','golpe','prepara','morre','poupa']){
     g.F.state='play';g.F.t=0;b.stun=0;b.pk=0;b.gone=false;b.phase=ph;b.hp=b.max*[1,.6,.25][ph];
     for(let k=0;k<3;k++){g.setPaused(false);g.threads.length=g.eb.length=0;g.haz.length=g.lasers.length=0;g.step(2);
       if(e==='atordoado')b.stun=2;if(e==='dor')b.tDo=g.G.t;if(e==='golpe')b.tAt=g.G.t;if(e==='prepara')b.pk=1;
       if(e==='morre'||e==='poupa'){g.F.state='win';g.F.outcome=e==='morre'?'kill':'mercy';g.F.t=.4+k;g.F.said=false;g.F.boomed=false;b.gone=false}
       g.render();n++}}}
  return{quadros:n}`],

 ['figuras',ok+`g.resetRun();g.setDiff();g.goStage('m0');g.step(5);ctx.save();
  for(const q of MEMS)for(const on of[false,true])mpFig(q.k,300,400,1,2,on);
  for(let i=0;i<8;i++){sFig(100+i*41,500,1,'#141012',{hollow:!!(i&1),arm:i});}sKnight(300,550,1,'#151012',C.cyan,1);sMoth(480,550,1,'#151012',C.cyan,1);sKing(700,550,1,'#151012',C.cyan,null,1);
  for(const s of[1,1.12])for(const e of[{},{feliz:1},{susto:1},{cansa:1}])nonHead(2,s,e);
  for(const w of['BRAGAMONTE','OZMINDA','ERMENGAR','PALHABRÁS'])drawPortrait(w,100,100,90,90,C.cyan,1.2);
  wisp0(200,200,1);wisp(400,200,1.5,2,C.orange);ctx.restore();
  for(const a of Object.keys(g.ART))for(const k of['kill','mercy','devour','luz']){ctx.save();g.ART[a](5,{k,col:'#db8f32'});ctx.restore()}
  return{ok:true}`],

 ['chama',ok+`g.resetRun();g.setDiff();g.G.talked=true;g.G.god=true;g.STAGES.b0.go();g.step(130);const P=g.P;
  for(const caso of['parada','corre','doeu','pouca','venceu']){g.F.state='play';P.hp=3;P.inv=0;P.px=P.x;P.py=P.y;
    if(caso==='corre')P.px=P.x-20;if(caso==='doeu')P.inv=1.95;if(caso==='pouca')P.hp=1;if(caso==='venceu')g.F.state='win';ctx.save();drawPlayer();ctx.restore()}
  /* nas falas a chama se apaga onde passaria por cima das letras, e fora delas fica inteira */
  g.D.on=true;g.D.mode='box';g.D.w='BRAGAMONTE';ok(almaNaFala({x:480,y:560})===0,'por cima da caixa');ok(almaNaFala({x:480,y:200})===1,'longe da caixa');
  g.D.mode='center';g.D.w=null;g.D.icon=null;g.D.lines=['a','b'];ok(almaNaFala({x:480,y:310})===0,'por cima da legenda do meio');ok(almaNaFala({x:480,y:80})===1,'acima da legenda');
  g.D.on=false;ok(almaNaFala({x:480,y:560})===1,'sem fala');return{ok:true}`],

 /* começa com "quadros": roda no grupo c, com o computador só para ele */
 ['quadros-rei',ok+`g.resetRun();g.setDiff();g.G.god=true;g.G.talked=true;g.STAGES.b2.go();g.step(130);g.boss.hp=g.boss.max*.32;g.step(200);
  await new Promise(k=>setTimeout(k,1500));
  const q=await new Promise(k=>{let n=0,t0=performance.now();const f=()=>{g.setPaused(false);n++;performance.now()-t0<4000?requestAnimationFrame(f):k(n/((performance.now()-t0)/1000))};requestAnimationFrame(f)});
  ok(q>=45,'quadros por segundo: '+q.toFixed(1));return{fps:+q.toFixed(1)}`],
];
