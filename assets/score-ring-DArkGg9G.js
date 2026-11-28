import{P as e,f as t}from"./main-B10uXDOI.js";var n=44,r=2*Math.PI*n;function i(e){return e==null||!Number.isFinite(e)?null:Math.min(100,Math.max(0,Math.round(e)))}function a(t){return t?e[t]?.id??`not_established`:`not_established`}function o(t,n){return(t?e[t]:e[`Niveau non établi`])[n]}var s=0,c=Math.random().toString(36).slice(2,7);function l(e){let l=i(e.score),u=l===null?`not_established`:a(e.tier),d=r*(1-(l??0)/100),f=e.size&&e.size!==`md`?` score-ring--${e.size}`:``,p=`gg-ring-${c}-${++s}`,m=e.label??(l===null?o(null,e.locale):`${l}/100, ${o(e.tier,e.locale)}`);return`<div class="score-ring${f}" data-tier="${u}" role="img" aria-label="${t(m)}">
  <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs><linearGradient id="${p}" x1="0" y1="0" x2="1" y2="1"><stop class="score-ring__stop-a" offset="0"/><stop class="score-ring__stop-b" offset="1"/></linearGradient></defs>
    <circle class="score-ring__track" cx="50" cy="50" r="${n}" fill="none" stroke-width="7"/>
    <circle class="score-ring__value" cx="50" cy="50" r="${n}" fill="none" stroke="url(#${p})" stroke-width="7" stroke-dasharray="${r.toFixed(2)}" stroke-dashoffset="${d.toFixed(2)}"/>
  </svg>
  <span class="score-ring__label" aria-hidden="true"><span class="score-ring__score">${l??`—`}</span><span class="score-ring__max">${t(e.outOf??`/100`)}</span></span>
</div>`}export{a as n,o as r,l as t};