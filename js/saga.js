'use strict';
/* GLITCH — saga: o que atravessa os três jogos (progresso, papéis achados) e o registro de cenas e eventos.
   Cada parte nova mora no próprio arquivo e se liga por aqui, sem mexer no laço principal */
const SAGA0={v:1,papeis:[],pistas:[],finais:[],saiu:0,g1:false,g2:false,g3:false,marca:{}};
const lerSaga=()=>{try{const o=JSON.parse(localStorage.getItem('glitch_saga')||'null');if(!o||o.v!==1)return structuredClone(SAGA0);const s={...structuredClone(SAGA0),...o};for(const k of['papeis','pistas','finais'])if(!Array.isArray(s[k]))s[k]=[];if(!s.marca||typeof s.marca!=='object')s.marca={};return s}catch(_){return structuredClone(SAGA0)}};
let SAGA=lerSaga();
function saveSaga(){try{localStorage.setItem('glitch_saga',JSON.stringify(SAGA))}catch(_){}}
/* cenas: CENAS.nome={go(arg),update(dt),draw(),pausa:true|false} */
const CENAS={};
function irCena(n,arg){menu([]);clearIn();G.scene=n;if(CENAS[n].go)CENAS[n].go(arg)}
/* eventos: 'quadro'(dt) a cada passo · 'porcima'() depois de desenhar a cena · 'venceu'({i,o}) · 'final'(id) · 'titulo'() · 'zerou'() ao começar jornada nova */
const OUVE={};
const ouvir=(n,f)=>{(OUVE[n]=OUVE[n]||[]).push(f)};
const evento=(n,x)=>{if(OUVE[n])for(const f of OUVE[n])f(x)};
/* papéis: tudo o que se acha e se guarda, nos três jogos. {id,jogo:1|2|3,n:'NOME',tipo,t:'texto',z?,x?,y?} */
const PAPEIS=[];
const papel=id=>PAPEIS.find(p=>p.id===id),temPapel=id=>SAGA.papeis.includes(id);
function acharPapel(id){if(temPapel(id)||!papel(id))return false;SAGA.papeis.push(id);saveSaga();evento('papel',id);return true}
ouvir('final',e=>{if(!SAGA.finais.includes(e))SAGA.finais.push(e);SAGA.g1=true;saveSaga()});
