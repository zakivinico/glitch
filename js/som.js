'use strict';
/* ---------- áudio ---------- */
const A={ctx:null,out:null,mus:null,sfx:null,noise:null,bar:null,last:{},
  init(){
    Music.unlocked=true;
    if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}
    let c;try{c=this.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){this.ctx=null;return}
    const comp=c.createDynamicsCompressor();comp.connect(c.destination);
    this.out=c.createGain();this.out.gain.value=G.muted?0:1;this.out.connect(comp);
    this.mus=c.createGain();this.mus.gain.value=.5*CFG.mus;this.mus.connect(this.out);
    this.sfx=c.createGain();this.sfx.gain.value=.5*CFG.sfx;this.sfx.connect(this.out);
    const n=c.sampleRate,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.noise=b;
    const o=c.createOscillator();o.type='triangle';o.frequency.value=70;
    const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=380;
    const g=c.createGain();g.gain.value=0;o.connect(f);f.connect(g);g.connect(this.sfx);o.start();this.bar=g;
    Mus.start();Music.unlocked=true;
  },
  setMute(){if(this.out)this.out.gain.setTargetAtTime(G.muted?0:1,this.ctx.currentTime,.03)},
  setVol(){if(this.ctx){this.mus.gain.value=.5*CFG.mus;this.sfx.gain.value=.5*CFG.sfx}},
  setBarrier(on){if(this.bar)this.bar.gain.setTargetAtTime(on?.035:0,this.ctx.currentTime,.04)},
  ok(k,gap){const c=this.ctx;if(!c)return false;const t=c.currentTime;if(this.last[k]&&t-this.last[k]<gap)return false;this.last[k]=t;return true},
  tone(f,d,type='square',v=.15,at,slide=0,dest){
    const c=this.ctx;if(!c)return;const t=at||c.currentTime;
    const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g);g.connect(dest||this.sfx);o.start(t);o.stop(t+d+.03);
  },
  nz(d,v=.2,hp=800,at,dest,lp=0){
    const c=this.ctx;if(!c)return;const t=at||c.currentTime;
    const s=c.createBufferSource();s.buffer=this.noise;
    const f=c.createBiquadFilter();f.type=lp?'lowpass':'highpass';f.frequency.value=lp||hp;
    const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    s.connect(f);f.connect(g);g.connect(dest||this.sfx);s.start(t,Math.random()*.5);s.stop(t+d+.02);
  },
  blip(p=1){if(this.ok('blip',.045))this.tone(260*p+rnd(-8,8),.07,'sine',.05)},
  shoot(){if(this.ok('shoot',.08))this.tone(rnd(620,780),.07,'sine',.022,0,.7)},
  bossHit(){if(this.ok('bh',.06))this.tone(rnd(150,190),.06,'sine',.035)},
  graze(){if(this.ok('gz',.05))this.tone(this.penta(Math.floor(G.combo)%15)*2,.07,'sine',.035)},
  absorb(){if(this.ok('ab',.05))this.tone(rnd(300,380),.09,'sine',.04,0,1.3)},
  hurt(){this.nz(.35,.16,0,0,0,500);this.tone(110,.4,'sine',.18,0,.5)},
  boom(){this.nz(.55,.16,0,0,0,420);this.tone(58,.5,'sine',.22,0,.5)},
  warn(){if(this.ok('wn',.14)){this.tone(620,.09,'sine',.04);this.tone(620,.09,'sine',.04,this.ctx.currentTime+.12)}},
  laser(){this.nz(.4,.1,0,0,0,600);this.tone(170,.45,'sine',.09,0,.5)},
  phase(){this.nz(.6,.12,0,0,0,300);this.tone(70,.9,'triangle',.14,0,1.8)},
  penta(n){return 392*Math.pow(2,[0,2,4,7,9][n%5]/12+Math.min(2,Math.floor(n/5)))},
  crit(n){if(this.ok('cr',.07))this.tone(this.penta(n),.09,'triangle',.05)},
  mote(n){if(this.ok('mt',.03))this.tone(this.penta(n)*2,.12,'sine',.045)},
  perfect(){if(!this.ctx)return;const t=this.ctx.currentTime;[0,7,12,19].forEach((k,i)=>this.tone(523*Math.pow(2,k/12),.32,'triangle',.09,t+i*.035));this.nz(.18,.09,4000)},
  tier(n){if(!this.ctx)return;const t=this.ctx.currentTime;[0,4,7].forEach((k,i)=>this.tone(330*Math.pow(2,(k+n*2)/12),.2,'triangle',.07,t+i*.05))},
  ready(){if(!this.ctx)return;const t=this.ctx.currentTime;[0,5,12].forEach((k,i)=>this.tone(440*Math.pow(2,k/12),.28,'triangle',.08,t+i*.06))},
  burst(){this.nz(1.1,.2,0,0,0,900);this.tone(98,1.1,'sine',.26,0,2);if(this.ctx)[0,7,12,16].forEach((k,i)=>this.tone(294*Math.pow(2,k/12),1,'triangle',.07,this.ctx.currentTime+i*.03))},
  crack(){this.nz(.3,.2,1800);this.nz(.6,.18,0,0,0,360);this.tone(140,.6,'triangle',.18,0,.35)},
  beat(){this.tone(62,.16,'sine',.3,0,.6);if(this.ctx)this.tone(54,.2,'sine',.22,this.ctx.currentTime+.17,.6)},
  tick(){if(this.ok('tk',.04))this.tone(880,.035,'sine',.025)},
  stamp(){this.nz(.25,.2,0,0,0,700);this.tone(82,.4,'sine',.3,0,.5)},
  win(){if(this.ctx)[0,4,7,12].forEach((s,i)=>this.tone(392*Math.pow(2,s/12),.5,'sine',.07,this.ctx.currentTime+i*.14))},
  die(){this.nz(.7,.12,0,0,0,300);this.tone(220,1.1,'triangle',.12,0,.4)},
  lock(){this.tone(150,.2,'sine',.08,0,.6)},
  pick(){this.tone(780,.1,'sine',.05);this.tone(1170,.14,'sine',.05,this.ctx?this.ctx.currentTime+.08:0)},
};

/* ---------- música ---------- */
const Mus={timer:null,cur:null,want:null,step:0,nt:0,energy:0,
  tr:{
    intro:{bpm:60,root:40,pad:.05,prog:[0,-4,-2,-5],chord:[0,3,7],bass:'1000000010000000',bd:.9,bv:.09,wave:'triangle',arpStep:2,arp:[0,1,2,3,2,1,4,1],gl:.5},
    b1:{bpm:128,root:34,prog:[0,0,-4,-2],chord:[0,3,7],bass:'1010100110101001',wave:'sawtooth',arpStep:2,arp:[0,1,2,1,3,2,1,2],lead:[12,null,null,15,null,12,null,null,10,null,12,null,15,null,19,null],leadE:1,kick:'1000100010001010',snare:'0000100000001000',hat:'0010001000100011',gl:.25},
    b2:{bpm:146,root:43,pad:.05,prog:[0,-2,-4,-1],chord:[0,3,6],bass:'1001001010010010',wave:'square',bv:.09,arpStep:1,arp:[0,1,2,1,2,3,2,1],lead:[12,null,15,null,18,null,15,null,12,null,null,null,10,null,null,null],leadE:1,kick:'1000100010001000',snare:'0000100000001001',hat:'1010101010101011',gl:.3},
    b3:{bpm:160,root:33,pad:.06,prog:[0,0,3,-2],chord:[0,3,7],bass:'1011101110111011',wave:'sawtooth',arpStep:1,arp:[0,2,1,2,3,2,1,2],lead:[19,null,17,null,15,null,12,null,15,null,17,null,19,null,22,null],leadE:1,kick:'1010100010101010',snare:'0000100000001000',hat:'1111111111111111',gl:.35},
    end:{bpm:84,root:48,pad:.06,prog:[0,-3,-5,-7],chord:[0,4,7],bass:'1000000010000000',bd:.8,bv:.08,wave:'triangle',arpStep:2,arp:[0,1,2,3,2,1,3,2],gl:0},
  },
  start(){if(!this.timer)this.timer=setInterval(()=>this.sched(),30);if(this.want)this.play(this.want)},
  play(n){this.want=n;if(!A.ctx)return;this.cur=n?this.tr[n]:null;this.step=0;this.nt=A.ctx.currentTime+.08;if(!n||n==='intro')this.energy=0},
  sched(){
    const c=A.ctx;if(!c||!this.cur||c.state!=='running'||G.paused)return;
    const T=this.cur,sp=60/T.bpm/4;
    if(this.nt<c.currentTime-.3)this.nt=c.currentTime+.05;
    while(this.nt<c.currentTime+.16){this.note(T,this.step,this.nt,sp);this.nt+=sp;this.step++}
  },
  note(T,s,t,sp){
    const bar=(s>>4)%T.prog.length,st=s&15,r=T.root+T.prog[bar],D=A.mus,m=x=>440*Math.pow(2,(x-69)/12);
    if(T.pad&&st===0)for(const c of T.chord)A.tone(m(r+12+c),sp*15,'sine',T.pad,t,0,D);
    if(T.bass[st]==='1')A.tone(m(r),T.bd||.15,T.wave||'sawtooth',T.bv||.12,t,0,D);
    if(T.arpStep&&st%T.arpStep===0){const i=T.arp[((st/T.arpStep)|0)%T.arp.length];
      A.tone(m(r+12+T.chord[i%T.chord.length]+(i>=T.chord.length?12:0)),.1,'square',.04,t,0,D)}
    if(T.lead&&this.energy>=(T.leadE||0)&&(bar&1)){const v=T.lead[st];if(v!=null)A.tone(m(r+12+v),.2,'square',.05,t,0,D)}
    if(T.kick&&T.kick[st]==='1'){A.tone(150,.14,'sine',.35,t,.3,D)}
    if(T.snare&&T.snare[st]==='1'){A.nz(.12,.1,1800,t,D);A.tone(190,.08,'triangle',.08,t,.6,D)}
    if(T.hat&&T.hat[st]==='1')A.nz(.03,.045,8000,t,D);
    if(st===15&&Math.random()<(T.gl||0))for(let i=0;i<4;i++)A.nz(.025,.07,2500+i*600,t+i*sp/4,D);
  }
};

/* ---------- música de arquivos (GitHub: Wryz/world-war-hex) com reserva sintetizada ---------- */
const Music={els:{},cur:null,unlocked:false,duck:1,duckT:0,retryT:0,
  FILES:{title:'music/boss-undead.mp3',calm:'music/map.mp3',soft:'music/menu.mp3',b1:'music/battle-frost.mp3',b2:'music/battle-undead.mp3',b3:'music/battle-dragons.mp3',b3b:'music/battle-infernal.mp3',dark:'music/boss-infernal.mp3'},
  FALL:{title:'intro',calm:'intro',soft:'end',b1:'b1',b2:'b2',b3:'b3',b3b:'b3',dark:'b3'},
  VOL:{title:.4,calm:.36,soft:.4,b1:.42,b2:.42,b3:.42,b3b:.42,dark:.4},
  el(n){let e=this.els[n];if(e)return e;const f=this.FILES[n];if(!f)return null;
    e=new Audio();e.loop=true;e.preload='auto';e.volume=0;e.dead=false;
    e.addEventListener('error',()=>{e.dead=true;if(this.cur===n)Mus.play(this.FALL[n]||null)});
    e.src=f;this.els[n]=e;return e},
  play(n){
    if(this.cur===n)return;this.cur=n;
    if(!n){Mus.play(null);return}
    const e=this.el(n);
    if(!e||e.dead){Mus.play(this.FALL[n]||null);return}
    Mus.play(null);
  },
  sting(n){try{const a=new Audio('music/'+n+'.mp3');a.volume=G.muted?0:.45*CFG.mus;const p=a.play();if(p&&p.catch)p.catch(()=>{});this.duckT=3.2}catch(_){}},
  update(dt){
    this.duckT=Math.max(0,this.duckT-dt);this.duck=lerp(this.duck,this.duckT>0?.25:1,1-Math.exp(-4*dt));this.retryT-=dt;
    for(const k in this.els){const e=this.els[k],on=k===this.cur&&!e.dead,quiet=G.paused&&OV.kind!=='opt';
      const tg=(on&&!quiet&&!G.muted)?this.VOL[k]*this.duck*CFG.mus:0;
      e.volume=clamp(e.volume+(tg-e.volume)*Math.min(1,dt*2),0,1);
      if(on&&!quiet&&this.unlocked&&e.paused&&this.retryT<=0){this.retryT=.6;const p=e.play();if(p&&p.catch)p.catch(()=>{})}
      if((!on||quiet)&&!e.paused&&e.volume<.02)e.pause()}
  }
};
