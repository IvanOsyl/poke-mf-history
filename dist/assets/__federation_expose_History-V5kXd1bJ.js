import{importShared as x}from"./__federation_fn_import-Coq5AEjh.js";import{r as u}from"./index-CtmpQeow.js";var l={exports:{}},n={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g=u,v=Symbol.for("react.element"),y=Symbol.for("react.fragment"),b=Object.prototype.hasOwnProperty,w=g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,j={key:!0,ref:!0,__self:!0,__source:!0};function p(t,e,i){var a,s={},o=null,d=null;i!==void 0&&(o=""+i),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(d=e.ref);for(a in e)b.call(e,a)&&!j.hasOwnProperty(a)&&(s[a]=e[a]);if(t&&t.defaultProps)for(a in e=t.defaultProps,e)s[a]===void 0&&(s[a]=e[a]);return{$$typeof:v,type:t,key:o,ref:d,props:s,_owner:w.current}}n.Fragment=y;n.jsx=p;n.jsxs=p;l.exports=n;var r=l.exports;const h="pokedex.history",m="pokedex:history-changed";function S(){try{const t=localStorage.getItem(h),e=t?JSON.parse(t):[];return Array.isArray(e)?e:[]}catch{return[]}}function _(t){const e=i=>{i.key===h&&t()};return window.addEventListener(m,t),window.addEventListener("storage",e),()=>{window.removeEventListener(m,t),window.removeEventListener("storage",e)}}const k=`
.mfh-root { animation: mfh-in 240ms ease-out; }
@keyframes mfh-in { from { opacity: 0; transform: translateY(10px); } }

.mfh-head { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; margin-bottom: 20px; }
.mfh-head h1 {
  font-family: var(--font-display, 'Sora', sans-serif);
  font-size: clamp(1.4rem, 3.5vw, 1.9rem); letter-spacing: -0.02em;
  margin: 0; color: var(--text, #181d2c);
}
.mfh-count { color: var(--text-soft, #5a6275); font-size: 0.9rem; }

.mfh-list { display: grid; gap: 12px; list-style: none; margin: 0; padding: 0; }
.mfh-item {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: 16px;
  background: var(--surface, #fff);
  border: 1px solid var(--border, #dde2ec);
  border-radius: 16px;
  padding: 12px 18px 12px 12px;
  cursor: pointer;
  text-align: left;
  width: 100%;
  font: inherit;
  color: inherit;
  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
}
.mfh-item:hover {
  transform: translateY(-2px);
  border-color: var(--accent, #e3350d);
  box-shadow: 0 6px 20px rgba(10,14,30,0.1);
}
.mfh-thumb {
  width: 64px; height: 64px; display: grid; place-items: center;
  background: var(--surface-2, #f4f6fa); border-radius: 12px;
}
.mfh-thumb img { width: 52px; height: 52px; object-fit: contain; }
.mfh-name { font-weight: 700; text-transform: capitalize; font-family: var(--font-display, 'Sora', sans-serif); color: var(--text, #181d2c); }
.mfh-sub { font-size: 0.8rem; color: var(--text-soft, #5a6275); margin-top: 2px; }
.mfh-visits {
  display: inline-flex; align-items: center; gap: 6px;
  background: color-mix(in srgb, var(--accent, #e3350d) 12%, var(--surface, #fff));
  color: var(--accent, #e3350d);
  border-radius: 999px; padding: 6px 14px;
  font-weight: 700; font-size: 0.85rem;
  font-family: var(--font-display, 'Sora', sans-serif);
  white-space: nowrap;
}

.mfh-empty {
  text-align: center; padding: 70px 20px;
  border: 1px dashed var(--border, #dde2ec); border-radius: 20px;
  color: var(--text-soft, #5a6275); background: var(--surface, #fff);
}
.mfh-empty .big { font-size: 2.4rem; margin-bottom: 10px; }
.mfh-empty h2 { color: var(--text, #181d2c); font-family: var(--font-display, 'Sora', sans-serif); margin: 0 0 6px; }
.mfh-empty button {
  margin-top: 16px; border: 0; border-radius: 999px; padding: 10px 22px;
  background: var(--accent, #e3350d); color: #fff; font: inherit; font-weight: 600; cursor: pointer;
}

@media (max-width: 560px) {
  .mfh-item { grid-template-columns: 52px 1fr; }
  .mfh-visits { grid-column: 2; justify-self: start; }
  .mfh-thumb { width: 52px; height: 52px; }
}
`;function E(){const t="mfh-styles";if(document.getElementById(t))return;const e=document.createElement("style");e.id=t,e.textContent=k,document.head.appendChild(e)}const{useSyncExternalStore:N}=await x("react");E();let c=null,f=[];function O(){const t=localStorage.getItem("pokedex.history")??"";return t!==c&&(c=t,f=S()),f}function R(t){if(!t)return"";const e=Date.now()-t,i=Math.floor(e/6e4);if(i<1)return"hace instantes";if(i<60)return`hace ${i} min`;const a=Math.floor(i/60);return a<24?`hace ${a} h`:`hace ${Math.floor(a/24)} d`}function P({onSelect:t,onExplore:e}){const i=N(_,O),a=i.reduce((s,o)=>s+o.visits,0);return i.length===0?r.jsxs("div",{className:"mfh-root mfh-empty",children:[r.jsx("div",{className:"big",children:"🕒"}),r.jsx("h2",{children:"Aún no hay visitas registradas"}),r.jsx("p",{children:"Abre el detalle de cualquier Pokémon y aparecerá aquí con su contador de visitas."}),e&&r.jsx("button",{onClick:e,children:"Explorar Pokémon"})]}):r.jsxs("section",{className:"mfh-root","aria-label":"Historial de Pokémon visitados",children:[r.jsxs("div",{className:"mfh-head",children:[r.jsx("h1",{children:"Historial de visitas"}),r.jsxs("span",{className:"mfh-count",children:[i.length," Pokémon · ",a," ",a===1?"visita":"visitas"," en total"]})]}),r.jsx("ul",{className:"mfh-list",children:i.map(s=>r.jsx("li",{children:r.jsxs("button",{className:"mfh-item",onClick:()=>t?.(s.name),children:[r.jsx("span",{className:"mfh-thumb",children:s.image&&r.jsx("img",{src:s.image,alt:"",loading:"lazy"})}),r.jsxs("span",{children:[r.jsx("div",{className:"mfh-name",children:s.name.replaceAll("-"," ")}),r.jsxs("div",{className:"mfh-sub",children:["Última visita ",R(s.lastVisitedAt)]})]}),r.jsxs("span",{className:"mfh-visits",children:["👁 ",s.visits," ",s.visits===1?"visita":"visitas"]})]})},s.name))})]})}export{P as default,r as j};
