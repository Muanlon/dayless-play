(()=>{const B=[[49,280],[108,202],[108,358],[219,202],[219,358],[278,280],[382,103],[479,46],[491,139],[602,54],[601,131],[698,102],[395,280],[491,238],[491,322],[619,226],[619,334],[711,280],[382,457],[491,421],[479,514],[601,429],[602,506],[698,458],[269,45],[163,38],[57,45],[402,188],[402,372],[254,504],[551,185],[551,375],[77,504]],A=[[83,132],[163,109],[243,132],[83,423],[163,444],[243,423]],L={"12-24":"C344 280 336 247 336 211 C336 127 323 73","18-24":"C337 418 336 332 336 211 C336 127 323 73","6-29":"C344 152 336 231 336 280 S327 460","7-32":"C424 8 263 6 64 8 Q9 8 9 57 V398 Q9 493"},M=([s,n])=>`left:${s/760*100}%;top:${n/560*100}%`,D={sword:"talents-sword.svg",staff:"talents-staff.svg",bow:"talents-bow.svg"},j=s=>`<i class="talent-art" aria-hidden="true" style="--cell:${s%8*100/7}% ${Math.floor(s/8)*25}%"></i>`;function Q(s,n,i,o,m){const r=Object.fromEntries(s.map((a,l)=>[a.id,l])),x=new Set,b=s.map((a,l)=>(a.requires||[]).map(([$,p])=>{const g=r[$],f=s[g],t=g+"-"+l,d=a===i||f===i;if(!d&&L[t])return"";d&&x.add(a===i?f:a);const[c,k]=B[g],[y,e]=B[l],v=(c+y)/2,h=L[t]||(t==="20-32"?"C370 556 167 557":l===27||l===28?"Q452 "+(k+e)/2:a.isBridge?"L":`C${v} ${k} ${v} ${e}`),C=f.rank>=p&&(!a.isBridge||a.rank)?"lit":"";return`<path class="${a.isBridge?"cross ":""}${C}${d?" target":""}" d="M${c} ${k} ${h} ${y} ${e}"/>`}).join("")).join(""),u=s.map((a,l)=>{const $=a.rank?"learned":a.ready?"ready":"locked",p=a.isBridge?"cross":a.max===1?"keystone":!a.tier||a.gate?"major":"",g=a.isBridge||!a.tier||a.max===1||a===i,f=m&&s.find(c=>c.tier===0&&c.requires&&c.branch===a.branch),t=l===30||l===31?"beside":[8,10,14,16,20,22].includes(l)?"above":"",d=a.max>1&&a.rank?Array.from({length:a.max},(c,k)=>`<u class="${k<a.rank?"filled":""}"></u>`).join(""):"";return`<button class="talent-orb ${p} ${$} ${x.has(a)?"neighbor":""}" data-talent-node="${a.id}" ${f?`data-talent-plan="${f.id}"`:""}
        style="${M(B[l])};--branch:${a.color}" aria-pressed="${a===i}"
        title="${a.name} · ${a.rank}/${a.max}${a.skill?" · 解锁"+a.skill:""}" aria-label="${a.name} ${a.rank}/${a.max}">
        ${j(l)}${d?`<small>${d}</small>`:""}
        ${g?`<span class="${t}">${a.name}</span>`:""}
      </button>`}).join(""),w=n.map((a,l)=>`<button class="talent-orb choice ${a.field} ${a.active?"learned":""}"
      data-talent-node="${a.id}" aria-pressed="${a===i}" style="${M(A[l])}"
      title="${a.desc}" aria-label="${a.name}${a.active?" · 已启用":""}">
      ${j(s.length+l)}<span>${a.name}</span>
    </button>`).join("");return`<div class="passive-map" style="--north:${s[6].color};--east:${s[12].color};--south:${s[18].color}">
      <svg viewBox="0 0 760 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g class="passive-grid">
          <circle cx="163" cy="280" r="96"/><circle cx="163" cy="280" r="102" stroke-dasharray="1 7"/>
          <circle cx="370" cy="280" r="321"/><circle cx="370" cy="280" r="327"/>
          <circle cx="370" cy="280" r="331" stroke-dasharray="1 9"/>
          <ellipse cx="551" cy="280" rx="181" ry="253"/>
        </g>
      </svg>
      <svg viewBox="0 0 760 560" preserveAspectRatio="none" aria-hidden="true">
        <g class="choice-arc">
          <path d="M58 148 Q163 70 268 148 M58 407 Q163 480 268 407"/>
        </g>
        ${b}
      </svg>
      <div class="atlas-compass" aria-hidden="true">${o.icon}</div>
      <span class="arc-caption core">普攻</span><span class="arc-caption link">共鸣</span>
      ${u}${w}
    </div>`}function O(s,n,i,o){const{id:m,branch:r,name:x,rank:b,max:u,ready:w,refundable:a,requires:l=[],gate:$,blocked:p,desc:g,preview:f,nextPreview:t}=s,d=w&&i>0&&b<u,c=Math.min(i,u-b),k=p||(w?b&&!a?"后续天赋依赖此项，暂不可退点":b===u?"已点满":i?"":"暂无可用点数":"点击前置天赋查看路线");return`<small>${s.isBridge?"交汇天赋 · 最多两项":r+(u===1?" · 核心":"")}</small>
      <strong>${j(n.indexOf(s))}${x}<b>${b} / ${u}</b></strong>
      <div class="passive-effect">${g}</div>
      <div class="passive-growth">${f}${b<u?`<b> → ${t}</b>`:""}</div>
      ${s.skill?`<button class="atlas-grant" data-branch-skill="${s.skillIndex}" data-source="${s.skillWeapon}">
        ${s.skillUnlocked?"已解锁":b?"需达到 100 级":"点亮解锁"} · ${s.skill}${!b&&s.levelLocked?"（100级）":""} <b>分支 ›</b></button>`:""}
      <small>${l.length?"前置条件":"起点 · 无需前置"}</small>
      <div class="passive-needs">
        ${$?`<span class="${o>=$?"met":""}">累计投入 ${o>=$?$+" 点 ✓":o+"/"+$}</span>`:""}
        ${l.map(([y,e])=>{const v=n.find(C=>C.id===y),h=v.rank>=e;return`<button class="${h?"met":""}" data-talent-node="${y}">${v.name} ${h?e+" 点 ✓":v.rank+"/"+e+" ›"}</button>`}).join("")}
      </div>
      <small class="passive-status">${k}</small>
      <div class="mastery-actions">
        <button data-talent="${m}" ${d?"":"disabled"}>投入 1 点</button>
        ${u>1?`<button data-talent="${m}" data-many ${d&&c>1?"":"disabled"}>${c>1?"投入 "+c+" 点":"加满"}</button>`:""}
        <button data-talent-refund="${m}" ${a?"":"disabled"}>退 1 点</button>
      </div>`}function S(s,n,i){const o=s.field==="core",m=n.find(r=>r.field===s.field&&r.active);return`<small>${o?"普攻":"共鸣"}天赋 · 三选一</small>
      <strong>${j(i+n.indexOf(s))}${s.name}<b>${s.active?"已启用":"免费"}</b></strong>
      <div class="passive-effect">${s.desc}</div>
      <div class="passive-growth">${o?"改变普通攻击方式":"主动技能首次命中触发，召唤除外"}</div>
      <small>${s.active?"同组可换":"当前选择"}</small>
      <div class="passive-needs">${s.active?n.filter(r=>r.field===s.field&&!r.active).map(r=>`<button data-talent-node="${r.id}">${r.name} ›</button>`).join(""):m?.name||(o?"普通攻击":"无共鸣")}</div>
      <small class="passive-status">自由切换，不消耗天赋点</small>
      <div class="mastery-actions"><button data-talent-choice="${s.id}">${s.active?"取消启用":m?"换为"+s.name:"启用"+s.name}</button></div>`}function I(s,n,i,o,m,r){const{root:x,summary:b,order:u,paths:w,spent:a,training:l,left:$}=s,p=o.map((t,d)=>{const c=w[d]||[],k=[0,1,2,4].map((y,e)=>`<span>${t.levels[e+1][c[y]]?.name?.split(" · ")[0]||(y===4&&c.length===4?"Lv.5":"—")}</span>`).join("");return`<div><b>${t.name}</b>${t.unlocked?k:`<small>${t.levelLocked?"达到 100 级并点亮":"需点亮"}「${t.node.name}」</small>`}</div>`}).join(""),g=u.filter(t=>t<4&&o[t].unlocked).slice(0,2).map(t=>o[t].name).join(" ＋ "),f=i.filter(t=>t.isBridge&&t.rank).map(t=>t.name);return`<strong>方案预览<b>天赋 ${a} 点 · 技能 ${l-$} 点</b></strong>
      <div class="plan-branches">${n.map(t=>`<button data-talent-plan="${t.id}" aria-pressed="${t.id===x}" style="--branch:${t.color}">
        ${j(i.indexOf(t))}${t.branch.replace(" · ","")}</button>`).join("")}</div>
      <div class="plan-summary">${b}<br><small>推荐出战　${g}</small></div>
      <div class="plan-paths">
        <div><b>技能成长</b><span>Lv.2</span><span>Lv.3</span><span>Lv.4</span><span>进化</span></div>${p}
      </div>
      <div class="plan-info">${a<=16?"先点亮根基，第 17 点起投入主枝":f.length?"交汇 · "+f.join("、"):"优先点亮「"+i[s.main+5].name+"」"}${$?`<b>预留 ${$} 技能点</b>`:""}</div>
      <small>确认后重分配两类点数，${m?"本局出战仍由选卡决定":"保留出战偏好与符文"}</small>
      <div class="mastery-actions">
        <button data-apply-plan="${x}" data-source="${r}" data-budget="${s.budget}">确认配置</button>
        <button data-cancel-plan>取消</button>
      </div>`}function P({equipped:s,nodes:n,choices:i,selected:o,points:m,spent:r,strip:x,detail:b,theater:u,skillPoints:w,advancement:a,routes:l,route:$,plan:p,frames:g,locked:f}){const t=l&&o==="routes"?`<small>成长路线 · 各武器独立保存</small>
      ${l.map(([e,v,h])=>`<button data-route="${e}" aria-pressed="${$===e}">
        <b>${v}</b>${$===e?" ✓":""}<br>${h}</button>`).join("")}`:"",d=a||t?null:n.find(e=>e.id===o)||i.find(e=>e.id===o)||n[0],c=n.filter(e=>e.tier===0&&e.requires),k=c.find(e=>e.branch===d?.branch)||c.reduce((e,v)=>v.rank>e.rank?v:e),y=n.filter(e=>e.isBridge&&e.rank).length;return`<div class="passive-atlas" data-weapon="${s.id}" style="--icons:url('assets/${D[s.id]}')">
      <header>
        <div class="atlas-weapon">${s.icon}<span>${s.item}</span></div>
        <span>天赋点 <b>${m}</b></span><span>已投入 <b>${r}</b></span><span>交汇 <b>${y}/2</b></span>
        <span>技能点 <b>${w}</b></span>
        <button class="atlas-config" ${p?"data-cancel-plan":`data-talent-plan="${k.id}"`}>${p?"退出预览":"一键配置"}</button>
        ${l?`<button data-talent-node="routes" aria-pressed="${!!t}">成长路线</button>`:""}
        <button data-talent-node="advancement" aria-pressed="${!!a}">进阶效果</button>
        <button data-refund-preview ${r&&!p?"":"disabled"}>重置天赋</button>
      </header>
      ${Q(n,i,d,s,p)}
      ${x}
      ${u||""}
      <aside${p?' class="atlas-plan"':b?' class="skill-focus"':""}>
        ${p?I(p,c,n,g,f,s.id):b||a||t||`${d.field?S(d,i,n.length):O(d,n,m,r)}
        <div class="atlas-equipped">
          ${["core","link"].map(e=>{const v=i.find(h=>h.field===e&&h.active);return`<button data-talent-node="${(v||i.find(h=>h.field===e)).id}">
              ${e==="core"?"普攻":"共鸣"}<b>${v?.name||"未选"}</b> ›</button>`}).join("")}
        </div>`}
      </aside>
    </div>`}window.DaylessPassiveAtlas={html:P}})();
