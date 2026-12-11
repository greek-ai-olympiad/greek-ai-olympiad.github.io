import{A as t,h as e,x as n}from"./index-wuOBOUxH.js";import{C as k}from"./circle-alert-D5FL3hd9.js";/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],u=t("circle-check",g);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],h=t("info",p);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],f=t("triangle-alert",y),d={info:{box:"border-blue-300 bg-blue-50 text-blue-950 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-50",icon:"text-blue-600 dark:text-blue-400",Icon:h},warning:{box:"border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-50",icon:"text-amber-600 dark:text-amber-400",Icon:f},danger:{box:"border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-50",icon:"text-red-600 dark:text-red-400",Icon:k},success:{box:"border-green-300 bg-green-50 text-green-950 dark:border-green-800 dark:bg-green-950/40 dark:text-green-50",icon:"text-green-600 dark:text-green-400",Icon:u}};function c({tone:s="info",title:o,icon:b,action:a,className:i,children:l,...x}){const r=d[s]??d.info,m=b??r.Icon;return e.jsxs("div",{className:n("flex items-start gap-3 rounded-lg border px-4 py-3 text-sm [&_p]:m-0",r.box,i),...x,children:[e.jsx(m,{className:n("mt-0.5 h-4 w-4 shrink-0",r.icon),"aria-hidden":"true"}),e.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[o&&e.jsx("p",{className:"font-semibold",children:o}),l]}),a&&e.jsx("div",{className:"shrink-0 self-center",children:a})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,Notice:c,default:c},Symbol.toStringTag,{value:"Module"}));export{u as C,h as I,c as N,f as T,j as n};
