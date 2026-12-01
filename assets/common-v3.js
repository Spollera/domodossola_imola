
function qs(s){return document.querySelector(s)}
function qsa(s){return [...document.querySelectorAll(s)]}
function confetti(symbols=["❤️","🍂","✨","🍷","🫶"], count=35){
  for(let i=0;i<count;i++){
    const el=document.createElement("div");
    el.className="confetti";
    el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left=Math.random()*100+"vw";
    el.style.fontSize=(16+Math.random()*12)+"px";
    el.style.animationDuration=(2.2+Math.random()*2.2)+"s";
    el.style.animationDelay=(Math.random()*.7)+"s";
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),5200);
  }
}


/* CASA SERENI — UPDATE DOTS • V12
   Stato salvato sul dispositivo; aggiornamento idempotente anche nel calendario dinamico. */
(function(){
  const UPDATES = [
    {id:"event-20261201-v1",target:"eventi/2026-12-01-babbo-spirit.html",sections:["index.html","calendario.html","archivio.html"]},
    {id:"contract-20261208-v1",target:"contratto.html",sections:[]},
    {id:"event-20261123-v1",target:"eventi/2026-11-23-firme-decompressione.html",sections:["index.html"]},
    {id:"event-20261020-v1",target:"eventi/2026-10-20-festeggiamento.html",sections:["index.html"]},
    {id:"contract-proroga02-v1",target:"proroga-02.html",sections:["contratto.html"]}
  ];
  const seenKey=id=>"cs_seen_update_"+id;
  const visited=new Set();
  function seen(id){try{return visited.has(id)||localStorage.getItem(seenKey(id))==="1";}catch(e){return visited.has(id);}}
  function markSeen(id){visited.add(id);try{localStorage.setItem(seenKey(id),"1");}catch(e){}}
  function cleanPath(value){
    if(!value)return "";
    try{
      const u=new URL(value,location.href);
      if(u.origin!==location.origin)return "";
      let p=u.pathname.replace(/^\/+/, "");
      const marker="domodossola_imola/";
      const i=p.indexOf(marker);
      if(i>=0)p=p.slice(i+marker.length);
      return p||"index.html";
    }catch(e){return "";}
  }
  const current=cleanPath(location.href);
  UPDATES.forEach(u=>{if(current===u.target)markSeen(u.id);});
  function renderDots(){
    const anchors=[...document.querySelectorAll("a[href]")];
    anchors.forEach(a=>{
      const href=cleanPath(a.getAttribute("href"));
      const pending=UPDATES.filter(u=>!seen(u.id)&&(href===u.target||u.sections.includes(href)));
      const pendingIds=new Set(pending.map(u=>u.id));
      for(const dot of a.querySelectorAll(".cs-update-dot")){
        if(!pendingIds.has(dot.dataset.updateId))dot.remove();
      }
      pending.forEach(u=>{
        if(a.querySelector('.cs-update-dot[data-update-id="'+u.id+'"]'))return;
        const dot=document.createElement("span");
        dot.className="cs-update-dot";
        dot.dataset.updateId=u.id;
        dot.setAttribute("aria-label","Nuovo aggiornamento");
        a.appendChild(dot);
      });
      a.classList.toggle("cs-has-update",pending.length>0);
    });
  }
  renderDots();
  let timer;
  const observer=new MutationObserver(()=>{
    clearTimeout(timer);
    timer=setTimeout(renderDots,30);
  });
  observer.observe(document.body,{childList:true,subtree:true});
  window.addEventListener("pageshow",renderDots);
  window.addEventListener("storage",renderDots);
})();
