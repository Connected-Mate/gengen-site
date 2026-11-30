import{A as e,a as t,c as n,f as r,l as i}from"./main-BqRglLnm.js";import{a,i as o,o as s}from"./cert-name-BmfYdfqC.js";import{O as c,k as l,m as u}from"./api-9FAHc0Eg.js";import{d}from"./retry-BEwIwqPs.js";import{a as f,n as p}from"./ui-Ds6gVh6e.js";var m={github:`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,google:`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84Z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1 11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"/></svg>`,gitlab:`<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#E24329" d="m12 21.4 3.7-11.3H8.3L12 21.4Z"/><path fill="#FC6D26" d="M12 21.4 8.3 10.1H3.1L12 21.4Z"/><path fill="#FCA326" d="M3.1 10.1 2 13.5c-.1.3 0 .7.3.9l9.7 7-8.9-11.3Z"/><path fill="#E24329" d="M3.1 10.1h5.2L6.1 3.2c-.1-.4-.6-.4-.8 0l-2.2 6.9Z"/><path fill="#FC6D26" d="m12 21.4 3.7-11.3h5.2L12 21.4Z"/><path fill="#FCA326" d="m20.9 10.1 1.1 3.4c.1.3 0 .7-.3.9l-9.7 7 8.9-11.3Z"/><path fill="#E24329" d="M20.9 10.1h-5.2l2.2-6.9c.1-.4.6-.4.8 0l2.2 6.9Z"/></svg>`},h=()=>typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;function g(e,t){return d(e).messageFor(t)}function _(){return location.pathname+location.search}async function v(e){if(e.isDemo)return{kind:`demo`};let t=null;try{t=await l()}catch{t=null}return t?{kind:`session`,session:t}:(location.replace(e.href(`signIn`,{next:_()})),{kind:`redirect`})}async function y(){return(await u({},1)).total===0?null:c}function b(e,t){if(!e)return``;let n=new Date(e);return Number.isNaN(n.getTime())?``:new Intl.DateTimeFormat(t===`fr`?`fr-FR`:`en-GB`,{day:`numeric`,month:`long`,year:`numeric`}).format(n)}function x(e){let t=Array.from(e.querySelectorAll(`.acc-meter`));h()?t.forEach(e=>e.classList.add(`is-in`)):requestAnimationFrame(()=>requestAnimationFrame(()=>t.forEach(e=>e.classList.add(`is-in`))))}function S(e){return n(e)?e:null}function C(e,t,n){let{t:i,locale:c}=t,l=e.result;if(!l)return``;let u=Math.round(l.score),d=o({score:u,tier:l.tier,locale:c,size:`lg`,label:i(`score.label`,{score:u,tier:s(l.tier,c)}),outOf:i(`score.outOf`)}),h=l.providersDetected.map(e=>S(e)).filter(e=>e!==null),g=h.length?`<ul class="acc-tools" role="list">${h.map((e,t)=>`<li class="acc-tools__item" style="--i:${t}">${p(e,{size:`md`})}<span class="acc-tools__name">${r(w(e))}</span></li>`).join(``)}</ul>`:`<p class="acc-muted">${r(i(`run.toolsNone`))}</p>`,_=[...l.platformsDetected.map(e=>e===`github`?`${m.github}<span>GitHub</span>`:`${m.gitlab}<span>GitLab</span>`),...l.localCrossCheck===`none`?[]:[`<span class="acc-dot" aria-hidden="true"></span><span>${r(i(`run.localScan`))}</span>`]],v=_.length?`<ul class="acc-sources" role="list">${_.map(e=>`<li class="acc-source">${e}</li>`).join(``)}</ul>`:`<p class="acc-muted">${r(i(`run.sourcesNone`))}</p>`,y=l.localCrossCheck===`none`?``:i(`run.crossCheck.${l.localCrossCheck}`),x=b(l.collectedAt,c);return`<div class="acc-score" data-tier="${a(l.tier)}">
    ${n.sample?`<p class="acc-sample"><span class="badge badge--warn">${r(i(`run.sample`))}</span><span>${r(i(`run.sampleNote`))}</span></p>`:``}
    <div class="acc-score__hero">
      <div class="acc-score__ring">${d}</div>
      ${n.sample?``:`<div class="acc-score__seal">${f({tier:l.tier,score:u,locale:c,size:132,decorative:!0})}</div>`}
      <dl class="acc-score__facts">
        <div><dt>${r(i(`run.level`))}</dt><dd class="acc-score__tier">${r(s(l.tier,c))}</dd></div>
        <div><dt>${r(i(`run.coverage`))}</dt><dd><span data-count-to="${Math.round(l.evidenceCoveragePercent)}">${Math.round(l.evidenceCoveragePercent)}</span>%</dd></div>
        ${x?`<div><dt class="visually-hidden">${r(i(`run.collected`,{date:``}))}</dt><dd class="acc-muted">${r(i(`run.collected`,{date:x}))}</dd></div>`:``}
      </dl>
    </div>
    ${l.cappedByMissingDelivery?`<p class="acc-note acc-note--warn">${r(i(`run.capped`))}</p>`:``}
    ${y?`<p class="acc-note">${r(y)}</p>`:``}
    <div class="acc-score__grid">
      <section class="acc-block" aria-labelledby="acc-tools-h">
        <h3 class="acc-block__title" id="acc-tools-h">${r(i(`run.toolsTitle`))}</h3>
        ${g}
      </section>
      <section class="acc-block" aria-labelledby="acc-sources-h">
        <h3 class="acc-block__title" id="acc-sources-h">${r(i(`run.sourcesTitle`))}</h3>
        ${v}
      </section>
    </div>
    ${T(e,t,n)}
    ${n.proofs?E(e,t,n.proofLimit):``}
  </div>`}function w(e){return i(String(e))?.label??String(e)}function T(t,n,i){let{t:a}=n,o=t.result?.families??[];if(!o.length)return``;let s=o.map((t,o)=>{let s=e[t.id],c=s?.maxScore??t.maxScore,l=c?Math.max(0,Math.min(100,t.score/c*100)):0,u=s?s[n.locale]:t.id,d=i.showExplanations&&n.locale===`fr`&&t.explanation?t.explanation:a(`run.familyHelp.${t.id}`);return`<li class="acc-family" style="--i:${o}">
        <span class="acc-family__code" aria-hidden="true">${r(t.code)}</span>
        <div class="acc-family__main">
          <div class="acc-family__head">
            <span class="acc-family__name">${r(u)}</span>
            <span class="acc-family__pts tabular"><span class="visually-hidden">${r(a(`run.familyScore`,{score:Math.round(t.score),max:c}))}</span><span aria-hidden="true">${Math.round(t.score)}<span class="acc-muted">/${c}</span></span></span>
          </div>
          <span class="acc-meter" style="--v:${(l/100).toFixed(3)}" aria-hidden="true"><span></span></span>
          <p class="acc-family__help">${r(d)} <span class="acc-family__ver">${r(a(`run.verifiability.${t.verifiability}`))}</span></p>
        </div>
      </li>`}).join(``);return`<section class="acc-block acc-block--families" aria-labelledby="acc-fam-h">
    <h3 class="acc-block__title" id="acc-fam-h">${r(a(`run.familiesTitle`))}</h3>
    <ol class="acc-families" role="list">${s}</ol>
  </section>`}function E(e,t,n){let{t:i}=t,a=e.result?.proofs??[],o=typeof n==`number`?a.slice(0,n):a,s=o.length?`<ul class="acc-proofs" role="list">${o.map(e=>`<li class="acc-proof">
            <span class="acc-proof__tier acc-proof__tier--${r(e.tier)}">${r(i(`run.proofTier.${e.tier}`))}</span>
            <span class="acc-proof__label">${r(e.label)}</span>
            <span class="acc-proof__value tabular">${r(e.value)}</span>
          </li>`).join(``)}</ul>`:`<p class="acc-muted">${r(i(`run.proofsEmpty`))}</p>`;return`<section class="acc-block" aria-labelledby="acc-proofs-h">
    <h3 class="acc-block__title" id="acc-proofs-h">${r(i(`run.proofsTitle`))}</h3>
    ${s}
  </section>`}function D(e,t){return t.t(`run.failure.${e.failureCode??`internal_error`}`)}function O(e){t(e),x(e)}export{b as a,h as c,D as i,v as l,O as n,_ as o,g as r,y as s,m as t,C as u};