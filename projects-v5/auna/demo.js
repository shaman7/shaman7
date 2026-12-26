/* Project 03 · AUNA ONE original UI DEMO. Audio and ESP32 links are disabled. */
(()=>{'use strict';const $=id=>document.getElementById(id);const stations=[
{freq:'89.0',name:'SOMAFM GROOVE SALAD',sub:'SOMAFM • AMBIENT',genre:'Ambient / Chillout'},
{freq:'90.4',name:'SWISS JAZZ',sub:'RADIO SWISS JAZZ',genre:'Smooth Jazz'},
{freq:'95.8',name:'ХІТ FM',sub:'95.8 FM • ТІЛЬКИ ХІТИ',genre:'Hot Hits / Pop'},
{freq:'98.5',name:'РАДІО БАЙРАКТАР',sub:'98.5 FM • УКРАЇНА',genre:'Ukrainian Music'},
{freq:'103.1',name:'ЛЮКС FM',sub:'103.1 FM • НАСТРІЙ',genre:'Pop / Dance Hits'},
{freq:'104.2',name:'RADIO ROKS',sub:'104.2 FM • ТІЛЬКИ РОК',genre:'Rock / Classic'},
{freq:'106.5',name:'KISS FM',sub:'106.5 FM • DANCE #1',genre:'Dance / Club / EDM'}
];
let active=5,playing=false,volume=55,eqOn=true;const $all=s=>[...document.querySelectorAll(s)];
function toast(s){const e=$('toastNotify');if(e){e.textContent='DEMO · '+s;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1900)}}
function station(i){active=(i+stations.length)%stations.length;const st=stations[active];['stationName','stationSub'].forEach((id,n)=>{if($(id))$(id).textContent=n?st.sub:st.name});if($('rdsTrackText'))$('rdsTrackText').textContent=st.name+' · '+st.genre+' · DEMO STREAM';if($('tunerNeedle'))$('tunerNeedle').style.left=((Number(st.freq)-88)/20*100)+'%';renderStations();toast('станция '+st.freq+' FM')}
function renderStations(){const grid=$('presetsGrid');if(!grid)return;grid.innerHTML='';const q=($('stationSearchInput')?.value||'').toLowerCase();stations.forEach((s,i)=>{if(!(s.name+' '+s.freq+' '+s.genre).toLowerCase().includes(q))return;const b=document.createElement('button');b.className='station-tile'+(i===active?' active':'');b.innerHTML='<div class="tile-top"><span></span><span></span></div><div class="tile-name"></div>';b.querySelector('.tile-top span:first-child').textContent=s.freq+' FM';b.querySelector('.tile-top span:last-child').textContent=s.genre.split('/')[0];b.querySelector('.tile-name').textContent=s.name;b.addEventListener('click',()=>station(i));grid.append(b)})}
function play(){playing=!playing;if($('svgPlay'))$('svgPlay').style.display=playing?'none':'block';if($('svgPause'))$('svgPause').style.display=playing?'block':'none';if($('statusBadge'))$('statusBadge').textContent=playing?'DEMO PLAYING':'DEMO PAUSED';if($('audioEngineStatus'))$('audioEngineStatus').textContent='Аудиовыход отключён · визуальная симуляция';toast(playing?'воспроизведение имитируется':'пауза')}
function setVol(v){volume=Math.max(0,Math.min(100,v));if($('volSlider'))$('volSlider').value=volume;if($('volValue'))$('volValue').textContent=volume+'%'}
function spectrum(){const c=$('spectrumCanvas');if(!c||!c.getContext)return;const w=c.clientWidth||320,h=c.clientHeight||120;c.width=w*devicePixelRatio;c.height=h*devicePixelRatio;const x=c.getContext('2d');x.scale(devicePixelRatio,devicePixelRatio);for(let i=0;i<42;i++){const bh=(.18+Math.abs(Math.sin(i*.7)*Math.cos(i*.23))*.72)*h;x.fillStyle=i<14?'#d6a54e':i<28?'#f0c76e':'#b67b36';x.fillRect(i*(w/44),h-bh,w/65,bh)}}
function bind(){
$('btnMasterPlay')?.addEventListener('click',play);$('btnPrevStation')?.addEventListener('click',()=>station(active-1));$('btnNextStation')?.addEventListener('click',()=>station(active+1));
$('volSlider')?.addEventListener('input',e=>setVol(+e.target.value));$('btnVolUp')?.addEventListener('click',()=>setVol(volume+5));$('btnVolDown')?.addEventListener('click',()=>setVol(volume-5));$('btnMute')?.addEventListener('click',()=>setVol(volume?0:55));
$('stationSearchInput')?.addEventListener('input',renderStations);
$all('.drawer-btn').forEach(b=>b.addEventListener('click',()=>{$all('.drawer-page').forEach(p=>p.classList.toggle('active',p.id===b.dataset.drawer));$all('.drawer-btn').forEach(x=>x.classList.toggle('active',x===b))}));
$('btnToggleEditor')?.addEventListener('click',()=>{const e=$('stationEditorPanel');if(e)e.style.display=e.style.display==='none'?'block':'none'});
$('btnAddStation')?.addEventListener('click',()=>{const name=$('newStName')?.value.trim(),freq=$('newStFreq')?.value;if(!name||!freq){toast('заполни название и частоту');return}stations.push({name,freq,sub:freq+' FM · DEMO',genre:$('newStGenre')?.value||'Custom'});renderStations();toast('станция добавлена локально')});
$('btnResetDefault')?.addEventListener('click',()=>toast('список не меняется на сервере'));
$('btnAutoScan')?.addEventListener('click',()=>toast('автопоиск имитируется'));
$('btnTuneDown')?.addEventListener('click',()=>station(active-1));$('btnTuneUp')?.addEventListener('click',()=>station(active+1));
$('btnFullscreen')?.addEventListener('click',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()});
$('btnSleepTimer')?.addEventListener('click',()=>toast('таймер сна · DEMO'));
$('btnProcessorEnable')?.addEventListener('click',e=>{eqOn=!eqOn;e.currentTarget.textContent=eqOn?'DSP: ВКЛ':'DSP: ВЫКЛ';toast('DSP '+(eqOn?'включён':'выключен')+' · DEMO')});
$('btnEqReset')?.addEventListener('click',()=>{$all('.eq-band input').forEach(x=>{x.value=0;x.dispatchEvent(new Event('input'))});toast('EQ сброшен')});
for(let i=0;i<10;i++)$('eq'+i)?.addEventListener('input',e=>{if($('eqVal'+i))$('eqVal'+i).textContent=e.target.value});
$('btnConnectWsNow')?.addEventListener('click',()=>toast('ESP32 WebSocket отключён'));
$('btnSelectMockDriver')?.addEventListener('click',()=>{if($('audioEngineStatus'))$('audioEngineStatus').textContent='Mock audio engine · no sound';toast('Mock engine выбран')});
$('btnEspPing')?.addEventListener('click',()=>toast('Ping: DEMO OK · без сети'));
$('btnClearEspLog')?.addEventListener('click',()=>{if($('espLogBox'))$('espLogBox').textContent='DEMO log cleared'});
$('btnExportJson')?.addEventListener('click',()=>toast('экспорт отключён в публичном preview'));
$('btnTriggerImport')?.addEventListener('click',()=>toast('импорт отключён в публичном preview'));
$all('input[type=checkbox]').forEach(e=>e.addEventListener('change',()=>toast('переключатель изменён локально')));
}
function start(){if($('clock'))$('clock').textContent=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});if($('backendBadge'))$('backendBadge').textContent='DEMO MODE';if($('bufferBadge'))$('bufferBadge').textContent='MOCK';if($('statusBadge'))$('statusBadge').textContent='DEMO READY';if($('audioEngineStatus'))$('audioEngineStatus').textContent='Аудиовыход отключён · DEMO';station(active);renderStations();setVol(volume);bind();spectrum();setInterval(()=>{if(playing)spectrum()},900)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();