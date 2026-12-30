(()=>{const B=[[49,280],[108,202],[108,358],[219,202],[219,358],[278,280],[382,103],[479,46],[491,139],[602,54],[601,131],[698,102],[395,280],[491,238],[491,322],[619,226],[619,334],[711,280],[382,457],[491,421],[479,514],[601,429],[602,506],[698,458],[269,45],[163,38],[57,45],[402,188],[402,372],[254,504],[551,185],[551,375],[77,504]],Q=[[83,132],[163,109],[243,132],[83,423],[163,444],[243,423]],C={"12-24":"C344 280 336 247 336 211 C336 127 323 73","18-24":"C337 418 336 332 336 211 C336 127 323 73","6-29":"C344 152 336 231 336 280 S327 460","7-32":"C424 8 263 6 64 8 Q9 8 9 57 V398 Q9 493"},M=([s,i])=>`left:${s/760*100}%;top:${i/560*100}%`,A={sword:"talents-sword.svg",staff:"talents-staff.svg",bow:"talents-bow.svg"},x=s=>`<i class="talent-art" aria-hidden="true" style="--cell:${s%8*100/7}% ${Math.floor(s/8)*25}%"></i>`;function D(s,i,l,o){const b=Object.fromEntries(s.map((a,e)=>[a.id,e])),n=new Set,y=s.map((a,e)=>(a.requires||[]).map(([p,d])=>{const c=b[p],u=s[c],t=c+"-"+e,m=a===l||u===l;if(!m&&C[t])return"";m&&n.add(a===l?u:a);const[$,f]=B[c],[w,g]=B[e],k=($+w)/2,h=C[t]||(t==="20-32"?"C370 556 167 557":e===27||e===28?"Q452 "+(f+g)/2:a.isBridge?"L":`C${k} ${f} ${k} ${g}`),j=u.rank>=d&&(!a.isBridge||a.rank)?"lit":"";return`<path class="${a.isBridge?"cross ":""}${j}${m?" target":""}" d="M${$} ${f} ${h} ${w} ${g}"/>`}).join("")).join(""),r=s.map((a,e)=>{const p=a.rank?"learned":a.ready?"ready":"locked",d=a.isBridge?"cross":a.max===1?"keystone":!a.tier||a.gate?"major":"",c=a.isBridge||!a.tier||a.max===1||a===l,u=e===30||e===31?"beside":[8,10,14,16,20,22].includes(e)?"above":"",t=a.max>1&&a.rank?Array.from({length:a.max},(m,$)=>`<u class="${$<a.rank?"filled":""}"></u>`).join(""):"";return`<button class="talent-orb ${d} ${p} ${n.has(a)?"neighbor":""}" data-talent-node="${a.id}"
        style="${M(B[e])};--branch:${a.color}" aria-pressed="${a===l}"
        title="${a.name} · ${a.rank}/${a.max}${a.skill?" · 解锁"+a.skill:""}" aria-label="${a.name} ${a.rank}/${a.max}">
        ${x(e)}${t?`<small>${t}</small>`:""}
        ${c?`<span class="${u}">${a.name}</span>`:""}
      </button>`}).join(""),v=i.map((a,e)=>`<button class="talent-orb choice ${a.field} ${a.active?"learned":""}"
      data-talent-node="${a.id}" aria-pressed="${a===l}" style="${M(Q[e])}"
      title="${a.desc}" aria-label="${a.name}${a.active?" · 已启用":""}">
      ${x(s.length+e)}<span>${a.name}</span>
    </button>`).join("");return`<div class="passive-map" style="--north:${s[6].color};--east:${s[12].color};--south:${s[18].color}">
      <svg viewBox="0 0 760 560" preserveAspectRatio="none" aria-hidden="true">
        <g class="passive-grid">
          <circle cx="163" cy="280" r="96"/><circle cx="163" cy="280" r="102" stroke-dasharray="1 7"/>
          <circle cx="370" cy="280" r="321"/><circle cx="370" cy="280" r="327"/>
          <circle cx="370" cy="280" r="331" stroke-dasharray="1 9"/>
          <ellipse cx="551" cy="280" rx="181" ry="253"/>
        </g>
        <g class="choice-arc">
          <path d="M58 148 Q163 70 268 148 M58 407 Q163 480 268 407"/>
        </g>
        ${y}
      </svg>
      <div class="atlas-compass" aria-hidden="true">${o.icon}</div>
      <span class="arc-caption core">普攻</span><span class="arc-caption link">共鸣</span>
      ${r}${v}
    </div>`}function L(s,i,l,o){const{id:b,branch:n,name:y,rank:r,max:v,ready:a,refundable:e,requires:p=[],gate:d,blocked:c,desc:u,preview:t,nextPreview:m}=s,$=a&&l>0&&r<v,f=Math.min(l,v-r),w=c||(a?r&&!e?"后续天赋依赖此项，暂不可退点":r===v?"已点满":l?"":"暂无可用点数":"点击前置天赋查看路线");return`<small>${s.isBridge?"交汇天赋 · 最多两项":n+(v===1?" · 核心":"")}</small>
      <strong>${x(i.indexOf(s))}${y}<b>${r} / ${v}</b></strong>
      <div class="passive-effect">${u}</div>
      <div class="passive-growth">${t}${r<v?`<b> → ${m}</b>`:""}</div>
      ${s.skill?`<button class="atlas-grant" data-branch-skill="${s.skillIndex}" data-source="${s.skillWeapon}">
        ${r?s.levelLocked?"需达到 100 级":"已解锁":"点亮解锁"} · ${s.skill}${!r&&s.levelLocked?"（100级）":""} <b>分支 ›</b></button>`:""}
      <small>${p.length?"前置条件":"起点 · 无需前置"}</small>
      <div class="passive-needs">
        ${d?`<span class="${o>=d?"met":""}">累计投入 ${o>=d?d+" 点 ✓":o+"/"+d}</span>`:""}
        ${p.map(([g,k])=>{const h=i.find(I=>I.id===g),j=h.rank>=k;return`<button class="${j?"met":""}" data-talent-node="${g}">${h.name} ${j?k+" 点 ✓":h.rank+"/"+k+" ›"}</button>`}).join("")}
      </div>
      <small class="passive-status">${w}</small>
      <div class="mastery-actions">
        <button data-talent="${b}" ${$?"":"disabled"}>投入 1 点</button>
        ${v>1?`<button data-talent="${b}" data-many ${$&&f>1?"":"disabled"}>${f>1?"投入 "+f+" 点":"加满"}</button>`:""}
        <button data-talent-refund="${b}" ${e?"":"disabled"}>退 1 点</button>
      </div>`}function S(s,i,l){const o=s.field==="core",b=i.find(n=>n.field===s.field&&n.active);return`<small>${o?"普攻":"共鸣"}天赋 · 三选一</small>
      <strong>${x(l+i.indexOf(s))}${s.name}<b>${s.active?"已启用":"免费"}</b></strong>
      <div class="passive-effect">${s.desc}</div>
      <div class="passive-growth">${o?"改变普通攻击方式":"主动技能首次命中触发，召唤除外"}</div>
      <small>${s.active?"同组可换":"当前选择"}</small>
      <div class="passive-needs">${s.active?i.filter(n=>n.field===s.field&&!n.active).map(n=>`<button data-talent-node="${n.id}">${n.name} ›</button>`).join(""):b?.name||(o?"普通攻击":"无共鸣")}</div>
      <small class="passive-status">自由切换，不消耗天赋点</small>
      <div class="mastery-actions"><button data-talent-choice="${s.id}">${s.active?"取消启用":b?"换为"+s.name:"启用"+s.name}</button></div>`}function O({equipped:s,nodes:i,choices:l,selected:o,points:b,spent:n,strip:y,detail:r,skillPoints:v,advancement:a,routes:e,route:p}){const d=e&&o==="routes"?`<small>成长路线 · 各武器独立保存</small>
      ${e.map(([t,m,$])=>`<button data-route="${t}" aria-pressed="${p===t}">
        <b>${m}</b>${p===t?" ✓":""}<br>${$}</button>`).join("")}`:"",c=a||d?null:i.find(t=>t.id===o)||l.find(t=>t.id===o)||i[0],u=i.filter(t=>t.isBridge&&t.rank).length;return`<div class="passive-atlas" data-weapon="${s.id}" style="--icons:url('assets/${A[s.id]}')">
      <header>
        <div class="atlas-weapon">${s.icon}<span>${s.item}</span></div>
        <span>天赋点 <b>${b}</b></span><span>已投入 <b>${n}</b></span><span>交汇 <b>${u}/2</b></span>
        <span>技能点 <b>${v}</b></span>
        ${e?`<button data-talent-node="routes" aria-pressed="${!!d}">成长路线</button>`:""}
        <button data-talent-node="advancement" aria-pressed="${!!a}">进阶效果</button>
        <button data-refund-preview ${n?"":"disabled"}>重置天赋</button>
      </header>
      ${D(i,l,c,s)}
      ${y}
      <aside${r?' class="skill-focus"':""}>
        ${r||a||d||`${c.field?S(c,l,i.length):L(c,i,b,n)}
        <div class="atlas-equipped">
          ${["core","link"].map(t=>{const m=l.find($=>$.field===t&&$.active);return`<button data-talent-node="${(m||l.find($=>$.field===t)).id}">
              ${t==="core"?"普攻":"共鸣"}<b>${m?.name||"未选"}</b> ›</button>`}).join("")}
        </div>`}
      </aside>
    </div>`}window.DaylessPassiveAtlas={html:O}})();
