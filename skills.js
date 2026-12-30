window.DaylessSkills=(()=>{const w=a=>a<4?"主动":a<6?"被动":"终极",b=a=>typeof a=="string"?`<i aria-hidden="true" class="tree-rune" style="background-image:url('${a}');background-position:center;background-size:100% 100%"></i>`:`<i aria-hidden="true" class="tree-rune" style="background-position:${a[0]*100/6}% ${a[1]*100/6}%"></i>`;function T(a){const t=(l,k)=>`<div role="group" aria-label="${l}">${k.map(n=>{const $=n.id===null?`data-tree-action="skill" data-value="${n.i}"`:`data-gem-skill="${n.id}"`,e=l+" · "+n.name+(n.unlocked?" "+(n.draft||"Lv."+n.level):" · 需点亮"+n.node.name+(n.levelLocked?"并达到 100 级":""))+(n.canTrain?" · 可升级":"");return`<button ${$} ${n.canTrain?"data-can-train":""} class="${n.unlocked?"":"is-locked"}" aria-pressed="${n.selected}" title="${e}" aria-label="${e}">
        <span>${b(n.icon)}${n.slot>=0?`<em>${n.slot+1}</em>`:""}</span>${n.name}</button>`}).join("")}</div>`;return`<nav class="atlas-skills" aria-label="技能与宝石">
      ${t("主动",a.slice(0,4))}
      ${a.length>7?t("通用法术",a.slice(7)):""}
      ${t("被动",a.slice(4,6))}${t("终极",a.slice(6,7))}
    </nav>`}function j(a,{tier:t,option:l,refund:k},n,$,e,d){const{name:p,levels:v,level:i,chosen:c}=a,h=v[t][l],z=a.draft?d?a.draft:"常规 Lv."+i:"Lv."+i,m=`<strong>${b(a.icon)}${p}<b>${a.unlocked?z:"未解锁"}</b></strong>${a.imported?"<small>通用法术 · 与法杖共用技能点</small>":""}`;if(k)return`${m}<small>重置技能点</small>
      <button data-tree-action="reset" data-value="one" ${e?"":"disabled"}>重置「${p}」 · 返还 ${e} 点</button>
      ${a.unlocked?`<button data-tree-action="reset" data-value="all">${a.imported?"重置法杖全系（含被动和终技）":"重置本系技能"} · 返还 ${$} 点</button>`:""}
      <button data-tree-action="cancel">取消</button>`;const f=`<div class="skill-tabs">${a.i<4?`
      <button data-gem-upgrade aria-pressed="${!d}">分支成长</button>
      <button data-gem-back aria-pressed="${!!d}" ${a.unlocked?"":"disabled"}>宝石与出战</button>`:`<span>${a.trigger||w(a.i)+" · 分支成长"}</span>`}
      ${a.unlocked||e?`<button data-tree-action="refund" ${$?"":"disabled"}>${a.unlocked?"重置技能":"返还 "+e+" 点"}</button>`:""}</div>`;if(d)return m+f+d;const D=v.slice(1).map((x,A)=>{const o=A+1;return`<div class="skill-tier"><small>${o===4?"进化":"Lv."+(o+1)}</small>${x.map((u,g)=>`<button data-tree-action="branch" data-value="${o},${g}" class="${c[o]===g?"learnt":o>i?"future":""}"
          aria-pressed="${o===t&&g===l}" title="${u.name} · ${u.description}">${b(u.icon)}${u.name}</button>`).join("")}</div>`}).join(""),s=c[t]!=null,r=s&&c[t]!==l,L=t===4&&i===4,y=a.unlocked?r?"替换「"+v[t][c[t]].name+"」 · 免费":s?"已习得":L?"升至五级后再选方向":t===4?"进化 · 二选一":"强化 · 三选一":c[t]===l?"已保留 · 解锁后生效":"分支预览",q=r?"更改分支":s?y:t>i?"需先升至 Lv."+t:n?L?"解锁进化 · 1 点":t===4?"确认进化 · 1 点":"学习分支 · 1 点":"技能点不足";return`${m}${f}
      <small>${a.description}</small>
      <div class="skill-lanes">${D}</div>
      <div class="skill-branch" aria-live="polite"><b>${h.name}</b> <small>${y}</small><div>${h.description}</div></div>
      ${a.unlocked?`<button class="skill-confirm" data-tree-action="${r?"change":"go"}" ${!r&&(s||t>i||!n)?"disabled":""}>${q}</button>`:`<button class="skill-confirm" data-talent-node="${a.node.id}">点亮「${a.node.name}」${a.levelLocked?"并达到 100 级":""}后解锁 ›</button>`}`}return{strip:T,detail:j}})();
