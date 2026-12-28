window.DaylessSkills=(()=>{const g=a=>a<4?"主动":a<6?"被动":"终极",k=a=>typeof a=="string"?`<i aria-hidden="true" class="tree-rune" style="background-image:url('${a}');background-position:center;background-size:100% 100%"></i>`:`<i aria-hidden="true" class="tree-rune" style="background-position:${a[0]*100/6}% ${a[1]*100/6}%"></i>`;function w(a,n){const e=(c,d)=>`<div role="group" aria-label="${c}">${d.map(t=>{const s=t.id===null?`data-tree-action="skill" data-value="${t.i}"`:`data-gem-skill="${t.id}"`,l=c+" · "+t.name+(t.unlocked?" "+(t.draft||"Lv."+t.level):" · 需点亮"+t.node.name+(t.levelLocked?"并达到 100 级":""));return`<button ${s} class="${t.unlocked?"":"is-locked"}" aria-pressed="${t.selected}" title="${l}" aria-label="${l}">
        <span>${k(t.icon)}${t.slot>=0?`<em>${t.slot+1}</em>`:""}</span>${t.name}</button>`}).join("")}</div>`;return`<nav class="atlas-skills" aria-label="技能与宝石">
      ${e("主动",a.slice(0,4))}
      ${n==="staff"?"":e("通用法术",a.slice(7))}
      ${e("被动",a.slice(4,6))}${e("终极",a.slice(6,7))}
    </nav>`}function j(a,{tier:n,option:e,refund:c},d,t,s,l){const{name:f,levels:m,level:i,chosen:r}=a,h=m[n][e],q=a.draft?l?a.draft:"常规 Lv."+i:"Lv."+i,$=`<strong>${k(a.icon)}${f}<b>${a.unlocked?q:"未解锁"}</b></strong>`;if(!a.unlocked)return`${$}<small>${g(a.i)} · ${a.node.branch}</small><div class="passive-effect">${a.description}</div>
      <div class="skill-require"><small>点亮「${a.node.name}」${a.levelLocked?"并达到 100 级":""}后解锁</small>
      <button data-talent-node="${a.node.id}">查看天赋 · ${a.node.name} ›</button></div>`;if(l)return $+l;if(c)return`${$}<small>重置技能点</small>
      <button data-tree-action="reset" data-value="one" ${s?"":"disabled"}>重置「${f}」 · 返还 ${s} 点</button>
      <button data-tree-action="reset" data-value="all">重置本系技能 · 返还 ${t} 点</button>
      <button data-tree-action="cancel">取消</button>`;const z=m.slice(1).map((x,A)=>{const o=A+1;return`<div class="skill-tier"><small>${o===4?"进化":"Lv."+(o+1)}</small>${x.map((v,p)=>`<button data-tree-action="branch" data-value="${o},${p}" class="${r[o]===p?"learnt":o>i?"future":""}"
          aria-pressed="${o===n&&p===e}" title="${v.name} · ${v.description}">${k(v.icon)}${v.name}</button>`).join("")}</div>`}).join(""),u=r[n]!=null,b=u&&r[n]!==e,L=n===4&&i===4,y=b?"替换「"+m[n][r[n]].name+"」 · 不消耗技能点":u?"已习得":L?"升至五级后再选方向":n===4?"进化 · 二选一":"强化 · 三选一",D=b?"更改分支":u?y:n>i?"需先升至 Lv."+n:d?L?"解锁进化 · 1 点":n===4?"确认进化 · 1 点":"学习分支 · 1 点":"技能点不足";return`${$}
      <small>${a.description}</small>
      <div class="skill-links">${a.i<4?"<button data-gem-back>‹ 宝石与出战</button>":`<span>${a.trigger||g(a.i)}</span>`}
        <button data-tree-action="refund" ${t?"":"disabled"}>重置技能</button></div>
      ${z}
      <div class="skill-branch" aria-live="polite"><b>${h.name}</b> <small>${y}</small><div>${h.description}</div></div>
      <button class="skill-confirm" data-tree-action="${b?"change":"go"}" ${!b&&(u||n>i||!d)?"disabled":""}>${D}</button>`}return{strip:w,detail:j}})();
