/* Project 04 · SmartClock-OSS visual DEMO. All actions are local and simulated. */
(()=>{'use strict';const $=id=>document.getElementById(id);const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
function toast(msg){const e=$('toast');if(e){e.textContent='DEMO: '+msg;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)}else{const p=$('pill');if(p)p.textContent='DEMO · '+msg}}
function start(){
set('ver','DEMO');set('pill','DEMO · локальный просмотр');set('tTime','12:48');set('tDate','ПЯТНИЦА, 26 ДЕКАБРЯ');set('tWx','+6°');set('tWxS','Облачно');set('tUp','03:42:18');set('tDev','ESP8266 · DEMO');
set('wifiNow','Home-WiFi · −48 dBm');set('mqttStatus','DEMO · MQTT не подключается');set('sVer','DEMO');set('sIp','192.168.1.55');set('sHost','smartclock.local');set('sAp','SETUP AP · OFF');set('sFs','LittleFS · mock');set('sHeap','31 KB free');
if($('updBanner'))$('updBanner').hidden=true;if($('recovery'))$('recovery').hidden=true;
document.querySelectorAll('.card h2').forEach(h=>h.addEventListener('click',()=>h.parentElement.classList.toggle('shut')));
document.querySelectorAll('input,select,textarea').forEach(el=>el.addEventListener('change',()=>toast('параметр изменён только в браузере')));
document.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>toast((b.textContent||b.title||'Действие').trim().slice(0,50)+' · без отправки на часы')));
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();toast('сохранение отключено')}));
document.querySelectorAll('a[href="#demo-export"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toast('экспорт настроек отключён в DEMO')}));
const drop=$('drop');if(drop){drop.addEventListener('dragover',e=>e.preventDefault());drop.addEventListener('drop',e=>{e.preventDefault();toast('загрузка файлов отключена')})}
if($('brightness'))$('brightness').value=72;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();