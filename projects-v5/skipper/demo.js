/* Project 15 · SKIPPER RC visual DEMO. No RC, GPS, GPIO or boat commands. */
(()=>{'use strict';const $=id=>document.getElementById(id);const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
function log(s){set('routeStatus','DEMO · '+s);set('gpsDiagnosis','DEMO: '+s)}
function start(){
const values={gps:'3D FIX',satview:'12',hdop:'0.8',speed:'0.0 km/h',course:'084°',link:'RC LINK · OK',gpsTrust:'HIGH',gpsTrustReason:'Synthetic GNSS telemetry',mag:'084°',magState:'CALIBRATED · DEMO',navErr:'0.0 m',navState:'READY',rcSpeed:'0.0 km/h',rcCourse:'084°',rcDistance:'128 m',captainCompass:'084°',captainCourse:'084°',captainTargetDistance:'128 m',captainHomeDistance:'—',captainCoords:'48.45° N · 35.05° E',captainReady:'READY · DEMO',captainReadyReason:'Simulation only',homeCoords:'48.45° N · 35.05° E',mapModeText:'MAP · DEMO',routeStatus:'DEMO · маршрут симулируется',wifiStatus:'DEMO · Wi-Fi mock',gpsFirmwareBuild:'SIMULATED',gpsProtocol:'NMEA / UBX mock',gpsUartConfig:'9600 baud · DEMO',gpsAgeMs:'120 ms',gpsByteCount:'1842',gpsCharsCount:'1842',ubxPvtCount:'12',ubxChecksumErrors:'0'};
Object.entries(values).forEach(([k,v])=>set(k,v));
const map=$('map');if(map){map.classList.add('demo-map');map.innerHTML='<div class="route"></div><div class="pin"></div>'}
const dot=document.querySelector('.connection-dot');if(dot)dot.classList.add('online');
['gpsProfileStatus','channelMapStatus','servoConfigStatus','gpioConfigStatus','throttleConfigStatus'].forEach(id=>set(id,'DEMO · настройки заблокированы'));
document.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(['routeStartBtn','routePauseBtn','routeResumeBtn','routeCancelBtn','homeCurrentBtn','homeTargetBtn','homeMapBtn','homeClearBtn'].includes(b.id)){log('навигация: '+b.textContent.trim()+' · имитация')}else{b.classList.toggle('active');log('действие: '+(b.textContent||b.title||b.id).trim().slice(0,36)+' · DEMO')}}));
document.querySelectorAll('input,select').forEach(el=>{if(el.type==='password')el.value='';el.addEventListener('change',()=>log('изменение параметра только в браузере'))});
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();log('сохранение отключено в DEMO')}));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();