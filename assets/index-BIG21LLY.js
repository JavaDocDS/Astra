var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function r(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}function i(e){if(w(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],o=D(r)?a(r):i(r);if(o)for(let e in o)t[e]=o[e]}return t}if(D(e)||k(e))return e}function a(e){let t={};return e.replace(Ce,e=>e.startsWith(`/*`)?``:e).split(xe).forEach(e=>{if(e){let n=e.split(Se);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function o(e){let t=``;if(D(e))t=e;else if(w(e))for(let n=0;n<e.length;n++){let r=o(e[n]);r&&(t+=r+` `)}else if(k(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}function s(e){return!!e||e===``}function c(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=f(e[i],t[i],n);return r}function l(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&f(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function u(e,t,n){let r=T(e),i=T(t);if(r||i||(r=te(e),i=te(t),r||i))return r&&i?l(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=C(e,r),a=C(t,r);if(i&&!a||!i&&a||!f(e[r],t[r],n))return!1}return p(e)===p(t)}function d(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function f(e,t,n){if(e===t)return!0;let r=ne(e),i=ne(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=O(e),i=O(t),r||i?e===t:(r=w(e),i=w(t),r||i?r&&i?d(e,t,n,c):!1:(r=k(e),i=k(t),r||i?!r||!i?!1:d(e,t,n,u):String(e)===String(t))))}function p(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?ae(e):String(e)}var m,h,g,v,y,b,x,S,ee,C,w,T,te,ne,E,D,O,k,re,ie,ae,A,oe,se,ce,le,ue,de,j,fe,M,pe,me,N,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae=t((()=>{m={},h=[],g=()=>{},v=()=>!1,y=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),b=e=>e.startsWith(`onUpdate:`),x=Object.assign,S=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},ee=Object.prototype.hasOwnProperty,C=(e,t)=>ee.call(e,t),w=Array.isArray,T=e=>ae(e)===`[object Map]`,te=e=>ae(e)===`[object Set]`,ne=e=>ae(e)===`[object Date]`,E=e=>typeof e==`function`,D=e=>typeof e==`string`,O=e=>typeof e==`symbol`,k=e=>typeof e==`object`&&!!e,re=e=>(k(e)||E(e))&&E(e.then)&&E(e.catch),ie=Object.prototype.toString,ae=e=>ie.call(e),A=e=>ae(e).slice(8,-1),oe=e=>ae(e)===`[object Object]`,se=e=>D(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ce=r(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),le=1e4,ue=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>le&&(t=Object.create(null),n=1),t[r]=e(r)):i})},de=/-\w/g,j=ue(e=>e.replace(de,e=>e.slice(1).toUpperCase())),fe=/\B([A-Z])/g,M=ue(e=>e.replace(fe,`-$1`).toLowerCase()),pe=ue(e=>e.charAt(0).toUpperCase()+e.slice(1)),me=ue(e=>e?`on${pe(e)}`:``),N=(e,t)=>!Object.is(e,t),he=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ge=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},_e=e=>{let t=parseFloat(e);return isNaN(t)?e:t},ve=e=>{let t=D(e)?Number(e):NaN;return isNaN(t)?e:t},be=()=>ye||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{},xe=/;(?![^(]*\))/g,Se=/:([^]+)/,Ce=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g,we=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,Te=r(we),we+``,Ee=e=>!!(e&&e.__v_isRef===!0),De=e=>D(e)?e:e==null?``:w(e)||k(e)&&(e.toString===ie||!E(e.toString))?Ee(e)?De(e.value):JSON.stringify(e,Oe,2):String(e),Oe=(e,t)=>Ee(t)?Oe(e,t.value):T(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[ke(t,r)+` =>`]=n,e),{})}:te(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>ke(e))}:O(t)?ke(t):k(t)&&!w(t)&&!oe(t)?String(t):t,ke=(e,t=``)=>O(e)?`Symbol(${e.description??t})`:e}));function je(e){return new jt(e)}function Me(){return z}function Ne(e,t=!1){z&&(z.active?z.cleanups.push(e):e())}function Pe(e,t=!1){e.flags|=8,t?(e.next=It,It=e):(e.next=Ft,Ft=e)}function Fe(){Pt++}function Ie(){if(--Pt>0)return;if(It){let e=It;for(It=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Ft;){let t=Ft;for(Ft=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Le(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Re(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ve(r),He(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function ze(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Be(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Be(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===zt)||(e.globalVersion=zt,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ze(e))))return;e.flags|=2;let t=e.dep,n=B,r=Lt;B=e,Lt=!0;try{Le(e);let n=e.fn(e._value);(t.version===0||N(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{B=n,Lt=r,Re(e),e.flags&=-3}}function Ve(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ve(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function He(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}function Ue(){Rt.push(Lt),Lt=!1}function We(){let e=Rt.pop();Lt=e===void 0||e}function Ge(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=B;B=void 0;try{t()}finally{B=e}}}function Ke(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)Ke(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}function P(e,t,n){if(Lt&&B){let t=Ht.get(e);t||Ht.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Vt),r.map=t,r.key=n),r.track()}}function qe(e,t,n,r,i,a){let o=Ht.get(e);if(!o){zt++;return}let s=e=>{e&&e.trigger()};if(Fe(),t===`clear`)o.forEach(s);else{let i=w(e),a=i&&se(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===Gt||!O(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(Gt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(Ut)),T(e)&&s(o.get(Wt)));break;case`delete`:i||(s(o.get(Ut)),T(e)&&s(o.get(Wt)));break;case`set`:T(e)&&s(o.get(Ut))}}Ie()}function Je(e,t){let n=Ht.get(e);return n&&n.get(t)}function Ye(e){let t=F(e);return t===e||(P(t,`iterate`,Gt),gt(e))?t:ht(e)?mt(e)?t.map(e=>mn(pn(e))):t.map(mn):t.map(pn)}function Xe(e){return P(e=F(e),`iterate`,Gt),e}function Ze(e){return ht(e)?mt(e)?Kt:mn:pn}function Qe(e,t,n){let r=Xe(e),i=r[t],a=i.call(r);if(r!==e&&!gt(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>$e(a.next(),n),i!==Jt[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>$e(a._next(),n)}return a}function $e(e,t){return e.done||(e.value=t(e.value)),e}function et(e,t,n,r,i,a){let o=Xe(e),s=o!==e&&!gt(e),c=o[t];if(c!==Jt[t]){let t=c.apply(e,a);return s?pn(t):t}let l=n;if(o!==e){if(s){let t=Ze(e);l=function(r,i){return n.call(this,t(r),i,e)}}else n.length>2&&(l=function(t,r){return n.call(this,t,r,e)})}let u=c.call(o,l,r);return s&&i?i(u):u}function tt(e,t,n,r){let i=Xe(e),a=i!==e&&!gt(e),o=n,s=!1;if(i!==e){if(a){let t=Ze(e);s=r.length===0,o=function(r,i,a){return s&&(s=!1,r=t(r)),n.call(this,r,t(i),a,e)}}else n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)})}let c=i[t](o,...r);return s?Ze(e)(c):c}function nt(e,t,n){let r=F(e);P(r,`iterate`,Gt);let i=r[t](...n);return(i===-1||i===!1)&&_t(n[0])?(n[0]=F(n[0]),r[t](...n)):i}function rt(e,t,n=[]){Ue(),Fe();let r=F(e)[t].apply(e,n);return Ie(),We(),r}function it(e){O(e)||(e=String(e));let t=F(this);return P(t,`has`,e),t.hasOwnProperty(e)}function at(e,t,n){return function(...r){let i=this.__v_raw,a=F(i),o=T(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),u=n?rn:t?mn:pn;return!t&&P(a,`iterate`,c?Wt:Ut),x(Object.create(l),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[u(e[0]),u(e[1])]:u(e),done:t}}})}}function ot(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function st(e,t){let n={get(n){let r=this.__v_raw,i=F(r),a=F(n);e||(N(n,a)&&P(i,`get`,n),P(i,`get`,a));let{has:o}=an(i),s=t?rn:e?mn:pn;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&P(F(t),`iterate`,Ut),t.size},has(t){let n=this.__v_raw,r=F(n),i=F(t);return e||(N(t,i)&&P(r,`has`,t),P(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=F(a),s=t?rn:e?mn:pn;return!e&&P(o,`iterate`,Ut),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return x(n,e?{add:ot(`add`),set:ot(`set`),delete:ot(`delete`),clear:ot(`clear`)}:{add(e){let n=F(this),r=an(n),i=F(e),a=!t&&!gt(e)&&!ht(e)?i:e;return r.has.call(n,a)||N(e,a)&&r.has.call(n,e)||N(i,a)&&r.has.call(n,i)||(n.add(a),qe(n,`add`,a,a)),this},set(e,n){t||gt(n)||ht(n)||(n=F(n));let r=F(this),{has:i,get:a}=an(r),o=i.call(r,e);o||=(e=F(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?N(n,s)&&qe(r,`set`,e,n,s):qe(r,`add`,e,n),this},delete(e){let t=F(this),{has:n,get:r}=an(t),i=n.call(t,e);i||=(e=F(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&qe(t,`delete`,e,void 0,a),o},clear(){let e=F(this),t=e.size!==0,n=e.clear();return t&&qe(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=at(r,e,t)}),n}function ct(e,t){let n=st(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(C(n,i)&&i in r?n:r,i,a)}function lt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function ut(e){return ht(e)?e:pt(e,!1,en,on,ln)}function dt(e){return pt(e,!1,nn,sn,un)}function ft(e){return pt(e,!0,tn,cn,dn)}function pt(e,t,n,r,i){if(!k(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=lt(A(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function mt(e){return ht(e)?mt(e.__v_raw):!!(e&&e.__v_isReactive)}function ht(e){return!!(e&&e.__v_isReadonly)}function gt(e){return!!(e&&e.__v_isShallow)}function _t(e){return e?!!e.__v_raw:!1}function F(e){let t=e&&e.__v_raw;return t?F(t):e}function vt(e){return!C(e,`__v_skip`)&&Object.isExtensible(e)&&ge(e,`__v_skip`,!0),e}function I(e){return e?e.__v_isRef===!0:!1}function L(e){return bt(e,!1)}function yt(e){return bt(e,!0)}function bt(e,t){return I(e)?e:new hn(e,t)}function xt(e){e.dep&&e.dep.trigger()}function R(e){return I(e)?e.value:e}function St(e){return mt(e)?e:new Proxy(e,gn)}function Ct(e){return new _n(e)}function wt(e){let t=w(e)?Array(e.length):{};for(let n in e)t[n]=Et(e,n);return t}function Tt(e,t,n){return I(e)?e:E(e)?new yn(e):k(e)&&arguments.length>1?Et(e,t,n):L(e)}function Et(e,t,n){return new vn(e,t,n)}function Dt(e,t,n=!1){let r,i;return E(e)?r=e:(r=e.get,i=e.set),new bn(r,i,n)}function Ot(e,t=!1,n=Cn){if(n){let t=Sn.get(n);t||Sn.set(n,t=[]),t.push(e)}}function kt(e,t,n=m){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:s,call:c,onStop:l}=n,u=e=>i?e:gt(e)||i===!1||i===0?At(e,1):At(e),d,f,p,h,v=!1,y=!1;if(I(e)?(f=()=>e.value,v=gt(e)):mt(e)?(f=()=>u(e),v=!0):w(e)?(y=!0,v=e.some(e=>mt(e)||gt(e)),f=()=>e.map(e=>{if(I(e))return e.value;if(mt(e))return u(e);if(E(e))return c?c(e,2):e()})):f=E(e)?t?c?()=>c(e,2):e:()=>{if(p){Ue();try{p()}finally{We()}}let t=Cn;Cn=d;try{return c?c(e,3,[h]):e(h)}finally{Cn=t}}:g,t&&i){let e=f,t=i===!0?1/0:i;f=()=>At(e(),y?t+1:t)}let b=Me(),x=()=>{d.stop(),b&&b.active&&S(b.effects,d)},ee=!1;if(a&&t){let e=t;t=(...t)=>{ee=!0;try{return e(...t)}finally{x()}}}let C=y?Array(e.length).fill(xn):xn,T=e=>{if(!ee&&d.flags&1&&(d.dirty||e)){if(t){let n=d.run();if(e||i||v||(y?n.some((e,t)=>N(e,C[t])):N(n,C))){let e=Cn;Ue();try{p&&p(),Cn=d;let e=[n,C===xn?void 0:y&&C[0]===xn?[]:C,h];C=n,c?c(t,3,e):t(...e)}finally{Cn=e,We()}}}else d.run()}};return s&&s(T),d=new Nt(f),d.scheduler=o?()=>o(T,!1):T,h=e=>Ot(e,!1,d),p=d.onStop=()=>{let e=Sn.get(d);if(e){if(c)c(e,4);else for(let t of e)t();Sn.delete(d)}},l&&(d.onStop=()=>{p(),l()}),t?r?T(!0):C=d.run():o?o(T.bind(null,!0),!0):d.run(),x.pause=d.pause.bind(d),x.resume=d.resume.bind(d),x.stop=x,x}function At(e,t=1/0,n){if(t<=0||!k(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,I(e))At(e.value,t,n);else if(w(e)){if(mt(e)&&!ht(e)&&!gt(e)){let r=F(e);P(r,`iterate`,Gt);for(let e=0;e<r.length;e++){let i=r[e];At(I(i)?i:pn(i),t,n)}}else for(let r=0;r<e.length;r++)At(e[r],t,n)}else if(te(e)||T(e))e.forEach(e=>{At(e,t,n)});else if(oe(e)){for(let r in e)At(e[r],t,n);let r=F(e);for(let i of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,i)&&At(e[i],t,n)}return e}var z,jt,B,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn=t((()=>{Ae(),jt=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&z&&(z.active?(this.parent=z,this.index=(z.scopes||(z.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=z;try{return z=this,e()}finally{z=t}}}on(){++this._on===1&&(this.prevScope=z,z=this)}off(){if(this._on>0&&--this._on===0){if(z===this)z=this.prevScope;else{let e=z;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}},Mt=new WeakSet,Nt=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,z&&(z.active?z.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Mt.has(this)&&(Mt.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Pe(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ge(this),Le(this);let e=B,t=Lt;B=this,Lt=!0;try{return this.fn()}finally{Re(this),B=e,Lt=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ve(e);this.deps=this.depsTail=void 0,Ge(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Mt.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ze(this)&&this.run()}get dirty(){return ze(this)}},Pt=0,Lt=!0,Rt=[],zt=0,Bt=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Vt=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!B||!Lt||B===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==B)t=this.activeLink=new Bt(B,this),B.deps?(t.prevDep=B.depsTail,B.depsTail.nextDep=t,B.depsTail=t):B.deps=B.depsTail=t,Ke(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=B.depsTail,t.nextDep=void 0,B.depsTail.nextDep=t,B.depsTail=t,B.deps===t&&(B.deps=e)}return t}trigger(e){this.version++,zt++,this.notify(e)}notify(e){Fe();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Ie()}}},Ht=new WeakMap,Ut=Symbol(``),Wt=Symbol(``),Gt=Symbol(``),Kt=e=>mn(pn(e)),qt={__proto__:null,[Symbol.iterator](){return Qe(this,Symbol.iterator,Ze(this))},concat(...e){return Ye(this).concat(...e.map(e=>w(e)?Ye(e):e))},entries(){let e=Ze(this);return Qe(this,`entries`,t=>(t[1]=e(t[1]),t))},every(e,t){return et(this,`every`,e,t,void 0,arguments)},filter(e,t){return et(this,`filter`,e,t,e=>e.map(Ze(this)),arguments)},find(e,t){return et(this,`find`,e,t,e=>Ze(this)(e),arguments)},findIndex(e,t){return et(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return et(this,`findLast`,e,t,e=>Ze(this)(e),arguments)},findLastIndex(e,t){return et(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return et(this,`forEach`,e,t,void 0,arguments)},includes(...e){return nt(this,`includes`,e)},indexOf(...e){return nt(this,`indexOf`,e)},join(e){return Ye(this).join(e)},lastIndexOf(...e){return nt(this,`lastIndexOf`,e)},map(e,t){return et(this,`map`,e,t,void 0,arguments)},pop(){return rt(this,`pop`)},push(...e){return rt(this,`push`,e)},reduce(e,...t){return tt(this,`reduce`,e,t)},reduceRight(e,...t){return tt(this,`reduceRight`,e,t)},shift(){return rt(this,`shift`)},some(e,t){return et(this,`some`,e,t,void 0,arguments)},splice(...e){return rt(this,`splice`,e)},toReversed(){return Ye(this).toReversed()},toSorted(e){return Ye(this).toSorted(e)},toSpliced(...e){return Ye(this).toSpliced(...e)},unshift(...e){return rt(this,`unshift`,e)},values(){return Qe(this,`values`,Ze(this))}},Jt=Array.prototype,Yt=r(`__proto__,__v_isRef,__isVue`),Xt=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(O)),Zt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?fn:dn:i?un:ln).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=w(e);if(!r){let e;if(a&&(e=qt[t]))return e;if(t===`hasOwnProperty`)return it}let o=Reflect.get(e,t,I(e)?e:n);if((O(t)?Xt.has(t):Yt(t))||(r||P(e,`get`,t),i))return o;if(I(o)){let e=a&&se(t)?o:o.value;return r&&k(e)?ft(e):e}return k(o)?r?ft(o):ut(o):o}},Qt=class extends Zt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=w(e)&&se(t);if(!this._isShallow){let e=ht(i);if(!gt(n)&&!ht(n)&&(i=F(i),n=F(n)),!a&&I(i)&&!I(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:C(e,t),s=Reflect.set(e,t,n,I(e)?e:r);return e===F(r)&&s&&(o?N(n,i)&&qe(e,`set`,t,n,i):qe(e,`add`,t,n)),s}deleteProperty(e,t){let n=C(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&qe(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return O(t)&&Xt.has(t)||P(e,`has`,t),n}ownKeys(e){return P(e,`iterate`,w(e)?`length`:Ut),Reflect.ownKeys(e)}},$t=class extends Zt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},en=new Qt,tn=new $t,nn=new Qt(!0),rn=e=>e,an=e=>Reflect.getPrototypeOf(e),on={get:ct(!1,!1)},sn={get:ct(!1,!0)},cn={get:ct(!0,!1)},ln=new WeakMap,un=new WeakMap,dn=new WeakMap,fn=new WeakMap,pn=e=>k(e)?ut(e):e,mn=e=>k(e)?ft(e):e,hn=class{constructor(e,t){this.dep=new Vt,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:F(e),this._value=t?e:pn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||gt(e)||ht(e);e=n?e:F(e),N(e,t)&&(this._rawValue=e,this._value=n?e:pn(e),this.dep.trigger())}},gn={get:(e,t,n)=>t===`__v_raw`?e:R(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return I(i)&&!I(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}},_n=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new Vt,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}},vn=class{constructor(e,t,n){this._object=e,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=O(t)?t:String(t),this._raw=F(e);let r=!0,i=e;if(!w(e)||O(this._key)||!se(this._key))do r=!_t(i)||gt(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=R(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&I(this._raw[this._key])){let t=this._object[this._key];if(I(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return Je(this._raw,this._key)}},yn=class{constructor(e){this._getter=e,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}},bn=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Vt(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=zt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&B!==this)return Pe(this,!0),!0}get value(){let e=this.dep.track();return Be(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}},xn={},Sn=new WeakMap,Cn=void 0}));function Tn(e,t,n,r){try{return r?e(...r):e()}catch(e){Dn(e,t,n)}}function En(e,t,n,r){if(E(e)){let i=Tn(e,t,n,r);return i&&re(i)&&i.catch(e=>{Dn(e,t,n,void 0,!0)}),i}if(w(e)){let i=[];for(let a=0;a<e.length;a++)i.push(En(e[a],t,n,r));return i}}function Dn(e,t,n,r=!0,i=!1){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||m;if(t){let r=t.parent,a=t.proxy,s=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t&&!r.isUnmounted&&(!i||r.scope.active)){for(let n=0;n<t.length;n++)if(t[n](e,a,s)===!1)return}r=r.parent}if(o){Ue(),Tn(o,null,10,[e,a,s]),We();return}}On(e,n,a,r,s)}function On(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}function kn(e){let t=qi||Ki;return e?t.then(this?e.bind(this):e):t}function An(e){let t=Hi+1,n=Vi.length;for(;t<n;){let r=t+n>>>1,i=Vi[r],a=Yi(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function jn(e){if(!(e.flags&1)){let t=Yi(e),n=Vi[Vi.length-1];!n||!(e.flags&2)&&t>=Yi(n)?Vi.push(e):Vi.splice(An(t),0,e),e.flags|=1,Mn()}}function Mn(){qi||=Ki.then(Ln)}function Nn(e){if(!w(e))Wi&&e.id===-1?Wi.splice(Gi+1,0,e):e.flags&1||(Ui.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Ui.push(e[t]);Mn()}function Pn(e,t,n,r=Hi+1){for(;r<Vi.length;r++){let n=Vi[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;Vi.splice(r,1),r=e?r-1:Hi,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Fn(e,t,n=0){if(Ui.length){let e=Ui,r=0;if(t){e=[];for(let i=0;i<Ui.length;i++){let a=Ui[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?Ui[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Yi(e)-Yi(t));if(Ui.length=r,Wi){for(let e=0;e<i.length;e++)Wi.push(i[e]);return}for(Wi=i,Gi=0;Gi<Wi.length;Gi++){let e=Wi[Gi];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}Wi=null,Gi=0}}function In(e,t){if(Ji){e();return}let n=t===void 0?void 0:new Set(Ui);e(),Ji=!0;try{Pn(void 0,t),Fn(void 0,n,t)}finally{Ji=!1}}function Ln(e){try{for(Hi=0;Hi<Vi.length;Hi++){let e=Vi[Hi];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Tn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Hi<Vi.length;Hi++){let e=Vi[Hi];e&&(e.flags&=-2)}Hi=-1,Vi.length=0,Fn(e),qi=null,(Vi.length||Ui.length)&&Ln(e)}}function Rn(e){let t=G;return G=e,Xi=e&&e.type.__scopeId||null,t}function zn(e,t=G,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&mi(-1);let i=Rn(t),a=Za.length,o;try{o=e(...n)}finally{for(let e=Za.length;e>a;e--)pi();Rn(i),r._d&&mi(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Bn(e,t){if(G===null)return e;let n=Li(G),r=e.dirs||=[];for(let e=0;e<t.length;e++){let[i,a,o,s=m]=t[e];i&&(E(i)&&(i={mounted:i,updated:i}),i.deep&&At(a),r.push({dir:i,instance:n,value:a,oldValue:void 0,arg:o,modifiers:s}))}return e}function Vn(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let s=0;s<a.length;s++){let c=a[s];o?c.oldValue=o[s].value:r===`mounted`&&c.oldValue!==void 0&&(c=x({},c,{oldValue:void 0}));let l=c.dir[r];l&&(Ue(),En(l,n,8,[e.el,c,i,t]),We())}}function Hn(e,t){if(io){let n=io.provides,r=io.parent&&io.parent.provides;r===n&&(n=io.provides=Object.create(r)),n[e]=t}}function Un(e,t,n=!1){let r=ao();if(r||ka){let i=ka?ka._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&E(t)?t.call(r&&r.proxy):t}}function Wn(){return!!(ao()||ka)}function Gn(e,t){return Jn(e,null,t)}function Kn(e,t){return Jn(e,null,{flush:`sync`})}function qn(e,t,n){return Jn(e,t,n)}function Jn(e,t,n=m){let{immediate:r,deep:i,flush:a,once:o}=n,s=x({},n),c=t&&r||!t&&a!==`post`,l;if(uo){if(a===`sync`){let e=Qi();l=e.__watcherHandles||=[]}else if(!c){let e=()=>{};return e.stop=g,e.resume=g,e.pause=g,e}}let u=io,d;if(u&&Me()!==u.scope){if(u.scope.active){let e=u.scope.run(()=>new jt);e.run(()=>Ne(()=>Promise.resolve().then(()=>{u=null,d&&(d.i=null)}))),s.onStop=()=>e.stop()}else u=null}s.call=(e,t,n)=>En(e,u,t,n);let f=!1;a===`post`?s.scheduler=e=>{e.i=u,Ka(e,u&&u.suspense)}:a!==`sync`&&(f=!0,s.scheduler=(e,t)=>{t?e():jn(e)}),s.augmentJob=e=>{d=e,t&&(e.flags|=4),f&&(e.flags|=2,u&&(e.id=u.uid,e.i=u))};let p=kt(e,t,s);return uo&&(l?l.push(p):c&&p()),p}function Yn(e,t,n){let r=this.proxy,i=D(e)?e.includes(`.`)?Xn(r,e):()=>r[e]:e.bind(r,r),a;E(t)?a=t:(a=t.handler,n=t);let o=co(this),s=Jn(i,a.bind(r),n);return o(),s}function Xn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}function Zn(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return fa(()=>{e.isMounted=!0}),ha(()=>{e.isUnmounting=!0}),e}function Qn(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==q){t=n;break}}return t}function $n(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function er(e,t,n,r){let{appear:i,mode:a,persisted:o=!1,onBeforeEnter:s,onEnter:c,onAfterEnter:l,onEnterCancelled:u,onBeforeLeave:d,onLeave:f,onAfterLeave:p,onLeaveCancelled:m,onBeforeAppear:h,onAppear:g,onAfterAppear:v,onAppearCancelled:y}=t,b=String(e.key),x=$n(n,e),S=(e,t)=>{e&&En(e,r,9,t)},ee=(e,t)=>{let n=t[1];S(e,t),w(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},C={mode:a,persisted:o,beforeEnter(t){let r=s;if(!n.isMounted){if(i)r=h||s;else return}t[ta]&&t[ta](!0);let a=x[b];if(a&&vi(e,a)){let e=a.el[ta];if(!e){let t=ar(a);e=t&&t.el[ta]}e&&e()}S(r,[t])},enter(e){if(e[ta]){C.delayedLeave&&C.delayedLeave();return}let t=c,r=l,a=u;if(!n.isMounted){if(i)t=g||c,r=v||l,a=y||u;else return}let o=!1;e[na]=t=>{o||(o=!0,S(t?a:r,[e]),C.delayedLeave&&C.delayedLeave(),e[na]=void 0)};let s=e[na].bind(null,!1);t?ee(t,[e,s]):s()},leave(t,r){let i=String(e.key);if(t[na]&&t[na](!0),n.isUnmounting)return r();S(d,[t]);let a=!1;t[ta]=n=>{a||(a=!0,r(),S(n?m:p,[t]),t[ta]=void 0,x[i]===e&&delete x[i])};let o=t[ta].bind(null,!1);x[i]=e,f?ee(f,[t,o]):o()},clone(e){let i=er(e,t,n,r);return i.afterLeave=()=>{C.afterLeave&&C.afterLeave()},i.delayLeave=(e,t,n)=>{C.delayLeave?C.delayLeave(e,t,n):n()},i.delayedLeave=()=>{C.delayedLeave&&C.delayedLeave()},i}};return C}function tr(e){if(la(e))return e=xi(e),e.children=null,e}function nr(e){if(!la(e))return ea(e.type)&&e.children?Qn(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&E(n.default))return n.default()}}function rr(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;rr(ea(n.type)&&nr(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&rr(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===K&&w(e.children)){let n=Gr(e.children,!1);n&&rr(n,t)}}function ir(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===K?(o.patchFlag&128&&i++,r=r.concat(ir(o.children,t,s))):(t||o.type!==q)&&r.push(s==null?o:xi(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function ar(e){if(e.component)return ar(e.component.subTree);if(e.type===K){let t=w(e.children)&&Gr(e.children,!1);return t?ar(t):void 0}if(e.type!==q)return e}function V(e,t){return E(e)?x({name:e.name},t,{setup:e}):e}function or(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function sr(e){let t=ao(),n=yt(null);if(t){let r=t.refs===m?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:e=>n.value=e})}return n}function cr(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}function lr(e,t,n,r,i=!1){if(w(e)){e.forEach((e,a)=>lr(e,t&&(w(t)?t[a]:t),n,r,i));return}if(ca(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&lr(e,t,n,r.component.subTree);return}let a=r.shapeFlag&4?Li(r.component):r.el,o=i?null:a,{i:s,r:c}=e,l=t&&t.r,u=s.refs===m?s.refs={}:s.refs,d=s.setupState,f=F(d),p=d===m?v:e=>!cr(u,e)&&C(f,e),h=(e,t)=>!(t&&cr(u,t));if(l!=null&&l!==c){if(ur(t),D(l))u[l]=null,p(l)&&(d[l]=null);else if(I(l)){let e=t;h(l,e.k)&&(l.value=null),e.k&&(u[e.k]=null)}}if(E(c))Tn(c,s,12,[o,u]);else{let t=D(c),r=I(c);if(t||r){let s=()=>{if(e.f){let n=t?p(c)?d[c]:u[c]:h(c)||!e.k?c.value:u[e.k];if(i)w(n)&&S(n,a);else if(w(n))n.includes(a)||n.push(a);else if(t)u[c]=[a],p(c)&&(d[c]=u[c]);else{let t=[a];h(c,e.k)&&(c.value=t),e.k&&(u[e.k]=t)}}else t?(u[c]=o,p(c)&&(d[c]=o)):r&&(h(c,e.k)&&(c.value=o),e.k&&(u[e.k]=o))};if(o){let t=()=>{s(),sa.delete(e)};t.id=-1,sa.set(e,t),Ka(t,n)}else ur(e),s()}}}function ur(e){let t=sa.get(e);t&&(t.flags|=8,sa.delete(e))}function dr(e,t){pr(e,`a`,t)}function fr(e,t){pr(e,`da`,t)}function pr(e,t,n=io){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(hr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)la(e.parent.vnode)&&mr(r,t,n,e),e=e.parent}}function mr(e,t,n,r){let i=hr(t,e,r,!0),a=hr(`um`,()=>S(r[t],i),n);a.flags=16}function hr(e,t,n=io,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Ue();let i=co(n),a=En(t,n,e,r);return i(),We(),a};return r?i.unshift(a):i.push(a),a}}function gr(e,t=io){hr(`ec`,e,t)}function _r(e,t){return vr(ba,e,!0,t)||e}function vr(e,t,n=!0,r=!1){let i=G||io;if(i){let n=i.type;if(e===ba){let e=Ri(n,!1);if(e&&(e===t||e===j(t)||e===pe(j(t))))return n}let a=yr(i[e]||n[e],t)||yr(i.appContext[e],t);return!a&&r?n:a}}function yr(e,t){return e&&(e[t]||e[j(t)]||e[pe(j(t))])}function br(e,t,n,r){let i,a=n&&n[r],o=w(e);if(o||D(e)){let n=o&&mt(e),r=!1,s=!1;n&&(r=!gt(e),s=ht(e),e=Xe(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?mn(pn(e[n])):pn(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(k(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function xr(e,t,n,r,i,a){if(n??={},G.ce||G.parent&&ca(G.parent)&&G.parent.ce){let e=a!=null&&n.key==null?x({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),H(),gi(K,null,[J(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let s=Za.length;H();let c;try{let i=o&&Sr(o(n)),s=n.key||a||i&&i.key;c=gi(K,{key:(s&&!O(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=Za.length;e>s;e--)pi();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),c}function Sr(e){return e.some(e=>!_i(e)||!(e.type===q||e.type===K&&!Sr(e.children)))?e:null}function Cr(e){return w(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function wr(e,t){return!e||!t?e||t:w(e)&&w(t)?e.concat(t):x({},Cr(e),Cr(t))}function Tr(e){let t=kr(e),n=e.proxy,r=e.ctx;Ea=!1,t.beforeCreate&&Dr(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:l,created:u,beforeMount:d,mounted:f,beforeUpdate:p,updated:m,activated:h,deactivated:v,beforeDestroy:y,beforeUnmount:b,destroyed:x,unmounted:S,render:ee,renderTracked:C,renderTriggered:T,errorCaptured:te,serverPrefetch:ne,expose:D,inheritAttrs:O,components:re,directives:ie,filters:ae}=t;if(l&&Er(l,r,null),o)for(let e in o){let t=o[e];E(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);k(t)&&(e.data=ut(t))}if(Ea=!0,a)for(let e in a){let t=a[e],i=E(t)?t.bind(n,n):E(t.get)?t.get.bind(n,n):g,o=!E(t)&&E(t.set)?t.set.bind(n):g,s=Y({get:i,set:o});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>s.value,set:e=>s.value=e})}if(s)for(let e in s)Or(s[e],r,n,e);if(c){let e=E(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{Hn(t,e[t])})}u&&Dr(u,e,`c`);function A(e,t){w(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(A(da,d),A(fa,f),A(pa,p),A(ma,m),A(dr,h),A(fr,v),A(gr,te),A(ya,C),A(va,T),A(ha,b),A(ga,S),A(_a,ne),w(D)){if(D.length){let t=e.exposed||={};D.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}ee&&e.render===g&&(e.render=ee),O!=null&&(e.inheritAttrs=O),re&&(e.components=re),ie&&(e.directives=ie),ne&&or(e)}function Er(e,t,n=g){w(e)&&(e=Nr(e));for(let n in e){let r=e[n],i;i=k(r)?`default`in r?Un(r.from||n,r.default,!0):Un(r.from||n):Un(r),I(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Dr(e,t,n){En(w(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Or(e,t,n,r){let i=r.includes(`.`)?Xn(n,r):()=>n[r];if(D(e)){let n=t[e];E(n)&&qn(i,n)}else if(E(e))qn(i,e.bind(n));else if(k(e)){if(w(e))e.forEach(e=>Or(e,t,n,r));else{let r=E(e.handler)?e.handler.bind(n):t[e.handler];E(r)&&qn(i,r,e)}}}function kr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Ar(c,e,o,!0)),Ar(c,t,o)),k(t)&&a.set(t,c),c}function Ar(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Ar(e,a,n,!0),i&&i.forEach(t=>Ar(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Da[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}function jr(e,t){return t?e?function(){return x(E(e)?e.call(this,this):e,E(t)?t.call(this,this):t)}:t:e}function Mr(e,t){return Fr(Nr(e),Nr(t))}function Nr(e){if(w(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Pr(e,t){return e?[...new Set([].concat(e,t))]:t}function Fr(e,t){return e?x(Object.create(null),e,t):t}function Ir(e,t){return e?w(e)&&w(t)?[...new Set([...e,...t])]:x(Object.create(null),Cr(e),Cr(t??{})):t}function Lr(e,t){if(!e)return t;if(!t)return e;let n=x(Object.create(null),e);for(let r in t)n[r]=Pr(e[r],t[r]);return n}function Rr(){return{app:null,config:{isNativeTag:v,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}function zr(e,t){return function(n,r=null){E(n)||(n=x({},n)),r!=null&&!k(r)&&(r=null);let i=Rr(),a=new WeakSet,o=[],s=!1,c=i.app={_uid:Oa++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:go,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&E(e.install)?(a.add(e),e.install(c,...t)):E(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||J(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Li(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(En(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=ka;ka=c;try{return e()}finally{ka=t}}};return c}}function Br(e,t,n=m){let r=ao(),i=j(t),a=M(t),o=Aa(e,i),s=Ct((o,s)=>{let c,l=m,u;return Kn(()=>{let t=e[i];N(c,t)&&(c=t,s())}),{get(){return o(),n.get?n.get(c):c},set(e){let o=n.set?n.set(e):e;if(!N(o,c)&&!(l!==m&&N(e,l)))return;let d=r.vnode.props,f=!!(d&&(t in d||i in d||a in d)&&(`onUpdate:${t}`in d||`onUpdate:${i}`in d||`onUpdate:${a}`in d));f||(c=e,s()),r.emit(`update:${t}`,o),N(e,l)&&(N(e,o)&&!N(o,u)||f&&l!==m&&!N(o,c))&&s(),l=e,u=o}}});return s[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?o||m:s,done:!1}:{done:!0}}}},s}function Vr(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||m,i=n,a=t.startsWith(`update:`),o=a&&Aa(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>D(e)?e.trim():e)),o.number&&(i=i.map(_e)));let s,c=r[s=me(t)]||r[s=me(j(t))];!c&&a&&(c=r[s=me(M(t))]),c&&En(c,e,6,i);let l=r[s+`Once`];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,En(l,e,6,i)}}function Hr(e,t,n=!1){let r=n?ja:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!E(e)){let r=e=>{let n=Hr(e,t,!0);n&&(s=!0,x(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(k(e)&&r.set(e,null),null):(w(a)?a.forEach(e=>o[e]=null):x(o,a),k(e)&&r.set(e,o),o)}function Ur(e,t){return!e||!y(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),C(e,t[0].toLowerCase()+t.slice(1))||C(e,M(t))||C(e,t))}function Wr(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:c,render:l,renderCache:u,props:d,data:f,setupState:p,ctx:m,inheritAttrs:h}=e,g=Rn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=wi(l.call(t,e,u,d,p,f,m)),y=s}else{let e=t;v=wi(e.length>1?e(d,{attrs:s,slots:o,emit:c}):e(d,null)),y=t.props?s:Ma(s)}}catch(t){Za.length=0,Dn(t,e,1),v=J(q)}let x=v;if(y&&h!==!1){let e=Object.keys(y),{shapeFlag:t}=x;e.length&&t&7&&(a&&e.some(b)&&(y=Na(y,a)),x=xi(x,y,!1,!0))}return n.dirs&&(x=xi(x,null,!1,!0),x.dirs=x.dirs?x.dirs.concat(n.dirs):n.dirs),n.transition&&rr(ea(x.type)&&nr(x)||x,n.transition),v=x,Rn(g),v}function Gr(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(_i(r)){if(r.type!==q||r.children===`v-if`){if(n)return;n=r}}else return}return n}function Kr(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?qr(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(Jr(o,r,n)&&!Ur(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||qr(r,o,l):!!o;return!1}function qr(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!C(e,a)||Jr(t,e,a)&&!Ur(n,a))return!0}return!1}function Jr(e,t,n){let r=e[n],i=t[n];return n===`style`&&k(r)&&k(i)?!f(r,i):r!==i}function Yr({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}function Xr(e,t,n,r=!1){let i={},a=Fa();e.propsDefaults=Object.create(null),Qr(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:dt(i):e.type.props?i:a,e.attrs=a}function Zr(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=F(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Ur(e.emitsOptions,o))continue;let u=t[o];if(c){if(C(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=j(o);i[t]=$r(c,s,t,u,e,!1)}}else u!==a[o]&&(a[o]=u,l=!0)}}}else{Qr(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(C(t,a)||(r=M(a))!==a&&C(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=$r(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&C(t,e)||(delete a[e],l=!0)}l&&qe(e.attrs,`set`,``)}function Qr(e,t,n,r){let[i,a]=e.propsOptions,o=!1,s;if(t)for(let c in t){if(ce(c))continue;let l=t[c],u;i&&C(i,u=j(c))?!a||!a.includes(u)?n[u]=l:(s||={})[u]=l:Ur(e.emitsOptions,c)||c in r&&l===r[c]||(r[c]=l,o=!0)}if(a){let t=F(n),r=s||m;for(let o=0;o<a.length;o++){let s=a[o];n[s]=$r(i,t,s,r[s],e,!C(r,s))}}return o}function $r(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=C(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&E(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=co(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===M(n))&&(r=!0))}return r}function ei(e,t,n=!1){let r=n?La:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},s=[],c=!1;if(!E(e)){let r=e=>{c=!0;let[n,r]=ei(e,t,!0);x(o,n),r&&s.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!c)return k(e)&&r.set(e,h),h;if(w(a))for(let e=0;e<a.length;e++){let t=j(a[e]);ti(t)&&(o[t]=m)}else if(a)for(let e in a){let t=j(e);if(ti(t)){let n=a[e],r=o[t]=w(n)||E(n)?{type:n}:x({},n),i=r.type,c=!1,l=!0;if(w(i))for(let e=0;e<i.length;++e){let t=i[e],n=E(t)&&t.name;if(n===`Boolean`){c=!0;break}n===`String`&&(l=!1)}else c=E(i)&&i.name===`Boolean`;r[0]=c,r[1]=l,(c||C(r,`default`))&&s.push(t)}}let l=[o,s];return k(e)&&r.set(e,l),l}function ti(e){return e[0]!==`$`&&!ce(e)}function ni(e){return ri(e)}function ri(e,t){let n=be();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:s,createComment:c,setText:l,setElementText:u,parentNode:d,nextSibling:f,setScopeId:p=g,insertStaticContent:v}=e,y=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!vi(e,t)&&(r=N(e),j(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===h&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case Ya:b(e,t,n,r);break;case q:x(e,t,n,r);break;case Xa:e??S(t,n,r,o);break;case K:k(e,t,n,r,i,a,o,s,c);break;default:d&1?w(e,t,n,r,i,a,o,s,c):d&6?re(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,_e)}u!=null&&i?lr(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&lr(e.ref,null,a,e,!0)},b=(e,t,n,i)=>{if(e==null)r(t.el=s(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&l(n,t.children)}},x=(e,t,n,i)=>{e==null?r(t.el=c(t.children||``),n,i):t.el=e.el},S=(e,t,n,r)=>{[e.el,e.anchor]=v(e.children,t,n,r,e.el,e.anchor)},ee=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=f(e),r(e,n,i),e=a;r(t,n,i)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=f(e),i(e),e=n;i(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)T(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),E(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},T=(e,t,n,i,s,c,l,d)=>{let f,p,{props:m,shapeFlag:h,transition:g,dirs:v}=e;if(f=e.el=o(e.type,c,m&&m.is,m),h&8?u(f,e.children):h&16&&ne(e.children,f,null,i,s,ii(e,c),l,d),v&&Vn(e,null,i,`created`),te(f,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!ce(e)&&a(f,e,null,m[e],c,i);`value`in m&&a(f,`value`,null,m.value,c),(p=m.onVnodeBeforeMount)&&Oi(p,i,e)}v&&Vn(e,null,i,`beforeMount`);let y=oi(s,g);y?g.beforeEnter(f):g&&!g.persisted&&(f[Ja]=!0),r(f,t,n),((p=m&&m.onVnodeMounted)||y||v)&&Ka(()=>{try{p&&Oi(p,i,e),y&&g.enter(f),v&&Vn(e,null,i,`mounted`)}finally{}},s)},te=(e,t,n,r,i)=>{if(n&&p(e,n),r)for(let t=0;t<r.length;t++)p(e,r[t]);if(i){let n=i.subTree;if(t===n||qa(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;te(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},ne=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?Ti(e[l]):wi(e[l]);y(null,c,t,n,r,i,a,o,s)}},E=(e,t,n,r,i,o,s)=>{let c=t.el=e.el,{patchFlag:l,dynamicChildren:d,dirs:f}=t;l|=e.patchFlag&16;let p=e.props||m,h=t.props||m,g;if(n&&ai(n,!1),(g=h.onVnodeBeforeUpdate)&&Oi(g,n,t,e),f&&Vn(t,e,n,`beforeUpdate`),n&&ai(n,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(l=0,s=!1,d=null),(p.innerHTML&&h.innerHTML==null||p.textContent&&h.textContent==null)&&u(c,``),d?D(e.dynamicChildren,d,c,n,r,ii(t,i),o):s||se(e,t,c,null,n,r,ii(t,i),o,!1),l>0){if(l&16)O(c,p,h,n,i);else if(l&2&&p.class!==h.class&&a(c,`class`,null,h.class,i),l&4&&a(c,`style`,p.style,h.style,i),l&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=p[r],s=h[r];(s!==o||r===`value`)&&a(c,r,o,s,i,n)}}l&1&&e.children!==t.children&&u(c,t.children)}else!s&&d==null&&O(c,p,h,n,i);((g=h.onVnodeUpdated)||f)&&Ka(()=>{g&&Oi(g,n,t,e),f&&Vn(t,e,n,`updated`)},r)},D=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||di(c),f=u&&(c.type===K||!vi(c,l)||c.shapeFlag&198)?d(u):n;y(c,l,f,null,r,i,a,o,!0)}},O=(e,t,n,r,i)=>{if(t!==n){if(t!==m)for(let o in t)!ce(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(ce(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},k=(e,t,n,i,a,o,c,l,u)=>{let d=t.el=e?e.el:s(``),f=t.anchor=e?e.anchor:s(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(l=l?l.concat(h):h),e==null?(r(d,n,i),r(f,n,i),ne(t.children||[],n,f,a,o,c,l,u)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(D(e.dynamicChildren,m,n,a,o,c,l),(t.key!=null||a&&t===a.subTree)&&si(e,t,!0)):se(e,t,n,f,a,o,c,l,u)},re=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):ie(t,n,r,i,a,o,c):ae(e,t,c)},ie=(e,t,n,r,i,a,o)=>{let s=e.component=Ai(e,r,i);if(la(e)&&(s.ctx.renderer=_e),Mi(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,A,o,a),!e.el){let r=s.subTree=J(q);x(null,r,t,n),e.placeholder=r.el}}else A(s,e,t,n,i,a,o)},ae=(e,t,n)=>{let r=t.component=e.component;if(Kr(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,oe(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},A=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=li(e);if(n){t&&(t.el=c.el,oe(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?Ka(t,i):l())};t.flags=48,Ka(t,i)});return}}let u=t,f;ai(e,!1),t?(t.el=c.el,oe(e,t,o)):t=c,n&&he(n),(f=t.props&&t.props.onVnodeBeforeUpdate)&&Oi(f,s,t,c),ai(e,!0);let p=Wr(e),m=e.subTree;e.subTree=p,y(m,p,d(m.el||di(m)),N(m),e,i,a),t.el=p.el,u===null&&Yr(e,p.el),r&&Ka(r,i),(f=t.props&&t.props.onVnodeUpdated)&&Ka(()=>Oi(f,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=ca(t);if(ai(e,!1),l&&he(l),!m&&(o=c&&c.onVnodeBeforeMount)&&Oi(o,d,t),ai(e,!0),s&&ye){let t=()=>{e.subTree=Wr(e),ye(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=Wr(e);y(null,o,n,r,e,i,a),t.el=o.el}if(u&&Ka(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;Ka(()=>Oi(o,d,e),i)}(t.shapeFlag&256||d&&ca(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&Ka(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Nt(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>jn(u),ai(e,!0),l()},oe=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,Zr(e,t.props,r,n),Ga(e,t.children,n),Ue(),Pn(e),We()},se=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,d=e?e.shapeFlag:0,f=t.children,{patchFlag:p,shapeFlag:m}=t;if(p>0){if(p&128){ue(l,f,n,r,i,a,o,s,c);return}if(p&256){le(l,f,n,r,i,a,o,s,c);return}}m&8?(d&16&&me(l,i,a),f!==l&&u(n,f)):d&16?m&16?ue(l,f,n,r,i,a,o,s,c):me(l,i,a,!0):(d&8&&u(n,``),m&16&&ne(f,n,r,i,a,o,s,c))},le=(e,t,n,r,i,a,o,s,c)=>{e||=h,t||=h;let l=e.length,u=t.length,d=Math.min(l,u),f=0;for(;f<d;f++){let r=t[f]=c?Ti(t[f]):wi(t[f]);y(e[f],r,n,null,i,a,o,s,c)}l>u?me(e,i,a,!0,!1,d):ne(t,n,r,i,a,o,s,c,d)},ue=(e,t,n,r,i,a,o,s,c)=>{let l=0,u=t.length,d=e.length-1,f=u-1;for(;l<=d&&l<=f;){let r=e[l],u=t[l]=c?Ti(t[l]):wi(t[l]);if(vi(r,u))y(r,u,n,null,i,a,o,s,c);else break;l++}for(;l<=d&&l<=f;){let r=e[d],l=t[f]=c?Ti(t[f]):wi(t[f]);if(vi(r,l))y(r,l,n,null,i,a,o,s,c);else break;d--,f--}if(l>d){if(l<=f){let e=f+1,d=e<u?t[e].el:r;for(;l<=f;)y(null,t[l]=c?Ti(t[l]):wi(t[l]),n,d,i,a,o,s,c),l++}}else if(l>f)for(;l<=d;)j(e[l],i,a,!0),l++;else{let p=l,m=l,g=new Map;for(l=m;l<=f;l++){let e=t[l]=c?Ti(t[l]):wi(t[l]);e.key!=null&&g.set(e.key,l)}let v,b=0,x=f-m+1,S=!1,ee=0,C=Array(x);for(l=0;l<x;l++)C[l]=0;for(l=p;l<=d;l++){let r=e[l];if(b>=x){j(r,i,a,!0);continue}let u;if(r.key!=null)u=g.get(r.key);else for(v=m;v<=f;v++)if(C[v-m]===0&&vi(r,t[v])){u=v;break}u===void 0?j(r,i,a,!0):(C[u-m]=l+1,u>=ee?ee=u:S=!0,y(r,t[u],n,null,i,a,o,s,c),b++)}let w=S?ci(C):h;for(v=w.length-1,l=x-1;l>=0;l--){let e=m+l,d=t[e],f=t[e+1],p=e+1<u?f.el||di(f):r;C[l]===0?y(null,d,n,p,i,a,o,s,c):S&&(v<0||l!==w[v]?de(d,n,p,2):v--)}}},de=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)de(e.component.subTree,t,n,a);else if(d&128)e.suspense.move(t,n,a);else if(d&64)c.move(e,t,n,_e);else if(c===K){r(s,t,n);for(let e=0;e<u.length;e++)de(u[e],t,n,a);r(e.anchor,t,n)}else if(c===Xa)ee(e,t,n);else if(a!==2&&d&1&&l){if(a===0)l.persisted&&!s[ta]?r(s,t,n):(l.beforeEnter(s),r(s,t,n),Ka(()=>l.enter(s),o));else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{let e=s._isLeaving||!!s[ta];s._isLeaving&&s[ta](!0),l.persisted&&!e?u():a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}}else r(s,t,n)},j=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(Ue(),lr(s,null,n,e,!0),We()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!ca(e),v;if(g&&(v=o&&o.onVnodeBeforeUnmount)&&Oi(v,t,e),u&6)pe(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Vn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,_e,r):l&&!l.hasOnce&&(a!==K||d>0&&d&64)?me(l,t,n,!1,!0):(a===K&&d&384||!i&&u&16)&&me(c,t,n),r&&fe(e)}let y=m!=null&&p==null;(g&&(v=o&&o.onVnodeUnmounted)||h||y)&&Ka(()=>{v&&Oi(v,t,e),h&&Vn(e,null,t,`unmounted`),y&&(e.el=null)},n)},fe=e=>{let{type:t,el:n,anchor:r,transition:a}=e,o=t===K;if(o&&!a){M(n,r);return}if(t===Xa){C(e),a&&!a.persisted&&a.afterLeave&&a.afterLeave();return}let s=o?ar(e):e,c=()=>{o?d(n)&&M(n,r):i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(s&&s.shapeFlag&1&&a&&!a.persisted){let{leave:e,delayLeave:t}=a,n=s.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},M=(e,t)=>{let n;for(;e!==t;)n=f(e),i(e),e=n;i(t)},pe=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;ui(c),ui(l),r&&he(r),i.stop(),a?(a.flags|=8,j(o,e,t,n)):o&&(o.transition=e.vnode.transition,j(o,e,t,n)),s&&Ka(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,Ka(u,t)},me=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)j(e[o],t,n,r,i)},N=e=>{if(e.shapeFlag&6)return N(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=f(e.anchor||e.el),n=t&&t[$i];return n?f(n):t},ge=(e,t,n)=>{In(()=>{e==null?t._vnode&&j(t._vnode,null,null,!0):y(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:ki())},_e={p:y,um:j,m:de,r:fe,mt:ie,mc:ne,pc:se,pbc:D,n:N,o:e},ve,ye;return t&&([ve,ye]=t(_e)),{render:ge,hydrate:ve,createApp:zr(ge,ve)}}function ii({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function ai({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function oi(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function si(e,t,n=!1){let r=e.children,i=t.children;if(w(r)&&w(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=Ti(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&si(t,a)),a.type===Ya&&(a.patchFlag===-1&&(a=i[e]=Ti(a)),a.el=t.el),a.type===q&&!a.el&&(a.el=t.el)}}function ci(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function li(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:li(t)}function ui(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function di(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return di(t.subTree);let n=e.suspense;return n&&n.activeBranch?di(n.activeBranch):null}function fi(e,t){t&&t.pendingBranch?w(e)?t.effects.push(...e):t.effects.push(e):Nn(e)}function H(e=!1){Za.push(Qa=e?null:[])}function pi(){Za.pop(),Qa=Za[Za.length-1]||null}function mi(e,t=!1){$a+=e,e<0&&Qa&&t&&(Qa.hasOnce=!0)}function hi(e){return e.dynamicChildren=$a>0?Qa||h:null,pi(),$a>0&&Qa&&Qa.push(e),e}function U(e,t,n,r,i,a){return hi(W(e,t,n,r,i,a,!0))}function gi(e,t,n,r,i){return hi(J(e,t,n,r,i,!0))}function _i(e){return e?e.__v_isVNode===!0:!1}function vi(e,t){return e.type===t.type&&e.key===t.key}function W(e,t=null,n=null,r=0,i=null,a=e===K?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&eo(t),ref:t&&to(t),scopeId:Xi,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:G};return s?(Ei(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=D(n)?8:16),$a>0&&!o&&Qa&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Qa.push(c),c}function yi(e,t=null,n=null,r=0,a=null,s=!1){if(e&&e!==xa||(e=q),_i(e)){let r=xi(e,t,!0);return n&&Ei(r,n),$a>0&&!s&&Qa&&(r.shapeFlag&6?Qa[Qa.indexOf(e)]=r:Qa.push(r)),r.patchFlag=-2,r}if(zi(e)&&(e=e.__vccOpts),t){t=bi(t);let{class:e,style:n}=t;e&&!D(e)&&(t.class=o(e)),k(n)&&(_t(n)&&!w(n)&&(n=x({},n)),t.style=i(n))}let c=D(e)?1:qa(e)?128:ea(e)?64:k(e)?4:E(e)?2:0;return W(e,t,n,r,a,c,s,!0)}function bi(e){return e?_t(e)?x({},e):Ia(e)?x({},e[mo]||e):e:null}function xi(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?Di(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&eo(l),ref:t&&t.ref?n&&a?w(a)?a.concat(to(t)):[a,to(t)]:to(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==K?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&xi(e.ssContent),ssFallback:e.ssFallback&&xi(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&rr(u,c.clone(u)),u}function Si(e=` `,t=0){return J(Ya,null,e,t)}function Ci(e=``,t=!1){return t?(H(),gi(q,null,e)):J(q,null,e)}function wi(e){return e==null||typeof e==`boolean`?J(q):w(e)?J(K,null,e.slice()):_i(e)?Ti(e):J(Ya,null,String(e))}function Ti(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:xi(e)}function Ei(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(w(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),Ei(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!Ia(t)?t._ctx=G:r===3&&G&&(G.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(E(t)){if(r&65){Ei(e,{default:t});return}t={default:t,_ctx:G},n=32}else t=String(t),r&64?(n=16,t=[Si(t)]):n=8;e.children=t,e.shapeFlag|=n}function Di(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=o([t.class,r.class]));else if(e===`style`)t.style=i([t.style,r.style]);else if(y(e)){let n=t[e],i=r[e];i&&n!==i&&!(w(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!b(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function Oi(e,t,n,r=null){En(e,t,7,[n,r])}function ki(){return ro}function Ai(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||no,a={uid:ro++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new jt(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ei(r,i),emitsOptions:Hr(r,i),emit:null,emitted:null,propsDefaults:m,inheritAttrs:r.inheritAttrs,ctx:m,data:m,props:m,attrs:m,slots:m,refs:m,setupState:m,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Vr.bind(null,a),e.ce&&e.ce(a),a}function ji(e){return e.vnode.shapeFlag&4}function Mi(e,t=!1,n=!1){t&&so(t);let{props:r,children:i}=e.vnode,a=ji(e);Xr(e,r,a,t),Wa(e,i,n||t);let o=a?Ni(e,t):void 0;return t&&so(!1),o}function Ni(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Ta);let{setup:r}=n;if(r){Ue();let n=e.setupContext=r.length>1?Ii(e):null,i=co(e),a=Tn(r,e,0,[e.props,n]),o=re(a);if(We(),i(),(o||e.sp)&&!ca(e)&&or(e),o){if(a.then(lo,lo),t)return a.then(n=>{so(!0);try{Pi(e,n,t)}finally{so(!1)}}).catch(t=>{Dn(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else Pi(e,a,t)}else Fi(e,t)}function Pi(e,t,n){E(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:k(t)&&(e.setupState=St(t)),Fi(e,n)}function Fi(e,t,n){let r=e.type;if(!e.render){if(!t&&fo&&!r.render){let t=r.template||kr(e).template;if(t){let{isCustomElement:n,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:o}=r;r.render=fo(t,x(x({isCustomElement:n,delimiters:a},i),o))}}e.render=r.render||g,po&&po(e)}{let t=co(e);Ue();try{Tr(e)}finally{We(),t()}}}function Ii(e){return{attrs:new Proxy(e.attrs,ho),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Li(e){return e.exposed?e.exposeProxy||=new Proxy(St(vt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Ca)return Ca[n](e)},has(e,t){return t in e||t in Ca}}):e.proxy}function Ri(e,t=!0){return E(e)?e.displayName||e.name:e.name||t&&e.__name}function zi(e){return E(e)&&`__vccOpts`in e}function Bi(e,t,n){try{mi(-1);let r=arguments.length;return r===2?k(t)&&!w(t)?_i(t)?J(e,null,[t]):J(e,t):J(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&_i(n)&&(n=[n]),J(e,t,n))}finally{mi(1)}}var Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,G,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,K,Ya,q,Xa,Za,Qa,$a,eo,to,J,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,ho,Y,go,_o=t((()=>{wn(),Ae(),Vi=[],Hi=-1,Ui=[],Wi=null,Gi=0,Ki=Promise.resolve(),qi=null,Ji=!1,Yi=e=>e.id==null?e.flags&2?-1:1/0:e.id,G=null,Xi=null,Zi=Symbol.for(`v-scx`),Qi=()=>Un(Zi),$i=Symbol(`_vte`),ea=e=>e.__isTeleport,ta=Symbol(`_leaveCb`),na=Symbol(`_enterCb`),ra=[Function,Array],ia={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:ra,onEnter:ra,onAfterEnter:ra,onEnterCancelled:ra,onBeforeLeave:ra,onLeave:ra,onAfterLeave:ra,onLeaveCancelled:ra,onBeforeAppear:ra,onAppear:ra,onAfterAppear:ra,onAppearCancelled:ra},aa={name:`BaseTransition`,props:ia,setup(e,{slots:t}){let n=ao(),r=Zn();return()=>{let i=t.default&&ir(t.default(),!0),a=i&&i.length?Qn(i):n.subTree?Ci():void 0;if(!a)return;let o=F(e),{mode:s}=o;if(r.isLeaving)return tr(a);let c=nr(a);if(!c)return tr(a);let l=er(c,o,r,n);c.type!==q&&rr(c,l);let u=n.subTree&&nr(n.subTree);if(u&&u.type!==q&&!vi(u,c)&&ar(n.subTree)){let e=er(u,o,r,n);if(rr(u,e),s===`out-in`&&c.type!==q)return r.isLeaving=!0,e.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8)){if(n.effect.flags&2){let e=()=>{n.job.flags&8||n.update()};e.i=n,jn(e)}else n.update()}delete e.afterLeave,u=void 0},tr(a);s===`in-out`&&c.type!==q?e.delayLeave=(t,n,i)=>{let a=$n(r,u);a[String(u.key)]=u,t[ta]=()=>{n(),t[ta]=void 0,delete l.delayedLeave,delete e.delayLeave,u=void 0},l.delayedLeave=()=>{i(),delete l.delayedLeave,delete e.delayLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}},oa=aa,sa=new WeakMap,be().requestIdleCallback,be().cancelIdleCallback,ca=e=>!!e.type.__asyncLoader,la=e=>e.type.__isKeepAlive,ua=e=>(t,n=io)=>{uo&&e!==`sp`||hr(e,(...e)=>t(...e),n)},da=ua(`bm`),fa=ua(`m`),pa=ua(`bu`),ma=ua(`u`),ha=ua(`bum`),ga=ua(`um`),_a=ua(`sp`),va=ua(`rtg`),ya=ua(`rtc`),ba=`components`,xa=Symbol.for(`v-ndc`),Sa=e=>e?ji(e)?Li(e):Sa(e.parent):null,Ca=x(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Sa(e.parent),$root:e=>Sa(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>kr(e),$forceUpdate:e=>e.f||=()=>{jn(e.update)},$nextTick:e=>e.n||=kn.bind(e.proxy),$watch:e=>Yn.bind(e)}),wa=(e,t)=>e!==m&&!e.__isScriptSetup&&C(e,t),Ta={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:s,appContext:c}=e;if(t[0]!==`$`){let e=o[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(wa(r,t))return o[t]=1,r[t];else if(i!==m&&C(i,t))return o[t]=2,i[t];else if(C(a,t))return o[t]=3,a[t];else if(n!==m&&C(n,t))return o[t]=4,n[t];else Ea&&(o[t]=0)}let l=Ca[t],u,d;if(l)return t===`$attrs`&&P(e.attrs,`get`,``),l(e);if((u=s.__cssModules)&&(u=u[t]))return u;if(n!==m&&C(n,t))return o[t]=4,n[t];if(d=c.config.globalProperties,C(d,t))return d[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return wa(i,t)?(i[t]=n,!0):r!==m&&C(r,t)?(r[t]=n,!0):C(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:a,type:o}},s){let c;return!!(n[s]||e!==m&&s[0]!==`$`&&C(e,s)||wa(t,s)||C(a,s)||C(r,s)||C(Ca,s)||C(i.config.globalProperties,s)||(c=o.__cssModules)&&c[s])},defineProperty(e,t,n){return n.get==null?C(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}},Ea=!0,Da={data:jr,props:Ir,emits:Ir,methods:Fr,computed:Fr,beforeCreate:Pr,created:Pr,beforeMount:Pr,mounted:Pr,beforeUpdate:Pr,updated:Pr,beforeDestroy:Pr,beforeUnmount:Pr,destroyed:Pr,unmounted:Pr,activated:Pr,deactivated:Pr,errorCaptured:Pr,serverPrefetch:Pr,components:Fr,directives:Fr,watch:Lr,provide:jr,inject:Mr},Oa=0,ka=null,Aa=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${j(t)}Modifiers`]||e[`${M(t)}Modifiers`],ja=new WeakMap,Ma=e=>{let t;for(let n in e)(n===`class`||n===`style`||y(n))&&((t||={})[n]=e[n]);return t},Na=(e,t)=>{let n={};for(let r in e)b(r)&&r.slice(9)in t||(n[r]=e[r]);return n},Pa={},Fa=()=>Object.create(Pa),Ia=e=>Object.getPrototypeOf(e)===Pa,La=new WeakMap,Ra=e=>e===`_`||e===`_ctx`||e===`$stable`,za=e=>w(e)?e.map(wi):[wi(e)],Ba=(e,t,n)=>{if(t._n)return t;let r=zn((...e)=>za(t(...e)),n);return r._c=!1,r},Va=(e,t,n)=>{let r=e._ctx;for(let n in e){if(Ra(n))continue;let i=e[n];if(E(i))t[n]=Ba(n,i,r);else if(i!=null){let e=za(i);t[n]=()=>e}}},Ha=(e,t)=>{let n=za(t);e.slots.default=()=>n},Ua=(e,t,n)=>{for(let r in t)(n||!Ra(r))&&(e[r]=t[r])},Wa=(e,t,n)=>{let r=e.slots=Fa();if(e.vnode.shapeFlag&32){let e=t._;e?(Ua(r,t,n),n&&ge(r,`_`,e,!0)):Va(t,r)}else t&&Ha(e,t)},Ga=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=m;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:Ua(i,t,n):(a=!t.$stable,Va(t,i)),o=t}else t&&(Ha(e,t),o={default:1});if(a)for(let e in i)!Ra(e)&&o[e]==null&&delete i[e]},Ka=fi,qa=e=>e.__isSuspense,Ja=Symbol(`_deferredEnter`),K=Symbol.for(`v-fgt`),Ya=Symbol.for(`v-txt`),q=Symbol.for(`v-cmt`),Xa=Symbol.for(`v-stc`),Za=[],Qa=null,$a=1,eo=({key:e})=>e??null,to=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:D(e)||I(e)||E(e)?{i:G,r:e,k:t,f:!!n}:e),J=yi,no=Rr(),ro=0,io=null,ao=()=>io||G;{let e=be(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};oo=t(`__VUE_INSTANCE_SETTERS__`,e=>io=e),so=t(`__VUE_SSR_SETTERS__`,e=>uo=e)}co=e=>{let t=io;return oo(e),e.scope.on(),()=>{e.scope.off(),oo(t)}},lo=()=>{io&&io.scope.off(),oo(null)},uo=!1,mo=Symbol(),ho={get(e,t){return P(e,`get`,``),t===mo?e:e[t]}},Y=(e,t)=>Dt(e,t,uo),go=`3.5.47`}));function vo(e){let t={};for(let n in e)n in os||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:c=a,appearActiveClass:l=o,appearToClass:u=s,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:f=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,m=yo(i),h=m&&m[0],g=m&&m[1],{onBeforeEnter:v,onEnter:y,onEnterCancelled:b,onLeave:S,onLeaveCancelled:ee,onBeforeAppear:C=v,onAppear:w=y,onAppearCancelled:T=b}=t,te=(e,t,n,r)=>{e._enterResolve=void 0,e._enterCancelled=r,So(e,t?u:s),So(e,t?l:o),n&&n()},ne=(e,t)=>{e._leaveResolve=void 0,e._isLeaving=!1,So(e,d),So(e,p),So(e,f),t&&t()},E=e=>(t,n)=>{let i=e?w:y,o=()=>{t._enterResolve===o&&te(t,e,n)};t._enterResolve=o,us(i,[t,o]),Co(()=>{So(t,e?c:a),t._enterResolve===o&&(xo(t,e?u:s),ds(i)||wo(t,r,h,o))})};return x(t,{onBeforeEnter(e){us(v,[e]),xo(e,a),xo(e,o)},onBeforeAppear(e){us(C,[e]),xo(e,c),xo(e,l)},onEnter:E(!1),onAppear:E(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>{e._leaveResolve===n&&ne(e,t)};e._leaveResolve=n,xo(e,d),e._enterCancelled?(xo(e,f),Oo(e)):(Oo(e),xo(e,f)),Co(()=>{e._leaveResolve===n&&(So(e,d),xo(e,p),ds(S)||wo(e,r,g,n))}),us(S,[e,n])},onEnterCancelled(e){te(e,!1,void 0,!0),us(b,[e])},onAppearCancelled(e){te(e,!0,void 0,!0),us(T,[e])},onLeaveCancelled(e){ne(e),us(ee,[e])}})}function yo(e){if(e==null)return null;if(k(e))return[bo(e.enter),bo(e.leave)];{let t=bo(e);return[t,t]}}function bo(e){return ve(e)}function xo(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[as]||(e[as]=new Set)).add(t)}function So(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[as];n&&(n.delete(t),n.size||(e[as]=void 0))}function Co(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}function wo(e,t,n,r){let i=e._endId=++fs,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=To(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function To(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${rs}Delay`),a=r(`${rs}Duration`),o=Eo(i,a),s=r(`${is}Delay`),c=r(`${is}Duration`),l=Eo(s,c),u=null,d=0,f=0;t===rs?o>0&&(u=rs,d=o,f=a.length):t===is?l>0&&(u=is,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?rs:is:null,f=u?u===rs?a.length:c.length:0);let p=u===rs&&/\b(?:transform|all)(?:,|$)/.test(r(`${rs}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function Eo(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>Do(t)+Do(e[n])))}function Do(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function Oo(e){return(e?e.ownerDocument:document).body.offsetHeight}function ko(e,t,n){let r=e[as];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}function Ao(e,t,n){let r=e.style,i=D(n),a=!1;if(n&&!i){if(t){if(D(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??jo(r,t,``)}else for(let e in t)n[e]??jo(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?jo(r,i,``):No(e,i,!D(t)&&t?t[i]:void 0,o)||jo(r,i,o)}}else if(i){if(t!==n){let e=r[hs];e&&(n+=`;`+e),r.cssText=n,a=gs.test(n)}}else t&&e.removeAttribute(`style`);ps in e&&(i&&t===n||(e[ps]=a?r.display:``),e[ms]&&(r.display=`none`))}function jo(e,t,n){if(w(n))n.forEach(n=>jo(e,t,n));else if(n??=``,t.startsWith(`--`))_s.test(n)?e.setProperty(t,n.replace(_s,``),`important`):e.setProperty(t,n);else{let r=Mo(e,t);_s.test(n)?e.setProperty(M(r),n.replace(_s,``),`important`):e[r]=n}}function Mo(e,t){let n=ys[t];if(n)return n;let r=j(t);if(r!==`filter`&&r in e)return ys[t]=r;r=pe(r);for(let n=0;n<vs.length;n++){let i=vs[n]+r;if(i in e)return ys[t]=i}return t}function No(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&D(r)&&n===r}function Po(e,t,n,r,i,a=Te(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(bs,t.slice(6,t.length)):e.setAttributeNS(bs,t,n):n==null||a&&!s(n)?e.removeAttribute(t):e.setAttribute(t,a?``:O(n)?String(n):n)}function Fo(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Zo(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=s(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function Io(e,t,n,r){e.addEventListener(t,n,r)}function Lo(e,t,n,r){e.removeEventListener(t,n,r)}function Ro(e,t,n,r,i=null){let a=e[xs]||(e[xs]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=zo(t);r?Io(e,n,a[t]=Bo(r,i),s):o&&(Lo(e,n,o,s),a[t]=void 0)}}function zo(e){let t,n;for(;(n=e.match(Ss))&&!Cs.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):M(e.slice(2)),t]}function Bo(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(w(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&En(e,t,5,a)}}else En(r,t,5,[e])};return n.value=e,n.attached=Es(),n}function Vo(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&Ds(t)&&E(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return Ds(t)&&D(n)?!1:t in e}function Ho(e,t){let n=e._def.props;if(!n)return!1;let r=j(t);return Array.isArray(n)?n.some(e=>j(e)===r):Object.keys(n).some(e=>j(e)===r)}function Uo(e){e.target.composing=!0}function Wo(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}function Go(e,t,n){return t&&(e=e.trim()),n&&(e=_e(e)),e}function Ko(){return Is||=ni(Fs)}function qo(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Jo(e){return D(e)?document.querySelector(e):e}var Yo,Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs,ps,ms,hs,gs,_s,vs,ys,bs,xs,Ss,Cs,ws,Ts,Es,Ds,Os,ks,As,js,Ms,Ns,Ps,Fs,Is,Ls,Rs=t((()=>{if(_o(),_o(),Ae(),Yo=void 0,Xo=typeof window<`u`&&window.trustedTypes)try{Yo=Xo.createPolicy(`vue`,{createHTML:e=>e})}catch{}Zo=Yo?e=>Yo.createHTML(e):e=>e,Qo=`http://www.w3.org/2000/svg`,$o=`http://www.w3.org/1998/Math/MathML`,es=typeof document<`u`?document:null,ts=es&&es.createElement(`template`),ns={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?es.createElementNS(Qo,e):t===`mathml`?es.createElementNS($o,e):n?es.createElement(e,{is:n}):es.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>es.createTextNode(e),createComment:e=>es.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>es.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{ts.innerHTML=Zo(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=ts.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},rs=`transition`,is=`animation`,as=Symbol(`_vtc`),os={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},ss=x({},ia,os),cs=e=>(e.displayName=`Transition`,e.props=ss,e),ls=cs((e,{slots:t})=>Bi(oa,vo(e),t)),us=(e,t=[])=>{w(e)?e.forEach(e=>e(...t)):e&&e(...t)},ds=e=>e?w(e)?e.some(e=>e.length>1):e.length>1:!1,fs=0,ps=Symbol(`_vod`),ms=Symbol(`_vsh`),hs=Symbol(``),gs=/(?:^|;)\s*display\s*:/,_s=/\s*!important$/,vs=[`Webkit`,`Moz`,`ms`],ys={},bs=`http://www.w3.org/1999/xlink`,xs=Symbol(`_vei`),Ss=/(Once|Passive|Capture)$/,Cs=/^on:?(?:Once|Passive|Capture)$/,ws=0,Ts=Promise.resolve(),Es=()=>ws||=(Ts.then(()=>ws=0),Date.now()),Ds=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Os=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?ko(e,r,o):t===`style`?Ao(e,n,r):y(t)?b(t)||Ro(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):Vo(e,t,r,o))?(Fo(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||Po(e,t,r,o,a,t!==`value`)):e._isVueCE&&(Ho(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!D(r)))?Fo(e,j(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Po(e,t,r,o))},ks=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return w(t)?e=>he(t,e):t},As=Symbol(`_assign`),js=Symbol(`_initialValue`),Ms={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[js]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[js]=e.defaultValue.replace(/\r\n?/g,`
`))),e[As]=ks(i);let a=r||i.props&&i.props.type===`number`;Io(e,t?`change`:`input`,t=>{t.target.composing||e[As](Go(e.value,n,a))}),(n||a)&&Io(e,`change`,()=>{e.value=Go(e.value,n,a)}),t||(Io(e,`compositionstart`,Uo),Io(e,`compositionend`,Wo),Io(e,`change`,Wo))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[js];delete e[js],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[As](Go(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[As]=ks(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?_e(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},Ns={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},Ps=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`),i=n[r];if(i)return i;let a=t.some(e=>e===`left`||e===`right`);return n[r]=(n=>{if(!(`key`in n))return a?e(n):void 0;let r=M(n.key);if(t.some(e=>e===r||Ns[e]===r))return e(n)})},Fs=x({patchProp:Os},ns),Ls=((...e)=>{let t=Ko().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Jo(e);if(!r)return;let i=t._component;E(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,qo(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t})})),X=t((()=>{Rs()}));X();var zs=typeof window<`u`,Bs,Vs=e=>Bs=e,Hs=Symbol();function Us(e){return e&&typeof e==`object`&&Object.prototype.toString.call(e)===`[object Object]`&&typeof e.toJSON!=`function`}var Ws=typeof window==`object`&&window.window===window?window:typeof self==`object`&&self.self===self?self:typeof global==`object`&&global.global===global?global:typeof globalThis==`object`?globalThis:{HTMLElement:null};function Gs(e,{autoBom:t=!1}={}){return t&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)?new Blob([`﻿`,e],{type:e.type}):e}function Ks(e,t,n){let r=new XMLHttpRequest;r.open(`GET`,e),r.responseType=`blob`,r.onload=function(){Zs(r.response,t,n)},r.onerror=function(){console.error(`could not download file`)},r.send()}function qs(e){let t=new XMLHttpRequest;t.open(`HEAD`,e,!1);try{t.send()}catch{}return t.status>=200&&t.status<=299}function Js(e){try{e.dispatchEvent(new MouseEvent(`click`))}catch{let t=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,view:window,detail:0,screenX:80,screenY:20,clientX:80,clientY:20,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,button:0,relatedTarget:null});e.dispatchEvent(t)}}var Ys=typeof navigator==`object`?navigator:{userAgent:``},Xs=/Macintosh/.test(Ys.userAgent)&&/AppleWebKit/.test(Ys.userAgent)&&!/Safari/.test(Ys.userAgent),Zs=zs?typeof HTMLAnchorElement<`u`&&`download`in HTMLAnchorElement.prototype&&!Xs?Qs:`msSaveOrOpenBlob`in Ys?$s:ec:()=>{};function Qs(e,t=`download`,n){let r=document.createElement(`a`);r.download=t,r.rel=`noopener`,typeof e==`string`?(r.href=e,r.origin===location.origin?Js(r):qs(r.href)?Ks(e,t,n):(r.target=`_blank`,Js(r))):(r.href=URL.createObjectURL(e),setTimeout(function(){URL.revokeObjectURL(r.href)},4e4),setTimeout(function(){Js(r)},0))}function $s(e,t=`download`,n){if(typeof e==`string`){if(qs(e))Ks(e,t,n);else{let t=document.createElement(`a`);t.href=e,t.target=`_blank`,setTimeout(function(){Js(t)})}}else navigator.msSaveOrOpenBlob(Gs(e,n),t)}function ec(e,t,n,r){if(r||=open(``,`_blank`),r&&(r.document.title=r.document.body.innerText=`downloading...`),typeof e==`string`)return Ks(e,t,n);let i=e.type===`application/octet-stream`,a=/constructor/i.test(String(Ws.HTMLElement))||`safari`in Ws,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||i&&a||Xs)&&typeof FileReader<`u`){let t=new FileReader;t.onloadend=function(){let e=t.result;if(typeof e!=`string`)throw r=null,Error(`Wrong reader.result type`);e=o?e:e.replace(/^data:[^;]*;/,`data:attachment/file;`),r?r.location.href=e:location.assign(e),r=null},t.readAsDataURL(e)}else{let t=URL.createObjectURL(e);r?r.location.assign(t):location.href=t,r=null,setTimeout(function(){URL.revokeObjectURL(t)},4e4)}}var{assign:tc}=Object;function nc(){let e=je(!0),t=e.run(()=>L({})),n=[],r=[],i=vt({install(e){Vs(i),i._a=e,e.provide(Hs,i),e.config.globalProperties.$pinia=i,r.forEach(e=>n.push(e)),r=[]},use(e){return this._a?n.push(e):r.push(e),this},_p:n,_a:null,_e:e,_s:new Map,state:t});return i}var rc=()=>{};function ic(e,t,n,r=rc){e.add(t);let i=()=>{e.delete(t)&&r()};return!n&&Me()&&Ne(i),i}function ac(e,...t){e.forEach(e=>{e(...t)})}var oc=e=>e(),sc=Symbol(),cc=Symbol();function lc(e,t){e instanceof Map&&t instanceof Map?t.forEach((t,n)=>e.set(n,t)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e);for(let n in t){if(!Object.hasOwn(t,n))continue;let r=t[n],i=e[n];if(Us(i)&&Us(r)&&Object.hasOwn(e,n)&&!I(r)&&!mt(r)){e[n]=lc(i,r);let t=F(e)[n];I(t)&&gt(t)&&xt(t)}else e[n]=r}return e}var uc=Symbol();function dc(e){return!e||typeof e!=`object`||!Object.hasOwn(e,uc)}var{assign:fc}=Object;function pc(e){return!!(I(e)&&e.effect)}function mc(e,t,n,r){let{state:i,actions:a,getters:o}=t,s=n.state.value[e];function c(){return s||(n.state.value[e]=i?i():{}),fc(wt(n.state.value[e]),a,Object.keys(o||{}).reduce((t,r)=>(t[r]=vt(Y(()=>{Vs(n);let t=n._s.get(e);return o[r].call(t,t)})),t),{}))}return hc(e,c,t,n,r,!0)}function hc(e,t,n={},r,i,a){let o,s=fc({actions:{}},n),c={deep:!0},l,u,d=new Set,f=new Set,p,m=r.state.value[e];!a&&!m&&(r.state.value[e]={});let h;function g(t){let n;l=u=!1,typeof t==`function`?(t(r.state.value[e]),n={type:`patch function`,storeId:e,events:p}):(lc(r.state.value[e],t),n={type:`patch object`,payload:t,storeId:e,events:p});let i=h=Symbol();kn().then(()=>{h===i&&(l=!0)}),u=!0,ac(d,n,r.state.value[e])}let v=a?function(){let{state:e}=n,t=e?e():{};this.$patch(e=>{fc(e,t)})}:rc;function y(){o.stop(),d.clear(),f.clear(),r._s.delete(e)}let b=(t,n=``)=>{if(sc in t)return t[cc]=n,t;let i=function(){Vs(r);let n=Array.from(arguments),a=new Set,o=new Set;function s(e){a.add(e)}function c(e){o.add(e)}ac(f,{args:n,name:i[cc],store:x,after:s,onError:c});let l;try{l=t.apply(this&&this.$id===e?this:x,n)}catch(e){throw ac(o,e),e}return l instanceof Promise?l.then(e=>(ac(a,e),e)).catch(e=>(ac(o,e),Promise.reject(e))):(ac(a,l),l)};return i[sc]=!0,i[cc]=n,i},x=ut({_p:r,$id:e,$onAction:ic.bind(null,f),$patch:g,$reset:v,$subscribe(t,n={}){if(d.has(t))return rc;let i=ic(d,t,n.detached,()=>a()),a=o.run(()=>qn(()=>r.state.value[e],r=>{(n.flush===`sync`?u:l)&&t({storeId:e,type:`direct`,events:p},r)},fc({},c,n)));return i},$dispose:y});r._s.set(e,x);let S=(r._a&&r._a.runWithContext||oc)(()=>r._e.run(()=>(o=je()).run(()=>t({action:b}))));for(let t in S){let n=S[t];I(n)&&!pc(n)||mt(n)?a||(m&&dc(n)&&(I(n)?n.value=m[t]:((n instanceof Set||n instanceof Map)&&n.clear(),lc(n,m[t]))),r.state.value[e][t]=n):typeof n==`function`&&(S[t]=b(n,t),s.actions[t]=n)}return fc(x,S),fc(F(x),S),Object.defineProperty(x,"$state",{get:()=>r.state.value[e],set:e=>{g(t=>{fc(t,e)})}}),r._p.forEach(e=>{let t=o.run(()=>e({store:x,app:r._a,pinia:r,options:s}));fc(x,t)}),m&&a&&n.hydrate&&n.hydrate(x.$state,m),l=!0,u=!0,x}function gc(e,t,n){let r,i=typeof t==`function`;r=i?n:t;function a(n,a){let o=Wn();return n||=o?Un(Hs,null):null,n&&Vs(n),n=Bs,n._s.has(e)||(i?hc(e,t,r,n):mc(e,r,n)),n._s.get(e)}return a.$id=e,a}var _c=`modulepreload`,vc=function(e,t){return new URL(e,t).href},yc={},bc={},xc=function(e){return e.pathname.endsWith(`.css`)},Sc=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Cc=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=vc(t,n);let r=s(t),i=xc(r);return Sc(yc,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?bc[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:_c,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete bc[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(bc[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},wc=n({Workbox:()=>Rc,WorkboxEvent:()=>Ic,messageSW:()=>Tc});function Tc(e,t){return new Promise((function(n){var r=new MessageChannel;r.port1.onmessage=function(e){n(e.data)},e.postMessage(t,[r.port2])}))}function Ec(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function Dc(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,Ac(r.key),r)}}(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Oc(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n)return(n=n.call(e)).next.bind(n);if(Array.isArray(e)||(n=function(e,t){if(e){if(typeof e==`string`)return Ec(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Ec(e,t):void 0}}(e))||t){n&&(e=n);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function kc(e,t){return kc=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},kc(e,t)}function Ac(e){var t=function(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return typeof t==`symbol`?t:t+``}function jc(e,t){var n=location.href;return new URL(e,n).href===new URL(t,n).href}function Mc(e,t,n){return e&&e.then||(e=Promise.resolve(e)),t?e.then(t):e}function Nc(){}function Pc(e,t){return e&&e.then?e.then(Nc):Promise.resolve()}var Fc,Ic,Lc,Rc,zc=t((()=>{try{self[`workbox:window:7.4.0`]&&_()}catch{}try{self[`workbox:core:7.4.0`]&&_()}catch{}Fc=function(){var e=this;this.promise=new Promise((function(t,n){e.resolve=t,e.reject=n}))},Ic=function(e,t){this.type=e,Object.assign(this,t)},Lc={type:`SKIP_WAITING`},Rc=function(e){function t(t,n){var r,i;return n===void 0&&(n={}),(r=e.call(this)||this).nn={},r.tn=0,r.rn=new Fc,r.en=new Fc,r.on=new Fc,r.un=0,r.an=new Set,r.cn=function(){var e=r.fn,t=e.installing;r.tn>0||!jc(t.scriptURL,r.sn.toString())||performance.now()>r.un+6e4?(r.vn=t,e.removeEventListener(`updatefound`,r.cn)):(r.hn=t,r.an.add(t),r.rn.resolve(t)),++r.tn,t.addEventListener(`statechange`,r.ln)},r.ln=function(e){var t=r.fn,n=e.target,i=n.state,a=n===r.vn,o={sw:n,isExternal:a,originalEvent:e};!a&&r.mn&&(o.isUpdate=!0),r.dispatchEvent(new Ic(i,o)),i===`installed`?r.wn=self.setTimeout((function(){i===`installed`&&t.waiting===n&&r.dispatchEvent(new Ic(`waiting`,o))}),200):i===`activating`&&(clearTimeout(r.wn),a||r.en.resolve(n))},r.yn=function(e){var t=r.hn,n=t!==navigator.serviceWorker.controller;r.dispatchEvent(new Ic(`controlling`,{isExternal:n,originalEvent:e,sw:t,isUpdate:r.mn})),n||r.on.resolve(t)},r.gn=(i=function(e){var t=e.data,n=e.ports,i=e.source;return Mc(r.getSW(),(function(){r.an.has(i)&&r.dispatchEvent(new Ic(`message`,{data:t,originalEvent:e,ports:n,sw:i}))}))},function(){var e=[...arguments];try{return Promise.resolve(i.apply(this,e))}catch(e){return Promise.reject(e)}}),r.sn=t,r.nn=n,navigator.serviceWorker.addEventListener(`message`,r.gn),r}var n,r=e;(n=t).prototype=Object.create(r.prototype),n.prototype.constructor=n,kc(n,r);var i=t.prototype;return i.register=function(e){var t=(e===void 0?{}:e).immediate,n=t!==void 0&&t;try{var r=this;return Mc(function(e,t){var n=e();return n&&n.then?n.then(t):t(n)}((function(){if(!n&&document.readyState!==`complete`)return Pc(new Promise((function(e){return window.addEventListener(`load`,e)})))}),(function(){return r.mn=!!navigator.serviceWorker.controller,r.dn=r.pn(),Mc(r.bn(),(function(e){r.fn=e,r.dn&&(r.hn=r.dn,r.en.resolve(r.dn),r.on.resolve(r.dn),r.dn.addEventListener(`statechange`,r.ln,{once:!0}));var t=r.fn.waiting;return t&&jc(t.scriptURL,r.sn.toString())&&(r.hn=t,Promise.resolve().then((function(){r.dispatchEvent(new Ic(`waiting`,{sw:t,wasWaitingBeforeRegister:!0}))})).then((function(){}))),r.hn&&(r.rn.resolve(r.hn),r.an.add(r.hn)),r.fn.addEventListener(`updatefound`,r.cn),navigator.serviceWorker.addEventListener(`controllerchange`,r.yn),r.fn}))})))}catch(e){return Promise.reject(e)}},i.update=function(){try{return this.fn?Mc(Pc(this.fn.update())):Mc()}catch(e){return Promise.reject(e)}},i.getSW=function(){return this.hn===void 0?this.rn.promise:Promise.resolve(this.hn)},i.messageSW=function(e){try{return Mc(this.getSW(),(function(t){return Tc(t,e)}))}catch(e){return Promise.reject(e)}},i.messageSkipWaiting=function(){this.fn&&this.fn.waiting&&Tc(this.fn.waiting,Lc)},i.pn=function(){var e=navigator.serviceWorker.controller;return e&&jc(e.scriptURL,this.sn.toString())?e:void 0},i.bn=function(){try{var e=this;return Mc(function(e,t){try{var n=e()}catch(e){return t(e)}return n&&n.then?n.then(void 0,t):n}((function(){return Mc(navigator.serviceWorker.register(e.sn,e.nn),(function(t){return e.un=performance.now(),t}))}),(function(e){throw e})))}catch(e){return Promise.reject(e)}},Dc(t,[{key:`active`,get:function(){return this.en.promise}},{key:`controlling`,get:function(){return this.on.promise}}])}(function(){function e(){this.Pn=new Map}var t=e.prototype;return t.addEventListener=function(e,t){this.jn(e).add(t)},t.removeEventListener=function(e,t){this.jn(e).delete(t)},t.dispatchEvent=function(e){e.target=this;for(var t,n=Oc(this.jn(e.type));!(t=n()).done;)(0,t.value)(e)},t.jn=function(e){return this.Pn.has(e)||this.Pn.set(e,new Set),this.Pn.get(e)},e}())})),Bc=`true`,Vc=`false`,Hc=Bc===`true`,Uc=Vc===`true`;function Wc(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,Hc||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await Cc(async()=>{let{Workbox:e}=await Promise.resolve().then(()=>(zc(),wc));return{Workbox:e}},void 0,import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Uc){if(Hc)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function Gc(){return Wc({onNeedRefresh(){console.log(`Доступно обновление приложения`)},onOfflineReady(){console.log(`Приложение готово к работе офлайн`)},onRegisterError(e){console.error(`Ошибка при регистрации Service Worker:`,e)}})}var Kc=e=>e.startsWith(`/`);function qc(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function Jc(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&qc(e.default)}var Z=Object.assign;function Yc(e,t){let n={};for(let r in t){let i=t[r];n[r]=Zc(i)?i.map(e):e(i)}return n}var Xc=()=>{},Zc=Array.isArray;function Qc(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var $c=Symbol(``);function el(e,t){return Z(Error(),{type:e,[$c]:!0},t)}function tl(e,t){return e instanceof Error&&$c in e&&(t==null||!!(e.type&t))}var nl=Symbol(``),rl=Symbol(``),il=Symbol(``),al=Symbol(``),ol=Symbol(``),sl=Symbol(``);X();var cl=typeof document<`u`,ll=/#/g,ul=/&/g,dl=/\//g,fl=/=/g,pl=/\?/g,ml=/\+/g,hl=/'/g,gl=/%5B/g,_l=/%5D/g,vl=/%5E/g,yl=/%60/g,bl=/%7B/g,xl=/%7C/g,Sl=/%7D/g,Cl=/%20/g;function wl(e){return e==null?``:encodeURI(``+e).replace(xl,`|`).replace(gl,`[`).replace(_l,`]`)}function Tl(e){return wl(e).replace(bl,`{`).replace(Sl,`}`).replace(vl,`^`)}function El(e){return wl(e).replace(ml,`%2B`).replace(Cl,`+`).replace(ll,`%23`).replace(ul,`%26`).replace(hl,`%27`).replace(yl,"`").replace(bl,`{`).replace(Sl,`}`).replace(vl,`^`)}function Dl(e){return El(e).replace(fl,`%3D`)}function Ol(e){return wl(e).replace(ll,`%23`).replace(pl,`%3F`)}function kl(e){return Ol(e).replace(dl,`%2F`)}function Al(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var jl=/\/$/,Ml=e=>e.replace(jl,``);function Nl(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r??=t.slice(0,s),o=t.slice(s,t.length)),r=Vl(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:Al(o)}}function Pl(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function Fl(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function Il(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&Ll(t.matched[r],n.matched[i])&&Rl(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Ll(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function Rl(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!zl(e[n],t[n]))return!1;return!0}function zl(e,t){return Zc(e)?Bl(e,t):Zc(t)?Bl(t,e):(e&&e.valueOf())===(t&&t.valueOf())}function Bl(e,t){return Zc(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function Vl(e,t){if(Kc(e))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`){if(s===`..`)a>1&&a--;else break}return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var Hl={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0};function Ul(e){let t={};for(let n in Hl)Object.defineProperty(t,n,{get:()=>e.value[n],enumerable:!0});return dt(t)}function Wl(e){return typeof e==`string`||e&&typeof e==`object`}function Gl(e){return typeof e==`string`||typeof e==`symbol`}function Kl(e){let t=Un(il),n=Un(al),r=Y(()=>{let n=R(e.to);return t.resolve(n)}),i=Y(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(Ll.bind(null,i));if(o>-1)return o;let s=Ql(e[t-2]);return t>1&&Ql(i)===s&&a[a.length-1].path!==s?a.findIndex(Ll.bind(null,e[t-2])):o}),a=Y(()=>i.value>-1&&Zl(n.params,r.value.params)),o=Y(()=>i.value>-1&&i.value===n.matched.length-1&&Rl(n.params,r.value.params));function s(n={}){if(Xl(n)){n.preventDefault?.();let r=t[R(e.replace)?`replace`:`push`](R(e.to)).catch(Xc);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>r),r}return Promise.resolve()}return{route:r,href:Y(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function ql(e){return e.length===1?e[0]:e}var Jl=V({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Kl,setup(e,{slots:t}){let n=ut(Kl(e)),{options:r}=Un(il),i=Y(()=>({[$l(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[$l(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&ql(t.default(n));return e.custom?r:Bi(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}}),Yl=/\b_blank\b/i;function Xl(e,t=e.currentTarget){return!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.defaultPrevented||e.button||Yl.test(t?.getAttribute?.(`target`)||``))}function Zl(e,t){for(let n in t){let r=t[n],i=e[n];if(Zc(r)){if(!Zc(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}else if(r!==i)return!1}return!0}function Ql(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var $l=(e,t,n)=>e??t??n;X();function eu(e){if(!e){if(cl){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^/]+/,``)}else e=`/`}return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),Ml(e)}var tu=/^[^#]+#/;function nu(e,t){return e.replace(tu,`#`)+t}function ru(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}function iu(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=ru(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}var au=`vue-router:scroll`;function ou(){try{return Z({},JSON.parse(sessionStorage[au]))}catch{return{}}}var su=ou();function cu(){try{sessionStorage[au]=JSON.stringify(su)}catch{}}function lu(e,t){return(history.state?history.state.position-t:-1)+e}function uu(e,t=0){history.scrollRestoration===`manual`&&(su[lu(e,t)]={left:window.scrollX,top:window.scrollY},cu())}function du(e){let t=lu(e,0),n=su[t];return delete su[t],cu(),n}function fu(e,t=!1){for(let n in su){let r=parseInt(n,10);(r===e||!t&&r>e)&&delete su[n]}cu()}function pu(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(ml,` `),i=r.indexOf(`=`),a=Al(i<0?r:r.slice(0,i)),o=i<0?null:Al(r.slice(i+1));if(a in t){let e=t[a];Zc(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function mu(e){let t=``;for(let n in e){let r=e[n];n=Dl(n),r==null?r!==void 0&&(t+=(t.length?`&`:``)+n):(Zc(r)?r.map(e=>e&&El(e)):[r&&El(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function hu(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=Zc(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}function gu(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function _u(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(el(4,{from:n,to:t})):e instanceof Error?c(e):Wl(e)?c(el(2,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r?r.instances[i]:void 0,t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function vu(e,t){return e.__vapor?void 0:(e.__vccOpts||e)[t]}function yu(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t===`beforeRouteEnter`||o.instances[e]){if(qc(s)){let c=vu(s,t);c&&a.push(_u(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=Jc(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=vu(s,t);return c&&_u(c,n,r,o,e,i)()}))}}}return a}function bu(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>Ll(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>Ll(e,s))||i.push(s))}return[n,r,i]}X();var xu={name:{type:String,default:`default`},route:Object};function Su(e){let t=Un(ol),n=Y(()=>e.route||t.value),r=Un(rl,0),i=Y(()=>{let e=R(r),{matched:t}=n.value,i;for(;(i=t[e])&&!i.components;)e++;return e}),a=Y(()=>n.value.matched[i.value]);Hn(rl,Y(()=>i.value+1)),Hn(nl,a),Hn(ol,n),Hn(al,Ul(n));let o=new Set;Hn(sl,o);let s=yt(),c=Hl;return qn(()=>[s.value,a.value,e.name],([e,t,n],[r,i,a])=>{t&&i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards)),!e||!t||i&&Ll(t,i)&&r||(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),[n,a,s,e=>{if(c!==e&&n.value===e){let t=c;c=e;for(let n of o)n(e,t)}}]}var Cu=V({name:`RouterView`,inheritAttrs:!1,props:xu,compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let[r,i,a,o,s]=Su(e),{app:c}=ao().appContext;return()=>{let s=r.value,l=e.name,u=i.value,d=u&&u.components[l];if(!d)return wu(n.default,{Component:d,route:s});let f=e=>{u.instances[l]=a.value,kn(()=>{for(;!e.el&&e.component;)e=e.component.subTree;e.el?.getRootNode()===c._container.getRootNode()&&o(s)})},p=u.props[l],m=Bi(d,Z({},p?p===!0?s.params:typeof p==`function`?p(s):p:null,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(u.instances[l]=null)},onVnodeMounted:f,onVnodeUpdated:f,ref:a}));return wu(n.default,{Component:m,route:s})||m}}});function wu(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var Tu=Cu;X();function Eu(){return Un(il)}function Du(e){return Un(al)}X();function Ou(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),Fl(n,``)}return Fl(n,e)+r+i}function ku(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=Ou(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:`pop`,direction:u?u>0?`forward`:`back`:``})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){uu(n.value)}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),{pauseListeners:c,listen:l,destroy:d}}function Au(e,t,n,r=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length}}function ju(e){let{history:t,location:n}=window,r={value:Ou(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:`/.`+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){let o=Z({},t.state,Au(i.value.back,e,i.value.forward,!0),n,{position:i.value.position});a(e,o,!0),fu(o.position,!0),r.value=e}function s(e,n){let o=Z({},i.value,t.state,{forward:e});a(o.current,o,!0),fu(o.position),uu(o.current),a(e,Z({},Au(r.value,e,null),{position:o.position+1},n),!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function Mu(e){e=eu(e);let t=ju(e),n=ku(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=Z({location:``,base:e,go:r,createHref:nu.bind(null,e)},t,n);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>t.state.value}),i}function Nu(e){return e=location.host?e||location.pathname+location.search:``,e.includes(`#`)||(e+=`#`),Mu(e)}var Pu={type:0,value:``},Fu=/[a-zA-Z0-9_]/;function Iu(e){if(!e)return[[]];if(e===`/`)return[[Pu]];if(!Kc(e))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=0,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){if(!l)return;let r=a[a.length-1];if(r?.type===1&&r.repeatable)throw SyntaxError(`Invalid path "${e}"`);if(n===0)a.push({type:0,value:l});else if(n===1||n===2||n===3){if(a.length&&(c===`*`||c===`+`))throw SyntaxError(`Invalid path "${e}"`);a.push({type:1,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})}else t(`Invalid state to consume buffer`);l=``}function f(){l+=c}for(;s<e.length;)switch(c=e[s++],n){case 0:c===`\\`?(r=n,n=4):c===`/`?(l&&d(),o()):c===`:`?(d(),n=1):f();break;case 4:f(),n=r;break;case 1:c===`(`?n=2:Fu.test(c)?f():(d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case 2:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`)}return n===2&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var Lu=`[^/]+?`,Ru={sensitive:!1,strict:!1,start:!0,end:!0},zu=/[.+*?^${}()[\]/\\|]/g;function Bu(e,t){let n=Z({},Ru,t),r=[],i=n.start?`^`:``,a=[],o=e.some(e=>e.some(e=>e.type===1&&/\\[1-9k]/.test(e.regexp||``)));for(let t of e){let e=t.length?[]:[90];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let s=t[r],c=40+(n.sensitive?.25:0);if(s.type===0)r||(i+=`/`),i+=s.value.replace(zu,`\\$&`),c+=40;else if(s.type===1){let{value:e,repeatable:n,optional:l,regexp:u}=s;a.push({name:e,repeatable:n,optional:l});let d=u||Lu;if(d!==Lu){c+=10;try{RegExp(`(${d})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${d}): `+t.message)}}let f=n&&d!==`.+`&&d!==`.*`?`((?:${d})(?:/(?:${d}))*)`:`(${d})`,p=t[r+1],m=t[r+2];o||u||n||!m||m.type!==1||m.regexp||p.type!==0||(f=`([^/](?:(?!${p.value.replace(zu,`\\$&`)})[^/])*)`),r||(f=l&&t.length<2?`(?:/${f})`:`/`+f),l&&(f+=`?`),i+=f,c+=20,l&&(c+=-8),n&&(c+=-20),d===`.*`&&(c+=-50)}e.push(c)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=.7000000000000001}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let s=new RegExp(i,n.sensitive?``:`i`);function c(e){let t=e.match(s),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function l(t){let n=``,r=!1;for(let i of e){r&&n.endsWith(`/`)||(n+=`/`),r=!1;for(let e of i)if(e.type===0)n+=e.value;else if(e.type===1){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(Zc(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=Zc(c)?c.join(`/`):c;if(!l){if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`)}n+=l}}return n||`/`}return{re:s,score:r,keys:a,parse:c,stringify:l}}function Vu(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function Hu(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=Vu(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(Uu(r))return 1;if(Uu(i))return-1}return i.length-r.length}function Uu(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var Wu={strict:!1,end:!0,sensitive:!1};function Gu(e,t,n){let r=Z(Bu(Iu(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function Ku(e,t){let n=[],r=new Map;t=Qc(Wu,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=Ju(e);s.aliasOf=r&&r.record;let l=Qc(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(Ju(Z({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&!Kc(u)){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=Gu(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!Xu(d)&&o(e.name)),td(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:Xc}function o(e){if(Gl(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name)),e.children.forEach(o),e.alias.forEach(o)}}function s(){return n}function c(e){let t=$u(e,n);n.splice(t,0,e),e.record.name&&!Xu(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw el(1,{location:e});s=i.record.name;let n=qu(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name));a=Z({},n,e.params&&qu(e.params,i.keys.map(e=>e.name))),Qu(i,a,n),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name,i.keys.forEach(e=>{e.optional&&!a[e.name]&&delete a[e.name]}));else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw el(1,{location:e,currentLocation:t});s=i.record.name,a=Z({},t.params,e.params),Qu(i,a,t.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:Zu(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function qu(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function Ju(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Yu(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function Yu(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function Xu(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Zu(e){return e.reduce((e,t)=>Z(e,t.meta),{})}function Qu(e,t,n){for(let r in t)if(t[r]==null){let i=e.keys.find(e=>e.name===r);i&&!i.optional&&r in n?t[r]=n[r]:delete t[r]}}function $u(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;Hu(e,t[i])<0?r=i:n=i+1}let i=ed(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function ed(e){let t=e;for(;t=t.parent;)if(td(t)&&Hu(e,t)===0)return t}function td({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function nd(e){let t=e.matcher||Ku(e.routes,e),n=e.parseQuery||pu,r=e.stringifyQuery||mu,i=e.history,a=gu(),o=gu(),s=gu(),c=yt(Hl),l=yt(0),u=Hl;cl&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let d=Yc.bind(null,e=>``+e),f=Yc.bind(null,e=>e==null?e:kl(e)),p=Yc.bind(null,Al);function m(e,n){let r,i;Gl(e)?(r=t.getRecordMatcher(e),i=n):i=e;let a=t.addRoute(i,r);return l.value++,()=>{a(),l.value++}}function h(e){let n=t.getRecordMatcher(e);n&&(t.removeRoute(n),l.value++)}function g(){t.clearRoutes(),l.value++}function v(){return t.getRoutes().map(e=>e.record)}function y(e){return!!t.getRecordMatcher(e)}function b(e,a){if(l.value,typeof e==`string`){a||=e.startsWith(`/`)?Hl:c.value;let r=Nl(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return Z(r,o,{params:p(o.params),redirectedFrom:void 0,href:s})}a=Z({},a||(e.path!=null&&e.path.startsWith(`/`)&&!(`name`in e&&e.name)?Hl:c.value));let o;e.path==null?(o=Z({},e,{params:f(e.params)}),a.params=f(a.params)):o=Z({},e,{path:Nl(n,e.path,a.path).path});let s=t.resolve(o,a),u=e.hash||``;s.params=d(p(s.params));let m=Pl(r,Z({},e,{hash:Tl(u),path:s.path})),h=i.createHref(m);return Z({fullPath:m,hash:u,query:r===mu?hu(e.query):e.query||{}},s,{redirectedFrom:void 0,href:h})}function x(e){return typeof e==`string`?Nl(n,e,c.value.path):Z({},e)}function S(e,t){if(u!==e)return el(8,{from:t,to:e})}function ee(e){return T(e)}function C(e){return ee(Z(x(e),{replace:!0}))}function w(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=x(i):{path:i},i.params={}),Z({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function T(e,t){let n=u=b(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,l=w(n,i);if(l)return T(Z(x(l),{state:typeof l==`object`?Z({},a,l.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&Il(r,i,n)&&(f=el(16,{to:d,from:i}),le(i,i)),(f?Promise.resolve(f):E(d,i)).catch(e=>tl(e)?tl(e,2)?e:ce(e):oe(e,d,i)).then(e=>{if(e){if(tl(e,2))return T(Z({replace:s},x(e.to),{state:typeof e.to==`object`?Z({},a,e.to.state):a,force:o}),t||d)}else e=O(d,i,!0,s,a);return D(d,i,e),e})}function te(e,t){let n=S(e,t);return n?Promise.reject(n):Promise.resolve()}function ne(e){let t=j.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function E(e,t){let n,[r,i,s]=bu(e,t);n=yu(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(_u(r,e,t))});let c=te.bind(null,e,t);return n.push(c),M(n).then(()=>{n=[];for(let r of a.list())n.push(_u(r,e,t));return n.push(c),M(n)}).then(()=>{n=yu(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(_u(r,e,t))});return n.push(c),M(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter){if(Zc(r.beforeEnter))for(let i of r.beforeEnter)n.push(_u(i,e,t));else n.push(_u(r.beforeEnter,e,t))}return n.push(c),M(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=yu(s,`beforeRouteEnter`,e,t,ne),n.push(c),M(n))).then(()=>{n=[];for(let r of o.list())n.push(_u(r,e,t));return n.push(c),M(n)}).catch(e=>tl(e,8)?e:Promise.reject(e))}function D(e,t,n){s.list().forEach(r=>ne(()=>r(e,t,n)))}function O(e,t,n,r,a){let o=S(e,t);if(o)return o;let s=t===Hl,l=cl&&(s||!n)&&du(e.fullPath);n&&(r||s?i.replace(e.fullPath,a):i.push(e.fullPath,a)),c.value=e,le(e,t,l),ce()}let k;function re(){k||=i.listen((e,t,n)=>{if(!fe.listening)return;let r=b(e),a=w(r,fe.currentRoute.value);if(a){T(Z(a,{replace:!0,force:!0}),r).catch(Xc);return}u=r;let o=c.value;cl&&n.delta&&uu(o.fullPath,n.delta),E(r,o).catch(e=>tl(e,12)?e:tl(e,2)?(T(Z(x(e.to),{force:!0}),r).then(e=>{tl(e,20)&&!n.delta&&n.type===`pop`&&i.go(-1,!1)}).catch(Xc),Promise.reject()):(n.delta&&i.go(-n.delta,!1),oe(e,r,o))).then(e=>{e||=O(r,o,!1),e&&(n.delta&&!tl(e,8)?i.go(-n.delta,!1):n.type===`pop`&&tl(e,20)&&i.go(-1,!1)),D(r,o,e)}).catch(Xc)})}let ie=gu(),ae=gu(),A;function oe(e,t,n){ce(e);let r=ae.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function se(){return A&&c.value!==Hl?Promise.resolve():new Promise((e,t)=>{ie.add([e,t])})}function ce(e){return A||(A=!e,re(),ie.list().forEach(([t,n])=>e?n(e):t()),ie.reset()),e}function le(t,n,r){let{scrollBehavior:i}=e;return!cl||!i?Promise.resolve():kn().then(()=>i(t,n,r||null)).then(e=>t===c.value&&e&&iu(e)).catch(e=>t===c.value&&oe(e,t,n))}let ue=e=>i.go(e),de,j=new Set,fe={currentRoute:c,listening:!0,addRoute:m,removeRoute:h,clearRoutes:g,hasRoute:y,getRoutes:v,resolve:b,options:e,push:ee,replace:C,go:ue,back:()=>ue(-1),forward:()=>ue(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:ae.add,isReady:se,install(e){e.vapor||(e.component(`RouterLink`,Jl),e.component(`RouterView`,Tu)),e.config.globalProperties.$router=fe,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>R(c)}),cl&&!de&&c.value===Hl&&(de=!0,ee(i.location).catch(e=>{})),e.provide(il,fe),e.provide(al,Ul(c)),e.provide(ol,c);let t=e.unmount;j.add(e),e.unmount=function(){j.delete(e),j.size<1&&(u=Hl,k&&k(),k=null,c.value=Hl,de=!1,A=!1),t()}}};function M(e){return e.reduce((e,t)=>e.then(()=>ne(t)),Promise.resolve())}return fe}var Q,$=t((()=>{Q=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n}}));X(),$();var rd={},id={width:`20`,height:`20`,viewBox:`0 0 20 20`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`};function ad(e,t){return H(),U(`svg`,id,[...t[0]||=[W(`g`,{transform:`translate(3, 5.9)`},[W(`path`,{d:`M0.882501 0L8.95377 0C9.44123 0 9.83138 0.399878 9.82534 0.893301L9.82534 0.893301C9.8193 1.38673 9.41936 1.7866 8.9319 1.7866L0.860636 1.7866C0.373177 1.7866 -0.0169718 1.38672 -0.0109329 0.893301L-0.0109329 0.893301C-0.00489402 0.399878 0.395043 0 0.882501 0L0.882501 0Z`,fill:`currentColor`,transform:`matrix(0.707 0.699 -0.716 0.707 1.271 0)`}),W(`path`,{d:`M0.882502 0L8.7105 0C9.19796 0 9.5979 0.399877 9.60393 0.893301L9.60393 0.893301C9.60997 1.38673 9.21982 1.7866 8.73237 1.7866L0.904367 1.7866C0.416909 1.7866 0.0169721 1.38672 0.0109329 0.893301L0.0109329 0.893301C0.00489426 0.399878 0.395043 0 0.882502 0L0.882502 0Z`,fill:`currentColor`,transform:`matrix(0.707 -0.699 0.716 0.707 5.91 6.929)`})],-1)]])}var od=Q(rd,[[`render`,ad]]);X();var sd={key:0,class:`title`},cd={key:1,class:`value`},ld={key:0,class:`items`},ud=[`onClick`],dd=V({__name:`Select`,props:wr({label:{},focused:{type:Boolean},actived:{type:Boolean},values:{}},{modelValue:{default:`-`},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=e,n=Br(e,`modelValue`);n.value=n.value===`-`&&t.label?``:n.value;let r=L(!1);function i(e){n.value=e,a()}function a(){r.value=!1}let s={mounted(e,t){e.clickOutsideEvent=n=>{e===n.target||e.contains(n.target)||t.value(n)},document.addEventListener(`click`,e.clickOutsideEvent)},unmounted(e){document.removeEventListener(`click`,e.clickOutsideEvent)}};return(t,c)=>Bn((H(),U(`div`,{class:o([`input-select`,{label:e.label,actived:!!n.value||e.actived,focused:e.focused}])},[W(`button`,{class:`button`,onClick:c[0]||=e=>r.value=!r.value},[e.label?(H(),U(`span`,sd,De(e.label),1)):Ci(``,!0),n.value?(H(),U(`span`,cd,De(n.value.replace(`${e.label}`,``)),1)):Ci(``,!0),J(od,{class:o([`arrow`,{actived:r.value}])},null,8,[`class`])]),r.value?(H(),U(`div`,ld,[(H(!0),U(K,null,br(e.values,t=>(H(),U(`button`,{key:t,onClick:e=>i(t)},De(t.replace(`${e.label}`,``)),9,ud))),128))])):Ci(``,!0)],2)),[[s,a]])}});$();var fd=Q(dd,[[`__scopeId`,`data-v-e02a17f1`]]);X();var pd=V({__name:`Letter`,props:{letter:{}},setup(e){let t=e,n=Y(()=>t.letter?.includes(`<`)?`small`:void 0),r=Y(()=>t.letter?t.letter.replace(/[<>]/g,``):``);return(e,t)=>(H(),U(`div`,{class:o([`language-letter`,n.value])},De(r.value),3))}});$();var md=Q(pd,[[`__scopeId`,`data-v-34b1312f`]]),hd=(e,t)=>t.some(t=>e instanceof t),gd,_d;function vd(){return gd||=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction]}function yd(){return _d||=[`advance`,`continue`,`continuePrimaryKey`].map(e=>IDBCursor.prototype[e])}var bd=new WeakMap,xd=new WeakMap,Sd=new WeakMap;function Cd(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(kd(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return Sd.set(t,e),t}function wd(e){if(bd.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});bd.set(e,t)}var Td={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return bd.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return kd(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function Ed(e){Td=e(Td)}function Dd(e){return yd().includes(e)?function(...t){return e.apply(Ad(this),t),kd(this.request)}:function(...t){return kd(e.apply(Ad(this),t))}}function Od(e){return typeof e==`function`?Dd(e):(e instanceof IDBTransaction&&wd(e),hd(e,vd())?new Proxy(e,Td):e)}function kd(e){if(e instanceof IDBRequest)return Cd(e);if(xd.has(e))return xd.get(e);let t=Od(e);return Object.is(t,e)||(xd.set(e,t),Sd.set(t,e)),t}var Ad=e=>Sd.get(e);function jd(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=kd(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(kd(o.result),e.oldVersion,e.newVersion,kd(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var Md=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],Nd=[`put`,`add`,`delete`,`clear`],Pd={};function Fd(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(Pd[t])return Pd[t];let n=t.replace(/FromIndex$/,``),r=t!==n,i=Nd.includes(n);return!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Md.includes(n))?void 0:Pd[t]=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]}}Ed(e=>({...e,get:(t,n,r)=>Fd(t,n)||e.get(t,n,r),has:(t,n)=>!!Fd(t,n)||e.has(t,n)}));var Id=[`advance`,`continue`,`continuePrimaryKey`],Ld={},Rd=new WeakMap,zd=new WeakMap,Bd={get(e,t){if(!Id.includes(t))return e[t];let n=Ld[t];return n||=Ld[t]=function(...e){Rd.set(this,zd.get(this)[t](...e))}}};async function*Vd(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,Bd);for(zd.set(n,t),Sd.set(n,Ad(t));t;)yield n,t=await(Rd.get(n)||t.continue()),Rd.delete(n)}function Hd(e,t){return t===Symbol.asyncIterator&&hd(e,[IDBIndex,IDBObjectStore,IDBCursor])||t===`iterate`&&hd(e,[IDBIndex,IDBObjectStore])}Ed(e=>({...e,get(t,n,r){return Hd(t,n)?Vd:e.get(t,n,r)},has(t,n){return Hd(t,n)||e.has(t,n)}}));var Ud=`astra-db`,Wd=1,Gd=async(e,t)=>jd(Ud,Wd,{upgrade(n){n.objectStoreNames.contains(e)||n.createObjectStore(e,t)}}),Kd=`language`,qd={keyPath:[`letter`,`lang`]};async function Jd(e){await(await Gd(Kd,qd)).put(Kd,e)}async function Yd(e,t){return await(await Gd(Kd,qd)).get(Kd,[e,t])}var Xd=[{name:`Страдылим`,order:{П:[{category:`Страдастея`}],Б:[{category:`Страдастея`}],С:[{category:`Страдастея`}],М:[{category:`Страдастея`}],Т:[{category:`Страдастея`}],Ц:[{category:`Страдастея`}],Ф:[{category:`Страдастея`}],Р:[{category:`Страдастея`}],Г:[{category:`Страдастея`}],Ч:[{category:`Страдастея`}],З:[{category:`Страдастея`}],В:[{category:`Страдастея`}],Д:[{category:`Страдастея`}],Н:[{category:`Страдастея`}],О:[{category:`Страдастея`}],К:[{category:`Страдастея`}],Л:[{category:`Страдастея`}],Ж:[{category:`Страдастея`}],Х:[{category:`Страдастея`}],Ш:[{category:`Страдастея`}],Щ:[{category:`Страдастея`}],Й:[{category:`Страдастея`}],Е:[{category:`Страдастея`}],И:[{category:`Страдастея`}],Э:[{category:`Страдастея`}],Ы:[{category:`Страдастея`}],А:[{category:`Страдастея`}],У:[{category:`Страдастея`}],Я:[{category:`Страдастея`}],Ю:[{category:`Страдастея`}],Ё:[{category:`Страдастея`}],Ь:[{category:`Страдастея`}],Ъ:[{category:`Страдастея`}],"<Открытие>":[{category:`Страдастея`}],"<Закрытие>":[{category:`Страдастея`}],"<Отделение слов>":[{category:`Страдастея`}],"<Отделение предложений>":[{category:`Страдастея`}],"<Большая буква в начале>":[{category:`Страдастея`}],"<Большая буква внутри>":[{category:`Страдастея`}],"<Перенос строк>":[{category:`Страдастея`}],"<Знак препинания>":[{category:`Страдастея`}],"<Стирание ошибок>":[{category:`Страдастея`}],"<Цифра>":[{category:`Страдастея`}]}},{name:`Зитудор`,order:{"<Открытие>":[{category:`Зитуорд`}],Ь:[{category:`Зитуорд`}],Г:[{category:`Зитуорд`}],У:[{category:`Зитуорд`}],С:[{category:`Зитуорд`}],Ж:[{category:`Зитуорд`}],Р:[{category:`Зитуорд`}],Ъ:[{category:`Зитуорд`}],Щ:[{category:`Зитуорд`}],Ф:[{category:`Зитуорд`}],Ч:[{category:`Зитуорд`}],Я:[{category:`Зитуорд`}],Н:[{category:`Зитуорд`}],Ю:[{category:`Зитуорд`}],Ы:[{category:`Зитуорд`}],Д:[{category:`Зитуорд`}],Ё:[{category:`Зитуорд`}],Х:[{category:`Зитуорд`}],И:[{category:`Зитуорд`}],Э:[{category:`Зитуорд`}],Б:[{category:`Зитуорд`}],Й:[{category:`Зитуорд`}],М:[{category:`Зитуорд`}],Е:[{category:`Зитуорд`}],Л:[{category:`Зитуорд`}],А:[{category:`Зитуорд`}],К:[{category:`Зитуорд`}],Т:[{category:`Зитуорд`}],В:[{category:`Зитуорд`}],П:[{category:`Зитуорд`}],З:[{category:`Зитуорд`}],О:[{category:`Зитуорд`}],Ш:[{category:`Зитуорд`}],Ц:[{category:`Зитуорд`}],"<Закрытие>":[{category:`Зитуорд`}],"<Отделение предложений>":[{category:`Зитуорд`}],"<Отделение слов>":[{category:`Зитуорд`}],"<Стирание ошибок>":[{category:`Зитуорд`}],"<Большая буква в начале>":[{category:`Зитуорд`}],"<Большая буква внутри>":[{category:`Зитуорд`}],"<Знак препинания>":[{category:`Зитуорд`}],"<Цифра>":[{category:`Зитуорд`}],"<Прерывание>":[{category:`Зитуорд`}],"<Возобновление>":[{category:`Зитуорд`}]}},{name:`Радастеид-200`,order:{Л:[{category:`Радастея`}],Б:[{category:`Радастея`}],В:[{category:`Радастея`}],Г:[{category:`Радастея`}],Д:[{category:`Радастея`}],О:[{category:`Радастея`}],М:[{category:`Радастея`}],Ё:[{category:`Радастея`}],С:[{category:`Радастея`}],Я:[{category:`Радастея`}],Ч:[{category:`Радастея`}],К:[{category:`Радастея`}],Е:[{category:`Радастея`}],Й:[{category:`Радастея`}],Н:[{category:`Радастея`}],З:[{category:`Радастея`}],Ф:[{category:`Радастея`}],Р:[{category:`Радастея`}],А:[{category:`Радастея`}],Т:[{category:`Радастея`}],П:[{category:`Радастея`}],Щ:[{category:`Радастея`}],И:[{category:`Радастея`}],Ц:[{category:`Радастея`}],Ж:[{category:`Радастея`}],Ш:[{category:`Радастея`}],У:[{category:`Радастея`}],Ъ:[{category:`Радастея`}],Ы:[{category:`Радастея`}],Ь:[{category:`Радастея`}],Э:[{category:`Радастея`}],Ю:[{category:`Радастея`}],Х:[{category:`Радастея`}],"<Открытие>":[{category:`Радастея`}],"<Закрытие>":[{category:`Радастея`}],"<Отделение слов>":[{category:`Радастея`}],"<Отделение предложений>":[{category:`Радастея`}],"<Большая буква в начале>":[{category:`Радастея`}],"<Большая буква внутри>":[{category:`Радастея`}],"<Стирание ошибок>":[{category:`Радастея`}],"<Возобновление>":[{category:`Радастея`}],"<Знак препинания>":[{category:`Радастея`}],"<Прерывание>":[{category:`Радастея`}],"<Цифра>":[{category:`Радастея`}]}},{name:`Рядёфйц`,order:{П:[],Б:[],С:[],М:[],Т:[],Ц:[],Ф:[],Р:[],Г:[],Ч:[],З:[],В:[],Д:[],Н:[],О:[],К:[],Л:[],Ж:[],Х:[],Ш:[],Щ:[],Й:[],Е:[],И:[],Э:[],Ы:[],А:[],У:[],Я:[],Ю:[],Ё:[],Ь:[],Ъ:[],"<Открытие>":[],"<Закрытие>":[],"<Отделение слов>":[],"<Отделение предложений>":[],"<Большая буква в начале>":[],"<Большая буква внутри>":[],"<Перенос строк>":[],"<Знак препинания>":[],"<Стирание ошибок>":[],"<Цифра>":[]}}],Zd=[{title:`Зитуорд 0 бесконечности ∞`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Сделано!
Ритмолог знаки жизни
     считал
Ритмик ноли псевдожизни
     вписал
Ритмотематик ритможизнь
     открыл`},{title:`Зитуорд 0 вечности 8`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Занято!
Перо      ключ      пира
Страдастеи полотно
Штрих код шифр
    Радастеей
    навсегда`},{title:`Зитуорд 0`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Включено!
От РА до Р0
Д в Т Т в Х
Скаляр
Ц в с с в з
   вектор
Y в y
    x в X`},{title:`Зитуорд 1`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Растворяйте!
Прошлое
    настоящее
       будущее
Календарь Зари
    половинчатость причины
     половинчатостью следствия
Единицей процесса растворяется`},{title:`Зитуорд 10`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Следуйте!
       Остов ноги
Опорой Лобр
  циклы задействовал
     умело смело
   По пупам Радастеи`},{title:`Зитуорд 100`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Стойте!
                Уникальность
           Розеточного узла
      Очищает оси
Приёмом псевдочаш
               в псевдожизнь через ОзариЛЕД`},{title:`Зитуорд 101`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Позвольте!
Успеху ритмолога
Режим программы озаринчаши
Выверенный до микрона`},{title:`Зитуорд 102`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Любите!
Псевдочаша ритмонапиток
Понятийным праздником
Представляет`},{title:`Зитуорд 103`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Считайте!
Матрман два в одном
Дотцрэл один в тройном
    припоминаю, узнавая,
Узнаю, запоминая
Выгодный ритморезультат`},{title:`Зитуорд 104`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Славьте!
Луч давших
    взметнулись края псевдочаши
Полною нотой`},{title:`Зитуорд 105`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Откройте!
Луч получивших
    взметнулось дно псевдочаши
Полною нотой`},{title:`Зитуорд 106`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Вместите!
Псевдочаша излучила
  ритмовремя
Пролонгируйте концы
       Иглы сомкнулись`},{title:`Зитуорд 107`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Звучите!
Извлечение полной ноты
     озаринчашу
          ритмом
              заполнила`},{title:`Зитуорд 108`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Заместите!
Очертание границ дозволенного
Определила псевдочаша
Своевременной ритмологичностью`},{title:`Зитуорд 109`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Считывайте!
Заполнены салоны псевдочаши
Знакорядами`},{title:`Зитуорд 11`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Совершенствуйте!
 Ритмом             распахнулась
   Ритмологией  сомкнулась
     Ритмикой развернулась
Ритмическим рисунком
              завершилась
  Сроки                     взятия`},{title:`Зитуорд 110`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Владейте!
Импульсом
       мозга
Полною нотой
      взметнулась струя
             озаринчаши`},{title:`Зитуорд 111`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Поблагодарите!
Итоговая нота
     озаринчашей
              реализует
                  ритмопостулат`},{title:`Зитуорд 112`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Шествуйте!
Псевдоконцы
       у псевдочаши
               выверили
             взаимопроникновение
 За завесу плотности`},{title:`Зитуорд 113`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Ощутите!
Мосты псевдочаши
Полною нотой
      взметнулась игла`},{title:`Зитуорд 114`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Успейте!
Завершить обнуление
Набор Полных нот
   к встрече в Итоговой ноте
       подготовил Ритмологическую нить`},{title:`Зитуорд 115`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Примите!
     Ритмомеры
Стрелочки Метода
Закончили знакомство
Вернулись в псевдочашу
Сделали выводы`},{title:`Зитуорд 116`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Чтите!
     Струйное соответствие
          рубежу восприятия
               в объятия озаринсферы
                    приглашена озаринчаша`},{title:`Зитуорд 12`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Ожидайте!
Лучами вертикальными
  свечения заветного
Опустился календарь Зари
Восход
   восхождения
     предначертанный
        явился озарением`},{title:`Зитуорд 125`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Соответствуйте!
Забор опытных образцов
     на реализацию
          ритмопроектов
Конкурс объявил
     параметрами`},{title:`Зитуорд 13`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Исполняйте!
Лепесток на столе
Знакоряды
Стог на столбе
  предупреждает –
     игла озаринчаши
В стоп согласован
         ритморубеж
Сто состоялось`},{title:`Зитуорд 14`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Поймите!
         Цикл – антицикл
Закрутилось         свершенье
   Покров              проливая
      ритмопробросом`},{title:`Зитуорд 15`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Исследуйте!
Матрица Счастья
Ленту жизни
     создала
Матрица Луча
Ленту ритможизни
     сберегла
Матрица Света
Ленту псевдожизни
     заместила
Проявляют дружно`},{title:`Зитуорд 16`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Знайте!
Лента Озаринжизни
  спускалась
           Лучеводом
Роблами`},{title:`Зитуорд 2`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Состоялось!
Сто распределяется
     милостью Ритмик
Силы дающих для возврата
     во время
Ритмы свободны`},{title:`Зитуорд 200 Q`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Пользуйтесь!
Кольцо свечения
Разомкнуто сном
Лучевые подсветки
Сконцентрированы`},{title:`Зитуорд 200 Θ`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Спешите!
В Кольце сияния
Знакоряд согласован
До подсказок
Дно освещено
Обратным лучом`},{title:`Зитуорд 200 Д`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Торжествуйте!
Стразит наклон
Выровнял
Ключевым соответствием
Радастеид – Хладавит`},{title:`Зитуорд 200 з`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Усвойте!
Ритмологический рисунок
проявил закрепление
лучом ослепительным
Внутри Страдастеи`},{title:`Зитуорд 200 и`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Обоснуйте!
Приём качества
     Ритмологических цепочек
          обеспечен
Права на Ритмологическую нить
Ритмическим рисунком`},{title:`Зитуорд 200 щ`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Замещайте!
Звенящий наклон
    ритмонапиток явил
счастьем Ритмологического рисунка`},{title:`Зитуорд 25`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Соедините!
Расстояние
пространство – время
     размер
знание – память
расчёт
энергия – информация`},{title:`Зитуорд 3`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Сбирайте!
Короны озариев
   световыми струнами
Возврат обратными лучами
Удя с планеты
Ира из разума`},{title:`Зитуорд 4`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Здравствуйте!
 А в Я
Сердцем срослись
  важностью дорог
Знака порог
  вошёл в ритмовод`},{title:`Зитуорд 5`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Радуйтесь!
Отображена
  развёрнутым
    световодом
Прорастает радость`},{title:`Зитуорд 6`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Сияйте!
Ритмологические нити
Импульс считывания
Знаковых событий
Распространил вокруг
     Ритмоопытом`},{title:`Зитуорд 7`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Вдохните!
Знанием трезубец распахнут
Любовью
  стрела проявилась
Сбором выросла
          поступь
Эффектом обозначился рост`},{title:`Зитуорд 8`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Опирайтесь!
Ритмический рисунок
     изменением
         Ритмонапитка
ткёт    пульс
Ответ   услышан
       пульт`},{title:`Зитуорд 9`,category:[`Зитуорд`,`Основная координата`,`Координата`],body:`Встречайте!
ИрЛЕм задаёт
     режим озарений
Хранилище ритмопроектов
На Радасте явил
    запас времени`},{title:`Радастея 0 N`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Интеграл учёбы взят
Ш интервал просчитал
Харизмой Озаригн
Звучат вертикали
Радастовых встреч
           Понято!`},{title:`Радастея 0`,category:[`Радастея`,`Основная координата`,`Координата`],body:`ЫЙИ вывели
Ритможизнь
Лучевой реальностью
Узаконили
Требования
К псевдожизни
           Смещено!`},{title:`Радастея 1`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Капля
    монисто
       калибровата
Заря календаря
     половинчатость матери
     половинчатостью отца
Единицей совместилась
Растворяйте!`},{title:`Радастея 10`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Остов
       Дверного звездолёта
уплощает ситуацию полёта
    С разворота
   По пупам событий
    Следуйте!`},{title:`Радастея 100`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Столикие
    столицей представляют
               устойчивость
                          столетий Лучёз
   в системе тающих огней
           Стойте!`},{title:`Радастея 101`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Полною нотой
      взметнулась игла
             концов псевдосферы.
Время учит
Слушайте!`},{title:`Радастея 102`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Озаринсфера напиток цикла
Понятийным праздником
Представляет
Любите!`},{title:`Радастея 103`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Мандалана два в одном
Мандаланатц один в тройном
Запоминаю, узнавая,
Узнаю, припоминая,
Выгодный ритморезультат
Считайте!`},{title:`Радастея 104`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Озаринсфера ключ
Хранит в веках
Сейф времени
     Вскройте!`},{title:`Радастея 105`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Игла озаринсферы
Ключ извлекла
Фундамент струны
Открыт
Стройтесь!`},{title:`Радастея 106`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Пролонгируйте концы
       Иглы сомкнулись
Псевдосфера излучила
  растворитель
          Вместите!`},{title:`Радастея 107`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Извлечение полной ноты
     озаринсферу
          мелодией
              наполнило
          Звучите!`},{title:`Радастея 108`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Очертание границ дозволенного
Определила псевдосфера
Своевременным исчезновением
Повторите!`},{title:`Радастея 109`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Пусто в салонах псевдосферы
События втекают мерно
Молчите!`},{title:`Радастея 11`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Чашей             распахнулась
     Конусом  сомкнулась
     Кристаллией развернулась
Кораллнеей       завершилась
  Сроки                     взятия
       Совершенствуйте!`},{title:`Радастея 110`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Полною нотой
       взметнулась игла.
Концы псевдосферы
Время открыли
Смотрите!`},{title:`Радастея 111`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Полною нотой
       взметнулась игла.
Концы псевдосферы
Время открыли
Смотрите!`},{title:`Радастея 112`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Полною нотой
     взметнулась игла озаринсферы
Время получивших
    Откройте!`},{title:`Радастея 113`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Полною нотой
     взметнулась игла псевдосферы
Время давших
    Славьте!`},{title:`Радастея 114`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Итоговая нота
     озаринсферой
              выправила
                  мелодию звучания
Оставленные связи
     Возблагодарите!`},{title:`Радастея 115`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Режим программы озаринсферы
Выверенный до микрона
Успеху исполнителя
Позвольте!`},{title:`Радастея 116`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Псевдосфера
       приподнимает
              завесу плотности
Прошествие
    Пролонгируйте!`},{title:`Радастея 12`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Лучами вертикальными
  сияния заветного
Опустился узел розеточный
Свет
   сбора
     предначертанной
событийной нити
        явился
Ритмологическую нить
  Ожидайте!`},{title:`Радастея 125`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Псевдоконцы
       у псевдосферы
               выверили
             взаимопроникновение
                    Хладавитом
       Проникните!`},{title:`Радастея 13`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Лепесток в сток
    на Востоке
Стоп на столе
  предупреждает –
     игла псевдосферы найдена
В Марстоп согласовано
  Исполняйте!`},{title:`Радастея 14`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Колесом карусели
Закрутилось         свершенье
   Покров              проливая
         именам Сокровенным
       Вращаясь в оценках
       миров и народов
       Закон Гармонии
              Поймите!`},{title:`Радастея 15`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Матрица истины
Матрицей жизни
Ритмомеры приняла
Совершенство счастья
    отточила
Направление ХЛиР –
Радастейный центр
     Исследуйте!`},{title:`Радастея 16`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Озаринлента
           из озаринсферы
  спускала
             озаринжизнь
На цикл
       и антицикл
            Знайте!`},{title:`Радастея 2`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Сто распределяется
 милостью ритмик
  силы дающих
    для возврата
Ритмы свободны
 Состоялось!`},{title:`Радастея 200 е`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Звенящий наклон
   ритмонапиток явил
Омывшись счастьем
    Поделитесь!`},{title:`Радастея 200 о`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Звенящий наклон
   ритмонапиток явил
Озария счастьем
    Помните!`},{title:`Радастея 200 с`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Звенящий    наклон
     струящийся
           Сокровенным
Страдастейные сборы
      Сохраните!`},{title:`Радастея 200 т`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Разнести         ритмонапиток
 по    ИрЛЕм – Озаригн
    лучистостью
             человека
             Оцените!`},{title:`Радастея 200 ш`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Звенящий наклон
   Мандаланатц
       явил
Омывшись счастьем
Ритмического рисунка
    Лучитесь!`},{title:`Радастея 200`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Ритмический рисунок
Раздвинул занавес
Хладастейным светом
По Страдастейно
Ликуйте!`},{title:`Радастея 25`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Чёткость чёткости
Точности точность
Прозрачною прозрачная
Струёю струя
Звёздную звёздная
Струною струна
Оформите!`},{title:`Радастея 3`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Лучи одной точки
   ослепительной короной
      проросли вниз
   цветовыми струнами
Возврат в точку
   три плюс один
Короны в конус
Пирамиды в башню
 Сбирайте!`},{title:`Радастея 4`,category:[`Радастея`,`Основная координата`,`Координата`],body:`А в Я
Сердцем срослись
  малостью дорог
Знака порог
  вошёл в сгустковод
Здравствуйте!`},{title:`Радастея 5`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Отображена
  развёрнутым
    волноводом
Прорастает радость
  Радуйтесь!`},{title:`Радастея 6`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Расчёсанным звуком
 скопления звёздного
Мигали
 огни
  маяков зовущих
  встречающих
      ждущих
Ритмостажем
Светите!
Ритмоопытом
Сияйте!`},{title:`Радастея 7`,category:[`Радастея`,`Основная координата`,`Координата`],body:`трезубец
Тюльпаном    распахнут
Гвоздикой
     стрела проявилась
Розой выросла
                поступь
           обозначился
Фиалкой                рост
     Вдохните!`},{title:`Радастея 8`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Перемещение
Изменение
    молекулярного облака
ткёт
    луч планеты
            вопросом
      созиждется
Эклиптика
Ответ
       ритма
          услышан
Опирайтесь!`},{title:`Радастея 9`,category:[`Радастея`,`Основная координата`,`Координата`],body:`Руки
  сочленённые чашей
   хранящие зёрна
    отображают
поэтапность набора
      ритмовремени
Вестники достойным
    Отдайте!`},{title:`Страдастея Абсолюта`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Граница размещена внутрь
Активности чаши часов
Под прицельным вниманием края
До выведения на псевдоленту
Передачей ОзариЛЕДу`},{title:`Страдастея Адреса`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Потребности ключей
       потребностями лучей
                     объясняются
Запросы лучей
     жар пристальным вниманием
К лучевым носителям
                   удовлетворяются
Взаимодействие
7Р0 ключевое взаимодействие`},{title:`Страдастея Астрологиста`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`От звезды до чёрной дыры
     реликтовое излучение
                              цели
С планетарной туманности
     на кольцевую
        корпускулярное свечение
Временные переборы
    Световые коридоры`},{title:`Страдастея Венца`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Часовые заводи
         стволовым орнаментом
          проросли
         по поверхности
                           энергополей
                     изъятие
Склонился мир в поклоне
                    перед Маряни`},{title:`Страдастея Вестника`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Мозг импульс мозг
Связная речь передачи
    звездолёт
Возместила ущерб упрощения
Бережной подачей ритмомер`},{title:`Страдастея Возврата`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`С календаря  Зари
    стартует Луч Удя
         силой ритмовихрей
Забирая избранных
     звук  счастья`},{title:`Страдастея Волновода`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Большие качели
         сигнал направляют
Антеннами малыми
                отклик сбирают чудеса.
Дешифровка схематического разума
             отдаёт на изучение
                    подсветку, подсказку.
Закон отображения. Знак.`},{title:`Страдастея Вопроса`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Праздник  радости
     светом лазера
Раздаёт струны нежные
     Прикосновения`},{title:`Страдастея Времени`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Движению – да!
Приглашаю
ЛЕДорэй
Ритмометодно разумное
Циферблатами Часов
Загущением
    разума
           в луч`},{title:`Страдастея Входа`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Знакоряды распахнулись услужливо
Вежливой формой приёма вовнутрь
                  полное
Алмаз чистой воды
      и урока жемчужина
Хладастеями выстроили в суть`},{title:`Страдастея Выхода`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`События затейливым узором
Организуют пространственные
                                переходы
Фамилия
Владеющим Мандаланатц
    Разрешение выхода`},{title:`Страдастея Галактики`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Двойные
    Галактические лучи
         мир обнажают до разума
     для действия прямых лучей Радастеи
Фокус концентрации
     ритмом дорожит
         ось вычленяя`},{title:`Страдастея Голограммы`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`На знак поставил
           потенциальный  друг.
Полдень
Струна излучала
             проекцию для ритморубежей
Друзья стремились к ритмологичности`},{title:`Страдастея Готовности`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Нижние состояния событий
        готовы отдать себя
                             на изменение
И возврат
        после земного прохождения
                   слова цикла испытаний
Внутри разума
             отнаблюдали цикл, антицикл
 Наслаждение стадией озарения
              получено`},{title:`Страдастея Действия`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Дотационный захват
         дан
Многомерный охват
     совершён
         запас
Бесконечной щедрости
Вечный двигатель действует
Плотный закрепил прочно
Разум расширил срочно`},{title:`Страдастея Дешифровки`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Ритм развернул в энергии
Ритм свернул в информации
                             юпитер
Ритмологическая расшифровка
Звёздному разуму
Зашифровать Даракод`},{title:`Страдастея Долга`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Маятник часов
                колеблет активы,
От Луча Земли до Луча человека
          хранит границу перехода.`},{title:`Страдастея Желаний`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Серебряные разводы
     сбирали почечную
         состоятельность пространства
Ясность
Золотые жилы
           вводили к Хозяйке
И перламутр сжимал человека
          до желания ритмомеры`},{title:`Страдастея Заботы`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Крылья Великой Матери
         укрыли каждым  пёрышком
                  собственника личного ЫЙИ
Сердце Великой Матери
          напитало каждой клеточкой
Разумные  создания
Раскрытого сознания ритмоопыта`},{title:`Страдастея Знакомства`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Потребности людей знакомством
     Диротсуая
          закрепляются
                     Люблинка
Лучей
                       координатная
Взаимодействие 7Р0
                              приближается ИрЛЕм
Желанием сотрудничества
                   и  адекватности поведения`},{title:`Страдастея Знакопрочтения`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Энергия,
     информация,
          дешифровка
Соединили
            цветовую,
                 смысловую
            оформленную память
                           успеха
Экспедиционный трезубец
Удерживал Ритм возврата
Скорость ритмопроброса
Прочностью фиксации`},{title:`Страдастея Знакоряда`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`В потоке ритмовремени,
        Хладастейных коридоров
                                   красота
Ритмологически читаю знаки
Вершу дотации
        для закрепления Маряни
                на струе.`},{title:`Страдастея Знания`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`В потоке времени,
        отражённом на спине,
                   сила
Чту с высоты
       открывшиеся  дали.
Прошу фонтан
       для высоты осмотра
               на струе.`},{title:`Страдастея Импульса`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Доверие Внимательных рядов
Ось  закрепляет
                   ритмикой
Внимание щели
Мозг импульс передал
    через временной интервал.`},{title:`Страдастея Интеллекта`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Сиреневая шкатулка,
               хранящая гроздья мелодий
                      проявленной Земли,
Отыграла последний аккорд
                                        в  музее
Интеллект звучит ритмологичностью`},{title:`Страдастея Интереса`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Ритмический рисунок и форма
Опорой в событийный мир
Подъём до Мира Радастеи
Оформил интересно
Световыми вибрациями`},{title:`Страдастея Информации`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Улыбкой мозга
Встречены опоры
    дверной
Узоры гениальных озарений
Перевязаны ритмостажем
В хранилищах вдохновения`},{title:`Страдастея Искусства`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Сгусток огня на полотне огненосном
            рдеет талантами обретение себя
Стремится пройти в светоносное
Искусство владения судьбоносным достиг
Фильтр Главной Стланицы`},{title:`Страдастея Источника`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Пред Основным Лучом
    все ритмомеры реальны
Втекает мудрость
Ритмоторжеством
Достойный
Развёртки ритмометода
Реальности основы
Лучевыми опорами`},{title:`Страдастея Календаря`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Время Зари Дотцрэл
Направило серым временем
    в Мандаланатц экипаж
Струны сердца и мозга
Измеряют времена календаря.`},{title:`Страдастея Контроля`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`На уникальных полотнах
Жизнь предстала освобождённым 
    праздником времени себя
Контрольный ряд
Создал прояснённые знаки.`},{title:`Страдастея Ленты`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Ленточки ДНК
     сплетаются в косу,
            дарящую проявления
Ленточки ритможизни
       колышутся на ветру
                 знаменем откровения
Ленты жизни
       берегут движение людей разумное
Ленты псевдожизни
         хронику событийную хранят
Ленточная стезя,
      как ты разнородна функционально
И полезна в дешифровке`},{title:`Страдастея Ликования`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`С календаря Зари
    стартует ритмовремя
Жизненно необходимое
Забирая избранных
     ощущение Ритмологического рисунка`},{title:`Страдастея Лона`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Идея в серию
Информационно воспринятое
В зрелищно воспроизведённое
Период огранки
От исполнителя через пользователя
До заказчика яркие знаки
Отсчётом ритмовремени
Передачей событийной нити
На импульсы Ритмологической`},{title:`Страдастея Марстоп`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`СТОП
          струя      струна
               щедрость
        взаимодействие
Знак
 Держи
           мозгом геномом
 ПланИруйте
        внимание`},{title:`Страдастея Масс`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Весомость связей выделила
    остриём
        двойного единенья даракод
   Струн Взаимопроникновения
        подсветками, подсказками масс
Общепонятому ряду`},{title:`Страдастея Материнства`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Кормление родных детей,
                                 охранённое
            любящим взрослым отцом,
Вызывает эмоции удовольствия
Объять
Коррекцией  первоприхода
На Струну Разметки`},{title:`Страдастея Множеств`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Струны Взаимопроникновения
       подсветками, подсказками
Лучезарность
Общепонятому ряду
Общепринятой модели дана возможность
Множественных взаимодействий`},{title:`Страдастея Модели`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Из сердца в сердце
     пульс передаёт
На счастье людям
     теплом пространства
Струна модельно изысканная
Привносит время
С прицельным постоянством`},{title:`Страдастея Монады`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Монадные разводы
     сбирали знаковую
       состоятельность пространства
Интервалы времени
                   ритма
Лепесток взлёта
Соединяли со стрелочкой
Ритмометода`},{title:`Страдастея Монолита`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Силы ритмопроекта
     оставляют монолитный отпечаток
          в проявленном мире
                         первенства
В момент слияния миров
              отпечатки легли знаками
Для Ритмологической нити`},{title:`Страдастея Наблюдателя`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Абстракция. Схематизация.
Анализ точный без упрощений
Произведён
Становление
Корректен корпоративен
Ритмологичен`},{title:`Страдастея Невероятности`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Пред Основным Лучом
    все чудеса реальны
Тешэ тает
Истекает
Мелким информоручейком
        ориентир
Невероятность закрепляется
Свободой ритмометода`},{title:`Страдастея Ночи`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Встречает точно
Струной Проявления
             бестселлер
Закрепляя связь
Струной Прояснения`},{title:`Страдастея Оси`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`За подписью
Чёткого исполнения
    молчание направило
Выражение благодарности Основному Лучу
Стадией ритмологичности
Радастейных торжеств
    между Хладавит и Радастеид`},{title:`Страдастея Ответа`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`В скале
        слепок фонтана
Всех манил
Отведать
         прозрачной  воды.
Жизни.
Вокруг любого
             любопытного
                       создавал блики.
Человек изменял поверхность
                              отражения
И попадал в свой ХЛиР
Знакомясь с ритмоциклом.`},{title:`Страдастея Открытий`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Из точки, где родилась
   проявленная Вселенная,
Проявился ритм
   времени
Лучи прямые пели
Лучи обратные
Освобождали`},{title:`Страдастея Отцовства`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Фокусами лучей Радастеи
    мир обнажают окружающие знаки
Апофеоз
Степень  концентрации
     кольцами дорожит
         прецессию вычленяя`},{title:`Страдастея Пакета`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Дешифровка схематического разума
    отдаёт на изучение 
         подсветку, подсказку, знак
Знакомство
Свиток жизни
             сбросил  самомнения
И освободил
    ритмологическую трактовку
         ритмонапитками.`},{title:`Страдастея Памяти`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Три русла
            одного   истока
Соединились
                в дельте
         торсионной памяти
Источник ритмовремени
    продуцировал дельту
        цена
Русла определяли
          скорость,
              мощность
                  направление
                       встречи`},{title:`Страдастея Пламенного`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Струнный путь
От сердца к сердцу
Тело
Содержит грудь
Для приветственных объятий
Необъятного
Сообщением допуска на Радаст`},{title:`Страдастея Планеты Земля`,category:[`Страдастея`],body:`Магия жизни магнитит
Любовью приглашает летящих в Озаригн
На крыльях любви спешащих
Принимает в Дом Радастеи
Живущих во времени любит
Лучёзностью одухотворена`},{title:`Страдастея Победы`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Силы плазмы
          оставляют  отпечаток
          в проявленном мире
                              Наноход
В момент слияния миров
              отпечатки
Событийной   нитью
   растворяются за ненадобностью`},{title:`Страдастея Поворота`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Нижние тембры голоса
        готовы отдать себя на
                             изменение
Выведением ритма здоровья из цикла
Отнаблюдали цикл
                           и удалили ритм
   с периферии мира в ритмологию`},{title:`Страдастея Поля`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Энергополе наличие семян
     проверяет фильтром
Информополе рассеивает зёрна
Нулевой
Торсионное поле
     выходит на Циклохладавит
Причинное поле – номерной Хладавит
Сутевое поле – Ритмохладавит`},{title:`Страдастея Правды`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Энергия в квадрате
       вынуждает живых носителей
                           книга
    соблюдать законы
        отражения, отображения,
             замещения
Услаждает законом легализации.
Награждает законами Радаста`},{title:`Страдастея Предрадастеи`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Радастейная чаша
Губ поцелуем
Выпускает наружу репортаж
Созревших
Протяжкой Ритмологической нити
Связи расчёсанные
Откликным гребнем
Сотканы обратными лучами`},{title:`Страдастея Признания`,category:[`Страдастея`],body:`Вам же нужно – успевайте
Время льётся рекой ритмостажа
Ритмовремя даётся опорным
ЫЙИ время основных награждает
                             богатства
Все ЛучеЛЕДаЫЙИрозузритмодела
     дорого продаются
Роскошь сопровождает
На Радасты направляет`},{title:`Страдастея Прозрачности`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Расплавленные брызги стекла
Создавали прозрачные
             капельки драгоценности
Откровенное
Дошедший
             до непрерывной  струи
Наслаждался ритмопроектом
В разрывную струю попавший
Оттачивал свою ритмологичность`},{title:`Страдастея Пространства`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Устойчивость покоя
Правом знакоряда достигнута
Первым знак источника
Экспертный
Позже
     оригинала
           через копию
     до клона`},{title:`Страдастея Псевдожизни`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Ленточная стезя
   разнородна функционально,
       полезна в дешифровке
Выбор
Лента Жизни
Ритмом Осевым
Лента Псевдожизни
Адресом Лучевым`},{title:`Страдастея Пустоты`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Мелодия от Экспедиционных струн
Простроила Полной ноте
Псевдосферу, координат
Сбирая в ритмовихрь
Великолепие пустоты`},{title:`Страдастея Радастеи`,category:[`Страдастея`],body:`Безмятежность прозрачности
РАДА в ДАРА
Лучи прямые вошли
Обратными в струны
СТЕЯ в ТСЕЯ
Исключительность
Ликующих
В равновеликости
Световых прав
Лучевого задания`},{title:`Страдастея Радости`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Радость ритможизни
     озарением знакопрочтения
Ёмко
Величием милости
     озарила вошедших
В ритмико-ритмологовод`},{title:`Страдастея Развёртки`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Настроенный на жизнь
Мелодией счастья
Систематизацию знаков
     обо всём
Ритмосбором отождествляет
Исключая  участие в отображениях
Исключительностью Д-сбора`},{title:`Страдастея Разума`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Сгусток Ритможизни на полотне
           рдеет разумностью
                                 ритмология
Стремится пройти в уникальное
Искусство владения светоносное`},{title:`Страдастея Резюме`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Дошедший
             до непрерывной  струи
Собирал событийные нити
                 признание
Мог наблюдать
                вычленять
                           и выдувать
В струю озарений попавший
                   изучал выводы других
 и составлял Ритмологические нити`},{title:`Страдастея Ресниц`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Из точки, где родилась
          проявленная Вселенная,
          распахнулось
Кольцо свечения в действии
Око источало
               и излучало
Лучи через ресницы
Лучи пели ритмопостулат
            и мелодии творили
Освобождённые гиперболы
     лучистости`},{title:`Страдастея Решения`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Информация в квадрате
     тренер от судьбы
                      реальность
Вызов себя на соревнования
    разрежает цикл имени
Учётом закона отображения`},{title:`Страдастея Ритмовремени`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Часовые заводи
Рождённым с/в
    циферблатом/е
Универсум
Освоение
    Тотирин
Загущённым Радастеид
Интервалы дали Лучёз`},{title:`Страдастея Ритмологии`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Многомерное действие
Занято размещением
Приглашённого ритмовремени
Щит
Знаки устойчивы
     ряд совершенен`},{title:`Страдастея Ритмомеры`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Безъядерная энергия
   является поддержкой темы
     для бесконфликтной информации.
Правда переизлучения
     открывает вход ритмовремени.`},{title:`Страдастея Ритмопроброса`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Отсчётом ритмовремени
Передачей событийной нити
На импульсы Ритмологической
Нормы
Ритмика достроила
Встречи
На экране Лучевом`},{title:`Страдастея Свёртки`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Нюансы проведения
Итоговых аспектов
    газовые
Оставляют всхожие зёрна
До жёстких условий
Безусловного соответствия`},{title:`Страдастея Семени`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Семена ритмов
                   рассеиваются
В апофеоз событий радости
На матовом фоне
                   лучевой   материи
Вызревают знаки`},{title:`Страдастея Случения`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Разумные создания
Раскрытого сознания ритмоопыта
Заполнили наличием сгустков решение
Влияние времени на пространство
Постоянными через сгустковод
Стало повседневным`},{title:`Страдастея События`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Эксклюзив волновода
В мерцание достижений
 Сверкает широта
Занявших позиции
В Розеточном узле`},{title:`Страдастея Созвездий`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Яркость звёздной
    ритмодотацией
Явила
Ясных вибраций
            полноценность
Лучам опорой
Свету узором
Даратсее праздником`},{title:`Страдастея Сознания`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Ядра клеточек тела здоровы.
Защита очнулась переходом
    на Уникальные полотна
Власть
Жизнь предстала освобождённым
    праздником знания.`},{title:`Страдастея Сокровищ`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Восторг открытий Экспедиционных
Сообщением сенсационным задал
Аромат свечения Йот
Расцвечивание сияния
Сокровищница мнимого крыла
Реальные структуры обрела`},{title:`Страдастея Солитона`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Озаригн выделяет
Ценнейший поток озарений от ума
Оправдывающий разумных проявленья
Правом на обучение
Устойчивым знакорядом`},{title:`Страдастея Удовольствия`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Выражение благодарности Ритмометоду 7Р0
Стадией озарённости
Радастейных закономерностей
Хладастейный
Ритмологично
     ритмологичен
          ритмологична`},{title:`Страдастея Фрагмента`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Из мозга в мозг
     пульт передаёт
На Матрицу Счастья
       единый
   тепло пространства
Струна ритмом из цикла
Привносит время
С прицельным постоянством
С пульта в мозг`},{title:`Страдастея Часов`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Вертикалью процессов
От Луча Ира  до Луча Удя
В ритмовремени согласована
Нужность общения мудрого
Ритмологическими речами
В Мире Радастеи`},{title:`Страдастея Человечества`,category:[`Страдастея`],body:`Быстро мощно радостно живо
Тело яви и тело сна на ЛЕДорэе разместила
Самых лучших, достойных ласки
К Основному Лучу отправила
Перламутрэем укрыла`},{title:`Страдастея Щедрости`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`События выстроенные знаками
Организуют пространственные
                                переходы
     Тайны
Владеющим Робл доверены
    Разрешение Щедрого ряда`},{title:`Страдастея Эгрегора`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Мудрая природа
Властно предъявляет
Свои права мышления
На самообразование
     и экологическую сохранность
Гохранных отношений
За Радастейное счастье`},{title:`Страдастея Экспедиций`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Вместимость отмерена целью
Срок спланирован
Отметка интереса
                 времени
На Струе Возврата
Стабильным ощущением Плат`},{title:`Страдастея Энергии`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Вспышки подсветили
Всплески подсказали
Путь по лучу
Удивительно чист
                   прочти
Ритмомелодиями
Выдержан мотив
Ритмоопыта`},{title:`Страдастея Этноса`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Красивое человечество
     волшебною силою ИрЛЕм
Строит Радастейные дома
Характер
Заповедниками имён Сокровенных
Самоотречением`},{title:`Страдастея Эффекта`,category:[`Страдастея`,`Основная координата`,`Координата`],body:`Открытый сбор
    элементами координат
Перемещения задал
Подсветок находок
Сюжетной стыковки`}];X();var Qd=gc(`settings`,()=>{let e=Y(()=>Xd.map(e=>e.name)),t=L(e.value[0]||``),n=Y(()=>Xd.find(e=>e.name===t.value)?.order||{});function r(e){t.value=e}function i(e){let t=[],n=(e,t)=>e[t],r=(e,t)=>e[t];return e.forEach(e=>{Object.keys(e).forEach(i=>{t=t.concat(Zd.filter(t=>n(t,i).includes(r(e,i)||``)).map(e=>e.title))})}),t}async function a(e,n){await Jd({letter:e,lang:t.value,title:n,text:Zd.find(e=>e.title===n)?.body||``})}async function o(e){return await Yd(e,t.value)}return{langList:e,langName:t,langLetters:n,setLanguage:r,setItem:a,getItem:o,getFilteredValues:i}});X();var $d={class:`language-input-letter`},ef=V({__name:`InputLetter`,props:{letter:{},values:{}},setup(e){let t=e,n=Qd(),r=L(``),i=L(n.getFilteredValues(t.values)),a=L(o(t.values));function o(e){return e.flatMap(e=>Object.values(e)).join(`, `)}fa(async()=>{let e=await n.getItem(t.letter);r.value=e?.title}),qn(()=>n.langName,async()=>{let e=await n.getItem(t.letter);r.value=e?.title,i.value=n.getFilteredValues(t.values),a.value=o(t.values)});async function s(e){await n.setItem(t.letter,e)}return(e,n)=>(H(),U(`div`,$d,[J(md,{letter:t.letter},null,8,[`letter`]),J(fd,{modelValue:r.value,"onUpdate:modelValue":[n[0]||=e=>r.value=e,s],label:a.value,values:i.value,actived:!0},null,8,[`modelValue`,`label`,`values`])]))}});$();var tf=Q(ef,[[`__scopeId`,`data-v-2db3e56e`]]);X();var nf={class:`language-settings`},rf={class:`items`},af=V({__name:`Settings`,setup(e){let t=Qd(),n=L(t.langList),r=L(t.langLetters),i=L(Object.keys(t.langLetters));async function a(e){t.setLanguage(e),r.value=t.langLetters,i.value=Object.keys(t.langLetters)}return(e,o)=>(H(),U(`div`,nf,[J(fd,{label:`Язык`,modelValue:R(t).langName,"onUpdate:modelValue":[o[0]||=e=>R(t).langName=e,a],values:n.value},null,8,[`modelValue`,`values`]),W(`div`,rf,[(H(!0),U(K,null,br(i.value,e=>(H(),gi(tf,{key:e,letter:e,values:r.value[e]||[]},null,8,[`letter`,`values`]))),128))])]))}});$();var of=Q(af,[[`__scopeId`,`data-v-20383966`]]),sf,cf=t((()=>{X(),sf=V({__name:`Text`,props:wr({label:{},position:{},focused:{type:Boolean}},{modelValue:{default:``},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=e,n=Br(e,`modelValue`),r=sr(`input`),i=L(!!n.value);function a(){i.value=!0}function s(){r.value?.focus()}function c(){i.value=!!n.value}function l(){n.value=``,i.value=!1,r.value&&r.value.focus()}return fa(()=>{t.focused&&r.value&&r.value.focus()}),(t,u)=>(H(),U(`div`,{class:o([`input-text`,{label:e.label,actived:i.value}])},[Bn(W(`input`,{class:o(e.position),type:`text`,"onUpdate:modelValue":u[0]||=e=>n.value=e,ref_key:`input`,ref:r,onFocus:a,onBlur:c},null,34),[[Ms,n.value]]),e.label?(H(),U(`label`,{key:0,class:`title`,onClick:s},De(e.label),1)):Ci(``,!0),n.value?(H(),U(`button`,{key:1,type:`button`,onClick:l},`×`)):Ci(``,!0)],2))}})})),lf,uf=t((()=>{cf(),cf(),$(),lf=Q(sf,[[`__scopeId`,`data-v-71972e71`]])}));uf();function df(e){let t=[];yf=0,t.push(ff(0,gf(0)));for(let n=0;n<e.length;n++)hf(e[n])&&t.push(ff(n,mf(e[n],e[n-1]))),t.push(ff(n,pf(e[n])));return t.push(ff(e.length-1,gf(6))),t.push(ff(e.length-1,gf(1))),t}function ff(e,t){return{index:yf++,position:e,type:t}}function pf(e){let t=e=>e===` `,n=e=>/^[.!?…]$/.test(e),r=e=>/^[\r\n]$/.test(e),i=e=>/^\p{P}$/u.test(e),a=``;return _f.includes(e.toUpperCase())?a=e.toUpperCase():t(e)?a=gf(2):n(e)?a=gf(3):r(e)?a=gf(6):i(e)&&(a=gf(7)),a}function mf(e,t){let n=``;return t?e===e.toUpperCase()&&t===` `?n=vf[4]:e===e.toUpperCase()&&(n=vf[5]):n=vf[4],n}function hf(e){return/^\p{L}$/u.test(e)&&e===e.toUpperCase()}function gf(e){return vf[e]}var _f=`П.Б.С.М.Т.Ц.Ф.Р.Г.Ч.З.В.Д.Н.О.К.Л.Ж.Х.Ш.Щ.Й.Е.И.Э.Ы.А.У.Я.Ю.Ё.Ь.Ъ`.split(`.`),vf=[`<Открытие>`,`<Закрытие>`,`<Отделение слов>`,`<Отделение предложений>`,`<Большая буква в начале>`,`<Большая буква внутри>`,`<Перенос строк>`,`<Знак препинания>`,`<Стирание ошибок>`,`<Цифры>`],yf=0;X();var bf=gc(`phrase`,()=>{let e=L(`Фраза для переизлучения`),t=L([]),n=L();function r(){let e=t.value.findIndex(e=>e.index===n.value?.index)-1;n.value=e<0?t.value[0]:t.value[e]}function i(){let e=t.value.findIndex(e=>e.index===n.value?.index)+1;n.value=e==t.value.length?t.value[e-1]:t.value[e]}return Gn(()=>{t.value=df(e.value),n.value=t.value[1]}),{item:n,phrase:e,left:r,right:i}});X();var xf={class:`language-phrase`},Sf=V({__name:`Phrase`,setup(e){let t=bf(),n=Y(()=>{let e=t.phrase,n=t.item?.position;return n||=0,{start:e.slice(0,n),letter:e[n],end:e.slice(n+1)}});return(e,t)=>(H(),U(`div`,xf,[W(`span`,null,De(n.value.start),1),W(`strong`,null,De(n.value.letter),1),W(`span`,null,De(n.value.end),1)]))}});$();var Cf=Q(Sf,[[`__scopeId`,`data-v-065da342`]]);X();var wf=gc(`action`,()=>{let e=Qd(),t=L(),n=L(),r=L();async function i(i){let a=await e.getItem(i);t.value=i,n.value=a?a.title:``,r.value=a?a.text:`Значение не указано`}return{item:t,title:n,text:r,setItem:i}});X();var Tf={class:`language-item`},Ef={class:`item`},Df=[`innerHTML`],Of=V({__name:`Item`,setup(e){let t=bf(),n=wf(),r=Y(()=>{if(n.item?.includes(`<`))return`small`});return Gn(()=>{t.item&&n.setItem(t.item.type)}),(e,t)=>(H(),U(`div`,Tf,[W(`div`,{class:o(r.value)},De(R(n).item),3),W(`div`,Ef,[W(`div`,null,De(R(n).title),1),W(`div`,{innerHTML:R(n).text},null,8,Df)])]))}});$();var kf=Q(Of,[[`__scopeId`,`data-v-817110da`]]);X();var Af={class:`language-title`},jf=V({__name:`Title`,setup(e){let t=Qd();return(e,n)=>(H(),U(`div`,Af,De(R(t).langName),1))}});$();var Mf=Q(jf,[[`__scopeId`,`data-v-d0fd9694`]]);X();var Nf={class:`language-main`},Pf={class:`top`},Ff=V({__name:`Main`,setup(e){let t=bf(),n=L(!1);function r(e){n.value=e}function i(e){e==0?t.left():t.right()}return(e,a)=>(H(),U(`div`,Nf,[W(`div`,Pf,[R(n)?Ci(``,!0):(H(),gi(Cf,{key:0,onClick:a[0]||=e=>r(!0)})),R(n)?(H(),gi(lf,{key:1,modelValue:R(t).phrase,"onUpdate:modelValue":a[1]||=e=>R(t).phrase=e,onKeydown:a[2]||=Ps(e=>r(!1),[`enter`])},null,8,[`modelValue`])):Ci(``,!0)]),W(`div`,{class:`item`,onClick:a[5]||=e=>r(!1)},[W(`button`,{onClick:a[3]||=e=>i(0)}),J(ls,{name:`fade`,mode:`out-in`},{default:zn(()=>[(H(),gi(kf,{key:R(t).item?.index}))]),_:1}),J(Mf),W(`button`,{onClick:a[4]||=e=>i(1)})])]))}});$();var If=Q(Ff,[[`__scopeId`,`data-v-e4a18419`]]);X();var Lf={class:`page-language-main`},Rf=V({__name:`Main`,setup(e){return(e,t)=>(H(),U(`div`,Lf,[J(R(If))]))}});$();var zf=Q(Rf,[[`__scopeId`,`data-v-3bdfa58d`]]);X();var Bf=V({__name:`Settings`,setup(e){return(e,t)=>(H(),gi(R(of)))}}),Vf=n({default:()=>Hf}),Hf={path:`/main`,meta:{title:`Переизлучение`},component:Tu,children:[{path:``,meta:{title:`Переизлучение`},component:zf},{path:`settings`,meta:{title:`Язык`},component:Bf}]},Uf,Wf=t((()=>{X(),Uf=V({__name:`Default`,props:{position:{},actived:{type:Boolean},disabled:{type:Boolean},simplified:{type:Boolean}},setup(e){return(t,n)=>(H(),U(`button`,{class:o([`button-default`,[e.position,{actived:e.actived,disabled:e.disabled,simplified:e.simplified}]])},[xr(t.$slots,`default`,{},void 0,!0)],2))}})})),Gf,Kf=t((()=>{Wf(),Wf(),$(),Gf=Q(Uf,[[`__scopeId`,`data-v-9a2c4524`]])}));Kf(),X();var qf=`true`,Jf=`false`,Yf=qf===`true`,Xf=Jf===`true`;function Zf(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,Yf||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await Cc(async()=>{let{Workbox:e}=await Promise.resolve().then(()=>(zc(),wc));return{Workbox:e}},void 0,import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Xf){if(Yf)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function Qf(e={}){let{immediate:t=!0,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c=L(!1),l=L(!1);return{updateServiceWorker:Zf({immediate:t,onNeedReload:n,onNeedRefresh(){c.value=!0,r?.()},onOfflineReady(){l.value=!0,i?.()},onRegistered:a,onRegisteredSW:o,onRegisterError:s}),offlineReady:l,needRefresh:c}}X();var $f={class:`page-settings-main`},ep=V({__name:`Main`,setup(e){let{updateServiceWorker:t}=Qf(),n=L(null),r=L(!1),i=e=>{e.preventDefault(),n.value=e,r.value=!0},a=async()=>{if(!n.value)return;n.value.prompt();let{outcome:e}=await n.value.userChoice;n.value=null,r.value=!1};return fa(()=>{window.addEventListener(`beforebeforeinstallprompt`in window?`beforebeforeinstallprompt`:`beforeinstallprompt`,i)}),ga(()=>{window.removeEventListener(`beforeinstallprompt`,i)}),(e,n)=>(H(),U(`div`,$f,[r.value?(H(),gi(Gf,{key:0,onClick:n[0]||=e=>a()},{default:zn(()=>[...n[2]||=[Si(` Установить приложение `,-1)]]),_:1})):Ci(``,!0),J(Gf,{onClick:n[1]||=e=>R(t)()},{default:zn(()=>[...n[3]||=[Si(` Обновить приложение `,-1)]]),_:1})]))}});$();var tp=Q(ep,[[`__scopeId`,`data-v-e634206d`]]),np=n({default:()=>rp}),rp={path:`/settings`,meta:{title:`Настройки`},component:Tu,children:[{path:``,meta:{title:`Настройки`},component:tp}]};function ip(){return Object.entries(Object.assign({"/src/app/pages/main/route.ts":Vf,"/src/app/pages/settings/route.ts":np})).map(([e,t])=>{let n={...t.default},r=e.split(`/`).slice(-2,-1)[0];return n.name||=`${r}-parent`,n.children&&=n.children.map(e=>{if(e.redirect)return e;let t=e.path===``?`root`:e.path;return{...e,name:e.name||`${r}-${t}`}}),n}).sort((e,t)=>(e.meta?.order??999)-(t.meta?.order??999))}var ap,op,sp=t((()=>{X(),uf(),Kf(),ap={class:`page-auth`},op=V({__name:`Main`,setup(e){let t=L({});function n(){localStorage.setItem(`astra-auth`,`${t.value.login}${t.value.password}`),window.location.reload()}return(e,r)=>(H(),U(`div`,ap,[J(lf,{label:`Логин`,modelValue:t.value.login,"onUpdate:modelValue":r[0]||=e=>t.value.login=e},null,8,[`modelValue`]),J(lf,{label:`Пароль`,modelValue:t.value.password,"onUpdate:modelValue":r[1]||=e=>t.value.password=e},null,8,[`modelValue`]),J(Gf,{onClick:r[2]||=e=>n()},{default:zn(()=>[...r[3]||=[Si(`Войти`,-1)]]),_:1})]))}})})),cp=n({default:()=>lp}),lp,up=t((()=>{sp(),sp(),$(),lp=Q(op,[[`__scopeId`,`data-v-4e6dd5e4`]])})),dp=[{path:`/`,redirect:`/main`},...ip(),{path:`/:pathMatch(.*)*`,redirect:`/main`}],fp=nd({history:Nu(`./`),routes:localStorage.getItem(`astra-auth`)===`001001`?dp:[{path:`/`,component:()=>Cc(()=>Promise.resolve().then(()=>(up(),cp)),void 0,import.meta.url)},{path:`/:pathMatch(.*)*`,redirect:`/`}]});X();var pp=gc(`nav`,()=>{let e=L(!1);function t(){e.value=!e.value}return{toggle:t,isOpened:e}});X();var mp=V({__name:`Button`,setup(e){let t=pp(),n=Tt(t,`isOpened`),r=t.toggle;return(e,t)=>(H(),U(`button`,{class:o([`layout-button`,{actived:n.value}]),onClick:t[0]||=(...e)=>R(r)&&R(r)(...e)},[...t[1]||=[W(`div`,null,null,-1)]],2))}});$();var hp=Q(mp,[[`__scopeId`,`data-v-726ac4a6`]]);X();function gp(){let e=Eu(),t=Du(),n=Y(()=>e.getRoutes().filter(e=>!e.meta?.hidden&&(e.path.replace(/\/$/,``).match(/\//g)||[]).length===1&&e.path!==`/:pathMatch(.*)*`&&e.children.length>0&&!e.path.includes(`:`)&&!e.redirect)),r=Y(()=>{let t=e.currentRoute.value.matched[0];return!t||!t.children?[]:t.children.filter(e=>!e.redirect&&!e.path.includes(`:`)&&e.meta?.title)}),i=Y(()=>t.matched[0]?.meta?.title||``);function a(t){let n=e.currentRoute.value.matched[0]?.path||``;return t===``?n:`${n.replace(/\/$/,``)}/${t}`}return{sublist:r,list:n,title:i,getPath:a}}X();var _p={key:0},vp=V({__name:`Header`,setup(e){let t=gp();return(e,n)=>R(t).list.value.length>1?(H(),U(`header`,_p,[J(hp),W(`h1`,null,De(R(t).title),1)])):Ci(``,!0)}});$();var yp=Q(vp,[[`__scopeId`,`data-v-2350c183`]]);X(),$();var bp={},xp={width:`20`,height:`20`,viewBox:`0 0 21 21`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`};function Sp(e,t){return H(),U(`svg`,xp,[...t[0]||=[W(`path`,{d:`M10 0L10 0C15.5236 0 20 4.4764 20 10L20 10C20 15.5236 15.5236 20 10 20L10 20C4.4764 20 0 15.5236 0 10L0 10C0 4.4764 4.4764 0 10 0L10 0Z`,fill:`none`,"stroke-width":`1`,stroke:`currentColor`,transform:`translate(0.5 0.5)`},null,-1)]])}var Cp=Q(bp,[[`render`,Sp]]);X();var wp={key:0},Tp=V({__name:`Footer`,setup(e){let t=gp(),n=t.getPath;return(e,r)=>{let i=_r(`RouterLink`);return H(),U(`footer`,null,[J(ls,{name:`fade`},{default:zn(()=>[R(t).sublist.value.length>1?(H(),U(`nav`,wp,[(H(!0),U(K,null,br(R(t).sublist.value,e=>(H(),gi(i,{key:e.path,"exact-active-class":`actived`,to:R(n)(e.path)},{default:zn(()=>[J(Cp),Si(` `+De(e.meta?.title),1)]),_:2},1032,[`to`]))),128))])):Ci(``,!0)]),_:1})])}}});$();var Ep=Q(Tp,[[`__scopeId`,`data-v-dbd1ff07`]]);X();var Dp=V({__name:`Nav`,setup(e){let t=gp(),n=pp().toggle;return(e,r)=>{let i=_r(`RouterLink`);return H(),U(`nav`,null,[(H(!0),U(K,null,br(R(t).list.value,e=>(H(),gi(i,{key:e.path,"active-class":`actived`,to:e.path,onClick:R(n)},{default:zn(()=>[Si(De(e.meta.title),1)]),_:2},1032,[`to`,`onClick`]))),128))])}}});$();var Op=Q(Dp,[[`__scopeId`,`data-v-31cf44d1`]]);X();var kp={key:0},Ap=V({__name:`Aside`,setup(e){let t=pp();return(e,n)=>(H(),gi(ls,{name:`aside`},{default:zn(()=>[R(t).isOpened?(H(),U(`aside`,kp,[W(`div`,{class:`overlay`,onClick:n[0]||=(...e)=>R(t).toggle&&R(t).toggle(...e)}),J(Op)])):Ci(``,!0)]),_:1}))}});$();var jp=Q(Ap,[[`__scopeId`,`data-v-50f7e618`]]);X();var Mp=V({__name:`Main`,setup(e){let t=gp();return(e,n)=>(H(),U(`main`,{class:o([{"without-header":!(R(t).list.value.length>1),"without-footer":!(R(t).sublist.value.length>1),"without-all":!(R(t).list.value.length>1)&&!(R(t).sublist.value.length>1)}])},[xr(e.$slots,`default`,{},void 0,!0)],2))}});$();var Np=Q(Mp,[[`__scopeId`,`data-v-02ab9c03`]]);X();var Pp=V({__name:`Shell`,setup(e){return(e,t)=>(H(),U(K,null,[J(yp),J(jp),J(Np,null,{default:zn(()=>[xr(e.$slots,`default`)]),_:3}),J(Ep)],64))}});X();var Fp=V({__name:`App`,setup(e){return(e,t)=>{let n=_r(`RouterView`);return H(),gi(R(Pp),null,{default:zn(()=>[J(n)]),_:1})}}});X();var Ip=Ls(Fp),Lp=nc();Gc(),Ip.use(Lp),Ip.use(fp),Ip.mount(`#app`);