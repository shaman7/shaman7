/* Project 08 · Ferroli v46.7.2 visual DEMO.
   The original page scripts and MQTT client were removed. This simulator is local-only. */
(() => {
'use strict';
const $=id=>document.getElementById(id);
const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
const log=(m)=>{const e=$('label-msg-age');if(e)e.textContent='DEMO · '+m};
function values(){
const data={
'info-city':'ДНЕПР','info-temp':'−2°','info-pressure':'1018 hPa','info-city-2':'НИКОЛАЕВ','info-temp-2':'+1°','info-pressure-2':'1016 hPa',
'label-msg-age':'DEMO · обновлено сейчас','label-ram':'RAM 168 KB','label-uptime':'UP 03:42:18',
'target-temp':'39.0','gauge-temp-val':'46.5°','gauge-status-lbl':'НАГРЕВ','hyst-temp':'2.0°',
'chart-temp-now':'46.5°','lbl-temp-gost':'21.8°','lbl-temp-van':'22.1°','lbl-temp-kukh':'22.4°','lbl-temp-komnata':'21.6°','lbl-temp-kor':'20.9°',
'chart-power-now':'420 W','energy-stat-total':'8.4 кВт·ч','energy-stat-cost':'36.29 грн','gas-stat-total':'1.82 м³','gas-stat-cost':'18.20 грн',
'house-temp-kukh':'22.4°','house-temp-van':'22.1°','house-temp-komnata':'21.6°','house-temp-kor':'20.9°','house-temp-gost':'21.8°',
'main-hdr-temp':'ТЕМПЕРАТУРА','power-stats':'420 W · DEMO'
};
Object.entries(data).forEach(([k,v])=>set(k,v));
const dot=$('dot-mqtt');if(dot){dot.classList.remove('offline','connecting');dot.title='DEMO · MQTT mock';}
const gauge=$('gauge-track-active');if(gauge)gauge.style.strokeDashoffset='78';
const status=$('socket-btn');if(status){status.classList.add('active');status.setAttribute('aria-label','Реле котла · DEMO');}
['temp','power','energy','gas'].forEach(mode=>drawChart(mode));
}
function drawChart(mode){
const canvas=$(mode+'Chart');if(!canvas)return;
const box=canvas.getBoundingClientRect(),w=Math.max(280,Math.floor(box.width||320)),h=Math.max(95,Math.floor(box.height||145));
canvas.width=w*devicePixelRatio;canvas.height=h*devicePixelRatio;
const c=canvas.getContext('2d');if(!c)return;c.scale(devicePixelRatio,devicePixelRatio);
c.clearRect(0,0,w,h);
const values=mode==='temp'?[43,44,43.5,45,44.4,45.8,46.5,45.9,46.2,46.5,46.1,46.5]:mode==='power'?[0,80,260,410,390,420,350,420,400,420,390,420]:mode==='energy'?[.4,.8,1.2,1.8,2.6,3.1,4.0,4.8,5.7,6.4,7.3,8.4]:[.1,.2,.35,.48,.62,.77,.91,1.1,1.25,1.4,1.6,1.82];
c.strokeStyle='rgba(148,163,184,.16)';c.lineWidth=1;
for(let i=1;i<4;i++){const y=i*h/4;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
const min=Math.min(...values)-1,max=Math.max(...values)+1;
c.beginPath();values.forEach((v,i)=>{const x=8+i*(w-16)/(values.length-1),y=h-14-(v-min)/(max-min)*(h-30);i?c.lineTo(x,y):c.moveTo(x,y)});
c.lineWidth=2.5;c.strokeStyle=mode==='temp'?'#38bdf8':mode==='power'?'#f59e0b':mode==='energy'?'#22c55e':'#fb923c';c.stroke();
const last=values[values.length-1],x=w-8,y=h-14-(last-min)/(max-min)*(h-30);c.fillStyle=c.strokeStyle;c.beginPath();c.arc(x,y,3.5,0,Math.PI*2);c.fill();
}
function open(id){$(id)?.classList.add('open')}
function close(id){$(id)?.classList.remove('open')}
function tabs(mode){
document.querySelectorAll('.chart-tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
['temp','power','energy','gas'].forEach(m=>{const e=$(m+'Chart');if(e)e.style.display=m===mode?'block':'none'});
['main-hdr-temp','main-hdr-power','main-hdr-energy','main-hdr-gas'].forEach((id,i)=>{const e=$(id);if(e)e.style.display=['temp','power','energy','gas'][i]===mode?'flex':'none'});
drawChart(mode);
}
function bind(){
$('btn-settings')?.addEventListener('click',()=>open('settings-modal'));
$('close-settings-btn')?.addEventListener('click',()=>close('settings-modal'));
$('btn-open-changelog')?.addEventListener('click',()=>{close('settings-modal');open('changelog-modal')});
$('btn-open-modal-ver')?.addEventListener('click',()=>open('changelog-modal'));
$('close-changelog-btn')?.addEventListener('click',()=>close('changelog-modal'));
$('btn-fs')?.addEventListener('click',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()});
$('btn-sound')?.addEventListener('click',e=>{e.currentTarget.classList.toggle('active');log('звук переключён · DEMO')});
$('btn-wakelock')?.addEventListener('click',e=>{e.currentTarget.classList.toggle('active');log('экран · DEMO')});
$('socket-btn')?.addEventListener('click',e=>{e.currentTarget.classList.toggle('active');log('реле котла переключено · DEMO')});
document.querySelectorAll('.chart-tab-btn').forEach(b=>b.addEventListener('click',()=>tabs(b.dataset.mode)));
$('temp-chart-label')?.addEventListener('click',e=>{const ranges=['1ч','3ч','6ч','12ч','24ч'];const i=ranges.indexOf(e.currentTarget.textContent.trim());e.currentTarget.textContent=ranges[(i+1)%ranges.length];log('период '+e.currentTarget.textContent)});
$('preset-menu-trigger')?.addEventListener('click',()=>{$('preset-menu-root')?.classList.toggle('open')});
document.querySelectorAll('.preset-item').forEach(b=>b.addEventListener('click',()=>{set('preset-trigger-text',b.textContent.trim());$('preset-menu-root')?.classList.remove('open');log('пресет выбран · DEMO')}));
document.querySelectorAll('.room-badge,[id^="house-temp-"]').forEach(e=>e.addEventListener('click',()=>{e.classList.toggle('selected');log('комната выбрана · DEMO')}));
$('btn-open-modal-ver')?.addEventListener('click',()=>open('changelog-modal'));
$('cfg-tariff')?.addEventListener('change',()=>log('тариф изменён локально'));
$('btn-test-notif-click')?.addEventListener('click',()=>log('тестовое уведомление · DEMO'));
$('btn-test-notif-warn')?.addEventListener('click',()=>log('тестовая тревога · DEMO'));
$('close-settings-btn')?.addEventListener('click',()=>close('settings-modal'));
$('btn-settings-save')?.addEventListener('click',()=>{log('настройки не сохраняются в DEMO');close('settings-modal')});
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));
document.querySelectorAll('button').forEach(b=>{if(b.id||b.classList.contains('chart-tab-btn'))return;b.addEventListener('click',()=>{if(!b.closest('.modal'))log('действие доступно только в DEMO')})});
}
function start(){values();bind();tabs('temp');window.addEventListener('resize',()=>{const active=document.querySelector('.chart-tab-btn.active')?.dataset.mode||'temp';drawChart(active)});setTimeout(()=>{set('gauge-temp-val','46.5°');set('gauge-status-lbl','НАГРЕВ')},300)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();