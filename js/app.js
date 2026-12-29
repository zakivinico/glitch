'use strict';
/* GLITCH — webapp: instalação e uso sem internet */
if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&!/teste/.test(location.hash))
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
