(() => {
'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const state = {page:'overview',wifi:true,mqtt:false,ble:false,uptime:9678,heap:186,rssi:-48,events:[],file:null};
const modules = [
 ['Wi-Fi Manager','⌁','Автоподключение, reconnect и резервная точка доступа.',true,'CORE'],
 ['Web Server','▣','HTTP API и раздача файлов LittleFS.',true,'CORE'],
 ['WebSocket','⇄','Оперативное обновление статусов без перезагрузки страницы.',true,'CORE'],
 ['OTA Update','⇧','Обновление прошивки через браузер.',true,'CORE'],
 ['MQTT Client','⇄','Обмен сообщениями с брокером и Home Assistant.',false,'OPTIONAL'],
 ['BLE Scanner','⌁','Обнаружение BLE-устройств и датчиков.',false,'OPTIONAL'],
 ['GPIO Control','⌘','Цифровые входы/выходы и управление нагрузкой.',false,'OPTIONAL'],
 ['Display Driver','▤','Экранные профили TFT / CYD.',false,'OPTIONAL'],
 ['Sensor Hub','◉','Единый интерфейс датчиков и телеметрии.',false,'OPTIONAL']
];
const stamp=()=>new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
function log(message,level='INFO'){state.events.unshift({time:stamp(),message,level});state.events=state.events.slice(0,80);renderEvents();renderLogs();$('#logCount').textContent=state.events.length+' EVENTS'}
function toast(message){const el=document.createElement('div');el.className='toast';el.textContent=message;$('#toasts').append(el);setTimeout(()=>el.remove(),3200)}
function renderEvents(){const html=state.events.slice(0,5).map(e=>'<div class="event"><span class="event-mark '+(e.level==='WARN'?'warn':e.level==='INFO'?'info':'')+'"></span><span class="event-text"></span><time></time></div>');$('#recentEvents').innerHTML=html.join('');$('#networkEvents').innerHTML=html.join('');[$('#recentEvents'),$('#networkEvents')].forEach((root,idx)=>{if(!root)return;state.events.slice(0,5).forEach((e,i)=>{const row=root.children[i];if(row){row.querySelector('.event-text').textContent=e.message;row.querySelector('time').textContent=e.time}})})}
function renderLogs(){$('#allLogs').innerHTML=state.events.map(e=>{const row=document.createElement('div');row.className='log-entry';for(const [cls,val] of [['time',e.time],['level',e.level],['message',e.message]]){const n=document.createElement(cls==='time'?'time':'span');n.className=cls;n.textContent=val;row.append(n)}return row.outerHTML}).join('')}
function update(){const wifi=state.wifi;$('#stateValue').textContent=wifi?'Онлайн':'Ограничен';$('#rssiValue').textContent=wifi?state.rssi:'—';$('#wifiName').textContent=wifi?'START-NET':'Отключено';$('#heapValue').textContent=state.heap;$('#heapBar').style.width=Math.max(10,Math.min(100,state.heap/2.7))+'%';$('#uptimeValue').textContent=new Date(state.uptime*1000).toISOString().slice(11,19);$('#wifiActionText').textContent=wifi?'Подключено':'Отключено';$('#mqttActionText').textContent=state.mqtt?'Подключено':'Отключено';$('#networkSsid').textContent=wifi?'START-NET':'Нет подключения';$('#networkIp').textContent=wifi?'192.168.1.42':'—';$('#networkRssi').textContent=wifi?state.rssi+' dBm':'—';$('#wifiBadge').textContent=wifi?'CONNECTED':'DISCONNECTED';$('#wifiBadge').className='status-badge '+(wifi?'online':'offline');$('#mqttBadge').textContent=state.mqtt?'CONNECTED':'DISABLED';$('#mqttBadge').className='status-badge '+(state.mqtt?'online':'offline');$('#toggleWifi').textContent=wifi?'Отключить Wi-Fi':'Подключить Wi-Fi';$('#toggleMqtt').textContent=state.mqtt?'Отключить MQTT':'Подключить MQTT';$('#sideStatus').textContent=wifi?'Симулятор активен':'Нет сети';$('#connectionLabel').textContent=wifi?'DEMO ONLINE':'DEMO OFFLINE';}
function go(page){state.page=page;$$('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+page));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));$('#crumbName').textContent=({overview:'Обзор',network:'Сеть',modules:'Модули',logs:'Журнал',settings:'Настройки',maintenance:'Обслуживание'})[page];closeDrawer()}
function closeDrawer(){$('#sidebar').classList.remove('open');$('#scrim').classList.remove('show')}
function openConfirm(title,description,action){$('#modalTitle').textContent=title;$('#modalText').textContent=description;$('#confirmModal').classList.remove('hidden');const close=()=>$('#confirmModal').classList.add('hidden');$('#modalCancel').onclick=close;$('#modalConfirm').onclick=()=>{close();action()}}
function renderModules(){$('#moduleGrid').innerHTML=modules.map((m,i)=>'<article class="module-card"><div class="module-head"><span class="module-icon">'+m[1]+'</span><label class="switch"><input type="checkbox" data-module="'+i+'" '+(m[3]?'checked':'')+' '+(m[4]==='CORE'?'disabled':'')+'><span></span></label></div><h3>'+m[0]+'</h3><p>'+m[2]+'</p><div class="module-meta"><span>'+m[4]+'</span><span>'+(m[3]?'ENABLED':'DISABLED')+'</span></div></article>').join('');$$('[data-module]').forEach(input=>input.addEventListener('change',()=>{const m=modules[+input.dataset.module];m[3]=input.checked;log(m[0]+' '+(m[3]?'enabled':'disabled'));toast(m[0]+(m[3]?' включён':' выключен'));renderModules()}))}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.goto)));
$('#menuBtn').onclick=()=>{$('#sidebar').classList.add('open');$('#scrim').classList.add('show')};$('#closeDrawer').onclick=closeDrawer;$('#scrim').onclick=closeDrawer;
$('#collapseBtn').onclick=()=>$('#appShell').classList.toggle('collapsed');
$('#fullscreenBtn').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch{toast('Полноэкранный режим недоступен в этом браузере')}};
$('#themeBtn').onclick=()=>$('#appShell').classList.toggle('light');
$('#noticeClose').onclick=()=>$('.notice').remove();
$('#refreshBtn').onclick=()=>{state.rssi=-40-Math.floor(Math.random()*20);state.heap=165+Math.floor(Math.random()*40);update();log('Статус обновлён вручную');toast('Данные обновлены')};
$('#wifiAction').onclick=()=>go('network');$('#mqttAction').onclick=()=>go('network');$('#otaAction').onclick=()=>go('maintenance');
function toggleWifi(){state.wifi=!state.wifi;update();log(state.wifi?'Wi-Fi connection restored':'Wi-Fi disconnected',state.wifi?'INFO':'WARN');toast(state.wifi?'Wi-Fi подключён':'Wi-Fi отключён')}
$('#toggleWifi').onclick=toggleWifi;
function toggleMqtt(){state.mqtt=!state.mqtt;update();log(state.mqtt?'MQTT broker connected':'MQTT disconnected',state.mqtt?'INFO':'WARN');toast(state.mqtt?'MQTT подключён':'MQTT отключён')}
$('#toggleMqtt').onclick=toggleMqtt;
$('#rebootAction').onclick=()=>openConfirm('Перезагрузить устройство?','Демонстрационное устройство будет перезапущено. Реальная плата не затрагивается.',reboot);
$('#maintenanceReboot').onclick=()=>openConfirm('Подтвердить reboot','После перезапуска виртуальные счётчики будут сброшены.',reboot);
function reboot(){log('Reboot requested','WARN');toast('Устройство перезагружается…');$('#stateValue').textContent='Перезапуск';setTimeout(()=>{state.uptime=0;state.wifi=true;state.mqtt=false;update();log('System boot completed');toast('Симулятор снова онлайн')},1400)}
$('#clearLogs').onclick=()=>{state.events=[];renderEvents();renderLogs();$('#logCount').textContent='0 EVENTS';toast('Журнал очищен')};
$('#firmwareFile').onchange=e=>{state.file=e.target.files[0]||null;$('#fileName').textContent=state.file?state.file.name:'Выбрать файл .bin';$('#startOta').disabled=!state.file;if(state.file&&(!state.file.name.toLowerCase().endsWith('.bin')||state.file.size===0)){toast('Нужен непустой файл .bin');$('#startOta').disabled=true}};
$('#startOta').onclick=()=>{if(!state.file)return;$('#startOta').disabled=true;$('#otaProgress').classList.remove('hidden');let n=0;$('#otaStatus').textContent='Проверка образа…';log('OTA simulation started for '+state.file.name,'WARN');const timer=setInterval(()=>{n+=Math.random()*13+5;$('#otaBar').style.width=Math.min(100,n)+'%';$('#otaStatus').textContent='Загрузка: '+Math.min(100,Math.round(n))+'%';if(n>=100){clearInterval(timer);$('#otaStatus').textContent='Демо завершено — файл не отправлялся на устройство';$('#startOta').disabled=false;log('OTA demo completed; no device was flashed');toast('Симуляция OTA завершена')}} ,260)};
$('#runDiagnostics').onclick=()=>{log('Diagnostics: heap, storage, network checks passed');toast('Диагностика симулятора завершена')};
$('#saveSettings').onclick=()=>{log('UI settings saved in current browser session');toast('Настройки демо сохранены до перезагрузки страницы')};
$('#compactSwitch').onchange=e=>document.body.classList.toggle('compact',e.target.checked);
$('#intervalInput').onchange=e=>{e.target.value=Math.max(1,Math.min(60,+e.target.value||2))};
$('#toggleWifi').addEventListener('click',()=>{$('#networkSsid').textContent=state.wifi?'START-NET':'Нет подключения'});
setInterval(()=>{state.uptime++;if(state.wifi&&Math.random()>.85)state.rssi=-42-Math.floor(Math.random()*15);update()},1000);
renderModules();log('START browser simulator initialized');log('Wi-Fi connected to START-NET');log('WebSocket simulator ready');update();
})();