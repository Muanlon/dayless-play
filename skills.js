window.DaylessSkills=(()=>{const p=e=>e<4?"主动":e<6?"被动":"终极",g=e=>typeof e=="string"?`<i aria-hidden="true" class="tree-rune" style="background-image:url('${e}');background-position:center;background-size:100% 100%"></i>`:`<i aria-hidden="true" class="tree-rune" style="background-position:${e[0]*100/6}% ${e[1]*100/6}%"></i>`;function R({skills:e,roleName:Y,order:w,points:m,spent:x,currentSpent:j,training:F,pair:h,locked:A,selected:o,tier:n,option:f,pick:r,refund:D}){const{name:S,levels:$,level:i,chosen:l}=e[o],y=$[n][f];function q(a,t="skill"){const u=e[a],s=(t==="slot"?r:h).indexOf(a);return`<button class="tree-art ${a<4?"":a<6?"passive":"ultimate"}" data-tree-action="${t}" data-value="${a}"
        aria-pressed="${t==="slot"?s!==-1:o===a}" aria-label="${p(a)} · ${u.name} Lv.${u.level}${s<0?"":" 出战位 "+(s+1)}">
        ${g(u.icon)}${s<0?"":"<em>"+(s+1)+"</em>"}</button>`}const G=[w,[4,5],[6]].map(a=>`<div class="tree-group"><span>${p(a[0])}</span>${a.map(t=>q(t)).join("")}</div>`).join("");let z="";const H=$.map((a,t)=>`<div class="tree-lane">${a.map((s,b)=>{const L=l[t]===b,K=t===n&&b===f,E=l[t]==null&&t<=i;if(t){const v=25*(t-1),M=100*((l[t-1]??0)+.5)/$[t-1].length,O=100*(b+.5)/a.length;z+=`<path class="${L?"lit":E?"future":""}" d="M${v} ${M} C${v+12} ${M} ${v+13} ${O} ${v+25} ${O}"/>`}return`<button data-tree-action="branch" data-value="${t},${b}" class="tree-node ${L?"learnt":E?"":"dim"}${t===4?" evolution":""}"
          aria-pressed="${K}" aria-label="第${t+1}级 ${s.name}${L?" 已习得":""}"><span>${g(s.icon)}</span></button>`}).join("")}<b>Lv.${t+1}${t===4?" 进化":""}</b></div>`).join(""),d=l[n]!=null,c=d&&l[n]!==f,B=n===4&&i===4,C=c?"替换「"+$[n][l[n]].name+"」 · 不消耗技能点":d?"已习得":B?"升至五级后再选方向":n===4?"进化 · 二选一":"强化 · 三选一",I=c?"更改分支":d?C:n>i?"需先升至 Lv."+n:m?B?"解锁进化 · 1 点":n===4?"确认进化 · 1 点":"学习分支 · 1 点":"技能点不足",J=e[o].trigger||(o<4?h.includes(o)?"出战中":"未出战":o===5?"闪避触发":"连击触发");return`<section class="skill-tree"${r||D?" inert":""}>
      <header><strong><small>DAYLESS</small>技能</strong><span>${Y}</span>
        <div class="tree-score">技能点 <b>${m}</b></div>
        <button class="tree-setup" data-tree-action="refund" ${x?"":"disabled"}>重置技能</button>
        ${F?"<span>全技能试用</span>":`<button class="tree-setup" data-tree-action="equip" ${A?"disabled":""}>出战　${h.length} / 2</button>`}
        <button data-close-inventory-subpanel aria-label="关闭技能">×</button>
      </header>
      <nav>${G}</nav>
      <div class="tree-bar"><strong>${S}</strong><b>Lv.${i}</b><small>${A?"本局主动技能由卡片决定":p(o)+"　·　"+J}</small></div>
      <div class="tree-field"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">${z}</svg>${H}</div>
      <footer>${g(y.icon)}
        <div aria-live="polite"><strong>${y.name}</strong><small>${C}</small><p>${y.description}</p></div>
        <button class="tree-apply" data-tree-action="${c?"change":"go"}" ${!c&&(d||n>i||!m)?"disabled":""}>${I}</button>
      </footer>
    </section>${D?`<div class="tree-pick" role="dialog" aria-label="重置技能点">
      <section><strong>重置技能点</strong>
        <button class="tree-setup" data-tree-action="reset" data-value="one" ${j?"":"disabled"}>重置「${S}」 · 返还 ${j} 点</button>
        <button class="tree-setup" data-tree-action="reset" data-value="all">重置全部技能 · 返还 ${x} 点</button>
        <button class="tree-setup" data-tree-action="cancel">取消</button>
      </section></div>`:""}${r?`<div class="tree-pick" role="dialog" aria-label="选择出战技能">
      <section><strong>选择出战技能</strong>
        <div>${w.map(a=>`<div>${q(a,"slot")}<span>${e[a].name}</span></div>`).join("")}</div>
        <footer><button class="tree-setup" data-tree-action="cancel">取消</button>
          <button class="tree-apply" data-tree-action="confirm" ${r.length!==2?"disabled":""}>确认　${r.length} / 2</button></footer>
      </section></div>`:""}`}return{render:R}})();
