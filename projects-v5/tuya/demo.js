/* Portfolio v5 · Project 05 · isolated browser DEMO.
   No network, MQTT, WebSocket, XHR, firmware upload or device commands. */
(() => {
'use strict';
const $=id=>document.getElementById(id), now=()=>new Date().toLocaleTimeString('ru-RU');
const devices=[
{id:'bf91-living',name:'Люстра — гостиная',type:'Освещение',online:true,dp:[['switch_led','💡','Включено','Да'],['bright_value','☀','Яркость','82%'],['temp_value','◉','Цветовая температура','4100 K']]},
{id:'bf91-kitchen',name:'Розетка — кухня',type:'Розетка',online:true,dp:[['switch_1','🔌','Питание','Вкл'],['cur_power','ϟ','Мощность','146 W'],['cur_voltage','⌁','Напряжение','231 V']]},
{id:'a822-bedroom',name:'Лампа — спальня',type:'Освещение',online:true,dp:[['switch_led','💡','Включено','Да'],['bright_value','☀','Яркость','46%']]},
{id:'c710-room',name:'Термометр — комната',type:'Датчик',online:true,dp:[['temp_current','🌡','Температура','22.6 °C'],['humidity_value','💧','Влажность','48%']]},
{id:'d003-hall',name:'Датчик — коридор',type:'Датчик',online:false,dp:[['presence_state','◉','Присутствие','Нет'],['battery','▰','Батарея','87%']]},
{id:'f18c-boiler',name:'Реле — котёл',type:'Реле',online:true,dp:[['switch_1','♨','Реле','Выкл'],['countdown_1','◷','Таймер','0 s']]}
];
let selected=devices[0].id, chosen=new Set(devices.slice(0,4).map(x=>x.id)),filter='',dpChosen=new Set(devices[0].dp.map(x=>x[0]));
const logs=[];
const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
function log(s){logs.unshift('['+now()+'] '+s);if(logs.length>12)logs.pop();const e=$('mqttLogs');if(e){e.innerHTML='';logs.forEach(x=>{const d=document.createElement('div');d.className='log-line';d.textContent=x;e.append(d)})}}
function pill(id,t,c){const e=$(id);if(e){e.textContent=t;e.className='status-pill '+c}}
function overview(){
set('fwVersion','DEMO');set('fwShort','DEMO');set('headerState','ДЕМО · изолировано');
if($('headerDot'))$('headerDot').className='state-dot ok';
set('updated','Только что · DEMO');set('wifi','Home-WiFi');set('wifiMeta','2.4 GHz · −48 dBm');
set('mqtt','Подключён');set('mqttMeta','Тестовый брокер · имитация');
set('tuya','Авторизован');set('tuyaMeta','Тестовая сессия Tuya');
set('bridge','Активен');set('bridgeMeta','6 тестовых устройств');
pill('wifiState','Онлайн','online');pill('mqttState','Онлайн','online');pill('tuyaState','Онлайн','online');pill('bridgeState','Готов','online');
set('ip','IP: 192.168.1.42 · DEMO');set('heap','168 KB');set('heapMeta','из 320 KB');set('uptime','03:42:18');
set('rssi','−48 dBm');set('temp','38.4 °C');set('cpu','160 MHz');set('largest','92 KB');set('minheap','151 KB');
set('psram','Нет');set('mac','DE:MO:00:00:00:05');set('chip','ESP32-C3');set('flash','4 MB');set('sketch','1.2 MB');
if($('heapbar'))$('heapbar').style.width='52%';if($('offlineBanner'))$('offlineBanner').hidden=true;
set('mqttStatusText','Брокер доступен · демонстрационный режим');log('DEMO session started');log('MQTT broker mock: connected');log('Tuya Cloud mock: authorized');
}
function filtered(){const q=filter.toLowerCase();return devices.filter(d=>(!q||(d.name+' '+d.id+' '+d.type).toLowerCase().includes(q))&&(!$('statusFilter').value||($('statusFilter').value==='enabled')===chosen.has(d.id))&&(!$('typeFilter').value||d.type===$('typeFilter').value))}
function renderReading(){
const d=devices.find(x=>x.id===selected),root=$('readingPanel');if(!d||!root)return;
root.innerHTML='<div class="detail-head"><div><div class="detail-name"></div><div class="detail-meta"></div></div><label class="detail-toggle"><input class="detail-enable" type="checkbox"> Публиковать</label></div><div class="reading-summary"></div><div class="dp-list"></div>';
root.querySelector('.detail-name').textContent='◈ '+d.name;root.querySelector('.detail-meta').textContent=d.type+' · '+d.id;
const en=root.querySelector('.detail-enable');en.checked=chosen.has(d.id);
root.querySelector('.reading-summary').textContent='Параметров: '+d.dp.length+' · выбрано: '+(dpChosen.size);
const list=root.querySelector('.dp-list');
d.dp.forEach(dp=>{const row=document.createElement('label');row.className='dp-row';const cb=document.createElement('input');cb.type='checkbox';cb.className='dpcheck';cb.dataset.code=dp[0];cb.checked=dpChosen.has(dp[0]);const icon=document.createElement('span');icon.className='dp-icon';icon.textContent=dp[1];const label=document.createElement('span');label.className='dp-label';label.append(document.createTextNode(dp[2]));const small=document.createElement('small');small.textContent=dp[0];label.append(small);const value=document.createElement('strong');value.className='dp-reading';value.textContent=dp[3];row.append(cb,icon,label,value);list.append(row)});
root.querySelector('.detail-enable').addEventListener('change',e=>{e.target.checked?chosen.add(d.id):chosen.delete(d.id);renderDevices();log(d.name+': публикация '+(e.target.checked?'включена':'выключена')+' (DEMO)')});
root.querySelectorAll('.dpcheck').forEach(cb=>cb.addEventListener('change',e=>{e.target.checked?dpChosen.add(e.target.dataset.code):dpChosen.delete(e.target.dataset.code);renderReading();renderDevices();log('DP '+e.target.dataset.code+': '+(e.target.checked?'выбран':'снят')+' (DEMO)')}));
}
function renderDevices(){
const list=$('deviceList'),arr=filtered();if(!list)return;list.innerHTML='';
arr.forEach(d=>{const item=document.createElement('div');item.className='device-list-item '+(d.id===selected?'selected':'');item.dataset.id=d.id;
const cb=document.createElement('input');cb.type='checkbox';cb.className='devcheck';cb.checked=chosen.has(d.id);cb.setAttribute('aria-label','Публиковать '+d.name);
const icon=document.createElement('span');icon.className='list-icon';icon.textContent=d.type==='Освещение'?'💡':d.type==='Розетка'?'🔌':d.type==='Датчик'?'◉':'♨';
const info=document.createElement('div');info.className='list-info';const name=document.createElement('div');name.className='list-name';name.textContent=d.name;const meta=document.createElement('div');meta.className='list-meta';meta.textContent=d.type+' · '+d.id;info.append(name,meta);
const count=document.createElement('span');count.className='param-count';count.textContent=d.dp.length+' DP';const state=document.createElement('span');state.className='list-state '+(chosen.has(d.id)?'enabled':'');state.textContent=chosen.has(d.id)?'ВКЛ':'ВЫКЛ';item.append(cb,icon,info,count,state);list.append(item);
});
$('deviceList').style.display=arr.length?'':'none';$('deviceListEmpty').style.display=arr.length?'none':'flex';
set('deviceCount',arr.length+'/'+devices.length);set('catalogMessage','Показано '+arr.length+' из '+devices.length+' тестовых устройств');
set('readingFreshness','Обновлено '+now());set('filterSummary',arr.length+' из '+devices.length+' устройств');
set('selectionSummary',chosen.size+' устройств выбрано для публикации');set('rulesDirty','DEMO · не сохраняется');
$('saveRules').disabled=false;renderReading();
}
function nav(){document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>{const p=b.dataset.page;document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id==='page-'+p));document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===p));history.replaceState(null,'','#/'+(b.dataset.route||p));log('Открыт раздел: '+b.textContent.trim())}))}
function bind(){
nav();$('search').addEventListener('input',e=>{filter=e.target.value;renderDevices()});
['statusFilter','typeFilter','sort'].forEach(id=>$(id).addEventListener('change',renderDevices));
$('typeFilter').innerHTML='<option value="">Все типы</option>'+[...new Set(devices.map(x=>x.type))].map(x=>'<option></option>').join('');
[...$('typeFilter').options].forEach((o,i)=>{if(i)o.textContent=[...new Set(devices.map(x=>x.type))][i-1]});
$('clearSearch').onclick=()=>{$('search').value='';filter='';renderDevices()};
$('refreshDevices').onclick=()=>{renderDevices();log('Каталог DEMO обновлён')};
$('selectAll').onclick=()=>{devices.forEach(d=>chosen.add(d.id));renderDevices()};
$('deselectAll').onclick=()=>{chosen.clear();renderDevices()};
$('selectVisible').onclick=()=>{filtered().forEach(d=>chosen.add(d.id));renderDevices()};
$('clearVisible').onclick=()=>{filtered().forEach(d=>chosen.delete(d.id));renderDevices()};
$('deviceList').addEventListener('click',e=>{const item=e.target.closest('.device-list-item');if(!item||e.target.closest('.devcheck'))return;selected=item.dataset.id;renderDevices()});
$('deviceList').addEventListener('change',e=>{if(!e.target.classList.contains('devcheck'))return;const id=e.target.closest('.device-list-item').dataset.id;e.target.checked?chosen.add(id):chosen.delete(id);renderDevices();log('Выбор устройства изменён (DEMO)')});
$('saveRules').onclick=()=>{set('rulesNotice','DEMO: выбор показан только в браузере. На ESP32 ничего не отправлено.');log('Сохранение правил заблокировано DEMO-режимом')};
$('mqttConnectBtn').onclick=()=>{set('mqttStatusText','DEMO: тестовое подключение успешно');log('MQTT reconnect simulated')};
$('form').addEventListener('submit',e=>{e.preventDefault();set('notice','DEMO: настройки не отправлены и не сохранены.');log('Сохранение настроек заблокировано')});
window.reqQr=()=>set('qrBox','DEMO: QR-код не запрашивается у Tuya Cloud.');
window.checkLogin=()=>set('qrBox','DEMO: тестовая сессия Tuya уже авторизована.');
window.uploadFirmware=()=>set('otaMessage','DEMO: OTA отключено. Реальное устройство не затрагивается.');
$('uploadFirmware').onclick=e=>{e.preventDefault();window.uploadFirmware()};
}
function start(){overview();bind();renderDevices();set('otaMessage','DEMO: OTA отключено');}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();