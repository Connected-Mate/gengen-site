import{f as e,p as t}from"./main-C17rsLIH.js";function n(e,n,{title:r,text:i,actions:a},o=``){return`<div class="state${e}"${o}>
  ${n}
  <h2 class="state__title">${t(r)}</h2>
  ${i?`<p class="state__text">${t(i)}</p>`:``}
  ${a?`<div class="state__actions">${a}</div>`:``}
</div>`}function r(t){return n(``,e.inbox(`state__icon`),t)}function i(t){return n(` state--error`,e.alert(`state__icon`),t,` role="alert"`)}export{i as n,r as t};