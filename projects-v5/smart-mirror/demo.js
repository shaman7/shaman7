/* Project 17 · Smart Mirror isolated demo. No network or hardware access. */
(()=>{'use strict';const $=id=>document.getElementById(id);const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
let brightness=72,balance=65,cold=21,warm=11,pir='CLEAR';
function paint(){set('bv',brightness+'%');set('brightnessValue',brightness+'%');set('balv',balance+'%');set('cv',cold);set('wv',warm);if($('brightness'))$('brightness').value=brightness;if($('balance'))$('balance').value=balance;if($('cold'))$('cold').value=cold;if($('warm'))$('warm').value=warm;set('statusBar','DEMO · зеркало активно · MQTT изолирован');set('connectionText','DEMO · локальная симуляция');set('mqttStatus','Статус MQTT: DEMO · подключения нет');set('pirBadge','● '+pir)}
function view(v){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id==='view-'+v));document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===v))}
function preset(c,w){cold=c;warm=w;brightness=Math.min(100,Math.round((c+w)/64*100));balance=c+w?Math.round(c/(c+w)*100):50;paint();log('Пресет применён · DEMO')}
function log(s){set('statusBar','DEMO · '+s)}
function bind(){
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>view(b.dataset.view)));
$('brightness')?.addEventListener('input',e=>{brightness=+e.target.value;paint()});
$('balance')?.addEventListener('input',e=>{balance=+e.target.value;cold=Math.round(balance/100*32);warm=Math.round((100-balance)/100*32);paint()});
$('cold')?.addEventListener('input',e=>{cold=+e.target.value;paint()});
$('warm')?.addEventListener('input',e=>{warm=+e.target.value;paint()});
document.querySelectorAll('.preset').forEach((b,i)=>b.addEventListener('click',()=>[[32,0],[0,32],[32,32],[16,16]][i]&&preset(...[[32,0],[0,32],[32,32],[16,16]][i])));
$('pirTestAuto')?.addEventListener('click',()=>{pir='AUTO';paint()});
$('pirTestMotion')?.addEventListener('click',()=>{pir='MOTION';brightness=90;paint()});
$('pirTestClear')?.addEventListener('click',()=>{pir='CLEAR';brightness=0;paint()});
$('saveWiFi')?.addEventListener('click',()=>log('Wi-Fi настройки не сохраняются'));
$('wifiReset')?.addEventListener('click',()=>log('Сброс Wi-Fi отключён в DEMO'));
$('saveMqtt')?.addEventListener('click',()=>log('MQTT настройки не сохраняются'));
$('loadMqtt')?.addEventListener('click',()=>log('MQTT отключён в DEMO'));
document.querySelectorAll('button').forEach(b=>{if(b.dataset.view||b.classList.contains('preset')||b.id.startsWith('pirTest'))return;b.addEventListener('click',()=>{if(!b.closest('.nav'))log('Команда изолирована · DEMO')})});
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();log('Загрузка и сохранение отключены · DEMO')}));
}
function start(){paint();bind()}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();