/* Project 12 · BMS-CYD browser demo. No BLE, MQTT, OTA or hardware commands. */
(()=>{'use strict';const $=id=>document.getElementById(id);const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
function start(){
const data={'screenWidthValue':'320','footer_rssi':'−48','footer_cpu':'18%','footer_mem':'168/320 KB','footer_uptime':'03:42:18','mqtt-status-text':'BLE DEMO','v-val':'13.24','soc-val':'78%','current-val':'−4.80A','power-val':'−63.55W','delta-val':'0.012','v-val-main':'13.24','soc-val-main':'78%','time-val':'05:42','time-label':'ОСТАЛОСЬ','energy-charged-val':'124.6Wh','energy-consumed-val':'86.2Wh','temp-mos-main':'29.1°C','temp-bat-main':'26.8°C','temp-box-main':'25.4°C'};
Object.entries(data).forEach(([k,v])=>set(k,v));
const fill=$('batt-fill');if(fill)fill.style.width='78%';
['charge-pill','dischg-pill','balance-pill'].forEach((id,i)=>{const e=$(id);if(e)e.classList.toggle('active',i===1)});
const canvas=$('cellsChart');if(canvas&&canvas.getContext){const w=canvas.clientWidth||300,h=canvas.clientHeight||100;canvas.width=w*devicePixelRatio;canvas.height=h*devicePixelRatio;const c=canvas.getContext('2d');c.scale(devicePixelRatio,devicePixelRatio);const vals=[3.31,3.30,3.31,3.29];const min=3.25,max=3.35;vals.forEach((v,i)=>{const x=15+i*(w-30)/4,bh=(v-min)/(max-min)*(h-25);c.fillStyle='#22c55e';c.fillRect(x,h-bh-12,Math.max(20,(w-60)/4),bh);c.fillStyle='#e5e7eb';c.font='11px sans-serif';c.fillText(v.toFixed(2),x,h-2)})}
const panel=$('settingsPanelRoot');if(panel)panel.classList.add('hidden');
document.querySelectorAll('[data-tab]').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===tab));document.querySelectorAll('.settings-section').forEach(x=>x.classList.toggle('active',x.id==='tab-'+tab.dataset.tab))}));
document.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(['charge-pill','dischg-pill','rebootBtn','otaBtn','saveEsp32Btn'].includes(b.id)){b.classList.toggle('active');set('mqtt-status-text','DEMO · действие изолировано')}else if(!b.dataset.tab)set('mqtt-status-text','DEMO · '+(b.textContent||b.title||'действие').trim().slice(0,24))}));
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();set('mqtt-status-text','DEMO · настройки не сохранены')}));
document.querySelectorAll('input,select').forEach(el=>{if(el.type==='password')el.value='';el.addEventListener('change',()=>set('mqtt-status-text','DEMO · изменение локальное'))});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();