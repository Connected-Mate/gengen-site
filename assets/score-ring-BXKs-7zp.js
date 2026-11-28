import{d as e,j as t}from"./main-CeGwUBJL.js";var n=44,r=2*Math.PI*n;function i(e){return e==null||!Number.isFinite(e)?null:Math.min(100,Math.max(0,Math.round(e)))}function a(e){return e?t[e]?.id??`not_established`:`not_established`}function o(e,n){return(e?t[e]:t[`Niveau non établi`])[n]}var s=0,c=Math.random().toString(36).slice(2,7);function l(t){let l=i(t.score),u=l===null?`not_established`:a(t.tier),d=r*(1-(l??0)/100),f=t.size&&t.size!==`md`?` score-ring--${t.size}`:``,p=`gg-ring-${c}-${++s}`,m=t.label??(l===null?o(null,t.locale):`${l}/100, ${o(t.tier,t.locale)}`);return`<div class="score-ring${f}" data-tier="${u}" role="img" aria-label="${e(m)}">
  <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs><linearGradient id="${p}" x1="0" y1="0" x2="1" y2="1"><stop class="score-ring__stop-a" offset="0"/><stop class="score-ring__stop-b" offset="1"/></linearGradient></defs>
    <circle class="score-ring__track" cx="50" cy="50" r="${n}" fill="none" stroke-width="7"/>
    <circle class="score-ring__value" cx="50" cy="50" r="${n}" fill="none" stroke="url(#${p})" stroke-width="7" stroke-dasharray="${r.toFixed(2)}" stroke-dashoffset="${d.toFixed(2)}"/>
  </svg>
  <span class="score-ring__label" aria-hidden="true"><span class="score-ring__score">${l??`—`}</span><span class="score-ring__max">${e(t.outOf??`/100`)}</span></span>
</div>`}export{a as n,o as r,l as t};