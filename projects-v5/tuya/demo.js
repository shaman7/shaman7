/* Portfolio v5 · Project 05 · isolated browser DEMO.
   This file intentionally contains no fetch, XHR, WebSocket, MQTT or device commands. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const now = () => new Date().toLocaleTimeString('ru-RU');
  const logLines = [];
  const devices = [
    {id:'bf91-living',name:'Люстра — гостиная',type:'light',online:true,dp:[['switch_led','Включено','Да'],['bright_value','Яркость','82%'],['temp_value','Цветовая температура','4100 K']]},
    {id:'bf91-kitchen',name:'Розетка — кухня',type:'socket',online:true,dp:[['switch_1','Питание','Вкл'],['cur_power','Мощность','146 W'],['cur_voltage','Напряжение','231 V']]},
    {id:'a822-bedroom',name:'Лампа — спальня',type:'light',online:true,dp:[['switch_led','Включено','Да'],['bright_value','Яркость','46%']]},
    {id:'c710-room',name:'Термометр — комната',type:'sensor',online:true,dp:[['temp_current','Температура','22.6 °C'],['humidity_value','Влажность','48%']]},
    {id:'d003-hall',name:'Датчик — коридор',type:'sensor',online:false,dp:[['presence_state','Присутствие','Нет'],['battery','Батарея','87%']]},
    {id:'f18c-boiler',name:'Реле — котёл',type:'switch',online:true,dp:[['switch_1','Реле','Выкл'],['countdown_1','Таймер','0 s']]}
  ];
  let selected = devices[0].id;
  let chosen = new Set([devices[0].id,devices[1].id,devices[2].id,devices[3].id]);
  let filter = '';
  const log = message => {
    logLines.unshift('['+now()+'] '+message);
    if(logLines.length>12) logLines.pop();
    const box=$('mqttLogs'); if(box) box.innerHTML=logLines.map(x=>'<div class="log-line"></div>').join('');
    if(box) [...box.children].forEach((el,i)=>el.textContent=logLines[i]);
  };
  const set = (id,value) => {const el=$(id);if(el)el.textContent=value;};
  const pill=(id,text,cls)=>{const el=$(id);if(el){el.textContent=text;el.className='status-pill '+cls;}};
  function initOverview(){
    set('fwVersion','DEMO');set('fwShort','DEMO');set('headerState','ДЕМО · изолировано');
    const dot=$('headerDot');if(dot)dot.className='state-dot ok';
    set('updated','Только что · DEMO');set('wifi','Home-WiFi');set('wifiMeta','2.4 GHz · −48 dBm');
    set('mqtt','Подключён');set('mqttMeta','Демонстрационный брокер');
    set('tuya','Авторизован');set('tuyaMeta','Тестовая облачная сессия');
    set('bridge','Активен');set('bridgeMeta','6 тестовых устройств');
    pill('wifiState','Онлайн','online');pill('mqttState','Онлайн','online');
    pill('tuyaState','Онлайн','online');pill('bridgeState','Готов','online');
    set('ip','IP: 192.168.1.42 · DEMO');set('heap','168 KB');set('heapMeta','из 320 KB');
    set('uptime','03:42:18');set('rssi','−48 dBm');set('temp','38.4 °C');
    set('cpu','160 MHz');set('largest','92 KB');set('minheap','151 KB');
    set('psram','Нет');set('mac','DE:MO:00:00:00:05');set('chip','ESP32-C3');
    set('flash','4 MB');set('sketch','1.2 MB');
    const bar=$('heapbar');if(bar)bar.style.width='52%';
    const off=$('offlineBanner');if(off)off.hidden=true;
    set('mqttStatusText','Брокер доступен · демонстрационный режим');
    if($('mqttLogs')){$('mqttLogs').innerHTML='';log('DEMO session started');log('MQTT broker mock: connected');log('Tuya Cloud mock: authorized');}
  }
  function visibleDevices(){
    const q=filter.toLowerCase();
    return devices.filter(d=>(!q||(d.name+' '+d.id+' '+d.type).toLowerCase().includes(q)) &&
      (!$('statusFilter')||!$('statusFilter').value||($('statusFilter').value==='enabled'?chosen.has(d.id):!chosen.has(d.id))) &&
      (!$('typeFilter')||!$('typeFilter').value||d.type===$('typeFilter').value));
  }
  function renderDevices(){
    const list=$('deviceList');if(!list)return;
    const arr=visibleDevices();set('deviceCount',String(arr.length));
    list.innerHTML='';
    arr.forEach(d=>{
      const b=document.createElement('button');b.type='button';b.className='device-item'+(d.id===selected?' active':'');
      b.innerHTML='<span class="device-state '+(d.online?'online':'offline')+'"></span><span class="device-item-copy"><b></b><small></small></span><span class="device-check"></span>';
      b.querySelector('b').textContent=d.name;b.querySelector('small').textContent=d.type.toUpperCase()+' · '+d.id;
      b.addEventListener('click',()=>{selected=d.id;renderDevices();renderReading();});
      list.append(b);
    });
    const empty=$('deviceListEmpty');if(empty)empty.style.display=arr.length?'none':'block';
    renderReading();
    set('catalogMessage','6 устройств в тестовом каталоге · данные синтетические');
    set('readingFreshness','Обновлено '+now());
    set('filterSummary',arr.length+' из '+devices.length+' устройств');
    set('selectionSummary',chosen.size+' устройств выбрано для публикации');
    set('rulesDirty','DEMO · изменения не сохраняются');
    const save=$('saveRules');if(save)save.disabled=false;
  }
  function renderReading(){
    const d=devices.find(x=>x.id===selected),root=$('readingPanel');if(!d||!root)return;
    root.innerHTML='<div class="reading-heading"><div><span class="eyebrow">УСТРОЙСТВО · DEMO</span><h2></h2><p class="hint"></p></div><span class="status-pill '+(d.online?'online':'offline')+'">'+(d.online?'Онлайн':'Нет связи')+'</span></div><div class="reading-list"></div>';
    root.querySelector('h2').textContent=d.name;root.querySelector('p').textContent='ID: '+d.id+' · '+d.type;
    const readings=root.querySelector('.reading-list');
    d.dp.forEach((dp,i)=>{const row=document.createElement('div');row.className='reading-row';const name=document.createElement('span');name.textContent=dp[1]+' · '+dp[0];const value=document.createElement('b');value.textContent=dp[2];row.append(name,value);readings.append(row);});
    const actions=document.createElement('div');actions.className='reading-actions';
    const check=document.createElement('input');check.type='checkbox';check.checked=chosen.has(d.id);check.id='demo-pub';
    check.addEventListener('change',()=>{check.checked?chosen.add(d.id):chosen.delete(d.id);renderDevices();log(d.name+': публикация '+(check.checked?'включена':'выключена')+' (DEMO)');});
    const label=document.createElement('label');label.htmlFor='demo-pub';label.textContent='Публиковать выбранные DP в MQTT';
    actions.append(check,label);root.append(actions);
  }
  function nav(){
    document.querySelectorAll('[data-page]').forEach(btn=>btn.addEventListener('click',()=>{
      const page=btn.dataset.page;
      document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id==='page-'+page));
      document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===page));
      history.replaceState(null,'','#/'+(btn.dataset.route||page));
      log('Открыт раздел: '+btn.textContent.trim());
    }));
  }
  function bind(){
    nav();
    if($('search'))$('search').addEventListener('input',e=>{filter=e.target.value;renderDevices();});
    ['statusFilter','typeFilter','sort'].forEach(id=>$(id)?.addEventListener('change',renderDevices));
    $('clearSearch')?.addEventListener('click',()=>{filter='';$('search').value='';renderDevices();});
    $('refreshDevices')?.addEventListener('click',()=>{renderDevices();log('Каталог DEMO обновлён');});
    $('selectAll')?.addEventListener('click',()=>{devices.forEach(d=>chosen.add(d.id));renderDevices();});
    $('deselectAll')?.addEventListener('click',()=>{chosen.clear();renderDevices();});
    $('selectVisible')?.addEventListener('click',()=>{visibleDevices().forEach(d=>chosen.add(d.id));renderDevices();});
    $('clearVisible')?.addEventListener('click',()=>{visibleDevices().forEach(d=>chosen.delete(d.id));renderDevices();});
    $('saveRules')?.addEventListener('click',()=>{set('rulesNotice','DEMO: выбор показан только в браузере, на ESP32 ничего не отправлено.');log('Попытка сохранить правила перехвачена DEMO-режимом');});
    $('mqttConnectBtn')?.addEventListener('click',()=>{set('mqttStatusText','DEMO: тестовое подключение успешно');log('MQTT reconnect simulated');});
    $('form')?.addEventListener('submit',e=>{e.preventDefault();set('notice','DEMO: настройки не отправлены и не сохранены.');log('Сохранение настроек заблокировано DEMO-режимом');});
    window.reqQr=()=>set('qrBox','DEMO: QR-код не запрашивается у Tuya Cloud.');
    window.checkLogin=()=>set('qrBox','DEMO: тестовая сессия Tuya уже авторизована.');
    window.uploadFirmware=()=>set('otaMessage','DEMO: загрузка прошивки отключена. Реальное устройство не затрагивается.');
    $('uploadFirmware')?.addEventListener('click',e=>{e.preventDefault();window.uploadFirmware();});
    document.querySelectorAll('button').forEach(b=>{if(['selectAll','deselectAll','selectVisible','clearVisible','refreshDevices','saveRules','mqttConnectBtn','uploadFirmware'].includes(b.id))return;});
  }
  function start(){initOverview();bind();renderDevices();set('otaMessage','DEMO: OTA отключено');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();