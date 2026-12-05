import{y as r,h as e,x as c}from"./index-DsrVd4GK.js";/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],g=r("circle-alert",m);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],u=r("circle-check",y);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],p=r("info",h);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],_=r("triangle-alert",f),o={info:{box:"border-blue-300 bg-blue-50 text-blue-950 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-50",icon:"text-blue-600 dark:text-blue-400",Icon:p},warning:{box:"border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-50",icon:"text-amber-600 dark:text-amber-400",Icon:_},danger:{box:"border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-50",icon:"text-red-600 dark:text-red-400",Icon:g},success:{box:"border-green-300 bg-green-50 text-green-950 dark:border-green-800 dark:bg-green-950/40 dark:text-green-50",icon:"text-green-600 dark:text-green-400",Icon:u}};function d({tone:s="info",title:n,icon:i,action:a,className:l,children:b,...x}){const t=o[s]??o.info,k=i??t.Icon;return e.jsxs("div",{className:c("flex items-start gap-3 rounded-lg border px-4 py-3 text-sm [&_p]:m-0",t.box,l),...x,children:[e.jsx(k,{className:c("mt-0.5 h-4 w-4 shrink-0",t.icon),"aria-hidden":"true"}),e.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[n&&e.jsx("p",{className:"font-semibold",children:n}),b]}),a&&e.jsx("div",{className:"shrink-0 self-center",children:a})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,Notice:d,default:d},Symbol.toStringTag,{value:"Module"}));export{g as C,p as I,d as N,_ as T,u as a,j as n};
