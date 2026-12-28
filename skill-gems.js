window.DaylessGems=(()=>{function i({pair:n,equipped:e,links:l,gems:t,locked:o,socket:$,hint:m,cost:r,cooldown:c,desc:u}){const d=a=>t.find(s=>s.id===a);return`<small>${u}</small>
      <div class="skill-links">魔力 ${r} · 冷却 ${c} 秒<button data-gem-upgrade>升级分支 ›</button></div>
      <div class="gem-positions">${o?"<small>无限模式 · 选卡决定出战</small>":[0,1].map(a=>`<button data-gem-equip="${a}" aria-pressed="${e===a}" ${e===a?"disabled":""}>出战 ${a+1} · ${n[a]||"空位"}</button>`).join("")}</div>
      <div class="skill-links">辅助宝石<small>点选镶嵌 · 再点卸下</small></div>
      <div class="gem-slots">${[0,1,2].map(a=>{const s=d(l[a]);return`<button data-gem-socket="${a}" aria-pressed="${$===a}" aria-label="孔位 ${a+1} · ${s?.name||"空"}" ${a>l.length?"disabled":""}>${s?.icon||"＋"}${s?.name||""}</button>`}).join("")}</div>
      <div class="gem-library">${t.map(a=>`<button data-gem-link="${a.id}" aria-pressed="${l.includes(a.id)}" title="${a.desc}" ${a.unlocked?"":"disabled"}>${a.icon}${a.name}</button>`).join("")}</div>
      <small aria-live="polite">${d(m)?.desc||"通关宝箱可解锁高级宝石"}</small>`}return{controls:i}})();
