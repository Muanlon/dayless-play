window.DaylessSkills=(()=>{const y=a=>a<4?"主动":a<6?"被动":"终极",k=a=>typeof a=="string"?`<i aria-hidden="true" class="tree-rune" style="background-image:url('${a}');background-position:center;background-size:100% 100%"></i>`:`<i aria-hidden="true" class="tree-rune" style="background-position:${a[0]*100/6}% ${a[1]*100/6}%"></i>`;function L(a){const l=(e,d)=>`<div role="group" aria-label="${e}">${d.map(n=>{const s=n.id===null?`data-tree-action="skill" data-value="${n.i}"`:`data-gem-skill="${n.id}"`,t=e+" · "+n.name+(n.unlocked?" "+(n.draft||"Lv."+n.level):" · 需点亮"+n.node.name+(n.levelLocked?"并达到 100 级":""))+(n.canTrain?" · 可升级":"");return`<button ${s} data-source="${n.w}" data-skill-index="${n.i}" ${n.canTrain?"data-can-train":""} class="${n.unlocked?"":"is-locked"}" aria-pressed="${n.selected}" title="${t}" aria-label="${t}">
        <span>${k(n.icon)}${n.slot>=0?`<em>${n.slot+1}</em>`:""}</span>${n.name}</button>`}).join("")}</div>`;return`<nav class="atlas-skills" aria-label="技能与符文">
      ${l("主动",a.slice(0,4))}
      ${l("被动",a.slice(4,6))}${l("终极",a.slice(6,7))}
    </nav>`}function w(a,{tier:l,option:e,refund:d},n,s,t,$){const{name:g,levels:v,level:o,chosen:c}=a,h=v[l][e],T=(a.draft?"常规 ":"")+"Lv."+o,j=`<div class="skill-heading">
      <strong>${k(a.icon)}${$?.form?.[0]||g}<b>${a.unlocked?T:"未解锁"}</b></strong>
      ${!d&&(a.unlocked||t)?`<button data-tree-action="refund" ${s?"":"disabled"}>${a.unlocked?"重置技能":"返还 "+t+" 点"}</button>`:""}
    </div>`,x=$?$.positions:`<small>${a.description}</small>`,z=v.slice(1).map((A,B)=>{const i=B+1;return`<div class="skill-tier"><small>${i===4?"进化":"Lv."+(i+1)}</small>${A.map((b,m)=>`<button data-tree-action="branch" data-value="${i},${m}" class="${c[i]===m?"learnt":i>o?"future":""}"
          aria-pressed="${i===l&&m===e}" title="${b.name} · ${b.description}">${k(b.icon)}${b.name}</button>`).join("")}</div>`}).join(""),r=c[l]!=null,u=r&&c[l]!==e,p=l===4&&o===4,f=a.unlocked?u?"免费替换「"+v[l][c[l]].name+"」":r?"已习得":p?"升至五级后再选方向":l===4?"进化 · 二选一":"强化 · 三选一":c[l]===e?"已保留 · 解锁后生效":"分支预览",D=u?"更改分支":r?f:l>o?"需先升至 Lv."+l:n?p?"解锁进化 · 1 点":l===4?"确认进化 · 1 点":"学习分支 · 1 点":"技能点不足",q=d?`<div class="skill-refund">
      <b>重置技能点</b>
      <button data-tree-action="reset" data-value="one" ${t?"":"disabled"}>重置「${g}」 · 返还 ${t} 点</button>
      ${a.unlocked?`<button data-tree-action="reset" data-value="all">重置本系技能 · 返还 ${s} 点</button>`:""}
      <button data-tree-action="cancel">取消</button>
    </div>`:`
      ${a.i>=4?`<div class="skill-links">${a.trigger||y(a.i)+" · 分支成长"}</div>`:""}
      <div class="skill-lanes" role="group" aria-label="技能成长">${z}</div>
      <div class="skill-branch">
        <div><b>${h.name}</b> <small>${f}</small></div>
        <div aria-live="polite">${h.description}</div>
        ${a.unlocked?`<button class="skill-confirm" data-tree-action="${u?"change":"go"}" ${!u&&(r||l>o||!n)?"disabled":""}>${D}</button>`:`<button class="skill-confirm" data-talent-node="${a.node.id}">点亮「${a.node.name}」${a.levelLocked?"并达到 100 级":""}后解锁 ›</button>`}
      </div>`;return j+x+q+($?.sockets||"")}return{strip:L,detail:w}})();
