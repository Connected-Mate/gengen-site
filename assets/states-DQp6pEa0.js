import{d as e,u as t}from"./main-C5AsnWiu.js";function n(t,n,{title:r,text:i,actions:a},o=``){return`<div class="state${t}"${o}>
  ${n}
  <h2 class="state__title">${e(r)}</h2>
  ${i?`<p class="state__text">${e(i)}</p>`:``}
  ${a?`<div class="state__actions">${a}</div>`:``}
</div>`}function r(e){return n(``,t.inbox(`state__icon`),e)}function i(e){return n(` state--error`,t.alert(`state__icon`),e,` role="alert"`)}export{i as n,r as t};