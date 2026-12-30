/* node testes/equilibrio.mjs — golpes que o robô leva por ataque (média por uso) */
import{spawnSync}from'node:child_process';import{dirname,join}from'node:path';import{fileURLToPath}from'node:url';
const L=[0,1,2].map(i=>['chefe'+i,`const g=__g,o={},t0=performance.now();let rep=0;while(performance.now()-t0<20000&&rep<12){rep++;
 for(let p=0;p<3;p++){g.resetRun();g.G.talked=true;g.STAGES['b${i}'].go();g.step(130);for(const a of g.boss.attacks[p]){g.threads.length=0;g.eb.length=g.haz.length=g.lasers.length=0;g.boss.phase=p;let fim=false;g.threads.push({gen:(function*(){yield*a(g.boss);yield 1.5;fim=true})(),wait:.5});
 const h=g.G.hits;let k=0;T_.rest=false;while(!fim&&k++<1500){g.P.hp=9;g.P.bl=0;g.boss.strain=0;g.P.ch=0;g.boss.hp=g.boss.max*[1,.6,.3][p];const c=T_.dodge(),P=g.P;if(P.en<12)T_.rest=true;if(P.en>55)T_.rest=false;g.In.l=!T_.rest;g.In.r=c>55&&P.en>8;g.step(1)}const q='f'+p+' '+a.name;(o[q]??=[0,0]);o[q][0]+=g.G.hits-h;o[q][1]++}}}
 for(const k in o)o[k]=+(o[k][0]/o[k][1]).toFixed(2);return{rep,o}`]);
process.exit(spawnSync(process.execPath,[join(dirname(fileURLToPath(import.meta.url)),'rodar.mjs'),JSON.stringify(L)],{stdio:'inherit'}).status);
