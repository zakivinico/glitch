/* Robô de teste: joga jornadas completas pelos menus reais. Carregue o jogo com #teste. */
window.T_={
  log:[],
  clickMenu(i){const g=__g,m=g.UI.items[i];if(!m)throw Error('menu vazio em '+g.G.scene+'/'+g.F.state);g.UI.t=1;g.In.mx=m.x+m.w/2;g.In.my=m.y+m.h/2;g.In.click=true;g.step(1)},
  // desvio: escolhe entre posições próximas a de menor perigo previsto
  dodge(){const g=__g,P=g.P,b=g.boss;let best=1e9,bx=P.x,by=P.y;const cand=[[0,0]];
    for(const r of[28,65,120])for(let a=0;a<12;a++)cand.push([Math.cos(a*Math.PI/6)*r,Math.sin(a*Math.PI/6)*r]);
    for(const[dx,dy]of cand){const x=Math.min(940,Math.max(20,P.x+dx)),y=Math.min(615,Math.max(330,P.y+dy));let c=0;
      for(const q of g.eb)for(const t of[.05,.15,.3,.5]){const d=Math.hypot(q.x+q.vx*t-x,q.y+q.vy*t+.5*q.ay*t*t-y)-q.r;if(d<14)c+=60*(1-t);else if(d<40)c+=(40-d)*.25*(1-t)}
      // o caminho até lá também conta: nada de atravessar projétil
      if(dx||dy){const L2=dx*dx+dy*dy,T=Math.min(.12,Math.sqrt(L2)/2400+.05);for(const q of g.eb){const qx=q.x+q.vx*T/2-P.x,qy=q.y+q.vy*T/2-P.y,u=Math.max(0,Math.min(1,(qx*dx+qy*dy)/L2));if(Math.hypot(qx-u*dx,qy-u*dy)<q.r+13)c+=70}}
      for(const l of g.lasers){let d;const near=l.t>l.warn-.45;if(l.k==='h')d=Math.abs(y-l.y);else if(l.k==='v')d=Math.abs(x-l.x);else{const A=l.ang+l.rot*.12,ux=Math.cos(A),uy=Math.sin(A),rx=x-l.x,ry=y-l.y;d=rx*ux+ry*uy<0?999:Math.abs(rx*uy-ry*ux)}if(d<l.w/2+12)c+=near?120:25}
      for(const h of g.haz){let d=999;if(h.k==='slam')d=Math.abs(x-h.x)-h.w/2;else if(h.k==='tile')d=Math.max(h.x-x,x-h.x-h.w,h.y-y,y-h.y-h.w);else if(h.k==='cur')d=h.st>2?999:Math.hypot(x-h.x,y-h.y)-58;else if(h.k==='win')d=Math.max(Math.abs(x-h.x)-h.w/2,Math.abs(y-h.y-30)-h.h/2);else if(h.k==='del'&&!h.gap)d=Math.abs(x-h.x)-40;if(d<14)c+=70}
      c+=Math.abs(x-b.x)*.02+Math.abs(y-510)*.02+Math.hypot(dx,dy)*.01;if(c<best){best=c;bx=x;by=y}}
    g.In.mx=bx;g.In.my=by;return best},
  play(o){const g=__g;const lim=performance.now()+(o.ms||50000);let n=0,frames=0,seen=new Set(),deaths=0;const choice={mercy:0,devour:1,fight:2}[o.end];
    g.G.god=!!o.god;
    while(n++<o.max&&performance.now()<lim){const s=g.G.scene,f=g.F.state,D=g.UI.items.length;
      if(g.G.paused)g.setPaused(false);
      seen.add(s==='fight'?s+g.G.bi+':'+f:s);
      if(s==='title')this.clickMenu(0);
      else if(s==='cut'){g.In.click=n%30===0;g.step(1)}
      else if(s==='test')this.clickMenu(D===2?0:g.TS().i===4?(o.diff??1):(o.quiz??1));
      else if(s==='cross'){const c=g.CR();if(o.pula){g.In.skip=true;g.step(1)}
        else if(c.st==='echo'){const k=c.seq[c.pos];if(n%12===0){g.In.mx=g.LX(k);g.In.my=g.LY(k);g.In.click=true}g.step(1)}
        else if(c.st==='mir'){const i=c.m.findIndex(m=>m.s&&m.v!==m.want);if(i>=0&&n%12===0){g.In.mx=g.GX(c.m[i].c);g.In.my=g.GY(c.m[i].r);g.In.click=true}g.step(1)}
        else{g.In.click=n%20===0;g.step(1)}}
      else if(s==='result'){g.In.key=n%10===0;g.step(1)}
      else if(s==='skill'){const i=o.act?Math.max(0,g.UI.items.findIndex(m=>g.SK[m.id].act)):0;this.clickMenu(i)}
      else if(s==='final'){const i=o.final;if(g.UI.items[i].locked)return{erro:'final travado',karma:g.G.karma};this.clickMenu(i)}
      else if(s==='end'){if(g.E().st==='stats'){g.render();return{ok:true,end:g.G.ending,karma:g.G.karma,tempo:Math.round(g.G.time),mortes:g.G.deaths,golpes:g.G.hits,skills:g.G.skills.join(),porChefe:g.G.deathsBoss.join(),cenas:[...seen].join(' ')}}g.In.click=n%10===0;g.step(1)}
      else if(s==='fight'&&f==='dead'){deaths++;if(o.maxDeaths&&deaths>=o.maxDeaths)return{desistiu:true,chefe:g.G.bi,hp:Math.round(g.boss.hp/g.boss.max*100),mortes:deaths};g.step(30);this.clickMenu(o.ajuda&&g.UI.items.length===3?1:0)}
      else if(s==='fight'&&(f==='dlg'||f==='choice')){if(D)this.clickMenu(f==='choice'?choice:(o.reply??0));else{g.In.click=n%6===0;g.step(1)}}
      else if(s==='fight'&&f==='play'){const c=this.dodge();const P=g.P;
        if(P.en<12)this.rest=true;if(P.en>55)this.rest=false;
        g.In.l=!this.rest&&Math.abs(P.x-g.boss.x)<170;g.In.r=c>55&&P.en>8;if(o.act&&n%7===0&&!this.rest&&P.en>45&&(c>50||o.god))g.In.key=true;if(o.act&&n%400===0)g.In.swap=true;
        if(P.bl>=100&&n%9===0)g.In.burst=true;g.step(1)}
      else{g.In.click=(s==='intro'||(s==='fight'&&f==='win'))&&n%8===0;g.In.l=g.In.r=false;g.step(1)}
      if(n%25===0){g.render();frames++}
    }return{erro:'limite',n,mortes:g.G.deaths,en:Math.round(g.P.en),lock:g.P.lock,fios:g.threads.length,rest:this.rest,bossx:Math.round(g.boss?.x),px:Math.round(g.P.x),py:Math.round(g.P.y),eb:g.eb.length,combo:Math.round(g.G.combo),skills:g.G.skills.join(),alma:g.G.soul.type,cena:g.G.scene,estado:g.F.state,hp:g.boss&&g.boss.hp}},
  run(o){localStorage.removeItem('glitch_save');__g.toTitle();try{return this.play({max:120000,...o})}catch(e){return{EXCECAO:e.message,pilha:(e.stack||'').split('\n').slice(0,4).join(' | '),cena:__g.G.scene,estado:__g.F.state}}}
};
