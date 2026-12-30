window.DaylessGems=(()=>{function t({pair:o,equipped:i,links:s,gems:d,locked:m,socket:n,hint:r,cost:c,cooldown:u,desc:v}){const $=a=>d.find(l=>l.id===a),e=$(r);return`<small>${v}</small>
      <div class="skill-links">魔力 ${c} · 冷却 ${u} 秒</div>
      <div class="gem-positions">${m?"<small>无限模式 · 选卡决定出战</small>":[0,1].map(a=>`<button data-gem-equip="${a}" aria-pressed="${i===a}" ${i===a?"disabled":""}>出战 ${a+1} · ${o[a]||"空位"}</button>`).join("")}</div>
      <div class="skill-links">辅助宝石<small>${n===3?"先选孔位再替换":n<s.length?"选择新宝石替换":"点选镶嵌"} · 再点卸下</small></div>
      <div class="gem-slots">${[0,1,2].map(a=>{const l=$(s[a]);return`<button data-gem-socket="${a}" aria-pressed="${n===a}" aria-label="孔位 ${a+1} · ${l?.name||"空"}" ${a>s.length?"disabled":""}>${l?.icon||"＋"}${l?.name||""}</button>`}).join("")}</div>
      <div class="gem-library">${d.map(a=>`<button data-gem-link="${a.id}" aria-pressed="${s.includes(a.id)}" title="${a.desc}" ${a.unlocked?"":`class="is-locked" aria-label="${a.name} · 未获得，查看效果"`}>${a.icon}${a.name}</button>`).join("")}</div>
      <small aria-live="polite">${e?`${e.name}${e.unlocked?"":"（未获得）"} · ${e.desc}`:"通关宝箱可解锁高级宝石"}</small>`}return{controls:t}})();
