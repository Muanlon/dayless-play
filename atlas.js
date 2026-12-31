(()=>{"use strict";const A=`<defs>
    <radialGradient id="landLight" cx=".4" cy=".38" r=".7">
      <stop stop-color="#fff2bc" stop-opacity=".32"/><stop offset=".7" stop-color="#251c26" stop-opacity=".13"/><stop offset="1" stop-color="#150f17" stop-opacity=".42"/>
    </radialGradient>
    <pattern id="strata" patternUnits="userSpaceOnUse" width="112" height="83">
      <path d="M2 21q12-8 26-3l12-2m13 50q14-3 29-2l10-7M83 8l9-3M36 46l8-1" fill="none" stroke="#fff0b4" stroke-opacity=".19" stroke-width="2"/>
      <path d="M0 26q15-9 31-4l22-5M43 72l20-6 16 3 15-10 16 1M15 52l5-4m0 5 7-6m42-13 14-3" fill="none" stroke="#23171c" stroke-opacity=".3" stroke-linecap="round" stroke-width="1.6"/>
      <path d="m9 34 13-3 9 2-12 3m32 4 8-5 6 2-9 5M87 75l10-5 9 4-6 2" fill="#241822" opacity=".12"/>
      <path d="M40 10q1-5 6-4l4 3-5 2zm38 40q0-6 7-6l6 5-8 2z" fill="#ffe7a2" stroke="#271d1a" stroke-width="2" opacity=".32"/>
    </pattern>
    <image id="landmark-sheet" href="assets/atlas-landmarks-v1.webp" width="768" height="576"/>
    ${["crystals","grove","root","spire","gate","peak","falls","bolt","star","crossing","mine","altar"].map((t,a)=>`<g id="${t}"><svg x="-45" y="-82" width="90" height="90" overflow="hidden" viewBox="${a%4*192} ${Math.floor(a/4)*192} 192 192"><use href="#landmark-sheet"/></svg></g>`).join("")}
    <g id="seal"><path d="M-6 0v-4a6 6 0 0 1 12 0v4" fill="none" stroke="currentColor" stroke-width="3.5"/><rect x="-9" y="-2" width="18" height="13" rx="3" fill="currentColor"/><path stroke="#342d32" stroke-width="3" d="M0 2v5"/></g>
  </defs>`,B={5:[[77,241],[75,102],[176,167],[266,248],[282,105]],6:[[75,240],[80,96],[178,140],[178,255],[277,227],[284,85]],7:[[69,237],[75,102],[176,79],[183,175],[173,266],[278,223],[284,106]],8:[[79,266],[67,174],[84,80],[181,121],[171,232],[268,264],[290,173],[272,77]]},k=[[["#438363","#104343","#58f5df","gate crystals grove falls altar"],["#a56444","#562436","#ff985a","spire root crossing mine falls root crystals"],["#7964a1","#452b67","#e6a7ff","mine crystals grove falls altar"]],[["#af7946","#692a23","#ffbf49","mine peak crossing crystals spire crossing"],["#bd5c3b","#762133","#ff9343","gate mine spire peak crystals crossing mine altar"],["#8a4653","#472237","#ff6651","mine crystals peak spire altar gate"]],[["#368c9b","#1c4868","#67f8ff","falls crystals gate spire mine crossing altar"],["#4c759b","#293c69","#74edea","spire falls gate crystals altar"],["#5868a4","#253266","#a6b2ff","falls crystals spire mine crossing gate altar"]],[["#7d869e","#404065","#c3edff","spire crystals crossing altar gate falls crossing bolt"],["#606cb2","#34286a","#98edff","bolt crystals mine falls crossing bolt"],["#9369ae","#412957","#f9d991","gate crossing crystals star spire bolt falls altar"]],[["#74639b","#352866","#f6b7fe","star falls mine crystals altar"],["#905698","#3e245d","#ef96ff","spire gate star crystals crossing mine altar"],["#af577e","#4e1f58","#ffe8a3","gate star crystals mine altar"]]],w=([t,a,s])=>`--land:${t};--deep:${a};--mineral:${s}`,M=t=>Math.round(t*10)/10;function E(t,a){let s=[[0,0],[1080,0],[1080,348],[0,348]];for(const e of a){if(e===t)continue;const o=([r,d])=>(r-(e.x+t.x)/2)*(e.x-t.x)+(d-(e.y+t.y)/2)*(e.y-t.y),i=[];s.forEach((r,d)=>{const n=s[(d+1)%s.length],h=o(r),p=o(n);h<=0&&i.push(r),h<=0!=p<=0&&i.push(r.map((u,y)=>u+(n[y]-u)*h/(h-p)))}),s=i}const l=[];return s.forEach(([e,o],i)=>{const[r,d]=s[(i+1)%s.length],n=r-e,h=d-o,p=Math.hypot(n,h);if(l.push(`${M(e)},${M(o)}`),p<43)return;const y=(Math.abs(n)>Math.abs(h)?Math.sign(n):Math.sign(h))*(Math.sin((e+r+o+d)*.05)>0?1:-1)*Math.min(.085,11/p);for(let f=1;f<8;f++){const g=y*Math.sin(f*Math.PI/8)*Math.cos((f-4)*1.5);l.push(`${M(e+n*f/8-g*h)},${M(o+h*f/8+g*n)}`)}}),"M"+l.join(" ")+"Z"}function L(t){const a=[];for(const s of[!1,!0]){for(let o=0;o<=94;o++){const i=s?94-o:o,r=Math.max(0,7-Math.min(i,94-i)),d=15*Math.sin(.21*i+t*3+s)+7*Math.sin(i*.45-t)+3*Math.cos(i*1.9),n=Math.max(0,1-Math.abs((i+15)%32-16)/4)*Math.min(i,94-i,5)*7;a.push(`${23+i*11},${M((s?314-r*r*1.15-n:29+r*r*1.15+n)+d)}`)}const l=s?25:1055,e=s?1:-1;a.push(`${l+7*e},${s?200:135} ${l-12*e},170 ${l-4*e},${s?135:200}`)}return"M"+a.join(" ")+"Z"}function j(t,a){return`<linearGradient id="${a}">${k[t].map(([s],l)=>`<stop offset="${.15+.35*l}" stop-color="${s}"/>`).join("")}</linearGradient>`}function z(t,a,s,l=!1){const e=t==="camp",o=t==="boss",i=k[a][s],r=i[3].split(" "),d=e?"grove":r[0],n=e?"gate":o?"altar":r.at(-1);return`${A}${l?j(a,"mini-union"):""}<g style="${w(i)}" stroke-linejoin="round">
      <path id="mini-shelf" fill="${l?"url(#mini-union)":"var(--land)"}" stroke="#e8bc74" stroke-width="1.4"
        d="M4 52 10 41 22 39 38 32 45 34 57 32 73 39 90 34 104 35 122 29 135 31 146 36 160 34 165 38 182 34 195 39 207 36 219 46 217 55 221 64 217 76 196 81 184 79 167 83 153 80 144 83 127 78 110 81 90 78 79 82 62 79 53 82 33 80 27 82 9 76 3 65 6 59Z"/>
      <clipPath id="mini-outline"><use href="#mini-shelf"/></clipPath>
      <g clip-path="url(#mini-outline)">
        <rect width="224" height="104" fill="url(#landLight)"/>
        <rect width="448" height="208" transform="scale(.5)" fill="url(#strata)"/>
        ${l?'<path fill="none" stroke="#ffed9e" stroke-width="2" d="M112 43c-17-21-17 21 0 0s17 21 0 0Z"/>':""}
        <path d="M0 75q55-5 113-1t111-1v12H0Z" fill="var(--deep)" opacity=".45"/>
      </g>
      <g class="atlas-drawing">
        <use href="#${d}" transform="translate(28 46) scale(.36)"/>
        <use href="#${l?"gate":n}" transform="translate(196 46) scale(.36)"/>
      </g>
      <path fill="#e9bf75" d="m32 16 3-3 3 3-3 3zm154 0 3-3 3 3-3 3Z"/>
      <path fill="none" stroke="#d29955" opacity=".68" d="M38 16h12m124 0h12M8 94h21m166 0h21"/>
    </g>`}function R(t,a,s,l,e,o,i){const r=k[a],d=r.map((f,g)=>t.filter($=>$.sub===g).length),n=t.map((f,g)=>{const[$,m]=B[d[f.sub]][f.index],b=(a+f.sub)%2;return{map:f,x:Math.round(f.sub*360+$+6*Math.sin(g*31+a)),y:Math.round((b?345-m:m)+5*Math.sin(g*3+a)),open:l.includes(f.id)}}),h=[j(a,"districts"),'<use href="#coast" fill="url(#districts)"/><use href="#coast" class="atlas-light"/><use href="#coast" fill="url(#strata)"/>'],p=[],u=[],y=[];return n.forEach((f,g)=>{const{x:$,y:m,open:b,map:c}=f,C=r[c.sub],G=c===s,Y=C[3].split(" ")[c.index],D=n.some(Z=>Math.abs(Z.x-$)<70&&Z.y<m&&m-Z.y<116)?.71:.94,P=(b?"lit":"sealed")+(c.id===o?" hunted":""),v=(c.id===e?"当前所在 · ":"")+(c.id===o?"精英悬赏":b?"已解锁":"未解锁");h.push(`<g class="atlas-tile ${P}" data-piece="${c.id}" role="button" tabindex="0" aria-pressed="${G}" aria-label="${c.name}，${v}" fill="${b?"transparent":"#201e2b68"}">
        <title>${c.name} · ${v}</title><path id="tile-${c.id}" d="${E(f,n)}"/><use href="#tile-${c.id}" class="atlas-seam"/>
      </g>`);const x=n[g-1];x&&p.push(`<path class="${x.open&&b?"mapped":""}" d="M${x.x} ${x.y+22} L${$} ${m+22}"/>`),u.push(`<g class="atlas-site" data-site="${c.id}" transform="translate(${$} ${m+13})" style="${w(C)}">
        <title>${c.name} · ${v}</title><g class="atlas-drawing ${P}" transform="scale(${D})">
          <ellipse rx="39" ry="9" fill="#1d1721" opacity=".4" stroke="none"/>
          <use href="#${Y}"/>
        </g></g>`),y.push(`<g class="atlas-site" data-site="${c.id}" transform="translate(${$} ${m+23})">
        <title>${c.name} · ${v}</title><g data-pin="${c.id}" class="atlas-pin ${G?"chosen":""} ${P}">
          <circle r="16"/>${b?`<text y="6">${g+1}</text>`:'<use href="#seal" transform="scale(.79)"/>'}
          <path d="M-8 24 0 17 8 24 0 32Z"/>
          ${c.id===e?`<g class="atlas-position" transform="translate(-26 -33)">
            <title>当前所在</title><clipPath id="atlas-face"><circle r="22"/></clipPath>
            <circle r="24"/><image href="${i}" preserveAspectRatio="xMaxYMid slice" x="-22" y="-22" width="44" height="44" clip-path="url(#atlas-face)"/>
          </g>`:""}
          ${c.id===o?'<g transform="translate(27 -36)"><path d="M-16 -16 0 -10 16 -16 12 6 0 16 -12 6Z" fill="#9e211b" stroke="#ffb192" stroke-width="2"/><path d="M-8 -5 -2 -2 -4 1 -8 -1 M8 -5 2 -2 4 1 8 -1 M0 3 -3 8 3 8" fill="#ffebc2"/></g>':""}
        </g></g>`)}),q(a,h.join(""),`<use class="atlas-choice" href="#tile-${s.id}"/>`,`<g class="atlas-trail">${p.join("")}</g>${u.join("")}${y.join("")}`)}function q(t,a,s,l){return`<svg class="atlas-chart" viewBox="0 0 1080 348" ${s?'role="group" aria-label="选择出征地点"':'aria-hidden="true"'}>
      <defs><path id="coast" d="${L(t)}"/><clipPath id="province"><use href="#coast"/></clipPath></defs>
      <g stroke-linejoin="round">
        <use href="#coast" fill="none" stroke="#bc955c" stroke-opacity=".12" stroke-width="34"/>
        <use href="#coast" fill="none" stroke="#271b19" stroke-width="30"/>
        <use href="#coast" transform="translate(0 11)" fill="#49342d" stroke="#130f10" stroke-width="7"/>
        <use href="#coast" transform="translate(0 6)" fill="#996947" stroke="#2e2121" stroke-width="3"/>
        <use href="#coast" fill="#392824" stroke="#e3bd7f" stroke-width="6"/>
        <g clip-path="url(#province)">${a}${s}</g>
        ${l}
      </g></svg>`}function S(t,a,s){const l=k[t],e=["grove","peak","falls","bolt","star"][t],o=`${j(t,"union")}
      <use href="#coast" fill="url(#union)"/><use href="#coast" class="atlas-light"/><use href="#coast" fill="url(#strata)"/>
      <path id="circuit" d="M540 177C80 -125 80 479 540 177S1000 479 540 177Z" fill="none"/>
      <use href="#circuit" stroke="#2b1834" opacity=".45" stroke-width="19"/>
      <use href="#circuit" stroke="#ffcc74" stroke-width="5"/>
      <use href="#circuit" class="atlas-current"/>`,r=[[0,"crystals",105,198,1],[0,e,290,216,1.6],[1,"spire",430,99,.7],[1,"gate",540,213,2.15],[1,"altar",651,284,.8],[2,["mine","mine","crossing","star","spire"][t],790,213,1.5],[2,"crystals",968,168,.94]].map(([d,n,h,p,u])=>`<g class="atlas-drawing" style="${w(l[d])}" transform="translate(${h} ${p}) scale(${u})">
      <ellipse fill="#291b26" opacity=".54" stroke="none" rx="41" ry="9"/><use href="#${n}"/></g>`).join("");return q(t,o,"",r+(a?`<g class="atlas-position" transform="translate(540 83)">
      <clipPath id="atlas-face"><circle r="26"/></clipPath><circle r="28"/>
      <image href="${s}" preserveAspectRatio="xMaxYMid slice" x="-26" y="-26" width="52" height="52" clip-path="url(#atlas-face)"/></g>`:""))}const U=t=>`<svg viewBox="-52 -77 104 96" aria-hidden="true"><g class="atlas-drawing" style="${w(k[t][0])}"><use href="#${["grove","peak","falls","bolt","star"][t]}"/></g></svg>`;window.DaylessAtlas={board:R,united:S,emblem:U,miniature:z}})();
