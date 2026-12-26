window.BMS_DEMO_MODE=true;
window.BMS_DEMO_CONTROL={mode:"discharge",load:4.8,balance:false,paused:false};
if(new URLSearchParams(window.location.search).get("demo")==="1") document.querySelector(".portfolio-demo")?.classList.add("demo-visible");
document.addEventListener("DOMContentLoaded",()=>{
 const c=window.BMS_DEMO_CONTROL;
 document.querySelectorAll("[data-demo-mode]").forEach(b=>b.addEventListener("click",()=>{
  c.mode=b.dataset.demoMode;
  document.querySelectorAll("[data-demo-mode]").forEach(x=>x.classList.toggle("selected",x===b));
 }));
 const range=document.getElementById("demoLoad"),out=document.getElementById("demoLoadValue");
 range?.addEventListener("input",()=>{c.load=Number(range.value);out.textContent=c.load.toFixed(1)+" A";});
 document.getElementById("demoBalance")?.addEventListener("change",e=>c.balance=e.target.checked);
 document.getElementById("demoPause")?.addEventListener("click",e=>{c.paused=!c.paused;e.target.textContent=c.paused?"Продолжить":"Пауза";document.getElementById("demoState").textContent=c.paused?"DEMO · PAUSED":"DEMO · LOCAL";});
 document.addEventListener("click",e=>{if(e.target.closest("#charge-pill,#dischg-pill")){e.preventDefault();e.stopImmediatePropagation();}},true);
});