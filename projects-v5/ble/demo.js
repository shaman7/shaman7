/* Project 07 · BLE Amazfit isolated DEMO. No BLE scan, MQTT, Wi-Fi or ESP32 access. */
(()=>{'use strict';const $=id=>document.getElementById(id);let filter='all',hidden=new Set(),whitelist=new Set(['AA:BB:CC:11:22:33']);const devices=[
{mac:'AA:BB:CC:11:22:33',name:'Amazfit GTR 4',mfr:'4C 00 02 15 01 00',uuid:'FEAA',rssi:-52,age:3},
{mac:'D4:36:39:10:20:30',name:'Amazfit GTS 4 Mini',mfr:'4C 00 02 15 03 01',uuid:'FEAA',rssi:-67,age:12},
{mac:'A1:B2:C3:D4:E5:F6',name:'Unknown BLE device',mfr:'01 02 03 04',uuid:'180F',rssi:-81,age:28},
{mac:'C0:FF:EE:12:34:56',name:'',mfr:'4C 00 02 15 01 00',uuid:'FEAA',rssi:-91,age:44}
];
function set(id,v){const e=$(id);if(e)e.textContent=v}
function toast(s){set('undoText','DEMO · '+s);$('undoToast').hidden=false;setTimeout(()=>{$('undoToast').hidden=true},2200)}
function counts(){const visible=devices.filter(d=>!hidden.has(d.mac));if($('restoreAllBtn'))$('restoreAllBtn').style.display=hidden.size?'inline-flex':'none';set('cntAll',visible.length);set('cntNamed',visible.filter(d=>d.name).length);set('cntActive',visible.filter(d=>d.age<=30).length);set('cntHidden',hidden.size);set('whitelistSummary','Белый список: '+whitelist.size+' устройств · DEMO');set('devCount',visible.length+'/'+devices.length)}
function renderDevices(){counts();const q=($('searchBox').value||'').toLowerCase();let arr=devices.filter(d=>(filter==='hidden'?hidden.has(d.mac):!hidden.has(d.mac))&&(filter==='all'||filter==='named'&&d.name||filter==='active'&&d.age<=30||filter==='hidden')&&(d.mac+' '+d.name+' '+d.mfr+' '+d.uuid).toLowerCase().includes(q));const sort=$('sortBy').value;arr.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='age'?a.age-b.age:b.rssi-a.rssi);const body=$('devicesBody');body.innerHTML='';arr.forEach(d=>{const tr=document.createElement('tr');const vals=[d.mac,d.name||'—',d.mfr,d.uuid,d.rssi+' dBm',d.age+' c'];vals.forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td)});const action=document.createElement('td');const b=document.createElement('button');b.className=whitelist.has(d.mac)?'btn-ok btn-sm':'btn-sec btn-sm';b.textContent=whitelist.has(d.mac)?'В белом списке':'Добавить';b.onclick=()=>{whitelist.has(d.mac)?whitelist.delete(d.mac):whitelist.add(d.mac);renderDevices();toast('белый список обновлён локально')};const hide=document.createElement('button');hide.className='btn-sec btn-sm';hide.textContent='Скрыть';hide.onclick=()=>{hidden.add(d.mac);renderDevices();toast('устройство скрыто')};action.append(b,hide);tr.append(action);body.append(tr)});$('emptyMsg').style.display=arr.length?'none':'block'}
function openSettings(){$('settingsBackdrop').hidden=false}
function closeSettings(){$('settingsBackdrop').hidden=true}
function startBleScan(){set('scanStatus','DEMO: поиск BLE устройств…');$('scanBleBtn').disabled=true;setTimeout(()=>{$('scanBleBtn').disabled=false;set('scanStatus','DEMO: найдено 4 тестовых устройства. Реальное сканирование не выполнялось.');renderDevices();toast('сканирование завершено')},1200)}
function setFilter(f){filter=f;document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===f));renderDevices()}
function start(){set('fwVer','vDEMO');set('sysFreeHeap','168 KB');set('sysUptime','03:42:18');set('sysSketchFree','1.2 MB');set('stateText','BLE DEMO · мониторинг');set('rssiSub','RSSI: −52 dBm · тестовые данные');set('mqttText','MQTT · DEMO');set('mqttSub','broker: mock · topic: shaman/ble · rc: 0');$('stateDot').className='dot dot-ok';$('mqttDot').className='dot dot-ok';$('settingsBackdrop').hidden=true;renderDevices();
$('fullscreenBtn').onclick=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()};
$('searchBox').oninput=renderDevices;$('sortBy').onchange=renderDevices;
$('scanBleBtn').onclick=startBleScan;$('restoreAllBtn').onclick=()=>{hidden.clear();renderDevices();toast('скрытые устройства восстановлены')};
$('filterTabs').querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));
document.querySelectorAll('button[aria-haspopup="dialog"]').forEach(b=>b.onclick=openSettings);
$('settingsBackdrop').addEventListener('click',e=>{if(e.target===$('settingsBackdrop'))closeSettings()});
$('saveMqttBtn').onclick=()=>{set('mqttMsg','DEMO: настройки не сохранены и не отправлены.');toast('MQTT настройки заблокированы')};
document.querySelectorAll('.close-btn').forEach(b=>b.onclick=closeSettings);
document.querySelectorAll('.settings-dialog button').forEach(b=>{if(b.id==='saveMqttBtn'||b.classList.contains('close-btn'))return;b.onclick=()=>toast('сервисное действие отключено в DEMO')});
$('undoToast').querySelector('button').onclick=()=>{$('undoToast').hidden=true;toast('отмена выполнена локально')};
}
window.toggleFullscreen=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()};
window.openSettings=openSettings;window.closeSettings=closeSettings;window.backdropClose=e=>{if(e.target===$('settingsBackdrop'))closeSettings()};
window.startBleScan=startBleScan;window.setFilter=setFilter;window.renderDevices=renderDevices;window.restoreAllHidden=()=>{hidden.clear();renderDevices()};
window.clearDevices=()=>toast('буфер не очищается в DEMO');window.updateMqttDirtyHint=()=>set('mqttMsg','DEMO: изменение локальное');window.saveMqttConfig=()=>set('mqttMsg','DEMO: сохранение отключено');
window.mqttReconnect=()=>toast('MQTT reconnect отключён');window.rebootDevice=()=>toast('перезапуск ESP32 отключён');window.undoLastHide=()=>{$('undoToast').hidden=true};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();