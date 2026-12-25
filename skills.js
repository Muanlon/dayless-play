window.DaylessSkills=(()=>{const p=e=>e<4?"主动":e<6?"被动":"终极",i=e=>typeof e=="string"?`<i aria-hidden="true" class="tree-rune" style="background-image:url('${e}');background-position:center;background-size:100% 100%"></i>`:`<i aria-hidden="true" class="tree-rune" style="background-position:${e[0]*100/6}% ${e[1]*100/6}%"></i>`;function Y({skills:e,roleName:F,order:x,points:m,spent:j,currentSpent:A,training:G,pair:h,locked:D,ultimateLocked:S,selected:s,tier:n,option:f,pick:$,refund:q}){const{name:y,levels:c,level:d,chosen:r}=e[s],L=c[n][f];function z(a,t="skill"){const v=e[a],o=(t==="slot"?$:h).indexOf(a),l=a===6&&S;return`<button class="tree-art ${a<4?"":a<6?"passive":"ultimate"}${l?" sealed":""}" data-tree-action="${t}" data-value="${a}"
        aria-pressed="${t==="slot"?o!==-1:s===a}" aria-label="${p(a)} · ${v.name} ${l?"未解锁":"Lv."+v.level}${o<0?"":" 出战位 "+(o+1)}">
        ${i(v.icon)}${l?i([4,4]):""}${o<0?"":"<em>"+(o+1)+"</em>"}</button>`}const H=[x,[4,5],[6]].map(a=>`<div class="tree-group"><span>${p(a[0])}</span>${a.map(t=>z(t)).join("")}</div>`).join("");let B="";const I=c.map((a,t)=>`<div class="tree-lane">${a.map((o,l)=>{const w=r[t]===l,N=t===n&&l===f,M=r[t]==null&&t<=d;if(t){const g=25*(t-1),O=100*((r[t-1]??0)+.5)/c[t-1].length,R=100*(l+.5)/a.length;B+=`<path class="${w?"lit":M?"future":""}" d="M${g} ${O} C${g+12} ${O} ${g+13} ${R} ${g+25} ${R}"/>`}return`<button data-tree-action="branch" data-value="${t},${l}" class="tree-node ${w?"learnt":M?"":"dim"}${t===4?" evolution":""}"
          aria-pressed="${N}" aria-label="第${t+1}级 ${o.name}${w?" 已习得":""}"><span>${i(o.icon)}</span></button>`}).join("")}<b>Lv.${t+1}${t===4?" 进化":""}</b></div>`).join(""),u=r[n]!=null,b=u&&r[n]!==f,C=n===4&&d===4,E=b?"替换「"+c[n][r[n]].name+"」 · 不消耗技能点":u?"已习得":C?"升至五级后再选方向":n===4?"进化 · 二选一":"强化 · 三选一",J=b?"更改分支":u?E:n>d?"需先升至 Lv."+n:m?C?"解锁进化 · 1 点":n===4?"确认进化 · 1 点":"学习分支 · 1 点":"技能点不足",K=e[s].trigger||(s<4?h.includes(s)?"出战中":"未出战":s===5?"闪避触发":"连击触发");return`<section class="skill-tree"${$||q?" inert":""}>
      <header><strong><small>DAYLESS</small>技能</strong><span>${F}</span>
        <div class="tree-score">技能点 <b>${m}</b></div>
        <button class="tree-setup" data-tree-action="refund" ${j?"":"disabled"}>重置技能</button>
        ${G?"<span>全技能试用</span>":`<button class="tree-setup" data-tree-action="equip" ${D?"disabled":""}>出战　${h.length} / 2</button>`}
        <button data-close-inventory-subpanel aria-label="关闭技能">×</button>
      </header>
      <nav>${H}</nav>
      ${s===6&&S?`<div class="tree-locked" role="status">${i(e[s].icon)}<strong>${y}</strong>达到 100 级后解锁</div>`:`
      <div class="tree-bar"><strong>${y}</strong><b>Lv.${d}</b><small>${D?"本局主动技能由卡片决定":p(s)+"　·　"+K}</small></div>
      <div class="tree-field"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">${B}</svg>${I}</div>
      <footer>${i(L.icon)}
        <div aria-live="polite"><strong>${L.name}</strong><small>${E}</small><p>${L.description}</p></div>
        <button class="tree-apply" data-tree-action="${b?"change":"go"}" ${!b&&(u||n>d||!m)?"disabled":""}>${J}</button>
      </footer>`}
    </section>${q?`<div class="tree-pick" role="dialog" aria-label="重置技能点">
      <section><strong>重置技能点</strong>
        <button class="tree-setup" data-tree-action="reset" data-value="one" ${A?"":"disabled"}>重置「${y}」 · 返还 ${A} 点</button>
        <button class="tree-setup" data-tree-action="reset" data-value="all">重置全部技能 · 返还 ${j} 点</button>
        <button class="tree-setup" data-tree-action="cancel">取消</button>
      </section></div>`:""}${$?`<div class="tree-pick" role="dialog" aria-label="选择出战技能">
      <section><strong>选择出战技能</strong>
        <div>${x.map(a=>`<div>${z(a,"slot")}<span>${e[a].name}</span></div>`).join("")}</div>
        <footer><button class="tree-setup" data-tree-action="cancel">取消</button>
          <button class="tree-apply" data-tree-action="confirm" ${$.length!==2?"disabled":""}>确认　${$.length} / 2</button></footer>
      </section></div>`:""}`}return{render:Y}})();
