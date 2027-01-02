window.DaylessGems=(()=>{function p({weapon:v,id:f,original:w,form:l,pair:g,equipped:c,links:n,gems:$,draft:m,socket:u,hint:i,cost:h,cooldown:j,desc:b,shards:o,shard:k}){const d=a=>$.find(e=>e.id===a),s=d(i)||d(n[0])||$[0],y=`<small>${l?`<b class="skill-form-name">${b}</b> · ${l[1]}`:b} · <span>${h} MP · 冷却 ${j} 秒</span></small>
      <div class="gem-positions">${m?`<small>无限模式 · 选卡决定出战</small><b>${m}</b>`:[0,1].map(a=>`<button data-gem-equip="${a}" aria-pressed="${c===a}" ${c===a?"disabled":""}>出战 ${a+1} · ${g[a]||"空位"}</button>`).join("")}</div>`,t=n.indexOf(s.id),r=t===0,L=t>0?`<button data-gem-main="${t}">设为主符文</button>`:"",q=i===s.id,x=s.unlocked?t>=0?`<button data-gem-apply="${t}">卸下${r?"主":"副"}符文</button>${L}`:["主孔","副孔一","副孔二"].slice(0,n.length+1).map((a,e)=>`<button data-gem-apply="${e}" class="${e===u?"target":""}">${n[e]?"替换":"装入"}${a}</button>`).join(""):`<small>主动技能达到 Lv.${s.requires} 后解锁</small>`,M=q?`<section class="rune-stage" aria-label="主符文演示">
      <div class="rune-title">${s.icon}<b>${s.form[0]}</b>
        <small>${w} · ${s.name} · 主符文预览</small>
        <button data-gem-close aria-label="关闭演示">×</button>
      </div>
      <img src="assets/runes/${v}${f}-${s.id}.webp?v=10" width="480" height="240" alt="${s.form[0]} · ${s.form[1]}">
      <div class="rune-caption">${s.form[1]}</div>
      <div class="rune-actions">${x}</div>
    </section>`:"",D=`<div class="skill-links">技能符文<small>点击符文预览主孔招式</small></div>
      <div class="gem-slots">${[0,1,2].map(a=>{const e=d(n[a]);return`<button data-gem-socket="${a}" aria-pressed="${u===a}" aria-label="${a?"副"+a:"主"}孔 · ${e?.name||"空"}" ${a>n.length?"disabled":""}><em>${a?"副":"主"}</em>${e?.icon||"＋"}${e?.name||""}</button>`}).join("")}</div>
      <div class="gem-library">${$.map(a=>`<button data-gem-link="${a.id}" ${i===a.id?'aria-current="true"':""} aria-pressed="${n.includes(a.id)}" title="${a.form[0]} · ${a.form[1]}&#10;主孔 · ${a.desc}&#10;副孔 · ${a.sub}" ${a.unlocked?"":`class="is-locked" aria-label="${a.name} · 未获得，查看效果"`}>${a.icon}${a.name}</button>`).join("")}</div>
      <div class="rune-preview" aria-live="polite">
        <b>${s.name} · ${s.unlocked?"Lv."+s.level:"未获得"}</b>
        ${r?"":`<span class="form-preview"><em>${s.form[0]}</em> · ${s.form[1]}</span>`}
        <span class="${r?"in-use":""}">主 · ${s.desc}</span>
        <span class="${t>0?"in-use":""}">副 · ${s.sub}</span>
      </div>
      <div class="rune-growth">${o===null?"练功房 · 全符文试用":s.unlocked?`${k}<span>符文碎片 ×${o}</span><button data-rune-upgrade="${s.id}" ${s.level>=5||o<s.price?"disabled":""}>${s.level>=5?"已满级":"升级"+s.name+" · "+s.price+" 片"}</button>`:"任一主动技能升至 Lv."+s.requires+" 解锁"}</div>`;return{positions:y,sockets:D,form:l,theater:M}}return{controls:p}})();
