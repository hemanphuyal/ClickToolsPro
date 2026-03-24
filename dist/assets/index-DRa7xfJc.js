const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-DyuUA8UP.js","assets/vendor-capacitor-4kpBUkRh.js","assets/vendor-firebase-C91rILzI.js","assets/web-CK0K6WYp.js","assets/web-D-VgWZX5.js","assets/Index-5-0Ii3uW.js","assets/vendor-query-DDS8Z8aj.js","assets/vendor-react-UhSsqdwg.js","assets/tools-data-DAj74xAf.js","assets/vendor-icons-D-mN3jOs.js","assets/ToolCard-zhMLi4Hh.js","assets/vendor-ui-DHWcmWlt.js","assets/Tools-FamPlAp-.js","assets/More-CAtQF2oB.js","assets/index-DflzPcNg.js","assets/CalendarPage-B3Juzlkv.js","assets/select-xZF9y8Pj.js","assets/input-Dn1cVrC1.js","assets/textarea-DDlxochp.js","assets/Election-sicnlbTB.js","assets/tabs-CiKxOknx.js","assets/vendor-motion-CFDfBIOl.js","assets/About-GQTKfZdJ.js","assets/StaticFooter-CFCuUCle.js","assets/Contact-BDj3iqxi.js","assets/Privacy-DWv6IF3j.js","assets/Feedback-BV7HhmgV.js","assets/label-BDTA6Uxt.js","assets/Notifications-DTPh44Wm.js","assets/ToolPage-jlk7_Cl3.js","assets/SupportDeveloper-D2RdVFAq.js","assets/CalendarAdmin-CZ4TC-Nu.js","assets/NotFound-DJ-v0hWw.js"])))=>i.map(i=>d[i]);
import{j as c,Q as Zo,a as Qo}from"./vendor-query-DDS8Z8aj.js";import{a as Ms,r as p,R as w,v as ea,u as Ut,c as gn,H as ta,d as na,e as le}from"./vendor-react-UhSsqdwg.js";import{c as ra,a as sa,u as js,B as ia,P as lt,V as Us,b as oa,d as aa,e as ln,f as ve,R as ca,g as la,h as da,i as ua,C as Fs,j as ha,S as fa}from"./vendor-ui-DHWcmWlt.js";import{X as Bs,C as pa,a as Vr,A as ma,B as en,b as ga,H as ya,c as ba,W as wa,E as va,R as _a,d as xa,F as Ia,M as Ea,S as $r,e as Ta,f as Sa,G as ka,g as Ca,h as Pa,i as Ra,j as Vs}from"./vendor-icons-D-mN3jOs.js";import{_ as Q,F as $s,a as Dn}from"./vendor-firebase-C91rILzI.js";import{r as Ft,A as dn,S as zr}from"./vendor-capacitor-4kpBUkRh.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Aa=()=>{};var Hr={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zs=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},Na=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],d=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(d>>10)),e[r++]=String.fromCharCode(56320+(d&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Hs={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,d=s+2<t.length,l=d?t[s+2]:0,h=i>>2,m=(i&3)<<4|a>>4;let f=(a&15)<<2|l>>6,u=l&63;d||(u=64,o||(f=64)),r.push(n[h],n[m],n[f],n[u])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(zs(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Na(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const l=s<t.length?n[t.charAt(s)]:64;++s;const m=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||l==null||m==null)throw new La;const f=i<<2|a>>4;if(r.push(f),l!==64){const u=a<<4&240|l>>2;if(r.push(u),m!==64){const v=l<<6&192|m;r.push(v)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class La extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Oa=function(t){const e=zs(t);return Hs.encodeByteArray(e,!0)},Ws=function(t){return Oa(t).replace(/\./g,"")},Gs=function(t){try{return Hs.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Da(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ma=()=>Da().__FIREBASE_DEFAULTS__,ja=()=>{if(typeof process>"u"||typeof Hr>"u")return;const t=Hr.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Ua=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Gs(t[1]);return e&&JSON.parse(e)},ur=()=>{try{return Aa()||Ma()||ja()||Ua()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Fa=t=>{var e,n;return(n=(e=ur())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},Ks=()=>{var t;return(t=ur())==null?void 0:t.config},qs=t=>{var e;return(e=ur())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ba{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yn(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Va(t){return(await fetch(t,{credentials:"include"})).ok}const It={};function $a(){const t={prod:[],emulator:[]};for(const e of Object.keys(It))It[e]?t.emulator.push(e):t.prod.push(e);return t}function za(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Wr=!1;function Ha(t,e){if(typeof window>"u"||typeof document>"u"||!yn(window.location.host)||It[t]===e||It[t]||Wr)return;It[t]=e;function n(f){return`__firebase__banner__${f}`}const r="__firebase__banner",i=$a().prod.length>0;function o(){const f=document.getElementById(r);f&&f.remove()}function a(f){f.style.display="flex",f.style.background="#7faaf0",f.style.position="fixed",f.style.bottom="5px",f.style.left="5px",f.style.padding=".5em",f.style.borderRadius="5px",f.style.alignItems="center"}function d(f,u){f.setAttribute("width","24"),f.setAttribute("id",u),f.setAttribute("height","24"),f.setAttribute("viewBox","0 0 24 24"),f.setAttribute("fill","none"),f.style.marginLeft="-6px"}function l(){const f=document.createElement("span");return f.style.cursor="pointer",f.style.marginLeft="16px",f.style.fontSize="24px",f.innerHTML=" &times;",f.onclick=()=>{Wr=!0,o()},f}function h(f,u){f.setAttribute("id",u),f.innerText="Learn more",f.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",f.setAttribute("target","__blank"),f.style.paddingLeft="5px",f.style.textDecoration="underline"}function m(){const f=za(r),u=n("text"),v=document.getElementById(u)||document.createElement("span"),g=n("learnmore"),y=document.getElementById(g)||document.createElement("a"),x=n("preprendIcon"),I=document.getElementById(x)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(f.created){const E=f.element;a(E),h(y,g);const R=l();d(I,x),E.append(I,v,y,R),document.body.appendChild(E)}i?(v.innerText="Preview backend disconnected.",I.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(I.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,v.innerText="Preview backend running in this workspace."),v.setAttribute("id",u)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ae(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Wa(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ae())}function Ga(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Ka(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function qa(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ya(){const t=ae();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Ja(){try{return typeof indexedDB=="object"}catch{return!1}}function Xa(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}function Hp(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Za="FirebaseError";class He extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=Za,Object.setPrototypeOf(this,He.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Bt.prototype.create)}}class Bt{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Qa(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new He(s,a,r)}}function Qa(t,e){return t.replace(ec,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const ec=/\{\$([^}]+)}/g;function tc(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function at(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(Gr(i)&&Gr(o)){if(!at(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function Gr(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dt(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function vt(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function _t(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function nc(t,e){const n=new rc(t,e);return n.subscribe.bind(n)}class rc{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");sc(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Mn),s.error===void 0&&(s.error=Mn),s.complete===void 0&&(s.complete=Mn);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function sc(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Mn(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function B(t){return t&&t._delegate?t._delegate:t}class ct{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ke="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ic=class{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new Ba;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ac(e))try{this.getOrInitializeService({instanceIdentifier:Ke})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Ke){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ke){return this.instances.has(e)}getOptions(e=Ke){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:oc(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Ke){return this.component?this.component.multipleInstances?e:Ke:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function oc(t){return t===Ke?void 0:t}function ac(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cc{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new ic(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(M||(M={}));const lc={debug:M.DEBUG,verbose:M.VERBOSE,info:M.INFO,warn:M.WARN,error:M.ERROR,silent:M.SILENT},dc=M.INFO,uc={[M.DEBUG]:"log",[M.VERBOSE]:"log",[M.INFO]:"info",[M.WARN]:"warn",[M.ERROR]:"error"},hc=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=uc[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Ys{constructor(e){this.name=e,this._logLevel=dc,this._logHandler=hc,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in M))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?lc[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,M.DEBUG,...e),this._logHandler(this,M.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,M.VERBOSE,...e),this._logHandler(this,M.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,M.INFO,...e),this._logHandler(this,M.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,M.WARN,...e),this._logHandler(this,M.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,M.ERROR,...e),this._logHandler(this,M.ERROR,...e)}}const fc=(t,e)=>e.some(n=>t instanceof n);let Kr,qr;function pc(){return Kr||(Kr=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function mc(){return qr||(qr=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Js=new WeakMap,Xn=new WeakMap,Xs=new WeakMap,jn=new WeakMap,hr=new WeakMap;function gc(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(Se(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Js.set(n,t)}).catch(()=>{}),hr.set(e,t),e}function yc(t){if(Xn.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});Xn.set(t,e)}let Zn={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Xn.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Xs.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Se(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function bc(t){Zn=t(Zn)}function wc(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Un(this),e,...n);return Xs.set(r,e.sort?e.sort():[e]),Se(r)}:mc().includes(t)?function(...e){return t.apply(Un(this),e),Se(Js.get(this))}:function(...e){return Se(t.apply(Un(this),e))}}function vc(t){return typeof t=="function"?wc(t):(t instanceof IDBTransaction&&yc(t),fc(t,pc())?new Proxy(t,Zn):t)}function Se(t){if(t instanceof IDBRequest)return gc(t);if(jn.has(t))return jn.get(t);const e=vc(t);return e!==t&&(jn.set(t,e),hr.set(e,t)),e}const Un=t=>hr.get(t);function _c(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=Se(o);return r&&o.addEventListener("upgradeneeded",d=>{r(Se(o.result),d.oldVersion,d.newVersion,Se(o.transaction),d)}),n&&o.addEventListener("blocked",d=>n(d.oldVersion,d.newVersion,d)),a.then(d=>{i&&d.addEventListener("close",()=>i()),s&&d.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}function Gp(t,{blocked:e}={}){const n=indexedDB.deleteDatabase(t);return e&&n.addEventListener("blocked",r=>e(r.oldVersion,r)),Se(n).then(()=>{})}const xc=["get","getKey","getAll","getAllKeys","count"],Ic=["put","add","delete","clear"],Fn=new Map;function Yr(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Fn.get(e))return Fn.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=Ic.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||xc.includes(n)))return;const i=async function(o,...a){const d=this.transaction(o,s?"readwrite":"readonly");let l=d.store;return r&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),s&&d.done]))[0]};return Fn.set(e,i),i}bc(t=>({...t,get:(e,n,r)=>Yr(e,n)||t.get(e,n,r),has:(e,n)=>!!Yr(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ec{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Tc(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function Tc(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Qn="@firebase/app",Jr="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ke=new Ys("@firebase/app"),Sc="@firebase/app-compat",kc="@firebase/analytics-compat",Cc="@firebase/analytics",Pc="@firebase/app-check-compat",Rc="@firebase/app-check",Ac="@firebase/auth",Nc="@firebase/auth-compat",Lc="@firebase/database",Oc="@firebase/data-connect",Dc="@firebase/database-compat",Mc="@firebase/functions",jc="@firebase/functions-compat",Uc="@firebase/installations",Fc="@firebase/installations-compat",Bc="@firebase/messaging",Vc="@firebase/messaging-compat",$c="@firebase/performance",zc="@firebase/performance-compat",Hc="@firebase/remote-config",Wc="@firebase/remote-config-compat",Gc="@firebase/storage",Kc="@firebase/storage-compat",qc="@firebase/firestore",Yc="@firebase/ai",Jc="@firebase/firestore-compat",Xc="firebase",Zc="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er="[DEFAULT]",Qc={[Qn]:"fire-core",[Sc]:"fire-core-compat",[Cc]:"fire-analytics",[kc]:"fire-analytics-compat",[Rc]:"fire-app-check",[Pc]:"fire-app-check-compat",[Ac]:"fire-auth",[Nc]:"fire-auth-compat",[Lc]:"fire-rtdb",[Oc]:"fire-data-connect",[Dc]:"fire-rtdb-compat",[Mc]:"fire-fn",[jc]:"fire-fn-compat",[Uc]:"fire-iid",[Fc]:"fire-iid-compat",[Bc]:"fire-fcm",[Vc]:"fire-fcm-compat",[$c]:"fire-perf",[zc]:"fire-perf-compat",[Hc]:"fire-rc",[Wc]:"fire-rc-compat",[Gc]:"fire-gcs",[Kc]:"fire-gcs-compat",[qc]:"fire-fst",[Jc]:"fire-fst-compat",[Yc]:"fire-vertex","fire-js":"fire-js",[Xc]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rt=new Map,el=new Map,tr=new Map;function Xr(t,e){try{t.container.addComponent(e)}catch(n){ke.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function At(t){const e=t.name;if(tr.has(e))return ke.debug(`There were multiple attempts to register component ${e}.`),!1;tr.set(e,t);for(const n of Rt.values())Xr(n,t);for(const n of el.values())Xr(n,t);return!0}function Zs(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Z(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tl={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},$e=new Bt("app","Firebase",tl);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nl{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ct("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw $e.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vt=Zc;function Qs(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:er,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw $e.create("bad-app-name",{appName:String(s)});if(n||(n=Ks()),!n)throw $e.create("no-options");const i=Rt.get(s);if(i){if(at(n,i.options)&&at(r,i.config))return i;throw $e.create("duplicate-app",{appName:s})}const o=new cc(s);for(const d of tr.values())o.addComponent(d);const a=new nl(n,r,o);return Rt.set(s,a),a}function rl(t=er){const e=Rt.get(t);if(!e&&t===er&&Ks())return Qs();if(!e)throw $e.create("no-app",{appName:t});return e}function sl(){return Array.from(Rt.values())}function et(t,e,n){let r=Qc[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ke.warn(o.join(" "));return}At(new ct(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const il="firebase-heartbeat-database",ol=1,Nt="firebase-heartbeat-store";let Bn=null;function ei(){return Bn||(Bn=_c(il,ol,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Nt)}catch(n){console.warn(n)}}}}).catch(t=>{throw $e.create("idb-open",{originalErrorMessage:t.message})})),Bn}async function al(t){try{const n=(await ei()).transaction(Nt),r=await n.objectStore(Nt).get(ti(t));return await n.done,r}catch(e){if(e instanceof He)ke.warn(e.message);else{const n=$e.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ke.warn(n.message)}}}async function Zr(t,e){try{const r=(await ei()).transaction(Nt,"readwrite");await r.objectStore(Nt).put(e,ti(t)),await r.done}catch(n){if(n instanceof He)ke.warn(n.message);else{const r=$e.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});ke.warn(r.message)}}}function ti(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cl=1024,ll=30;class dl{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new hl(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Qr();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>ll){const o=fl(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){ke.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Qr(),{heartbeatsToSend:r,unsentEntries:s}=ul(this._heartbeatsCache.heartbeats),i=Ws(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return ke.warn(n),""}}}function Qr(){return new Date().toISOString().substring(0,10)}function ul(t,e=cl){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),es(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),es(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class hl{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ja()?Xa().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await al(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Zr(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Zr(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function es(t){return Ws(JSON.stringify({version:2,heartbeats:t})).length}function fl(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pl(t){At(new ct("platform-logger",e=>new Ec(e),"PRIVATE")),At(new ct("heartbeat",e=>new dl(e),"PRIVATE")),et(Qn,Jr,t),et(Qn,Jr,"esm2020"),et("fire-js","")}pl("");var ml="firebase",gl="12.7.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */et(ml,gl,"app");function ni(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const yl=ni,ri=new Bt("auth","Firebase",ni());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const un=new Ys("@firebase/auth");function bl(t,...e){un.logLevel<=M.WARN&&un.warn(`Auth (${Vt}): ${t}`,...e)}function tn(t,...e){un.logLevel<=M.ERROR&&un.error(`Auth (${Vt}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pe(t,...e){throw pr(t,...e)}function ue(t,...e){return pr(t,...e)}function fr(t,e,n){const r={...yl(),[e]:n};return new Bt("auth","Firebase",r).create(e,{appName:t.name})}function oe(t){return fr(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function bn(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&pe(t,"argument-error"),fr(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function pr(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return ri.create(t,...e)}function b(t,e,...n){if(!t)throw pr(e,...n)}function Ee(t){const e="INTERNAL ASSERTION FAILED: "+t;throw tn(e),new Error(e)}function Ce(t,e){t||Ee(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lt(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function mr(){return ts()==="http:"||ts()==="https:"}function ts(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wl(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(mr()||Ka()||"connection"in navigator)?navigator.onLine:!0}function vl(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $t{constructor(e,n){this.shortDelay=e,this.longDelay=n,Ce(n>e,"Short delay should be less than long delay!"),this.isMobile=Wa()||qa()}get(){return wl()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gr(t,e){Ce(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class si{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ee("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ee("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ee("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _l={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xl=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Il=new $t(3e4,6e4);function K(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function q(t,e,n,r,s={}){return ii(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=dt({key:t.config.apiKey,...o}).slice(1),d=await t._getAdditionalHeaders();d["Content-Type"]="application/json",t.languageCode&&(d["X-Firebase-Locale"]=t.languageCode);const l={method:e,headers:d,...i};return Ga()||(l.referrerPolicy="no-referrer"),t.emulatorConfig&&yn(t.emulatorConfig.host)&&(l.credentials="include"),si.fetch()(await oi(t,t.config.apiHost,n,a),l)})}async function ii(t,e,n){t._canInitEmulator=!1;const r={..._l,...e};try{const s=new Tl(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw xt(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[d,l]=a.split(" : ");if(d==="FEDERATED_USER_ID_ALREADY_LINKED")throw xt(t,"credential-already-in-use",o);if(d==="EMAIL_EXISTS")throw xt(t,"email-already-in-use",o);if(d==="USER_DISABLED")throw xt(t,"user-disabled",o);const h=r[d]||d.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw fr(t,h,l);pe(t,h)}}catch(s){if(s instanceof He)throw s;pe(t,"network-request-failed",{message:String(s)})}}async function Re(t,e,n,r,s={}){const i=await q(t,e,n,r,s);return"mfaPendingCredential"in i&&pe(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function oi(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?gr(t.config,s):`${t.config.apiScheme}://${s}`;return xl.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function El(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Tl{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(ue(this.auth,"network-request-failed")),Il.get())})}}function xt(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=ue(t,e,r);return s.customData._tokenResponse=n,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ns(t){return t!==void 0&&t.getResponse!==void 0}function rs(t){return t!==void 0&&t.enterprise!==void 0}class ai{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return El(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sl(t){return(await q(t,"GET","/v1/recaptchaParams")).recaptchaSiteKey||""}async function ci(t,e){return q(t,"GET","/v2/recaptchaConfig",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kl(t,e){return q(t,"POST","/v1/accounts:delete",e)}async function Cl(t,e){return q(t,"POST","/v1/accounts:update",e)}async function hn(t,e){return q(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Et(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Pl(t,e=!1){const n=B(t),r=await n.getIdToken(e),s=wn(r);b(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Et(Vn(s.auth_time)),issuedAtTime:Et(Vn(s.iat)),expirationTime:Et(Vn(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Vn(t){return Number(t)*1e3}function wn(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return tn("JWT malformed, contained fewer than 3 sections"),null;try{const s=Gs(n);return s?JSON.parse(s):(tn("Failed to decode base64 JWT payload"),null)}catch(s){return tn("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function ss(t){const e=wn(t);return b(e,"internal-error"),b(typeof e.exp<"u","internal-error"),b(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qe(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof He&&Rl(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function Rl({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Al{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nr{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Et(this.lastLoginAt),this.creationTime=Et(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ot(t){var m;const e=t.auth,n=await t.getIdToken(),r=await qe(t,hn(e,{idToken:n}));b(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(m=s.providerUserInfo)!=null&&m.length?li(s.providerUserInfo):[],o=Ll(t.providerData,i),a=t.isAnonymous,d=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),l=a?d:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new nr(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(t,h)}async function Nl(t){const e=B(t);await Ot(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Ll(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function li(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ol(t,e){const n=await ii(t,{},async()=>{const r=dt({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await oi(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const d={method:"POST",headers:a,body:r};return t.emulatorConfig&&yn(t.emulatorConfig.host)&&(d.credentials="include"),si.fetch()(o,d)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Dl(t,e){return q(t,"POST","/v2/accounts:revokeToken",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tt{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){b(e.idToken,"internal-error"),b(typeof e.idToken<"u","internal-error"),b(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ss(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){b(e.length!==0,"internal-error");const n=ss(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(b(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await Ol(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new tt;return r&&(b(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(b(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(b(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new tt,this.toJSON())}_performRefresh(){return Ee("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oe(t,e){b(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class we{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new Al(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new nr(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await qe(this,this.stsTokenManager.getToken(this.auth,e));return b(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Pl(this,e)}reload(){return Nl(this)}_assign(e){this!==e&&(b(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new we({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){b(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Ot(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Z(this.auth.app))return Promise.reject(oe(this.auth));const e=await this.getIdToken();return await qe(this,kl(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,d=n._redirectEventId??void 0,l=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:m,emailVerified:f,isAnonymous:u,providerData:v,stsTokenManager:g}=n;b(m&&g,e,"internal-error");const y=tt.fromJSON(this.name,g);b(typeof m=="string",e,"internal-error"),Oe(r,e.name),Oe(s,e.name),b(typeof f=="boolean",e,"internal-error"),b(typeof u=="boolean",e,"internal-error"),Oe(i,e.name),Oe(o,e.name),Oe(a,e.name),Oe(d,e.name),Oe(l,e.name),Oe(h,e.name);const x=new we({uid:m,auth:e,email:s,emailVerified:f,displayName:r,isAnonymous:u,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:y,createdAt:l,lastLoginAt:h});return v&&Array.isArray(v)&&(x.providerData=v.map(I=>({...I}))),d&&(x._redirectEventId=d),x}static async _fromIdTokenResponse(e,n,r=!1){const s=new tt;s.updateFromServerResponse(n);const i=new we({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Ot(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];b(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?li(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new tt;a.updateFromIdToken(r);const d=new we({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new nr(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(d,l),d}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const is=new Map;function Te(t){Ce(t instanceof Function,"Expected a class definition");let e=is.get(t);return e?(Ce(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,is.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class di{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}di.type="NONE";const os=di;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nn(t,e,n){return`firebase:${t}:${e}:${n}`}class nt{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=nn(this.userKey,s.apiKey,i),this.fullPersistenceKey=nn("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await hn(this.auth,{idToken:e}).catch(()=>{});return n?we._fromGetAccountInfoResponse(this.auth,n,e):null}return we._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new nt(Te(os),e,r);const s=(await Promise.all(n.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l);let i=s[0]||Te(os);const o=nn(r,e.config.apiKey,e.name);let a=null;for(const l of n)try{const h=await l._get(o);if(h){let m;if(typeof h=="string"){const f=await hn(e,{idToken:h}).catch(()=>{});if(!f)break;m=await we._fromGetAccountInfoResponse(e,f,h)}else m=we._fromJSON(e,h);l!==i&&(a=m),i=l;break}}catch{}const d=s.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!d.length?new nt(i,e,r):(i=d[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async l=>{if(l!==i)try{await l._remove(o)}catch{}})),new nt(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function as(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(pi(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ui(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(gi(e))return"Blackberry";if(yi(e))return"Webos";if(hi(e))return"Safari";if((e.includes("chrome/")||fi(e))&&!e.includes("edge/"))return"Chrome";if(mi(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function ui(t=ae()){return/firefox\//i.test(t)}function hi(t=ae()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function fi(t=ae()){return/crios\//i.test(t)}function pi(t=ae()){return/iemobile/i.test(t)}function mi(t=ae()){return/android/i.test(t)}function gi(t=ae()){return/blackberry/i.test(t)}function yi(t=ae()){return/webos/i.test(t)}function yr(t=ae()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Ml(t=ae()){var e;return yr(t)&&!!((e=window.navigator)!=null&&e.standalone)}function jl(){return Ya()&&document.documentMode===10}function bi(t=ae()){return yr(t)||mi(t)||yi(t)||gi(t)||/windows phone/i.test(t)||pi(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wi(t,e=[]){let n;switch(t){case"Browser":n=as(ae());break;case"Worker":n=`${as(ae())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Vt}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ul{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const d=e(i);o(d)}catch(d){a(d)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fl(t,e={}){return q(t,"GET","/v2/passwordPolicy",K(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bl=6;class Vl{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??Bl,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $l{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new cs(this),this.idTokenSubscription=new cs(this),this.beforeStateQueue=new Ul(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=ri,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Te(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await nt.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await hn(this,{idToken:e}),r=await we._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Z(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,d=await this.tryRedirectSignIn(e);(!o||o===a)&&(d!=null&&d.user)&&(r=d.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return b(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Ot(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=vl()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Z(this.app))return Promise.reject(oe(this));const n=e?B(e):null;return n&&b(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&b(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Z(this.app)?Promise.reject(oe(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Z(this.app)?Promise.reject(oe(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Te(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Fl(this),n=new Vl(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Bt("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await Dl(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Te(e)||this._popupRedirectResolver;b(n,this,"argument-error"),this.redirectPersistenceManager=await nt.create(this,[Te(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(b(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const d=e.addObserver(n,r,s);return()=>{o=!0,d()}}else{const d=e.addObserver(n);return()=>{o=!0,d()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return b(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=wi(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Z(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&bl(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function ee(t){return B(t)}class cs{constructor(e){this.auth=e,this.observer=null,this.addObserver=nc(n=>this.observer=n)}get next(){return b(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let zt={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function zl(t){zt=t}function br(t){return zt.loadJS(t)}function Hl(){return zt.recaptchaV2Script}function Wl(){return zt.recaptchaEnterpriseScript}function Gl(){return zt.gapiScript}function vi(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kl=500,ql=6e4,Jt=1e12;class Yl{constructor(e){this.auth=e,this.counter=Jt,this._widgets=new Map}render(e,n){const r=this.counter;return this._widgets.set(r,new Zl(e,this.auth.name,n||{})),this.counter++,r}reset(e){var r;const n=e||Jt;(r=this._widgets.get(n))==null||r.delete(),this._widgets.delete(n)}getResponse(e){var r;const n=e||Jt;return((r=this._widgets.get(n))==null?void 0:r.getResponse())||""}async execute(e){var r;const n=e||Jt;return(r=this._widgets.get(n))==null||r.execute(),""}}class Jl{constructor(){this.enterprise=new Xl}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class Xl{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class Zl{constructor(e,n,r){this.params=r,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const s=typeof e=="string"?document.getElementById(e):e;b(s,"argument-error",{appName:n}),this.container=s,this.isVisible=this.params.size!=="invisible",this.isVisible?this.execute():this.container.addEventListener("click",this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener("click",this.clickHandler)}execute(){this.checkIfDeleted(),!this.timerId&&(this.timerId=window.setTimeout(()=>{this.responseToken=Ql(50);const{callback:e,"expired-callback":n}=this.params;if(e)try{e(this.responseToken)}catch{}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,n)try{n()}catch{}this.isVisible&&this.execute()},ql)},Kl))}checkIfDeleted(){if(this.deleted)throw new Error("reCAPTCHA mock was already deleted!")}}function Ql(t){const e=[],n="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let r=0;r<t;r++)e.push(n.charAt(Math.floor(Math.random()*n.length)));return e.join("")}const ed="recaptcha-enterprise",Tt="NO_RECAPTCHA";class _i{constructor(e){this.type=ed,this.auth=ee(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{ci(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(d=>{if(d.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const l=new ai(d);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(d=>{a(d)})})}function s(i,o,a){const d=window.grecaptcha;rs(d)?d.enterprise.ready(()=>{d.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(Tt)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Jl().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&rs(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let d=Wl();d.length!==0&&(d+=a),br(d).then(()=>{s(a,i,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}}async function yt(t,e,n,r=!1,s=!1){const i=new _i(t);let o;if(s)o=Tt;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const d=a.phoneEnrollmentInfo.phoneNumber,l=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:d,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const d=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function ze(t,e,n,r,s){var i,o;if(s==="EMAIL_PASSWORD_PROVIDER")if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await yt(t,e,n,n==="getOobCode");return r(t,a)}else return r(t,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const d=await yt(t,e,n,n==="getOobCode");return r(t,d)}else return Promise.reject(a)});else if(s==="PHONE_PROVIDER")if((o=t._getRecaptchaConfig())!=null&&o.isProviderEnabled("PHONE_PROVIDER")){const a=await yt(t,e,n);return r(t,a).catch(async d=>{var l;if(((l=t._getRecaptchaConfig())==null?void 0:l.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(d.code==="auth/missing-recaptcha-token"||d.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);const h=await yt(t,e,n,!1,!0);return r(t,h)}return Promise.reject(d)})}else{const a=await yt(t,e,n,!1,!0);return r(t,a)}else return Promise.reject(s+" provider is not supported.")}async function td(t){const e=ee(t),n=await ci(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new ai(n);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new _i(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nd(t,e){const n=Zs(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(at(i,e??{}))return s;pe(s,"already-initialized")}return n.initialize({options:e})}function rd(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Te);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function sd(t,e,n){const r=ee(t);b(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!!(n!=null&&n.disableWarnings),i=xi(e),{host:o,port:a}=id(e),d=a===null?"":`:${a}`,l={url:`${i}//${o}${d}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){b(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),b(at(l,r.config.emulator)&&at(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=l,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,yn(o)?(Va(`${i}//${o}${d}`),Ha("Auth",!0)):od()}function xi(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function id(t){const e=xi(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:ls(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:ls(o)}}}function ls(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function od(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vn{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Ee("not implemented")}_getIdTokenResponse(e){return Ee("not implemented")}_linkToIdToken(e,n){return Ee("not implemented")}_getReauthenticationResolver(e){return Ee("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ad(t,e){return q(t,"POST","/v1/accounts:resetPassword",K(t,e))}async function cd(t,e){return q(t,"POST","/v1/accounts:update",e)}async function ld(t,e){return q(t,"POST","/v1/accounts:signUp",e)}async function dd(t,e){return q(t,"POST","/v1/accounts:update",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ud(t,e){return Re(t,"POST","/v1/accounts:signInWithPassword",K(t,e))}async function _n(t,e){return q(t,"POST","/v1/accounts:sendOobCode",K(t,e))}async function hd(t,e){return _n(t,e)}async function fd(t,e){return _n(t,e)}async function pd(t,e){return _n(t,e)}async function md(t,e){return _n(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gd(t,e){return Re(t,"POST","/v1/accounts:signInWithEmailLink",K(t,e))}async function yd(t,e){return Re(t,"POST","/v1/accounts:signInWithEmailLink",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt extends vn{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new Dt(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new Dt(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ze(e,n,"signInWithPassword",ud,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return gd(e,{email:this._email,oobCode:this._password});default:pe(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ze(e,r,"signUpPassword",ld,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return yd(e,{idToken:n,email:this._email,oobCode:this._password});default:pe(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rt(t,e){return Re(t,"POST","/v1/accounts:signInWithIdp",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bd="http://localhost";class Pe extends vn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Pe(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):pe("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Pe(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return rt(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,rt(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,rt(e,n)}buildRequest(){const e={requestUri:bd,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=dt(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ds(t,e){return q(t,"POST","/v1/accounts:sendVerificationCode",K(t,e))}async function wd(t,e){return Re(t,"POST","/v1/accounts:signInWithPhoneNumber",K(t,e))}async function vd(t,e){const n=await Re(t,"POST","/v1/accounts:signInWithPhoneNumber",K(t,e));if(n.temporaryProof)throw xt(t,"account-exists-with-different-credential",n);return n}const _d={USER_NOT_FOUND:"user-not-found"};async function xd(t,e){const n={...e,operation:"REAUTH"};return Re(t,"POST","/v1/accounts:signInWithPhoneNumber",K(t,n),_d)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class St extends vn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,n){return new St({verificationId:e,verificationCode:n})}static _fromTokenResponse(e,n){return new St({phoneNumber:e,temporaryProof:n})}_getIdTokenResponse(e){return wd(e,this._makeVerificationRequest())}_linkToIdToken(e,n){return vd(e,{idToken:n,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return xd(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:n,verificationId:r,verificationCode:s}=this.params;return e&&n?{temporaryProof:e,phoneNumber:n}:{sessionInfo:r,code:s}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));const{verificationId:n,verificationCode:r,phoneNumber:s,temporaryProof:i}=e;return!r&&!n&&!s&&!i?null:new St({verificationId:n,verificationCode:r,phoneNumber:s,temporaryProof:i})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Id(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Ed(t){const e=vt(_t(t)).link,n=e?vt(_t(e)).deep_link_id:null,r=vt(_t(t)).deep_link_id;return(r?vt(_t(r)).link:null)||r||n||e||t}class xn{constructor(e){const n=vt(_t(e)),r=n.apiKey??null,s=n.oobCode??null,i=Id(n.mode??null);b(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=Ed(e);try{return new xn(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ye{constructor(){this.providerId=Ye.PROVIDER_ID}static credential(e,n){return Dt._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=xn.parseLink(n);return b(r,"argument-error"),Dt._fromEmailAndCode(e,r.code,r.tenantId)}}Ye.PROVIDER_ID="password";Ye.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ye.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ut{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ht extends ut{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class rn extends ht{static credentialFromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;return b("providerId"in n&&"signInMethod"in n,"argument-error"),Pe._fromParams(n)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return b(e.idToken||e.accessToken,"argument-error"),Pe._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return rn.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return rn.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r,oauthTokenSecret:s,pendingToken:i,nonce:o,providerId:a}=e;if(!r&&!s&&!n&&!i||!a)return null;try{return new rn(a)._credential({idToken:n,accessToken:r,nonce:o,pendingToken:i})}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class je extends ht{constructor(){super("facebook.com")}static credential(e){return Pe._fromParams({providerId:je.PROVIDER_ID,signInMethod:je.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return je.credentialFromTaggedObject(e)}static credentialFromError(e){return je.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return je.credential(e.oauthAccessToken)}catch{return null}}}je.FACEBOOK_SIGN_IN_METHOD="facebook.com";je.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ue extends ht{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Pe._fromParams({providerId:Ue.PROVIDER_ID,signInMethod:Ue.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Ue.credentialFromTaggedObject(e)}static credentialFromError(e){return Ue.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Ue.credential(n,r)}catch{return null}}}Ue.GOOGLE_SIGN_IN_METHOD="google.com";Ue.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fe extends ht{constructor(){super("github.com")}static credential(e){return Pe._fromParams({providerId:Fe.PROVIDER_ID,signInMethod:Fe.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Fe.credentialFromTaggedObject(e)}static credentialFromError(e){return Fe.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Fe.credential(e.oauthAccessToken)}catch{return null}}}Fe.GITHUB_SIGN_IN_METHOD="github.com";Fe.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Be extends ht{constructor(){super("twitter.com")}static credential(e,n){return Pe._fromParams({providerId:Be.PROVIDER_ID,signInMethod:Be.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Be.credentialFromTaggedObject(e)}static credentialFromError(e){return Be.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Be.credential(n,r)}catch{return null}}}Be.TWITTER_SIGN_IN_METHOD="twitter.com";Be.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ii(t,e){return Re(t,"POST","/v1/accounts:signUp",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xe{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await we._fromIdTokenResponse(e,r,s),o=us(r);return new xe({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=us(r);return new xe({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function us(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Kp(t){var s;if(Z(t.app))return Promise.reject(oe(t));const e=ee(t);if(await e._initializationPromise,(s=e.currentUser)!=null&&s.isAnonymous)return new xe({user:e.currentUser,providerId:null,operationType:"signIn"});const n=await Ii(e,{returnSecureToken:!0}),r=await xe._fromIdTokenResponse(e,"signIn",n,!0);return await e._updateCurrentUser(r.user),r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fn extends He{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,fn.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new fn(e,n,r,s)}}function Ei(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?fn._fromErrorAndOperation(t,i,e,r):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ti(t){return new Set(t.map(({providerId:e})=>e).filter(e=>!!e))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qp(t,e){const n=B(t);await In(!0,n,e);const{providerUserInfo:r}=await Cl(n.auth,{idToken:await n.getIdToken(),deleteProvider:[e]}),s=Ti(r||[]);return n.providerData=n.providerData.filter(i=>s.has(i.providerId)),s.has("phone")||(n.phoneNumber=null),await n.auth._persistUserIfCurrent(n),n}async function Si(t,e,n=!1){const r=await qe(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return xe._forOperation(t,"link",r)}async function In(t,e,n){await Ot(e);const r=Ti(e.providerData),s=t===!1?"provider-already-linked":"no-such-provider";b(r.has(n)===t,e.auth,s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Td(t,e,n=!1){const{auth:r}=t;if(Z(r.app))return Promise.reject(oe(r));const s="reauthenticate";try{const i=await qe(t,Ei(r,s,e,t),n);b(i.idToken,r,"internal-error");const o=wn(i.idToken);b(o,r,"internal-error");const{sub:a}=o;return b(t.uid===a,r,"user-mismatch"),xe._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&pe(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ki(t,e,n=!1){if(Z(t.app))return Promise.reject(oe(t));const r="signIn",s=await Ei(t,r,e),i=await xe._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function wr(t,e){return ki(ee(t),e)}async function Sd(t,e){const n=B(t);return await In(!1,n,e.providerId),Si(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kd(t,e){return Re(t,"POST","/v1/accounts:signInWithCustomToken",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yp(t,e){if(Z(t.app))return Promise.reject(oe(t));const n=ee(t),r=await kd(n,{token:e,returnSecureToken:!0}),s=await xe._fromIdTokenResponse(n,"signIn",r);return await n._updateCurrentUser(s.user),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function En(t,e,n){var r;b(((r=n.url)==null?void 0:r.length)>0,t,"invalid-continue-uri"),b(typeof n.dynamicLinkDomain>"u"||n.dynamicLinkDomain.length>0,t,"invalid-dynamic-link-domain"),b(typeof n.linkDomain>"u"||n.linkDomain.length>0,t,"invalid-hosting-link-domain"),e.continueUrl=n.url,e.dynamicLinkDomain=n.dynamicLinkDomain,e.linkDomain=n.linkDomain,e.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(b(n.iOS.bundleId.length>0,t,"missing-ios-bundle-id"),e.iOSBundleId=n.iOS.bundleId),n.android&&(b(n.android.packageName.length>0,t,"missing-android-pkg-name"),e.androidInstallApp=n.android.installApp,e.androidMinimumVersionCode=n.android.minimumVersion,e.androidPackageName=n.android.packageName)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vr(t){const e=ee(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Jp(t,e,n){const r=ee(t),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};n&&En(r,s,n),await ze(r,s,"getOobCode",fd,"EMAIL_PASSWORD_PROVIDER")}async function Xp(t,e,n){await ad(B(t),{oobCode:e,newPassword:n}).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&vr(t),r})}async function Zp(t,e){await dd(B(t),{oobCode:e})}async function Qp(t,e,n){if(Z(t.app))return Promise.reject(oe(t));const r=ee(t),o=await ze(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Ii,"EMAIL_PASSWORD_PROVIDER").catch(d=>{throw d.code==="auth/password-does-not-meet-requirements"&&vr(t),d}),a=await xe._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function em(t,e,n){return Z(t.app)?Promise.reject(oe(t)):wr(B(t),Ye.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&vr(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tm(t,e,n){const r=ee(t),s={requestType:"EMAIL_SIGNIN",email:e,clientType:"CLIENT_TYPE_WEB"};function i(o,a){b(a.handleCodeInApp,r,"argument-error"),a&&En(r,o,a)}i(s,n),await ze(r,s,"getOobCode",pd,"EMAIL_PASSWORD_PROVIDER")}function nm(t,e){const n=xn.parseLink(e);return(n==null?void 0:n.operation)==="EMAIL_SIGNIN"}async function rm(t,e,n){if(Z(t.app))return Promise.reject(oe(t));const r=B(t),s=Ye.credentialWithLink(e,n||Lt());return b(s._tenantId===(r.tenantId||null),r,"tenant-id-mismatch"),wr(r,s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Cd(t,e){return q(t,"POST","/v1/accounts:createAuthUri",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sm(t,e){const n=mr()?Lt():"http://localhost",r={identifier:e,continueUri:n},{signinMethods:s}=await Cd(B(t),r);return s||[]}async function im(t,e){const n=B(t),s={requestType:"VERIFY_EMAIL",idToken:await t.getIdToken()};e&&En(n.auth,s,e);const{email:i}=await hd(n.auth,s);i!==t.email&&await t.reload()}async function om(t,e,n){const r=B(t),i={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await t.getIdToken(),newEmail:e};n&&En(r.auth,i,n);const{email:o}=await md(r.auth,i);o!==t.email&&await t.reload()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Pd(t,e){return q(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function am(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=B(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await qe(r,Pd(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:d})=>d==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function cm(t,e){const n=B(t);return Z(n.auth.app)?Promise.reject(oe(n.auth)):Ci(n,e,null)}function lm(t,e){return Ci(B(t),null,e)}async function Ci(t,e,n){const{auth:r}=t,i={idToken:await t.getIdToken(),returnSecureToken:!0};e&&(i.email=e),n&&(i.password=n);const o=await qe(t,cd(r,i));await t._updateTokensIfNecessary(o,!0)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rd(t){var s,i;if(!t)return null;const{providerId:e}=t,n=t.rawUserInfo?JSON.parse(t.rawUserInfo):{},r=t.isNewUser||t.kind==="identitytoolkit#SignupNewUserResponse";if(!e&&(t!=null&&t.idToken)){const o=(i=(s=wn(t.idToken))==null?void 0:s.firebase)==null?void 0:i.sign_in_provider;if(o){const a=o!=="anonymous"&&o!=="custom"?o:null;return new st(r,a)}}if(!e)return null;switch(e){case"facebook.com":return new Ad(r,n);case"github.com":return new Nd(r,n);case"google.com":return new Ld(r,n);case"twitter.com":return new Od(r,n,t.screenName||null);case"custom":case"anonymous":return new st(r,null);default:return new st(r,e,n)}}class st{constructor(e,n,r={}){this.isNewUser=e,this.providerId=n,this.profile=r}}class Pi extends st{constructor(e,n,r,s){super(e,n,r),this.username=s}}class Ad extends st{constructor(e,n){super(e,"facebook.com",n)}}class Nd extends Pi{constructor(e,n){super(e,"github.com",n,typeof(n==null?void 0:n.login)=="string"?n==null?void 0:n.login:null)}}class Ld extends st{constructor(e,n){super(e,"google.com",n)}}class Od extends Pi{constructor(e,n,r){super(e,"twitter.com",n,r)}}function dm(t){const{user:e,_tokenResponse:n}=t;return e.isAnonymous&&!n?{providerId:null,isNewUser:!1,profile:null}:Rd(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function um(t,e){return B(t).setPersistence(e)}function Dd(t,e,n,r){return B(t).onIdTokenChanged(e,n,r)}function Md(t,e,n){return B(t).beforeAuthStateChanged(e,n)}function hm(t,e){return ee(t).revokeAccessToken(e)}async function fm(t){return B(t).delete()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hs(t,e){return q(t,"POST","/v2/accounts/mfaEnrollment:start",K(t,e))}const pn="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ri{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(pn,"1"),this.storage.removeItem(pn),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jd=1e3,Ud=10;class Ai extends Ri{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=bi(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,d)=>{this.notifyListeners(o,d)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);jl()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,Ud):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},jd)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Ai.type="LOCAL";const Fd=Ai;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ni extends Ri{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Ni.type="SESSION";const Li=Ni;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bd(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tn{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Tn(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async l=>l(n.origin,i)),d=await Bd(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:d})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Tn.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sn(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vd{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,d)=>{const l=Sn("",20);s.port1.start();const h=setTimeout(()=>{d(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(m){const f=m;if(f.data.eventId===l)switch(f.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{d(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(f.data.response);break;default:clearTimeout(h),clearTimeout(i),d(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function G(){return window}function $d(t){G().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _r(){return typeof G().WorkerGlobalScope<"u"&&typeof G().importScripts=="function"}async function zd(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Hd(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function Wd(){return _r()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oi="firebaseLocalStorageDb",Gd=1,mn="firebaseLocalStorage",Di="fbase_key";class Ht{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function kn(t,e){return t.transaction([mn],e?"readwrite":"readonly").objectStore(mn)}function Kd(){const t=indexedDB.deleteDatabase(Oi);return new Ht(t).toPromise()}function rr(){const t=indexedDB.open(Oi,Gd);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(mn,{keyPath:Di})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(mn)?e(r):(r.close(),await Kd(),e(await rr()))})})}async function fs(t,e,n){const r=kn(t,!0).put({[Di]:e,value:n});return new Ht(r).toPromise()}async function qd(t,e){const n=kn(t,!1).get(e),r=await new Ht(n).toPromise();return r===void 0?null:r.value}function ps(t,e){const n=kn(t,!0).delete(e);return new Ht(n).toPromise()}const Yd=800,Jd=3;class Mi{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await rr(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>Jd)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return _r()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Tn._getInstance(Wd()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await zd(),!this.activeServiceWorker)return;this.sender=new Vd(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Hd()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await rr();return await fs(e,pn,"1"),await ps(e,pn),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>fs(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>qd(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>ps(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=kn(s,!1).getAll();return new Ht(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Yd)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Mi.type="LOCAL";const Xd=Mi;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ms(t,e){return q(t,"POST","/v2/accounts/mfaSignIn:start",K(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $n=vi("rcb"),Zd=new $t(3e4,6e4);class Qd{constructor(){var e;this.hostLanguage="",this.counter=0,this.librarySeparatelyLoaded=!!((e=G().grecaptcha)!=null&&e.render)}load(e,n=""){return b(eu(n),e,"argument-error"),this.shouldResolveImmediately(n)&&ns(G().grecaptcha)?Promise.resolve(G().grecaptcha):new Promise((r,s)=>{const i=G().setTimeout(()=>{s(ue(e,"network-request-failed"))},Zd.get());G()[$n]=()=>{G().clearTimeout(i),delete G()[$n];const a=G().grecaptcha;if(!a||!ns(a)){s(ue(e,"internal-error"));return}const d=a.render;a.render=(l,h)=>{const m=d(l,h);return this.counter++,m},this.hostLanguage=n,r(a)};const o=`${Hl()}?${dt({onload:$n,render:"explicit",hl:n})}`;br(o).catch(()=>{clearTimeout(i),s(ue(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){var n;return!!((n=G().grecaptcha)!=null&&n.render)&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function eu(t){return t.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(t)}class tu{async load(e){return new Yl(e)}clearedOneInstance(){}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kt="recaptcha",nu={theme:"light",type:"image"};class pm{constructor(e,n,r={...nu}){this.parameters=r,this.type=kt,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=ee(e),this.isInvisible=this.parameters.size==="invisible",b(typeof document<"u",this.auth,"operation-not-supported-in-this-environment");const s=typeof n=="string"?document.getElementById(n):n;b(s,this.auth,"argument-error"),this.container=s,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new tu:new Qd,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),n=this.getAssertedRecaptcha(),r=n.getResponse(e);return r||new Promise(s=>{const i=o=>{o&&(this.tokenChangeListeners.delete(i),s(o))};this.tokenChangeListeners.add(i),this.isInvisible&&n.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise?this.renderPromise:(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e}),this.renderPromise)}_reset(){this.assertNotDestroyed(),this.widgetId!==null&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){b(!this.parameters.sitekey,this.auth,"argument-error"),b(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),b(typeof document<"u",this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return n=>{if(this.tokenChangeListeners.forEach(r=>r(n)),typeof e=="function")e(n);else if(typeof e=="string"){const r=G()[e];typeof r=="function"&&r(n)}}}assertNotDestroyed(){b(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const n=document.createElement("div");e.appendChild(n),e=n}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){b(mr()&&!_r(),this.auth,"internal-error"),await ru(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await Sl(this.auth);b(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return b(this.recaptcha,this.auth,"internal-error"),this.recaptcha}}function ru(){let t=null;return new Promise(e=>{if(document.readyState==="complete"){e();return}t=()=>e(),window.addEventListener("load",t)}).catch(e=>{throw t&&window.removeEventListener("load",t),e})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ji{constructor(e,n){this.verificationId=e,this.onConfirmation=n}confirm(e){const n=St._fromVerification(this.verificationId,e);return this.onConfirmation(n)}}async function mm(t,e,n){if(Z(t.app))return Promise.reject(oe(t));const r=ee(t),s=await Ui(r,e,B(n));return new ji(s,i=>wr(r,i))}async function gm(t,e,n){const r=B(t);await In(!1,r,"phone");const s=await Ui(r.auth,e,B(n));return new ji(s,i=>Sd(r,i))}async function Ui(t,e,n){var r;if(!t._getRecaptchaConfig())try{await td(t)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){const i=s.session;if("phoneNumber"in s){b(i.type==="enroll",t,"internal-error");const o={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await ze(t,o,"mfaSmsEnrollment",async(h,m)=>{if(m.phoneEnrollmentInfo.captchaResponse===Tt){b((n==null?void 0:n.type)===kt,h,"argument-error");const f=await zn(h,m,n);return hs(h,f)}return hs(h,m)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{b(i.type==="signin",t,"internal-error");const o=((r=s.multiFactorHint)==null?void 0:r.uid)||s.multiFactorUid;b(o,t,"missing-multi-factor-info");const a={mfaPendingCredential:i.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await ze(t,a,"mfaSmsSignIn",async(m,f)=>{if(f.phoneSignInInfo.captchaResponse===Tt){b((n==null?void 0:n.type)===kt,m,"argument-error");const u=await zn(m,f,n);return ms(m,u)}return ms(m,f)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneResponseInfo.sessionInfo}}else{const i={phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await ze(t,i,"sendVerificationCode",async(l,h)=>{if(h.captchaResponse===Tt){b((n==null?void 0:n.type)===kt,l,"argument-error");const m=await zn(l,h,n);return ds(l,m)}return ds(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).sessionInfo}}finally{n==null||n._reset()}}async function zn(t,e,n){b(n.type===kt,t,"argument-error");const r=await n.verify();b(typeof r=="string",t,"argument-error");const s={...e};if("phoneEnrollmentInfo"in s){const i=s.phoneEnrollmentInfo.phoneNumber,o=s.phoneEnrollmentInfo.captchaResponse,a=s.phoneEnrollmentInfo.clientType,d=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:r,captchaResponse:o,clientType:a,recaptchaVersion:d}}),s}else if("phoneSignInInfo"in s){const i=s.phoneSignInInfo.captchaResponse,o=s.phoneSignInInfo.clientType,a=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:i,clientType:o,recaptchaVersion:a}}),s}else return Object.assign(s,{recaptchaToken:r}),s}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wt(t,e){return e?Te(e):(b(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xr extends vn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return rt(e,this._buildIdpRequest())}_linkToIdToken(e,n){return rt(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return rt(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function su(t){return ki(t.auth,new xr(t),t.bypassAuthState)}function iu(t){const{auth:e,user:n}=t;return b(n,e,"internal-error"),Td(n,new xr(t),t.bypassAuthState)}async function ou(t){const{auth:e,user:n}=t;return b(n,e,"internal-error"),Si(n,new xr(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fi{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const d={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(d))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return su;case"linkViaPopup":case"linkViaRedirect":return ou;case"reauthViaPopup":case"reauthViaRedirect":return iu;default:pe(this.auth,"internal-error")}}resolve(e){Ce(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ce(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const au=new $t(2e3,1e4);async function ym(t,e,n){if(Z(t.app))return Promise.reject(ue(t,"operation-not-supported-in-this-environment"));const r=ee(t);bn(t,e,ut);const s=Wt(r,n);return new Ve(r,"signInViaPopup",e,s).executeNotNull()}async function bm(t,e,n){const r=B(t);bn(r.auth,e,ut);const s=Wt(r.auth,n);return new Ve(r.auth,"linkViaPopup",e,s,r).executeNotNull()}class Ve extends Fi{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Ve.currentPopupAction&&Ve.currentPopupAction.cancel(),Ve.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return b(e,this.auth,"internal-error"),e}async onExecution(){Ce(this.filter.length===1,"Popup operations only handle one event");const e=Sn();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ue(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(ue(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Ve.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ue(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,au.get())};e()}}Ve.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cu="pendingRedirect",sn=new Map;class lu extends Fi{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=sn.get(this.auth._key());if(!e){try{const r=await du(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}sn.set(this.auth._key(),e)}return this.bypassAuthState||sn.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function du(t,e){const n=$i(e),r=Vi(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}async function Bi(t,e){return Vi(t)._set($i(e),"true")}function uu(t,e){sn.set(t._key(),e)}function Vi(t){return Te(t._redirectPersistence)}function $i(t){return nn(cu,t.config.apiKey,t.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wm(t,e,n){return hu(t,e,n)}async function hu(t,e,n){if(Z(t.app))return Promise.reject(oe(t));const r=ee(t);bn(t,e,ut),await r._initializationPromise;const s=Wt(r,n);return await Bi(s,r),s._openRedirect(r,e,"signInViaRedirect")}function vm(t,e,n){return fu(t,e,n)}async function fu(t,e,n){const r=B(t);bn(r.auth,e,ut),await r.auth._initializationPromise;const s=Wt(r.auth,n);await In(!1,r,e.providerId),await Bi(s,r.auth);const i=await pu(r);return s._openRedirect(r.auth,e,"linkViaRedirect",i)}async function _m(t,e){return await ee(t)._initializationPromise,zi(t,e,!1)}async function zi(t,e,n=!1){if(Z(t.app))return Promise.reject(oe(t));const r=ee(t),s=Wt(r,e),o=await new lu(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}async function pu(t){const e=Sn(`${t.uid}:::`);return t._redirectEventId=e,await t.auth._setRedirectUser(t),await t.auth._persistUserIfCurrent(t),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mu=10*60*1e3;class gu{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!yu(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!Hi(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(ue(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=mu&&this.cachedEventUids.clear(),this.cachedEventUids.has(gs(e))}saveEventToCache(e){this.cachedEventUids.add(gs(e)),this.lastProcessedEventTime=Date.now()}}function gs(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Hi({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function yu(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Hi(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bu(t,e={}){return q(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wu=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,vu=/^https?/;async function _u(t){if(t.config.emulator)return;const{authorizedDomains:e}=await bu(t);for(const n of e)try{if(xu(n))return}catch{}pe(t,"unauthorized-domain")}function xu(t){const e=Lt(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!vu.test(n))return!1;if(wu.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iu=new $t(3e4,6e4);function ys(){const t=G().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Eu(t){return new Promise((e,n)=>{var s,i,o;function r(){ys(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ys(),n(ue(t,"network-request-failed"))},timeout:Iu.get()})}if((i=(s=G().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=G().gapi)!=null&&o.load)r();else{const a=vi("iframefcb");return G()[a]=()=>{gapi.load?r():n(ue(t,"network-request-failed"))},br(`${Gl()}?onload=${a}`).catch(d=>n(d))}}).catch(e=>{throw on=null,e})}let on=null;function Tu(t){return on=on||Eu(t),on}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Su=new $t(5e3,15e3),ku="__/auth/iframe",Cu="emulator/auth/iframe",Pu={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Ru=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Au(t){const e=t.config;b(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?gr(e,Cu):`https://${t.config.authDomain}/${ku}`,r={apiKey:e.apiKey,appName:t.name,v:Vt},s=Ru.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${dt(r).slice(1)}`}async function Nu(t){const e=await Tu(t),n=G().gapi;return b(n,t,"internal-error"),e.open({where:document.body,url:Au(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Pu,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=ue(t,"network-request-failed"),a=G().setTimeout(()=>{i(o)},Su.get());function d(){G().clearTimeout(a),s(r)}r.ping(d).then(d,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lu={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Ou=500,Du=600,Mu="_blank",ju="http://localhost";class bs{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Uu(t,e,n,r=Ou,s=Du){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const d={...Lu,width:r.toString(),height:s.toString(),top:i,left:o},l=ae().toLowerCase();n&&(a=fi(l)?Mu:n),ui(l)&&(e=e||ju,d.scrollbars="yes");const h=Object.entries(d).reduce((f,[u,v])=>`${f}${u}=${v},`,"");if(Ml(l)&&a!=="_self")return Fu(e||"",a),new bs(null);const m=window.open(e||"",a,h);b(m,t,"popup-blocked");try{m.focus()}catch{}return new bs(m)}function Fu(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bu="__/auth/handler",Vu="emulator/auth/handler",$u=encodeURIComponent("fac");async function ws(t,e,n,r,s,i){b(t.config.authDomain,t,"auth-domain-config-required"),b(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Vt,eventId:s};if(e instanceof ut){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",tc(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,m]of Object.entries({}))o[h]=m}if(e instanceof ht){const h=e.getScopes().filter(m=>m!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const d=await t._getAppCheckToken(),l=d?`#${$u}=${encodeURIComponent(d)}`:"";return`${zu(t)}?${dt(a).slice(1)}${l}`}function zu({config:t}){return t.emulator?gr(t,Vu):`https://${t.authDomain}/${Bu}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hn="webStorageSupport";class Hu{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Li,this._completeRedirectFn=zi,this._overrideRedirectResult=uu}async _openPopup(e,n,r,s){var o;Ce((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await ws(e,n,r,Lt(),s);return Uu(e,i,Sn())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await ws(e,n,r,Lt(),s);return $d(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(Ce(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await Nu(e),r=new gu(e);return n.register("authEvent",s=>(b(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Hn,{type:Hn},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Hn];i!==void 0&&n(!!i),pe(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=_u(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return bi()||hi()||yr()}}const Wu=Hu;var vs="@firebase/auth",_s="1.12.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gu{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){b(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ku(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function qu(t){At(new ct("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;b(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const d={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:wi(t)},l=new $l(r,s,i,d);return rd(l,n),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),At(new ct("auth-internal",e=>{const n=ee(e.getProvider("auth").getImmediate());return(r=>new Gu(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),et(vs,_s,Ku(t)),et(vs,_s,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yu=5*60,Ju=qs("authIdTokenMaxAge")||Yu;let xs=null;const Xu=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>Ju)return;const s=n==null?void 0:n.token;xs!==s&&(xs=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function xm(t=rl()){const e=Zs(t,"auth");if(e.isInitialized())return e.getImmediate();const n=nd(t,{popupRedirectResolver:Wu,persistence:[Xd,Fd,Li]}),r=qs("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=Xu(i.toString());Md(n,o,()=>o(n.currentUser)),Dd(n,a=>o(a))}}const s=Fa("auth");return s&&sd(n,`http://${s}`),n}function Zu(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}zl({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=ue("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",Zu().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});qu("Browser");const Qu={apiKey:"AIzaSyBfy18pzstr5UGMh4ddRZhfB1mUu4VvzH4",authDomain:"clicktools-pro.firebaseapp.com",projectId:"clicktools-pro",storageBucket:"clicktools-pro.firebasestorage.app",messagingSenderId:"375898680830",appId:"1:375898680830:android:2413ec37c36d141eb864af"};sl().length===0&&Qs(Qu);var Wi,Is=Ms;Wi=Is.createRoot,Is.hydrateRoot;const eh=1,th=350;let Wn=0;function nh(){return Wn=(Wn+1)%Number.MAX_SAFE_INTEGER,Wn.toString()}const Gn=new Map,Kn=new Map,Es=t=>{if(Gn.has(t))return;const e=setTimeout(()=>{Gn.delete(t),Ct({type:"REMOVE_TOAST",toastId:t})},th);Gn.set(t,e)},rh=(t,e)=>{switch(e.type){case"ADD_TOAST":return{...t,toasts:[e.toast,...t.toasts].slice(0,eh)};case"UPDATE_TOAST":return{...t,toasts:t.toasts.map(n=>n.id===e.toast.id?{...n,...e.toast}:n)};case"DISMISS_TOAST":{const{toastId:n}=e;return n?Es(n):t.toasts.forEach(r=>{Es(r.id)}),{...t,toasts:t.toasts.map(r=>r.id===n||n===void 0?{...r,open:!1}:r)}}case"REMOVE_TOAST":return e.toastId===void 0?{...t,toasts:[]}:{...t,toasts:t.toasts.filter(n=>n.id!==e.toastId)}}},an=[];let cn={toasts:[]};function Ct(t){cn=rh(cn,t),an.forEach(e=>{e(cn)})}function Ir({...t}){const e=nh(),n=t.duration??2500,r=i=>Ct({type:"UPDATE_TOAST",toast:{...i,id:e}}),s=()=>{const i=Kn.get(e);i&&(clearTimeout(i),Kn.delete(e)),Ct({type:"DISMISS_TOAST",toastId:e})};if(Ct({type:"ADD_TOAST",toast:{...t,duration:n,id:e,open:!0,onOpenChange:i=>{i||s()}}}),n>0){const i=setTimeout(()=>s(),n);Kn.set(e,i)}return{id:e,dismiss:s,update:r}}function sh(){const[t,e]=p.useState(cn);return p.useEffect(()=>(an.push(e),()=>{const n=an.indexOf(e);n>-1&&an.splice(n,1)}),[]),{...t,toast:Ir,dismiss:n=>Ct({type:"DISMISS_TOAST",toastId:n})}}var Er="ToastProvider",[Tr,ih,oh]=ra("Toast"),[Gi,Im]=sa("Toast",[oh]),[ah,Cn]=Gi(Er),Ki=t=>{const{__scopeToast:e,label:n="Notification",duration:r=5e3,swipeDirection:s="right",swipeThreshold:i=50,children:o}=t,[a,d]=p.useState(null),[l,h]=p.useState(0),m=p.useRef(!1),f=p.useRef(!1);return n.trim()||console.error(`Invalid prop \`label\` supplied to \`${Er}\`. Expected non-empty \`string\`.`),c.jsx(Tr.Provider,{scope:e,children:c.jsx(ah,{scope:e,label:n,duration:r,swipeDirection:s,swipeThreshold:i,toastCount:l,viewport:a,onViewportChange:d,onToastAdd:p.useCallback(()=>h(u=>u+1),[]),onToastRemove:p.useCallback(()=>h(u=>u-1),[]),isFocusedToastEscapeKeyDownRef:m,isClosePausedRef:f,children:o})})};Ki.displayName=Er;var qi="ToastViewport",ch=["F8"],sr="toast.viewportPause",ir="toast.viewportResume",Yi=p.forwardRef((t,e)=>{const{__scopeToast:n,hotkey:r=ch,label:s="Notifications ({hotkey})",...i}=t,o=Cn(qi,n),a=ih(n),d=p.useRef(null),l=p.useRef(null),h=p.useRef(null),m=p.useRef(null),f=js(e,m,o.onViewportChange),u=r.join("+").replace(/Key/g,"").replace(/Digit/g,""),v=o.toastCount>0;p.useEffect(()=>{const y=x=>{var E;r.length!==0&&r.every(R=>x[R]||x.code===R)&&((E=m.current)==null||E.focus())};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[r]),p.useEffect(()=>{const y=d.current,x=m.current;if(v&&y&&x){const I=()=>{if(!o.isClosePausedRef.current){const O=new CustomEvent(sr);x.dispatchEvent(O),o.isClosePausedRef.current=!0}},E=()=>{if(o.isClosePausedRef.current){const O=new CustomEvent(ir);x.dispatchEvent(O),o.isClosePausedRef.current=!1}},R=O=>{!y.contains(O.relatedTarget)&&E()},N=()=>{y.contains(document.activeElement)||E()};return y.addEventListener("focusin",I),y.addEventListener("focusout",R),y.addEventListener("pointermove",I),y.addEventListener("pointerleave",N),window.addEventListener("blur",I),window.addEventListener("focus",E),()=>{y.removeEventListener("focusin",I),y.removeEventListener("focusout",R),y.removeEventListener("pointermove",I),y.removeEventListener("pointerleave",N),window.removeEventListener("blur",I),window.removeEventListener("focus",E)}}},[v,o.isClosePausedRef]);const g=p.useCallback(({tabbingDirection:y})=>{const I=a().map(E=>{const R=E.ref.current,N=[R,..._h(R)];return y==="forwards"?N:N.reverse()});return(y==="forwards"?I.reverse():I).flat()},[a]);return p.useEffect(()=>{const y=m.current;if(y){const x=I=>{var N,O,Y;const E=I.altKey||I.ctrlKey||I.metaKey;if(I.key==="Tab"&&!E){const te=document.activeElement,ne=I.shiftKey;if(I.target===y&&ne){(N=l.current)==null||N.focus();return}const T=g({tabbingDirection:ne?"backwards":"forwards"}),S=T.findIndex(_=>_===te);qn(T.slice(S+1))?I.preventDefault():ne?(O=l.current)==null||O.focus():(Y=h.current)==null||Y.focus()}};return y.addEventListener("keydown",x),()=>y.removeEventListener("keydown",x)}},[a,g]),c.jsxs(ia,{ref:d,role:"region","aria-label":s.replace("{hotkey}",u),tabIndex:-1,style:{pointerEvents:v?void 0:"none"},children:[v&&c.jsx(or,{ref:l,onFocusFromOutsideViewport:()=>{const y=g({tabbingDirection:"forwards"});qn(y)}}),c.jsx(Tr.Slot,{scope:n,children:c.jsx(lt.ol,{tabIndex:-1,...i,ref:f})}),v&&c.jsx(or,{ref:h,onFocusFromOutsideViewport:()=>{const y=g({tabbingDirection:"backwards"});qn(y)}})]})});Yi.displayName=qi;var Ji="ToastFocusProxy",or=p.forwardRef((t,e)=>{const{__scopeToast:n,onFocusFromOutsideViewport:r,...s}=t,i=Cn(Ji,n);return c.jsx(Us,{"aria-hidden":!0,tabIndex:0,...s,ref:e,style:{position:"fixed"},onFocus:o=>{var l;const a=o.relatedTarget;!((l=i.viewport)!=null&&l.contains(a))&&r()}})});or.displayName=Ji;var Gt="Toast",lh="toast.swipeStart",dh="toast.swipeMove",uh="toast.swipeCancel",hh="toast.swipeEnd",Xi=p.forwardRef((t,e)=>{const{forceMount:n,open:r,defaultOpen:s,onOpenChange:i,...o}=t,[a,d]=oa({prop:r,defaultProp:s??!0,onChange:i,caller:Gt});return c.jsx(aa,{present:n||a,children:c.jsx(mh,{open:a,...o,ref:e,onClose:()=>d(!1),onPause:ln(t.onPause),onResume:ln(t.onResume),onSwipeStart:ve(t.onSwipeStart,l=>{l.currentTarget.setAttribute("data-swipe","start")}),onSwipeMove:ve(t.onSwipeMove,l=>{const{x:h,y:m}=l.detail.delta;l.currentTarget.setAttribute("data-swipe","move"),l.currentTarget.style.setProperty("--radix-toast-swipe-move-x",`${h}px`),l.currentTarget.style.setProperty("--radix-toast-swipe-move-y",`${m}px`)}),onSwipeCancel:ve(t.onSwipeCancel,l=>{l.currentTarget.setAttribute("data-swipe","cancel"),l.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),l.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),l.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),l.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")}),onSwipeEnd:ve(t.onSwipeEnd,l=>{const{x:h,y:m}=l.detail.delta;l.currentTarget.setAttribute("data-swipe","end"),l.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),l.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),l.currentTarget.style.setProperty("--radix-toast-swipe-end-x",`${h}px`),l.currentTarget.style.setProperty("--radix-toast-swipe-end-y",`${m}px`),d(!1)})})})});Xi.displayName=Gt;var[fh,ph]=Gi(Gt,{onClose(){}}),mh=p.forwardRef((t,e)=>{const{__scopeToast:n,type:r="foreground",duration:s,open:i,onClose:o,onEscapeKeyDown:a,onPause:d,onResume:l,onSwipeStart:h,onSwipeMove:m,onSwipeCancel:f,onSwipeEnd:u,...v}=t,g=Cn(Gt,n),[y,x]=p.useState(null),I=js(e,_=>x(_)),E=p.useRef(null),R=p.useRef(null),N=s||g.duration,O=p.useRef(0),Y=p.useRef(N),te=p.useRef(0),{onToastAdd:ne,onToastRemove:he}=g,re=ln(()=>{var U;(y==null?void 0:y.contains(document.activeElement))&&((U=g.viewport)==null||U.focus()),o()}),T=p.useCallback(_=>{!_||_===1/0||(window.clearTimeout(te.current),O.current=new Date().getTime(),te.current=window.setTimeout(re,_))},[re]);p.useEffect(()=>{const _=g.viewport;if(_){const U=()=>{T(Y.current),l==null||l()},z=()=>{const W=new Date().getTime()-O.current;Y.current=Y.current-W,window.clearTimeout(te.current),d==null||d()};return _.addEventListener(sr,z),_.addEventListener(ir,U),()=>{_.removeEventListener(sr,z),_.removeEventListener(ir,U)}}},[g.viewport,N,d,l,T]),p.useEffect(()=>{i&&!g.isClosePausedRef.current&&T(N)},[i,N,g.isClosePausedRef,T]),p.useEffect(()=>(ne(),()=>he()),[ne,he]);const S=p.useMemo(()=>y?so(y):null,[y]);return g.viewport?c.jsxs(c.Fragment,{children:[S&&c.jsx(gh,{__scopeToast:n,role:"status","aria-live":r==="foreground"?"assertive":"polite","aria-atomic":!0,children:S}),c.jsx(fh,{scope:n,onClose:re,children:Ms.createPortal(c.jsx(Tr.ItemSlot,{scope:n,children:c.jsx(ca,{asChild:!0,onEscapeKeyDown:ve(a,()=>{g.isFocusedToastEscapeKeyDownRef.current||re(),g.isFocusedToastEscapeKeyDownRef.current=!1}),children:c.jsx(lt.li,{role:"status","aria-live":"off","aria-atomic":!0,tabIndex:0,"data-state":i?"open":"closed","data-swipe-direction":g.swipeDirection,...v,ref:I,style:{userSelect:"none",touchAction:"none",...t.style},onKeyDown:ve(t.onKeyDown,_=>{_.key==="Escape"&&(a==null||a(_.nativeEvent),_.nativeEvent.defaultPrevented||(g.isFocusedToastEscapeKeyDownRef.current=!0,re()))}),onPointerDown:ve(t.onPointerDown,_=>{_.button===0&&(E.current={x:_.clientX,y:_.clientY})}),onPointerMove:ve(t.onPointerMove,_=>{if(!E.current)return;const U=_.clientX-E.current.x,z=_.clientY-E.current.y,W=!!R.current,se=["left","right"].includes(g.swipeDirection),k=["left","up"].includes(g.swipeDirection)?Math.min:Math.max,J=se?k(0,U):0,ie=se?0:k(0,z),A=_.pointerType==="touch"?10:2,L={x:J,y:ie},j={originalEvent:_,delta:L};W?(R.current=L,Xt(dh,m,j,{discrete:!1})):Ts(L,g.swipeDirection,A)?(R.current=L,Xt(lh,h,j,{discrete:!1}),_.target.setPointerCapture(_.pointerId)):(Math.abs(U)>A||Math.abs(z)>A)&&(E.current=null)}),onPointerUp:ve(t.onPointerUp,_=>{const U=R.current,z=_.target;if(z.hasPointerCapture(_.pointerId)&&z.releasePointerCapture(_.pointerId),R.current=null,E.current=null,U){const W=_.currentTarget,se={originalEvent:_,delta:U};Ts(U,g.swipeDirection,g.swipeThreshold)?Xt(hh,u,se,{discrete:!0}):Xt(uh,f,se,{discrete:!0}),W.addEventListener("click",k=>k.preventDefault(),{once:!0})}})})})}),g.viewport)})]}):null}),gh=t=>{const{__scopeToast:e,children:n,...r}=t,s=Cn(Gt,e),[i,o]=p.useState(!1),[a,d]=p.useState(!1);return wh(()=>o(!0)),p.useEffect(()=>{const l=window.setTimeout(()=>d(!0),1e3);return()=>window.clearTimeout(l)},[]),a?null:c.jsx(la,{asChild:!0,children:c.jsx(Us,{...r,children:i&&c.jsxs(c.Fragment,{children:[s.label," ",n]})})})},yh="ToastTitle",Zi=p.forwardRef((t,e)=>{const{__scopeToast:n,...r}=t;return c.jsx(lt.div,{...r,ref:e})});Zi.displayName=yh;var bh="ToastDescription",Qi=p.forwardRef((t,e)=>{const{__scopeToast:n,...r}=t;return c.jsx(lt.div,{...r,ref:e})});Qi.displayName=bh;var eo="ToastAction",to=p.forwardRef((t,e)=>{const{altText:n,...r}=t;return n.trim()?c.jsx(ro,{altText:n,asChild:!0,children:c.jsx(Sr,{...r,ref:e})}):(console.error(`Invalid prop \`altText\` supplied to \`${eo}\`. Expected non-empty \`string\`.`),null)});to.displayName=eo;var no="ToastClose",Sr=p.forwardRef((t,e)=>{const{__scopeToast:n,...r}=t,s=ph(no,n);return c.jsx(ro,{asChild:!0,children:c.jsx(lt.button,{type:"button",...r,ref:e,onClick:ve(t.onClick,s.onClose)})})});Sr.displayName=no;var ro=p.forwardRef((t,e)=>{const{__scopeToast:n,altText:r,...s}=t;return c.jsx(lt.div,{"data-radix-toast-announce-exclude":"","data-radix-toast-announce-alt":r||void 0,...s,ref:e})});function so(t){const e=[];return Array.from(t.childNodes).forEach(r=>{if(r.nodeType===r.TEXT_NODE&&r.textContent&&e.push(r.textContent),vh(r)){const s=r.ariaHidden||r.hidden||r.style.display==="none",i=r.dataset.radixToastAnnounceExclude==="";if(!s)if(i){const o=r.dataset.radixToastAnnounceAlt;o&&e.push(o)}else e.push(...so(r))}}),e}function Xt(t,e,n,{discrete:r}){const s=n.originalEvent.currentTarget,i=new CustomEvent(t,{bubbles:!0,cancelable:!0,detail:n});e&&s.addEventListener(t,e,{once:!0}),r?ua(s,i):s.dispatchEvent(i)}var Ts=(t,e,n=0)=>{const r=Math.abs(t.x),s=Math.abs(t.y),i=r>s;return e==="left"||e==="right"?i&&r>n:!i&&s>n};function wh(t=()=>{}){const e=ln(t);da(()=>{let n=0,r=0;return n=window.requestAnimationFrame(()=>r=window.requestAnimationFrame(e)),()=>{window.cancelAnimationFrame(n),window.cancelAnimationFrame(r)}},[e])}function vh(t){return t.nodeType===t.ELEMENT_NODE}function _h(t){const e=[],n=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT,{acceptNode:r=>{const s=r.tagName==="INPUT"&&r.type==="hidden";return r.disabled||r.hidden||s?NodeFilter.FILTER_SKIP:r.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});for(;n.nextNode();)e.push(n.currentNode);return e}function qn(t){const e=document.activeElement;return t.some(n=>n===e?!0:(n.focus(),document.activeElement!==e))}var xh=Ki,io=Yi,oo=Xi,ao=Zi,co=Qi,lo=to,uo=Sr;function ho(t){var e,n,r="";if(typeof t=="string"||typeof t=="number")r+=t;else if(typeof t=="object")if(Array.isArray(t)){var s=t.length;for(e=0;e<s;e++)t[e]&&(n=ho(t[e]))&&(r&&(r+=" "),r+=n)}else for(n in t)t[n]&&(r&&(r+=" "),r+=n);return r}function fo(){for(var t,e,n=0,r="",s=arguments.length;n<s;n++)(t=arguments[n])&&(e=ho(t))&&(r&&(r+=" "),r+=e);return r}const Ss=t=>typeof t=="boolean"?`${t}`:t===0?"0":t,ks=fo,po=(t,e)=>n=>{var r;if((e==null?void 0:e.variants)==null)return ks(t,n==null?void 0:n.class,n==null?void 0:n.className);const{variants:s,defaultVariants:i}=e,o=Object.keys(s).map(l=>{const h=n==null?void 0:n[l],m=i==null?void 0:i[l];if(h===null)return null;const f=Ss(h)||Ss(m);return s[l][f]}),a=n&&Object.entries(n).reduce((l,h)=>{let[m,f]=h;return f===void 0||(l[m]=f),l},{}),d=e==null||(r=e.compoundVariants)===null||r===void 0?void 0:r.reduce((l,h)=>{let{class:m,className:f,...u}=h;return Object.entries(u).every(v=>{let[g,y]=v;return Array.isArray(y)?y.includes({...i,...a}[g]):{...i,...a}[g]===y})?[...l,m,f]:l},[]);return ks(t,o,d,n==null?void 0:n.class,n==null?void 0:n.className)},kr="-",Ih=t=>{const e=Th(t),{conflictingClassGroups:n,conflictingClassGroupModifiers:r}=t;return{getClassGroupId:o=>{const a=o.split(kr);return a[0]===""&&a.length!==1&&a.shift(),mo(a,e)||Eh(o)},getConflictingClassGroupIds:(o,a)=>{const d=n[o]||[];return a&&r[o]?[...d,...r[o]]:d}}},mo=(t,e)=>{var o;if(t.length===0)return e.classGroupId;const n=t[0],r=e.nextPart.get(n),s=r?mo(t.slice(1),r):void 0;if(s)return s;if(e.validators.length===0)return;const i=t.join(kr);return(o=e.validators.find(({validator:a})=>a(i)))==null?void 0:o.classGroupId},Cs=/^\[(.+)\]$/,Eh=t=>{if(Cs.test(t)){const e=Cs.exec(t)[1],n=e==null?void 0:e.substring(0,e.indexOf(":"));if(n)return"arbitrary.."+n}},Th=t=>{const{theme:e,prefix:n}=t,r={nextPart:new Map,validators:[]};return kh(Object.entries(t.classGroups),n).forEach(([i,o])=>{ar(o,r,i,e)}),r},ar=(t,e,n,r)=>{t.forEach(s=>{if(typeof s=="string"){const i=s===""?e:Ps(e,s);i.classGroupId=n;return}if(typeof s=="function"){if(Sh(s)){ar(s(r),e,n,r);return}e.validators.push({validator:s,classGroupId:n});return}Object.entries(s).forEach(([i,o])=>{ar(o,Ps(e,i),n,r)})})},Ps=(t,e)=>{let n=t;return e.split(kr).forEach(r=>{n.nextPart.has(r)||n.nextPart.set(r,{nextPart:new Map,validators:[]}),n=n.nextPart.get(r)}),n},Sh=t=>t.isThemeGetter,kh=(t,e)=>e?t.map(([n,r])=>{const s=r.map(i=>typeof i=="string"?e+i:typeof i=="object"?Object.fromEntries(Object.entries(i).map(([o,a])=>[e+o,a])):i);return[n,s]}):t,Ch=t=>{if(t<1)return{get:()=>{},set:()=>{}};let e=0,n=new Map,r=new Map;const s=(i,o)=>{n.set(i,o),e++,e>t&&(e=0,r=n,n=new Map)};return{get(i){let o=n.get(i);if(o!==void 0)return o;if((o=r.get(i))!==void 0)return s(i,o),o},set(i,o){n.has(i)?n.set(i,o):s(i,o)}}},go="!",Ph=t=>{const{separator:e,experimentalParseClassName:n}=t,r=e.length===1,s=e[0],i=e.length,o=a=>{const d=[];let l=0,h=0,m;for(let y=0;y<a.length;y++){let x=a[y];if(l===0){if(x===s&&(r||a.slice(y,y+i)===e)){d.push(a.slice(h,y)),h=y+i;continue}if(x==="/"){m=y;continue}}x==="["?l++:x==="]"&&l--}const f=d.length===0?a:a.substring(h),u=f.startsWith(go),v=u?f.substring(1):f,g=m&&m>h?m-h:void 0;return{modifiers:d,hasImportantModifier:u,baseClassName:v,maybePostfixModifierPosition:g}};return n?a=>n({className:a,parseClassName:o}):o},Rh=t=>{if(t.length<=1)return t;const e=[];let n=[];return t.forEach(r=>{r[0]==="["?(e.push(...n.sort(),r),n=[]):n.push(r)}),e.push(...n.sort()),e},Ah=t=>({cache:Ch(t.cacheSize),parseClassName:Ph(t),...Ih(t)}),Nh=/\s+/,Lh=(t,e)=>{const{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:s}=e,i=[],o=t.trim().split(Nh);let a="";for(let d=o.length-1;d>=0;d-=1){const l=o[d],{modifiers:h,hasImportantModifier:m,baseClassName:f,maybePostfixModifierPosition:u}=n(l);let v=!!u,g=r(v?f.substring(0,u):f);if(!g){if(!v){a=l+(a.length>0?" "+a:a);continue}if(g=r(f),!g){a=l+(a.length>0?" "+a:a);continue}v=!1}const y=Rh(h).join(":"),x=m?y+go:y,I=x+g;if(i.includes(I))continue;i.push(I);const E=s(g,v);for(let R=0;R<E.length;++R){const N=E[R];i.push(x+N)}a=l+(a.length>0?" "+a:a)}return a};function Oh(){let t=0,e,n,r="";for(;t<arguments.length;)(e=arguments[t++])&&(n=yo(e))&&(r&&(r+=" "),r+=n);return r}const yo=t=>{if(typeof t=="string")return t;let e,n="";for(let r=0;r<t.length;r++)t[r]&&(e=yo(t[r]))&&(n&&(n+=" "),n+=e);return n};function Dh(t,...e){let n,r,s,i=o;function o(d){const l=e.reduce((h,m)=>m(h),t());return n=Ah(l),r=n.cache.get,s=n.cache.set,i=a,a(d)}function a(d){const l=r(d);if(l)return l;const h=Lh(d,n);return s(d,h),h}return function(){return i(Oh.apply(null,arguments))}}const F=t=>{const e=n=>n[t]||[];return e.isThemeGetter=!0,e},bo=/^\[(?:([a-z-]+):)?(.+)\]$/i,Mh=/^\d+\/\d+$/,jh=new Set(["px","full","screen"]),Uh=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Fh=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,Bh=/^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,Vh=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,$h=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,Ie=t=>it(t)||jh.has(t)||Mh.test(t),De=t=>ft(t,"length",Jh),it=t=>!!t&&!Number.isNaN(Number(t)),Yn=t=>ft(t,"number",it),bt=t=>!!t&&Number.isInteger(Number(t)),zh=t=>t.endsWith("%")&&it(t.slice(0,-1)),P=t=>bo.test(t),Me=t=>Uh.test(t),Hh=new Set(["length","size","percentage"]),Wh=t=>ft(t,Hh,wo),Gh=t=>ft(t,"position",wo),Kh=new Set(["image","url"]),qh=t=>ft(t,Kh,Zh),Yh=t=>ft(t,"",Xh),wt=()=>!0,ft=(t,e,n)=>{const r=bo.exec(t);return r?r[1]?typeof e=="string"?r[1]===e:e.has(r[1]):n(r[2]):!1},Jh=t=>Fh.test(t)&&!Bh.test(t),wo=()=>!1,Xh=t=>Vh.test(t),Zh=t=>$h.test(t),Qh=()=>{const t=F("colors"),e=F("spacing"),n=F("blur"),r=F("brightness"),s=F("borderColor"),i=F("borderRadius"),o=F("borderSpacing"),a=F("borderWidth"),d=F("contrast"),l=F("grayscale"),h=F("hueRotate"),m=F("invert"),f=F("gap"),u=F("gradientColorStops"),v=F("gradientColorStopPositions"),g=F("inset"),y=F("margin"),x=F("opacity"),I=F("padding"),E=F("saturate"),R=F("scale"),N=F("sepia"),O=F("skew"),Y=F("space"),te=F("translate"),ne=()=>["auto","contain","none"],he=()=>["auto","hidden","clip","visible","scroll"],re=()=>["auto",P,e],T=()=>[P,e],S=()=>["",Ie,De],_=()=>["auto",it,P],U=()=>["bottom","center","left","left-bottom","left-top","right","right-bottom","right-top","top"],z=()=>["solid","dashed","dotted","double","none"],W=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],se=()=>["start","end","center","between","around","evenly","stretch"],k=()=>["","0",P],J=()=>["auto","avoid","all","avoid-page","page","left","right","column"],ie=()=>[it,P];return{cacheSize:500,separator:":",theme:{colors:[wt],spacing:[Ie,De],blur:["none","",Me,P],brightness:ie(),borderColor:[t],borderRadius:["none","","full",Me,P],borderSpacing:T(),borderWidth:S(),contrast:ie(),grayscale:k(),hueRotate:ie(),invert:k(),gap:T(),gradientColorStops:[t],gradientColorStopPositions:[zh,De],inset:re(),margin:re(),opacity:ie(),padding:T(),saturate:ie(),scale:ie(),sepia:k(),skew:ie(),space:T(),translate:T()},classGroups:{aspect:[{aspect:["auto","square","video",P]}],container:["container"],columns:[{columns:[Me]}],"break-after":[{"break-after":J()}],"break-before":[{"break-before":J()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:[...U(),P]}],overflow:[{overflow:he()}],"overflow-x":[{"overflow-x":he()}],"overflow-y":[{"overflow-y":he()}],overscroll:[{overscroll:ne()}],"overscroll-x":[{"overscroll-x":ne()}],"overscroll-y":[{"overscroll-y":ne()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:[g]}],"inset-x":[{"inset-x":[g]}],"inset-y":[{"inset-y":[g]}],start:[{start:[g]}],end:[{end:[g]}],top:[{top:[g]}],right:[{right:[g]}],bottom:[{bottom:[g]}],left:[{left:[g]}],visibility:["visible","invisible","collapse"],z:[{z:["auto",bt,P]}],basis:[{basis:re()}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["wrap","wrap-reverse","nowrap"]}],flex:[{flex:["1","auto","initial","none",P]}],grow:[{grow:k()}],shrink:[{shrink:k()}],order:[{order:["first","last","none",bt,P]}],"grid-cols":[{"grid-cols":[wt]}],"col-start-end":[{col:["auto",{span:["full",bt,P]},P]}],"col-start":[{"col-start":_()}],"col-end":[{"col-end":_()}],"grid-rows":[{"grid-rows":[wt]}],"row-start-end":[{row:["auto",{span:[bt,P]},P]}],"row-start":[{"row-start":_()}],"row-end":[{"row-end":_()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":["auto","min","max","fr",P]}],"auto-rows":[{"auto-rows":["auto","min","max","fr",P]}],gap:[{gap:[f]}],"gap-x":[{"gap-x":[f]}],"gap-y":[{"gap-y":[f]}],"justify-content":[{justify:["normal",...se()]}],"justify-items":[{"justify-items":["start","end","center","stretch"]}],"justify-self":[{"justify-self":["auto","start","end","center","stretch"]}],"align-content":[{content:["normal",...se(),"baseline"]}],"align-items":[{items:["start","end","center","baseline","stretch"]}],"align-self":[{self:["auto","start","end","center","stretch","baseline"]}],"place-content":[{"place-content":[...se(),"baseline"]}],"place-items":[{"place-items":["start","end","center","baseline","stretch"]}],"place-self":[{"place-self":["auto","start","end","center","stretch"]}],p:[{p:[I]}],px:[{px:[I]}],py:[{py:[I]}],ps:[{ps:[I]}],pe:[{pe:[I]}],pt:[{pt:[I]}],pr:[{pr:[I]}],pb:[{pb:[I]}],pl:[{pl:[I]}],m:[{m:[y]}],mx:[{mx:[y]}],my:[{my:[y]}],ms:[{ms:[y]}],me:[{me:[y]}],mt:[{mt:[y]}],mr:[{mr:[y]}],mb:[{mb:[y]}],ml:[{ml:[y]}],"space-x":[{"space-x":[Y]}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":[Y]}],"space-y-reverse":["space-y-reverse"],w:[{w:["auto","min","max","fit","svw","lvw","dvw",P,e]}],"min-w":[{"min-w":[P,e,"min","max","fit"]}],"max-w":[{"max-w":[P,e,"none","full","min","max","fit","prose",{screen:[Me]},Me]}],h:[{h:[P,e,"auto","min","max","fit","svh","lvh","dvh"]}],"min-h":[{"min-h":[P,e,"min","max","fit","svh","lvh","dvh"]}],"max-h":[{"max-h":[P,e,"min","max","fit","svh","lvh","dvh"]}],size:[{size:[P,e,"auto","min","max","fit"]}],"font-size":[{text:["base",Me,De]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:["thin","extralight","light","normal","medium","semibold","bold","extrabold","black",Yn]}],"font-family":[{font:[wt]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:["tighter","tight","normal","wide","wider","widest",P]}],"line-clamp":[{"line-clamp":["none",it,Yn]}],leading:[{leading:["none","tight","snug","normal","relaxed","loose",Ie,P]}],"list-image":[{"list-image":["none",P]}],"list-style-type":[{list:["none","disc","decimal",P]}],"list-style-position":[{list:["inside","outside"]}],"placeholder-color":[{placeholder:[t]}],"placeholder-opacity":[{"placeholder-opacity":[x]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"text-color":[{text:[t]}],"text-opacity":[{"text-opacity":[x]}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...z(),"wavy"]}],"text-decoration-thickness":[{decoration:["auto","from-font",Ie,De]}],"underline-offset":[{"underline-offset":["auto",Ie,P]}],"text-decoration-color":[{decoration:[t]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:T()}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",P]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",P]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-opacity":[{"bg-opacity":[x]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:[...U(),Gh]}],"bg-repeat":[{bg:["no-repeat",{repeat:["","x","y","round","space"]}]}],"bg-size":[{bg:["auto","cover","contain",Wh]}],"bg-image":[{bg:["none",{"gradient-to":["t","tr","r","br","b","bl","l","tl"]},qh]}],"bg-color":[{bg:[t]}],"gradient-from-pos":[{from:[v]}],"gradient-via-pos":[{via:[v]}],"gradient-to-pos":[{to:[v]}],"gradient-from":[{from:[u]}],"gradient-via":[{via:[u]}],"gradient-to":[{to:[u]}],rounded:[{rounded:[i]}],"rounded-s":[{"rounded-s":[i]}],"rounded-e":[{"rounded-e":[i]}],"rounded-t":[{"rounded-t":[i]}],"rounded-r":[{"rounded-r":[i]}],"rounded-b":[{"rounded-b":[i]}],"rounded-l":[{"rounded-l":[i]}],"rounded-ss":[{"rounded-ss":[i]}],"rounded-se":[{"rounded-se":[i]}],"rounded-ee":[{"rounded-ee":[i]}],"rounded-es":[{"rounded-es":[i]}],"rounded-tl":[{"rounded-tl":[i]}],"rounded-tr":[{"rounded-tr":[i]}],"rounded-br":[{"rounded-br":[i]}],"rounded-bl":[{"rounded-bl":[i]}],"border-w":[{border:[a]}],"border-w-x":[{"border-x":[a]}],"border-w-y":[{"border-y":[a]}],"border-w-s":[{"border-s":[a]}],"border-w-e":[{"border-e":[a]}],"border-w-t":[{"border-t":[a]}],"border-w-r":[{"border-r":[a]}],"border-w-b":[{"border-b":[a]}],"border-w-l":[{"border-l":[a]}],"border-opacity":[{"border-opacity":[x]}],"border-style":[{border:[...z(),"hidden"]}],"divide-x":[{"divide-x":[a]}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":[a]}],"divide-y-reverse":["divide-y-reverse"],"divide-opacity":[{"divide-opacity":[x]}],"divide-style":[{divide:z()}],"border-color":[{border:[s]}],"border-color-x":[{"border-x":[s]}],"border-color-y":[{"border-y":[s]}],"border-color-s":[{"border-s":[s]}],"border-color-e":[{"border-e":[s]}],"border-color-t":[{"border-t":[s]}],"border-color-r":[{"border-r":[s]}],"border-color-b":[{"border-b":[s]}],"border-color-l":[{"border-l":[s]}],"divide-color":[{divide:[s]}],"outline-style":[{outline:["",...z()]}],"outline-offset":[{"outline-offset":[Ie,P]}],"outline-w":[{outline:[Ie,De]}],"outline-color":[{outline:[t]}],"ring-w":[{ring:S()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:[t]}],"ring-opacity":[{"ring-opacity":[x]}],"ring-offset-w":[{"ring-offset":[Ie,De]}],"ring-offset-color":[{"ring-offset":[t]}],shadow:[{shadow:["","inner","none",Me,Yh]}],"shadow-color":[{shadow:[wt]}],opacity:[{opacity:[x]}],"mix-blend":[{"mix-blend":[...W(),"plus-lighter","plus-darker"]}],"bg-blend":[{"bg-blend":W()}],filter:[{filter:["","none"]}],blur:[{blur:[n]}],brightness:[{brightness:[r]}],contrast:[{contrast:[d]}],"drop-shadow":[{"drop-shadow":["","none",Me,P]}],grayscale:[{grayscale:[l]}],"hue-rotate":[{"hue-rotate":[h]}],invert:[{invert:[m]}],saturate:[{saturate:[E]}],sepia:[{sepia:[N]}],"backdrop-filter":[{"backdrop-filter":["","none"]}],"backdrop-blur":[{"backdrop-blur":[n]}],"backdrop-brightness":[{"backdrop-brightness":[r]}],"backdrop-contrast":[{"backdrop-contrast":[d]}],"backdrop-grayscale":[{"backdrop-grayscale":[l]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[h]}],"backdrop-invert":[{"backdrop-invert":[m]}],"backdrop-opacity":[{"backdrop-opacity":[x]}],"backdrop-saturate":[{"backdrop-saturate":[E]}],"backdrop-sepia":[{"backdrop-sepia":[N]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":[o]}],"border-spacing-x":[{"border-spacing-x":[o]}],"border-spacing-y":[{"border-spacing-y":[o]}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["none","all","","colors","opacity","shadow","transform",P]}],duration:[{duration:ie()}],ease:[{ease:["linear","in","out","in-out",P]}],delay:[{delay:ie()}],animate:[{animate:["none","spin","ping","pulse","bounce",P]}],transform:[{transform:["","gpu","none"]}],scale:[{scale:[R]}],"scale-x":[{"scale-x":[R]}],"scale-y":[{"scale-y":[R]}],rotate:[{rotate:[bt,P]}],"translate-x":[{"translate-x":[te]}],"translate-y":[{"translate-y":[te]}],"skew-x":[{"skew-x":[O]}],"skew-y":[{"skew-y":[O]}],"transform-origin":[{origin:["center","top","top-right","right","bottom-right","bottom","bottom-left","left","top-left",P]}],accent:[{accent:["auto",t]}],appearance:[{appearance:["none","auto"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",P]}],"caret-color":[{caret:[t]}],"pointer-events":[{"pointer-events":["none","auto"]}],resize:[{resize:["none","y","x",""]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scroll-m":[{"scroll-m":T()}],"scroll-mx":[{"scroll-mx":T()}],"scroll-my":[{"scroll-my":T()}],"scroll-ms":[{"scroll-ms":T()}],"scroll-me":[{"scroll-me":T()}],"scroll-mt":[{"scroll-mt":T()}],"scroll-mr":[{"scroll-mr":T()}],"scroll-mb":[{"scroll-mb":T()}],"scroll-ml":[{"scroll-ml":T()}],"scroll-p":[{"scroll-p":T()}],"scroll-px":[{"scroll-px":T()}],"scroll-py":[{"scroll-py":T()}],"scroll-ps":[{"scroll-ps":T()}],"scroll-pe":[{"scroll-pe":T()}],"scroll-pt":[{"scroll-pt":T()}],"scroll-pr":[{"scroll-pr":T()}],"scroll-pb":[{"scroll-pb":T()}],"scroll-pl":[{"scroll-pl":T()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",P]}],fill:[{fill:[t,"none"]}],"stroke-w":[{stroke:[Ie,De,Yn]}],stroke:[{stroke:[t,"none"]}],sr:["sr-only","not-sr-only"],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-s","border-w-e","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-s","border-color-e","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]}}},ef=Dh(Qh);function $(...t){return ef(fo(t))}const tf=xh,vo=p.forwardRef(({className:t,...e},n)=>c.jsx(io,{ref:n,className:$("fixed top-0 left-0 right-0 z-[100] flex flex-col items-center px-4 pt-[calc(env(safe-area-inset-top,12px)+12px)]",t),...e}));vo.displayName=io.displayName;const nf=po("group pointer-events-auto relative flex w-auto max-w-[320px] items-center gap-3 overflow-hidden rounded-2xl px-5 py-3.5 shadow-2xl backdrop-blur-xl transition-all data-[swipe=cancel]:translate-y-0 data-[swipe=end]:translate-y-[var(--radix-toast-swipe-end-y)] data-[swipe=move]:translate-y-[var(--radix-toast-swipe-move-y)] data-[swipe=move]:transition-none data-[state=open]:native-toast-in data-[state=closed]:native-toast-out",{variants:{variant:{default:"bg-card/95 border border-border/50 text-foreground shadow-lg shadow-black/10",destructive:"bg-destructive/95 border border-destructive/50 text-destructive-foreground shadow-lg shadow-destructive/20",success:"bg-card/95 border border-accent/30 text-foreground shadow-lg shadow-black/10"}},defaultVariants:{variant:"default"}}),_o=p.forwardRef(({className:t,variant:e,...n},r)=>c.jsx(oo,{ref:r,className:$(nf({variant:e}),t),...n}));_o.displayName=oo.displayName;const rf=p.forwardRef(({className:t,...e},n)=>c.jsx(lo,{ref:n,className:$("inline-flex h-7 shrink-0 items-center justify-center rounded-lg border bg-transparent px-3 text-xs font-semibold ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-1 focus:ring-ring disabled:pointer-events-none disabled:opacity-50",t),...e}));rf.displayName=lo.displayName;const xo=p.forwardRef(({className:t,...e},n)=>c.jsx(uo,{ref:n,className:$("rounded-full p-1 text-foreground/40 transition-all hover:text-foreground/70 focus:outline-none group-[.destructive]:text-destructive-foreground/60 group-[.destructive]:hover:text-destructive-foreground",t),"toast-close":"",...e,children:c.jsx(Bs,{className:"h-3.5 w-3.5"})}));xo.displayName=uo.displayName;const Io=p.forwardRef(({className:t,...e},n)=>c.jsx(ao,{ref:n,className:$("text-sm font-semibold leading-tight",t),...e}));Io.displayName=ao.displayName;const Eo=p.forwardRef(({className:t,...e},n)=>c.jsx(co,{ref:n,className:$("text-xs opacity-70 leading-tight",t),...e}));Eo.displayName=co.displayName;function sf(t){return t==="destructive"?c.jsx(pa,{className:"h-5 w-5 shrink-0 text-destructive-foreground"}):t==="success"?c.jsx(Vr,{className:"h-5 w-5 shrink-0 text-accent"}):c.jsx(Vr,{className:"h-5 w-5 shrink-0 text-primary"})}function of(){const{toasts:t}=sh();return c.jsxs(tf,{duration:2500,swipeDirection:"up",children:[t.map(function({id:e,title:n,description:r,action:s,variant:i,...o}){return c.jsxs(_o,{variant:i,...o,children:[sf(i),c.jsxs("div",{className:"flex-1 min-w-0",children:[n&&c.jsx(Io,{children:n}),r&&c.jsx(Eo,{children:r})]}),s,c.jsx(xo,{})]},e)}),c.jsx(vo,{})]})}var Rs=["light","dark"],af="(prefers-color-scheme: dark)",cf=p.createContext(void 0),lf={setTheme:t=>{},themes:[]},df=()=>{var t;return(t=p.useContext(cf))!=null?t:lf};p.memo(({forcedTheme:t,storageKey:e,attribute:n,enableSystem:r,enableColorScheme:s,defaultTheme:i,value:o,attrs:a,nonce:d})=>{let l=i==="system",h=n==="class"?`var d=document.documentElement,c=d.classList;${`c.remove(${a.map(v=>`'${v}'`).join(",")})`};`:`var d=document.documentElement,n='${n}',s='setAttribute';`,m=s?Rs.includes(i)&&i?`if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'`:"if(e==='light'||e==='dark')d.style.colorScheme=e":"",f=(v,g=!1,y=!0)=>{let x=o?o[v]:v,I=g?v+"|| ''":`'${x}'`,E="";return s&&y&&!g&&Rs.includes(v)&&(E+=`d.style.colorScheme = '${v}';`),n==="class"?g||x?E+=`c.add(${I})`:E+="null":x&&(E+=`d[s](n,${I})`),E},u=t?`!function(){${h}${f(t)}}()`:r?`!function(){try{${h}var e=localStorage.getItem('${e}');if('system'===e||(!e&&${l})){var t='${af}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f("dark")}}else{${f("light")}}}else if(e){${o?`var x=${JSON.stringify(o)};`:""}${f(o?"x[e]":"e",!0)}}${l?"":"else{"+f(i,!1,!1)+"}"}${m}}catch(e){}}()`:`!function(){try{${h}var e=localStorage.getItem('${e}');if(e){${o?`var x=${JSON.stringify(o)};`:""}${f(o?"x[e]":"e",!0)}}else{${f(i,!1,!1)};}${m}}catch(t){}}();`;return p.createElement("script",{nonce:d,dangerouslySetInnerHTML:{__html:u}})});var uf=t=>{switch(t){case"success":return pf;case"info":return gf;case"warning":return mf;case"error":return yf;default:return null}},hf=Array(12).fill(0),ff=({visible:t,className:e})=>w.createElement("div",{className:["sonner-loading-wrapper",e].filter(Boolean).join(" "),"data-visible":t},w.createElement("div",{className:"sonner-spinner"},hf.map((n,r)=>w.createElement("div",{className:"sonner-loading-bar",key:`spinner-bar-${r}`})))),pf=w.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},w.createElement("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",clipRule:"evenodd"})),mf=w.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",height:"20",width:"20"},w.createElement("path",{fillRule:"evenodd",d:"M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",clipRule:"evenodd"})),gf=w.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},w.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",clipRule:"evenodd"})),yf=w.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},w.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",clipRule:"evenodd"})),bf=w.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},w.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),w.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"})),wf=()=>{let[t,e]=w.useState(document.hidden);return w.useEffect(()=>{let n=()=>{e(document.hidden)};return document.addEventListener("visibilitychange",n),()=>window.removeEventListener("visibilitychange",n)},[]),t},cr=1,vf=class{constructor(){this.subscribe=t=>(this.subscribers.push(t),()=>{let e=this.subscribers.indexOf(t);this.subscribers.splice(e,1)}),this.publish=t=>{this.subscribers.forEach(e=>e(t))},this.addToast=t=>{this.publish(t),this.toasts=[...this.toasts,t]},this.create=t=>{var e;let{message:n,...r}=t,s=typeof(t==null?void 0:t.id)=="number"||((e=t.id)==null?void 0:e.length)>0?t.id:cr++,i=this.toasts.find(a=>a.id===s),o=t.dismissible===void 0?!0:t.dismissible;return this.dismissedToasts.has(s)&&this.dismissedToasts.delete(s),i?this.toasts=this.toasts.map(a=>a.id===s?(this.publish({...a,...t,id:s,title:n}),{...a,...t,id:s,dismissible:o,title:n}):a):this.addToast({title:n,...r,dismissible:o,id:s}),s},this.dismiss=t=>(this.dismissedToasts.add(t),t||this.toasts.forEach(e=>{this.subscribers.forEach(n=>n({id:e.id,dismiss:!0}))}),this.subscribers.forEach(e=>e({id:t,dismiss:!0})),t),this.message=(t,e)=>this.create({...e,message:t}),this.error=(t,e)=>this.create({...e,message:t,type:"error"}),this.success=(t,e)=>this.create({...e,type:"success",message:t}),this.info=(t,e)=>this.create({...e,type:"info",message:t}),this.warning=(t,e)=>this.create({...e,type:"warning",message:t}),this.loading=(t,e)=>this.create({...e,type:"loading",message:t}),this.promise=(t,e)=>{if(!e)return;let n;e.loading!==void 0&&(n=this.create({...e,promise:t,type:"loading",message:e.loading,description:typeof e.description!="function"?e.description:void 0}));let r=t instanceof Promise?t:t(),s=n!==void 0,i,o=r.then(async d=>{if(i=["resolve",d],w.isValidElement(d))s=!1,this.create({id:n,type:"default",message:d});else if(xf(d)&&!d.ok){s=!1;let l=typeof e.error=="function"?await e.error(`HTTP error! status: ${d.status}`):e.error,h=typeof e.description=="function"?await e.description(`HTTP error! status: ${d.status}`):e.description;this.create({id:n,type:"error",message:l,description:h})}else if(e.success!==void 0){s=!1;let l=typeof e.success=="function"?await e.success(d):e.success,h=typeof e.description=="function"?await e.description(d):e.description;this.create({id:n,type:"success",message:l,description:h})}}).catch(async d=>{if(i=["reject",d],e.error!==void 0){s=!1;let l=typeof e.error=="function"?await e.error(d):e.error,h=typeof e.description=="function"?await e.description(d):e.description;this.create({id:n,type:"error",message:l,description:h})}}).finally(()=>{var d;s&&(this.dismiss(n),n=void 0),(d=e.finally)==null||d.call(e)}),a=()=>new Promise((d,l)=>o.then(()=>i[0]==="reject"?l(i[1]):d(i[1])).catch(l));return typeof n!="string"&&typeof n!="number"?{unwrap:a}:Object.assign(n,{unwrap:a})},this.custom=(t,e)=>{let n=(e==null?void 0:e.id)||cr++;return this.create({jsx:t(n),id:n,...e}),n},this.getActiveToasts=()=>this.toasts.filter(t=>!this.dismissedToasts.has(t.id)),this.subscribers=[],this.toasts=[],this.dismissedToasts=new Set}},de=new vf,_f=(t,e)=>{let n=(e==null?void 0:e.id)||cr++;return de.addToast({title:t,...e,id:n}),n},xf=t=>t&&typeof t=="object"&&"ok"in t&&typeof t.ok=="boolean"&&"status"in t&&typeof t.status=="number",If=_f,Ef=()=>de.toasts,Tf=()=>de.getActiveToasts(),Em=Object.assign(If,{success:de.success,info:de.info,warning:de.warning,error:de.error,custom:de.custom,message:de.message,promise:de.promise,dismiss:de.dismiss,loading:de.loading},{getHistory:Ef,getToasts:Tf});function Sf(t,{insertAt:e}={}){if(typeof document>"u")return;let n=document.head||document.getElementsByTagName("head")[0],r=document.createElement("style");r.type="text/css",e==="top"&&n.firstChild?n.insertBefore(r,n.firstChild):n.appendChild(r),r.styleSheet?r.styleSheet.cssText=t:r.appendChild(document.createTextNode(t))}Sf(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);function Zt(t){return t.label!==void 0}var kf=3,Cf="32px",Pf="16px",As=4e3,Rf=356,Af=14,Nf=20,Lf=200;function be(...t){return t.filter(Boolean).join(" ")}function Of(t){let[e,n]=t.split("-"),r=[];return e&&r.push(e),n&&r.push(n),r}var Df=t=>{var e,n,r,s,i,o,a,d,l,h,m;let{invert:f,toast:u,unstyled:v,interacting:g,setHeights:y,visibleToasts:x,heights:I,index:E,toasts:R,expanded:N,removeToast:O,defaultRichColors:Y,closeButton:te,style:ne,cancelButtonStyle:he,actionButtonStyle:re,className:T="",descriptionClassName:S="",duration:_,position:U,gap:z,loadingIcon:W,expandByDefault:se,classNames:k,icons:J,closeButtonAriaLabel:ie="Close toast",pauseWhenPageIsHidden:A}=t,[L,j]=w.useState(null),[ce,Je]=w.useState(null),[H,Rn]=w.useState(!1),[pt,qt]=w.useState(!1),[mt,An]=w.useState(!1),[Lr,Fo]=w.useState(!1),[Bo,Or]=w.useState(!1),[Vo,Nn]=w.useState(0),[$o,Dr]=w.useState(0),gt=w.useRef(u.duration||_||As),Mr=w.useRef(null),We=w.useRef(null),zo=E===0,Ho=E+1<=x,fe=u.type,Xe=u.dismissible!==!1,Wo=u.className||"",Go=u.descriptionClassName||"",Yt=w.useMemo(()=>I.findIndex(C=>C.toastId===u.id)||0,[I,u.id]),Ko=w.useMemo(()=>{var C;return(C=u.closeButton)!=null?C:te},[u.closeButton,te]),jr=w.useMemo(()=>u.duration||_||As,[u.duration,_]),Ln=w.useRef(0),Ze=w.useRef(0),Ur=w.useRef(0),Qe=w.useRef(null),[qo,Yo]=U.split("-"),Fr=w.useMemo(()=>I.reduce((C,D,V)=>V>=Yt?C:C+D.height,0),[I,Yt]),Br=wf(),Jo=u.invert||f,On=fe==="loading";Ze.current=w.useMemo(()=>Yt*z+Fr,[Yt,Fr]),w.useEffect(()=>{gt.current=jr},[jr]),w.useEffect(()=>{Rn(!0)},[]),w.useEffect(()=>{let C=We.current;if(C){let D=C.getBoundingClientRect().height;return Dr(D),y(V=>[{toastId:u.id,height:D,position:u.position},...V]),()=>y(V=>V.filter(me=>me.toastId!==u.id))}},[y,u.id]),w.useLayoutEffect(()=>{if(!H)return;let C=We.current,D=C.style.height;C.style.height="auto";let V=C.getBoundingClientRect().height;C.style.height=D,Dr(V),y(me=>me.find(ge=>ge.toastId===u.id)?me.map(ge=>ge.toastId===u.id?{...ge,height:V}:ge):[{toastId:u.id,height:V,position:u.position},...me])},[H,u.title,u.description,y,u.id]);let Ae=w.useCallback(()=>{qt(!0),Nn(Ze.current),y(C=>C.filter(D=>D.toastId!==u.id)),setTimeout(()=>{O(u)},Lf)},[u,O,y,Ze]);w.useEffect(()=>{if(u.promise&&fe==="loading"||u.duration===1/0||u.type==="loading")return;let C;return N||g||A&&Br?(()=>{if(Ur.current<Ln.current){let D=new Date().getTime()-Ln.current;gt.current=gt.current-D}Ur.current=new Date().getTime()})():gt.current!==1/0&&(Ln.current=new Date().getTime(),C=setTimeout(()=>{var D;(D=u.onAutoClose)==null||D.call(u,u),Ae()},gt.current)),()=>clearTimeout(C)},[N,g,u,fe,A,Br,Ae]),w.useEffect(()=>{u.delete&&Ae()},[Ae,u.delete]);function Xo(){var C,D,V;return J!=null&&J.loading?w.createElement("div",{className:be(k==null?void 0:k.loader,(C=u==null?void 0:u.classNames)==null?void 0:C.loader,"sonner-loader"),"data-visible":fe==="loading"},J.loading):W?w.createElement("div",{className:be(k==null?void 0:k.loader,(D=u==null?void 0:u.classNames)==null?void 0:D.loader,"sonner-loader"),"data-visible":fe==="loading"},W):w.createElement(ff,{className:be(k==null?void 0:k.loader,(V=u==null?void 0:u.classNames)==null?void 0:V.loader),visible:fe==="loading"})}return w.createElement("li",{tabIndex:0,ref:We,className:be(T,Wo,k==null?void 0:k.toast,(e=u==null?void 0:u.classNames)==null?void 0:e.toast,k==null?void 0:k.default,k==null?void 0:k[fe],(n=u==null?void 0:u.classNames)==null?void 0:n[fe]),"data-sonner-toast":"","data-rich-colors":(r=u.richColors)!=null?r:Y,"data-styled":!(u.jsx||u.unstyled||v),"data-mounted":H,"data-promise":!!u.promise,"data-swiped":Bo,"data-removed":pt,"data-visible":Ho,"data-y-position":qo,"data-x-position":Yo,"data-index":E,"data-front":zo,"data-swiping":mt,"data-dismissible":Xe,"data-type":fe,"data-invert":Jo,"data-swipe-out":Lr,"data-swipe-direction":ce,"data-expanded":!!(N||se&&H),style:{"--index":E,"--toasts-before":E,"--z-index":R.length-E,"--offset":`${pt?Vo:Ze.current}px`,"--initial-height":se?"auto":`${$o}px`,...ne,...u.style},onDragEnd:()=>{An(!1),j(null),Qe.current=null},onPointerDown:C=>{On||!Xe||(Mr.current=new Date,Nn(Ze.current),C.target.setPointerCapture(C.pointerId),C.target.tagName!=="BUTTON"&&(An(!0),Qe.current={x:C.clientX,y:C.clientY}))},onPointerUp:()=>{var C,D,V,me;if(Lr||!Xe)return;Qe.current=null;let ge=Number(((C=We.current)==null?void 0:C.style.getPropertyValue("--swipe-amount-x").replace("px",""))||0),Ne=Number(((D=We.current)==null?void 0:D.style.getPropertyValue("--swipe-amount-y").replace("px",""))||0),Ge=new Date().getTime()-((V=Mr.current)==null?void 0:V.getTime()),ye=L==="x"?ge:Ne,Le=Math.abs(ye)/Ge;if(Math.abs(ye)>=Nf||Le>.11){Nn(Ze.current),(me=u.onDismiss)==null||me.call(u,u),Je(L==="x"?ge>0?"right":"left":Ne>0?"down":"up"),Ae(),Fo(!0),Or(!1);return}An(!1),j(null)},onPointerMove:C=>{var D,V,me,ge;if(!Qe.current||!Xe||((D=window.getSelection())==null?void 0:D.toString().length)>0)return;let Ne=C.clientY-Qe.current.y,Ge=C.clientX-Qe.current.x,ye=(V=t.swipeDirections)!=null?V:Of(U);!L&&(Math.abs(Ge)>1||Math.abs(Ne)>1)&&j(Math.abs(Ge)>Math.abs(Ne)?"x":"y");let Le={x:0,y:0};L==="y"?(ye.includes("top")||ye.includes("bottom"))&&(ye.includes("top")&&Ne<0||ye.includes("bottom")&&Ne>0)&&(Le.y=Ne):L==="x"&&(ye.includes("left")||ye.includes("right"))&&(ye.includes("left")&&Ge<0||ye.includes("right")&&Ge>0)&&(Le.x=Ge),(Math.abs(Le.x)>0||Math.abs(Le.y)>0)&&Or(!0),(me=We.current)==null||me.style.setProperty("--swipe-amount-x",`${Le.x}px`),(ge=We.current)==null||ge.style.setProperty("--swipe-amount-y",`${Le.y}px`)}},Ko&&!u.jsx?w.createElement("button",{"aria-label":ie,"data-disabled":On,"data-close-button":!0,onClick:On||!Xe?()=>{}:()=>{var C;Ae(),(C=u.onDismiss)==null||C.call(u,u)},className:be(k==null?void 0:k.closeButton,(s=u==null?void 0:u.classNames)==null?void 0:s.closeButton)},(i=J==null?void 0:J.close)!=null?i:bf):null,u.jsx||p.isValidElement(u.title)?u.jsx?u.jsx:typeof u.title=="function"?u.title():u.title:w.createElement(w.Fragment,null,fe||u.icon||u.promise?w.createElement("div",{"data-icon":"",className:be(k==null?void 0:k.icon,(o=u==null?void 0:u.classNames)==null?void 0:o.icon)},u.promise||u.type==="loading"&&!u.icon?u.icon||Xo():null,u.type!=="loading"?u.icon||(J==null?void 0:J[fe])||uf(fe):null):null,w.createElement("div",{"data-content":"",className:be(k==null?void 0:k.content,(a=u==null?void 0:u.classNames)==null?void 0:a.content)},w.createElement("div",{"data-title":"",className:be(k==null?void 0:k.title,(d=u==null?void 0:u.classNames)==null?void 0:d.title)},typeof u.title=="function"?u.title():u.title),u.description?w.createElement("div",{"data-description":"",className:be(S,Go,k==null?void 0:k.description,(l=u==null?void 0:u.classNames)==null?void 0:l.description)},typeof u.description=="function"?u.description():u.description):null),p.isValidElement(u.cancel)?u.cancel:u.cancel&&Zt(u.cancel)?w.createElement("button",{"data-button":!0,"data-cancel":!0,style:u.cancelButtonStyle||he,onClick:C=>{var D,V;Zt(u.cancel)&&Xe&&((V=(D=u.cancel).onClick)==null||V.call(D,C),Ae())},className:be(k==null?void 0:k.cancelButton,(h=u==null?void 0:u.classNames)==null?void 0:h.cancelButton)},u.cancel.label):null,p.isValidElement(u.action)?u.action:u.action&&Zt(u.action)?w.createElement("button",{"data-button":!0,"data-action":!0,style:u.actionButtonStyle||re,onClick:C=>{var D,V;Zt(u.action)&&((V=(D=u.action).onClick)==null||V.call(D,C),!C.defaultPrevented&&Ae())},className:be(k==null?void 0:k.actionButton,(m=u==null?void 0:u.classNames)==null?void 0:m.actionButton)},u.action.label):null))};function Ns(){if(typeof window>"u"||typeof document>"u")return"ltr";let t=document.documentElement.getAttribute("dir");return t==="auto"||!t?window.getComputedStyle(document.documentElement).direction:t}function Mf(t,e){let n={};return[t,e].forEach((r,s)=>{let i=s===1,o=i?"--mobile-offset":"--offset",a=i?Pf:Cf;function d(l){["top","right","bottom","left"].forEach(h=>{n[`${o}-${h}`]=typeof l=="number"?`${l}px`:l})}typeof r=="number"||typeof r=="string"?d(r):typeof r=="object"?["top","right","bottom","left"].forEach(l=>{r[l]===void 0?n[`${o}-${l}`]=a:n[`${o}-${l}`]=typeof r[l]=="number"?`${r[l]}px`:r[l]}):d(a)}),n}var jf=p.forwardRef(function(t,e){let{invert:n,position:r="bottom-right",hotkey:s=["altKey","KeyT"],expand:i,closeButton:o,className:a,offset:d,mobileOffset:l,theme:h="light",richColors:m,duration:f,style:u,visibleToasts:v=kf,toastOptions:g,dir:y=Ns(),gap:x=Af,loadingIcon:I,icons:E,containerAriaLabel:R="Notifications",pauseWhenPageIsHidden:N}=t,[O,Y]=w.useState([]),te=w.useMemo(()=>Array.from(new Set([r].concat(O.filter(A=>A.position).map(A=>A.position)))),[O,r]),[ne,he]=w.useState([]),[re,T]=w.useState(!1),[S,_]=w.useState(!1),[U,z]=w.useState(h!=="system"?h:typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),W=w.useRef(null),se=s.join("+").replace(/Key/g,"").replace(/Digit/g,""),k=w.useRef(null),J=w.useRef(!1),ie=w.useCallback(A=>{Y(L=>{var j;return(j=L.find(ce=>ce.id===A.id))!=null&&j.delete||de.dismiss(A.id),L.filter(({id:ce})=>ce!==A.id)})},[]);return w.useEffect(()=>de.subscribe(A=>{if(A.dismiss){Y(L=>L.map(j=>j.id===A.id?{...j,delete:!0}:j));return}setTimeout(()=>{ea.flushSync(()=>{Y(L=>{let j=L.findIndex(ce=>ce.id===A.id);return j!==-1?[...L.slice(0,j),{...L[j],...A},...L.slice(j+1)]:[A,...L]})})})}),[]),w.useEffect(()=>{if(h!=="system"){z(h);return}if(h==="system"&&(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?z("dark"):z("light")),typeof window>"u")return;let A=window.matchMedia("(prefers-color-scheme: dark)");try{A.addEventListener("change",({matches:L})=>{z(L?"dark":"light")})}catch{A.addListener(({matches:j})=>{try{z(j?"dark":"light")}catch(ce){console.error(ce)}})}},[h]),w.useEffect(()=>{O.length<=1&&T(!1)},[O]),w.useEffect(()=>{let A=L=>{var j,ce;s.every(Je=>L[Je]||L.code===Je)&&(T(!0),(j=W.current)==null||j.focus()),L.code==="Escape"&&(document.activeElement===W.current||(ce=W.current)!=null&&ce.contains(document.activeElement))&&T(!1)};return document.addEventListener("keydown",A),()=>document.removeEventListener("keydown",A)},[s]),w.useEffect(()=>{if(W.current)return()=>{k.current&&(k.current.focus({preventScroll:!0}),k.current=null,J.current=!1)}},[W.current]),w.createElement("section",{ref:e,"aria-label":`${R} ${se}`,tabIndex:-1,"aria-live":"polite","aria-relevant":"additions text","aria-atomic":"false",suppressHydrationWarning:!0},te.map((A,L)=>{var j;let[ce,Je]=A.split("-");return O.length?w.createElement("ol",{key:A,dir:y==="auto"?Ns():y,tabIndex:-1,ref:W,className:a,"data-sonner-toaster":!0,"data-theme":U,"data-y-position":ce,"data-lifted":re&&O.length>1&&!i,"data-x-position":Je,style:{"--front-toast-height":`${((j=ne[0])==null?void 0:j.height)||0}px`,"--width":`${Rf}px`,"--gap":`${x}px`,...u,...Mf(d,l)},onBlur:H=>{J.current&&!H.currentTarget.contains(H.relatedTarget)&&(J.current=!1,k.current&&(k.current.focus({preventScroll:!0}),k.current=null))},onFocus:H=>{H.target instanceof HTMLElement&&H.target.dataset.dismissible==="false"||J.current||(J.current=!0,k.current=H.relatedTarget)},onMouseEnter:()=>T(!0),onMouseMove:()=>T(!0),onMouseLeave:()=>{S||T(!1)},onDragEnd:()=>T(!1),onPointerDown:H=>{H.target instanceof HTMLElement&&H.target.dataset.dismissible==="false"||_(!0)},onPointerUp:()=>_(!1)},O.filter(H=>!H.position&&L===0||H.position===A).map((H,Rn)=>{var pt,qt;return w.createElement(Df,{key:H.id,icons:E,index:Rn,toast:H,defaultRichColors:m,duration:(pt=g==null?void 0:g.duration)!=null?pt:f,className:g==null?void 0:g.className,descriptionClassName:g==null?void 0:g.descriptionClassName,invert:n,visibleToasts:v,closeButton:(qt=g==null?void 0:g.closeButton)!=null?qt:o,interacting:S,position:A,style:g==null?void 0:g.style,unstyled:g==null?void 0:g.unstyled,classNames:g==null?void 0:g.classNames,cancelButtonStyle:g==null?void 0:g.cancelButtonStyle,actionButtonStyle:g==null?void 0:g.actionButtonStyle,removeToast:ie,toasts:O.filter(mt=>mt.position==H.position),heights:ne.filter(mt=>mt.position==H.position),setHeights:he,expandByDefault:i,gap:x,loadingIcon:I,expanded:re,pauseWhenPageIsHidden:N,swipeDirections:t.swipeDirections})})):null}))});const Uf=({...t})=>{const{theme:e="system"}=df();return c.jsx(jf,{theme:e,className:"toaster group",toastOptions:{classNames:{toast:"group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",description:"group-[.toast]:text-muted-foreground",actionButton:"group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",cancelButton:"group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"}},...t})},Ff=ha,Bf=p.forwardRef(({className:t,sideOffset:e=4,...n},r)=>c.jsx(Fs,{ref:r,sideOffset:e,className:$("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",t),...n}));Bf.displayName=Fs.displayName;const _e=Ft("Preferences",{web:()=>Q(()=>import("./web-DyuUA8UP.js"),__vite__mapDeps([0,1,2])).then(t=>new t.PreferencesWeb)}),To=Ft("Device",{web:()=>Q(()=>import("./web-CK0K6WYp.js"),__vite__mapDeps([3,1,2])).then(t=>new t.DeviceWeb)}),Vf={"app.name":{en:"ClickTools Pro",np:"क्लिकटूल्स प्रो"},"app.tagline":{en:"Tools Directory",np:"उपकरण निर्देशिका"},"app.subtitle":{en:"Useful tools for security and networking",np:"सुरक्षा र नेटवर्किङका लागि उपयोगी उपकरणहरू"},"tools.found":{en:"tools found",np:"उपकरणहरू फेला परे"},"nav.home":{en:"Home",np:"गृह"},"nav.tools":{en:"Tools",np:"उपकरणहरू"},"nav.calendar":{en:"Calendar",np:"पात्रो"},"nav.more":{en:"More",np:"थप"},"index.welcome":{en:"Welcome back",np:"स्वागत छ"},"section.top":{en:"Top Tools",np:"शीर्ष उपकरणहरू"},"section.new":{en:"New Tools",np:"नयाँ उपकरणहरू"},"section.other":{en:"Other Tools",np:"अन्य उपकरणहरू"},"status.available":{en:"Available",np:"उपलब्ध"},"status.coming":{en:"Coming Soon",np:"चाँडै आउँदैछ"},"button.launch":{en:"Launch Tool",np:"उपकरण सुरु गर्नुहोस्"},"search.placeholder":{en:"Search tools...",np:"उपकरणहरू खोज्नुहोस्..."},"tools.all":{en:"All Tools",np:"सबै उपकरणहरू"},"more.theme":{en:"Theme",np:"थीम"},"more.language":{en:"Language",np:"भाषा"},"more.about":{en:"About",np:"बारेमा"},"more.contact":{en:"Contact",np:"सम्पर्क"},"more.privacy":{en:"Privacy Policy",np:"गोपनीयता नीति"},"more.help&support":{en:"Help & Support",np:"सहायता र समर्थन"},"more.shareapp":{en:"Share App",np:"एप शेयर गर्नुहोस्"},"more.rateapp":{en:"Rate App",np:"एपलाई मूल्याङ्कन गर्नुहोस्"},"more.checkforupdates":{en:"Check for Updates",np:"अपडेट जाँच गर्नुहोस्"},"more.signin":{en:"Sign in to ClickTools Pro",np:"ClickTools Pro मा साइन इन गर्नुहोस्"},"more.signout":{en:"Sign Out",np:"साइन आउट गर्नुहोस्"},"theme.system":{en:"System",np:"प्रणाली"},"theme.light":{en:"Light",np:"उज्यालो"},"theme.dark":{en:"Dark",np:"अँध्यारो"},"about.title":{en:"About ClickTools Pro",np:"क्लिकटूल्स प्रो बारेमा"},"about.name":{en:"Hemanta Phuyal",np:"हेमन्त फूयाल"},"about.location":{en:"Location",np:"स्थान"},"about.address":{en:"Biratnagar, Nepal",np:"विराटनगर, नेपाल"},"about.email":{en:"Email",np:"इमेल"},"about.developer":{en:"App Developer",np:"एप विकासकर्ता"},"about.description":{en:"ClickTools Pro is a comprehensive tools directory designed to provide useful utilities for security professionals, network administrators, and everyday users.",np:"क्लिकटूल्स प्रो एक व्यापक उपकरण निर्देशिका हो जुन सुरक्षा पेशेवरहरू, नेटवर्क प्रशासकहरू र दैनिक प्रयोगकर्ताहरूका लागि उपयोगी उपयोगिताहरू प्रदान गर्न डिजाइन गरिएको हो।"},"footer.copyright":{en:"© 2026 Hemanta Phuyal",np:"© २०२६ हेमन्त फूयाल"},"footer.rights":{en:"All Rights Reserved",np:"सर्वाधिकार सुरक्षित"}},So=p.createContext(void 0);function $f({children:t}){const[e,n]=p.useState("system"),[r,s]=p.useState("en"),[i,o]=p.useState(!0);p.useEffect(()=>{(async()=>{try{const{value:m}=await _e.get({key:"user-theme"}),{value:f}=await _e.get({key:"user-lang"});if(m&&n(m),f)s(f);else{const u=await To.getLanguageCode(),v=u.value==="ne"||u.value==="np"?"np":"en";s(v),await _e.set({key:"user-lang",value:v})}}catch(m){console.error("Initialization Error:",m)}finally{o(!1)}})()},[]);const a=async h=>{n(h),await _e.set({key:"user-theme",value:h})},d=async h=>{s(h),document.body.setAttribute("data-lang",h),await _e.set({key:"user-lang",value:h})},l=h=>{var m;return((m=Vf[h])==null?void 0:m[r])||h};return p.useEffect(()=>{if(i)return;const h=window.document.documentElement;if(h.classList.remove("light","dark"),e==="system"){const m=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";h.classList.add(m)}else h.classList.add(e);document.body.setAttribute("data-lang",r)},[e,r,i]),i?null:c.jsx(So.Provider,{value:{theme:e,setTheme:a,language:r,setLanguage:d,t:l},children:t})}function Cr(){const t=p.useContext(So);if(!t)throw new Error("useApp must be used within AppProvider");return t}const ko=p.createContext(void 0);function zf({children:t}){const[e,n]=p.useState(()=>{const l=localStorage.getItem("app-permissions");return l?JSON.parse(l):{notifications:"not-asked",camera:"not-asked",storage:"not-asked",firstTimeSetup:!1}}),[r,s]=p.useState(!1);p.useEffect(()=>{localStorage.setItem("app-permissions",JSON.stringify(e))},[e]),p.useEffect(()=>{if(!e.firstTimeSetup){const l=setTimeout(()=>{s(!0)},2500);return()=>clearTimeout(l)}},[e.firstTimeSetup]);const i=async()=>{if(!("Notification"in window))return n(l=>({...l,notifications:"denied"})),!1;try{const l=await Notification.requestPermission(),h=l==="granted"?"granted":l==="denied"?"denied":"prompt";return n(m=>({...m,notifications:h})),l==="granted"}catch{return n(l=>({...l,notifications:"denied"})),!1}},o=async()=>{try{return(await navigator.mediaDevices.getUserMedia({video:!0})).getTracks().forEach(h=>h.stop()),n(h=>({...h,camera:"granted"})),!0}catch{return n(l=>({...l,camera:"denied"})),!1}},a=async()=>(n(l=>({...l,storage:"granted"})),!0),d=()=>{n(l=>({...l,firstTimeSetup:!0})),s(!1)};return c.jsx(ko.Provider,{value:{permissions:e,requestNotificationPermission:i,requestCameraPermission:o,requestStoragePermission:a,completeFirstTimeSetup:d,showPermissionDialog:r,setShowPermissionDialog:s},children:t})}function Co(){const t=p.useContext(ko);if(!t)throw new Error("usePermissions must be used within PermissionsProvider");return t}const Po="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='1024'%20zoomAndPan='magnify'%20viewBox='0%200%20768%20767.999994'%20height='1024'%20preserveAspectRatio='xMidYMid%20meet'%20version='1.0'%3e%3cdefs%3e%3cclipPath%20id='aa593a720c'%3e%3cpath%20d='M%20192.066406%20273%20L%20384%20273%20L%20384%20496%20L%20192.066406%20496%20Z%20M%20192.066406%20273%20'%20clip-rule='nonzero'/%3e%3c/clipPath%3e%3cclipPath%20id='280ba30cc4'%3e%3cpath%20d='M%20383%20273%20L%20576.066406%20273%20L%20576.066406%20496%20L%20383%20496%20Z%20M%20383%20273%20'%20clip-rule='nonzero'/%3e%3c/clipPath%3e%3cclipPath%20id='265bc2171f'%3e%3cpath%20d='M%20272%20384%20L%20495%20384%20L%20495%20575.925781%20L%20272%20575.925781%20Z%20M%20272%20384%20'%20clip-rule='nonzero'/%3e%3c/clipPath%3e%3cclipPath%20id='ac385a0cb2'%3e%3cpath%20d='M%20272%20191.925781%20L%20495%20191.925781%20L%20495%20385%20L%20272%20385%20Z%20M%20272%20191.925781%20'%20clip-rule='nonzero'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23aa593a720c)'%3e%3cpath%20fill='%23ffffff'%20d='M%20191.621094%20495.117188%20L%20191.621094%20406.375%20L%20230.085938%20428.574219%20C%20249.253906%20417.523438%20287.804688%20395.265625%20306.9375%20384.179688%20L%20230.085938%20339.796875%20L%20230.085938%20384.179688%20L%20191.621094%20361.992188%20L%20191.621094%20273.253906%20C%20236.746094%20299.277344%20337.949219%20357.703125%20383.863281%20384.214844%20C%20328.273438%20416.210938%20247.214844%20463.011719%20191.621094%20495.117188%20Z%20M%20191.621094%20495.117188%20'%20fill-opacity='1'%20fill-rule='nonzero'/%3e%3c/g%3e%3cg%20clip-path='url(%23280ba30cc4)'%3e%3cpath%20fill='%23ffffff'%20d='M%20576.066406%20273.179688%20L%20576.066406%20361.921875%20L%20537.605469%20339.757812%20C%20518.445312%20350.808594%20479.886719%20373.066406%20460.75%20384.140625%20L%20537.605469%20428.539062%20L%20537.605469%20384.140625%20L%20576.066406%20406.339844%20L%20576.066406%20495.082031%20C%20530.941406%20469.089844%20429.742188%20410.667969%20383.824219%20384.140625%20C%20439.417969%20352.085938%20520.476562%20305.234375%20576.066406%20273.179688%20Z%20M%20576.066406%20273.179688%20'%20fill-opacity='1'%20fill-rule='nonzero'/%3e%3c/g%3e%3cg%20clip-path='url(%23265bc2171f)'%3e%3cpath%20fill='%23ffffff'%20d='M%20494.8125%20576.371094%20L%20406.070312%20576.371094%20L%20428.269531%20537.90625%20C%20417.21875%20518.738281%20394.960938%20480.191406%20383.886719%20461.054688%20L%20339.492188%20537.90625%20L%20383.851562%20537.90625%20L%20361.652344%20576.371094%20L%20272.910156%20576.371094%20C%20298.9375%20531.246094%20357.363281%20430.042969%20383.886719%20384.128906%20C%20415.90625%20439.722656%20462.757812%20520.78125%20494.8125%20576.371094%20Z%20M%20494.8125%20576.371094%20'%20fill-opacity='1'%20fill-rule='nonzero'/%3e%3c/g%3e%3cg%20clip-path='url(%23ac385a0cb2)'%3e%3cpath%20fill='%23ffffff'%20d='M%20272.875%20191.925781%20L%20361.617188%20191.925781%20L%20339.417969%20230.390625%20C%20350.46875%20249.546875%20372.726562%20288.105469%20383.8125%20307.242188%20L%20428.234375%20230.390625%20L%20383.851562%20230.390625%20L%20406.035156%20191.925781%20L%20494.777344%20191.925781%20C%20468.75%20237.050781%20410.328125%20338.253906%20383.8125%20384.167969%20C%20351.78125%20328.574219%20304.980469%20247.515625%20272.875%20191.925781%20Z%20M%20272.875%20191.925781%20'%20fill-opacity='1'%20fill-rule='nonzero'/%3e%3c/g%3e%3c/svg%3e";function Ro({size:t="md",showText:e=!0}){const n={sm:"w-8 h-8",md:"w-12 h-12",lg:"w-16 h-16"},r={sm:"text-base",md:"text-xl",lg:"text-2xl"};return c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("div",{className:$("rounded-md bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center overflow-hidden",n[t]),children:c.jsx("img",{src:Po,alt:"ClickTools Logo",className:"w-full h-full object-contain scale-100"})}),e&&c.jsx("span",{className:$("font-bold text-foreground",r[t]),children:"ClickTools Pro"})]})}const Ao="notifications_read",Mt="notifications_cache",lr="app-notifications-updated";function Pr(t,e){try{return t?JSON.parse(t):e}catch{return e}}const Rr=()=>new Set(Pr(localStorage.getItem(Ao),[])),No=t=>{localStorage.setItem(Ao,JSON.stringify([...t]))},Ar=()=>{window.dispatchEvent(new Event(lr))},Lo=t=>(window.addEventListener(lr,t),()=>window.removeEventListener(lr,t)),Hf=async()=>{try{const t=await fetch("https://api.hemantaphuyal.com/api/notification.json",{cache:"no-cache"});if(!t.ok)throw new Error("Failed to fetch");const e=await t.json(),n=Rr(),r=(e.notifications||e||[]).map(s=>({id:s.id||String(Date.now()+Math.random()),type:s.type||"info",title:s.title||"",message:s.content||s.message||"",link:s.link||"",time:s.date||s.time||"",timestamp:s.timestamp||new Date(s.date||Date.now()).getTime(),read:n.has(s.id)}));return r.sort((s,i)=>i.timestamp-s.timestamp),localStorage.setItem(Mt,JSON.stringify(r)),r}catch{return Pr(localStorage.getItem(Mt),[])}},Pn=()=>Pr(localStorage.getItem(Mt),[]),Wf=t=>{const e=Rr();e.add(t),No(e);const n=Pn().map(r=>r.id===t?{...r,read:!0}:r);localStorage.setItem(Mt,JSON.stringify(n)),Ar()},Gf=()=>{const t=Pn(),e=Rr();t.forEach(r=>e.add(r.id)),No(e);const n=t.map(r=>({...r,read:!0}));localStorage.setItem(Mt,JSON.stringify(n)),Ar()},Tm=Object.freeze(Object.defineProperty({__proto__:null,emitNotificationsUpdated:Ar,fetchNotifications:Hf,getNotifications:Pn,markAllRead:Gf,markAsRead:Wf,subscribeNotifications:Lo},Symbol.toStringTag,{value:"Module"})),X={light:()=>{"vibrate"in navigator&&navigator.vibrate(10)},medium:()=>{"vibrate"in navigator&&navigator.vibrate(20)},heavy:()=>{"vibrate"in navigator&&navigator.vibrate(30)},success:()=>{"vibrate"in navigator&&navigator.vibrate([10,50,20])},error:()=>{"vibrate"in navigator&&navigator.vibrate([30,50,30,50,30])},notification:()=>{"vibrate"in navigator&&navigator.vibrate([20,100,20])}};function Kf({user:t}){const e=Ut(),n=gn(),{language:r}=Cr(),[s,i]=p.useState(0),o=()=>{const I=Pn().filter(E=>!E.read).length;i(I)};p.useEffect(()=>{o();const x=Lo(()=>o());return()=>x()},[]);const a=e.pathname==="/",d=e.pathname.startsWith("/tool/"),l=e.pathname==="/calendar",h=e.pathname==="/notifications",m=e.pathname==="/more",f=()=>{if(d)return r==="en"?"Tool":"उपकरण";if(l)return r==="en"?"Calendar":"पात्रो";const x=qf[e.pathname];return x?x[r]:""},u=!d&&!h,v=()=>{X.light(),n(-1)},g=()=>{X.light(),n("/notifications")},y=()=>{X.medium(),n("/more")};return c.jsxs("header",{className:"relative z-50 bg-card/80 backdrop-blur-2xl border-b border-border/20 shadow-[0_1px_0_hsl(var(--border)/0.3),0_4px_12px_-4px_hsl(var(--foreground)/0.04)]",children:[c.jsx("div",{className:"w-full",style:{height:"env(safe-area-inset-top)"}}),c.jsx("div",{className:"max-w-md mx-auto relative",children:c.jsxs("nav",{className:"h-14 px-4 flex items-center justify-between",children:[c.jsx("div",{className:"flex-shrink-0 z-10 min-w-[40px]",children:a?c.jsx(Ro,{size:"sm"}):c.jsx("button",{onClick:v,className:"w-9 h-9 flex items-center justify-center rounded-full bg-surface/60 border border-border/30 active:scale-90 transition-all duration-150 -ml-1","aria-label":"Go back",children:c.jsx(ma,{className:"w-[18px] h-[18px] text-foreground",strokeWidth:2.2})})}),c.jsx("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none px-16",children:!a&&c.jsx("span",{className:"text-[15px] font-bold tracking-[-0.02em] text-foreground truncate",children:f()})}),c.jsxs("div",{className:"flex-shrink-0 z-10 min-w-[40px] flex items-center gap-1.5 justify-end",children:[u&&c.jsxs("button",{onClick:g,className:"w-9 h-9 flex items-center justify-center rounded-full bg-surface/60 border border-border/30 active:scale-90 transition-all duration-150 relative","aria-label":"View notifications",children:[c.jsx(en,{className:"w-[18px] h-[18px] text-muted-foreground",strokeWidth:1.8}),s>0&&c.jsx("span",{className:"absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full animate-pulse border-[1.5px] border-card"})]}),t&&c.jsx("button",{onClick:y,className:`flex items-center justify-center rounded-full overflow-hidden border-2 transition-all duration-200 ${m?"border-primary shadow-[0_0_0_2px_hsl(var(--primary)/0.2)]":"border-transparent"}`,children:t.photoUrl||t.photoURL?c.jsx("img",{src:t.photoUrl||t.photoURL,alt:"Profile",className:"w-7 h-7 object-cover bg-muted rounded-full"}):c.jsx(ga,{className:"w-7 h-7 text-muted-foreground",strokeWidth:1.8})})]})]})})]})}const qf={"/tools":{en:"Tools",np:"उपकरणहरू"},"/calender":{en:"Calendar",np:"पात्रो"},"/more":{en:"More",np:"थप"},"/about":{en:"About",np:"बारेमा"},"/contact":{en:"Contact",np:"सम्पर्क"},"/privacy":{en:"Privacy Policy",np:"गोपनीयता नीति"},"/notifications":{en:"Notifications",np:"सूचनाहरू"},"/feedback":{en:"Feedback & Request",np:"प्रतिक्रिया र अनुरोध"},"/nepalelection":{en:"Nepal Election",np:"नेपाल निर्वाचन"},"/support":{en:"Support Developer",np:"विकासकर्तालाई सहयोग"}},Yf=[{path:"/",icon:ya,labelKey:"nav.home"},{path:"/calendar",icon:ba,labelKey:"nav.calendar"},{path:"/tools",icon:wa,labelKey:"nav.tools"},{path:"/more",icon:va,labelKey:"nav.more"}];function Jf(){const t=Ut(),e=gn(),{t:n}=Cr(),r=i=>i==="/"?t.pathname==="/":t.pathname.startsWith(i),s=i=>{X.light(),e(i)};return c.jsx("nav",{className:"fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-2xl border-t border-border/20 shadow-[0_-1px_0_hsl(var(--border)/0.3),0_-4px_16px_-4px_hsl(var(--foreground)/0.04)]",children:c.jsxs("div",{className:"max-w-md mx-auto",children:[c.jsx("div",{className:"h-[58px] px-2 flex items-center justify-around",children:Yf.map(i=>{const o=r(i.path);return c.jsxs("button",{onClick:()=>s(i.path),className:$("flex flex-col items-center justify-center gap-[3px] min-w-[60px] py-1 px-3 rounded-2xl transition-all duration-200 relative","active:scale-90"),children:[o&&c.jsx("div",{className:"absolute -top-[1px] w-6 h-[2.5px] rounded-full bg-primary shadow-[0_0_6px_hsl(var(--primary)/0.4)]"}),c.jsx("div",{className:$("w-9 h-7 rounded-xl flex items-center justify-center transition-all duration-200",o?"bg-primary/10":""),children:c.jsx(i.icon,{className:$("w-5 h-5 transition-all duration-200",o?"text-primary":"text-muted-foreground"),strokeWidth:o?2.2:1.6})}),c.jsx("span",{className:$("text-[10px] font-semibold transition-colors duration-200 leading-none tracking-[-0.01em]",o?"text-primary":"text-muted-foreground"),children:n(i.labelKey)})]},i.path)})}),c.jsx("div",{style:{height:"env(safe-area-inset-bottom)"}})]})})}function Xf({onRefresh:t,threshold:e=80}={}){const[n,r]=p.useState(!1),[s,i]=p.useState(0),o=p.useRef(0),a=p.useRef(!1),d=p.useCallback(async()=>{if(!n){r(!0);try{t?await t():window.location.reload()}finally{r(!1)}}},[t,n]);return p.useEffect(()=>{const l=f=>{window.scrollY===0&&(o.current=f.touches[0].clientY,a.current=!0)},h=f=>{if(!a.current||n)return;const v=f.touches[0].clientY-o.current;v>0&&window.scrollY===0&&(i(Math.min(v*.4,e+40)),v>10&&f.preventDefault())},m=()=>{a.current&&(s>=e&&!n&&d(),i(0),a.current=!1)};return document.addEventListener("touchstart",l,{passive:!0}),document.addEventListener("touchmove",h,{passive:!1}),document.addEventListener("touchend",m,{passive:!0}),()=>{document.removeEventListener("touchstart",l),document.removeEventListener("touchmove",h),document.removeEventListener("touchend",m)}},[s,e,n,d]),{isRefreshing:n,pullDistance:s,shouldRefresh:s>=e}}function Zf({onRefresh:t}){const{isRefreshing:e,pullDistance:n,shouldRefresh:r}=Xf({onRefresh:t,threshold:80}),s=n>10||e,i=Math.min(n/60,1),o=Math.min(.5+n/160,1),a=r||e?180:n/80*180;return s?c.jsx("div",{className:"fixed left-1/2 -translate-x-1/2 z-50 pointer-events-none",style:{top:`calc(env(safe-area-inset-top, 0px) + ${Math.min(n,100)}px)`,opacity:i,transform:`translateX(-50%) scale(${o})`,transition:e?"none":"top 0.1s ease-out"},children:c.jsx("div",{className:"bg-primary/10 backdrop-blur-sm rounded-full p-3 shadow-lg border border-primary/20",children:c.jsx(_a,{className:`h-5 w-5 text-primary ${e?"animate-spin":""}`,style:{transform:`rotate(${a}deg)`,transition:e?"none":"transform 0.1s ease-out"}})})}):null}function Qf(){const t=gn(),e=Ut(),n=p.useCallback(()=>e.pathname==="/"?!0:(t(-1),!1),[t,e.pathname]);p.useEffect(()=>{const r=s=>{n()||s.preventDefault()};return document.addEventListener("backbutton",r),()=>{document.removeEventListener("backbutton",r)}},[n])}function ep({children:t,user:e}){const n=Ut();return Qf(),p.useEffect(()=>{window.scrollTo(0,0)},[n.pathname]),c.jsxs("div",{className:"bg-background min-h-screen flex justify-center",children:[c.jsx(Zf,{}),c.jsxs("div",{className:"app-container flex flex-col min-h-screen",children:[c.jsx(Kf,{user:e}),c.jsx("main",{className:"flex-1 pb-bottom-nav",children:t}),c.jsx(Jf,{})]})]})}function tp({onComplete:t,isReady:e}){const[n,r]=p.useState(!1),[s,i]=p.useState(!1);return p.useEffect(()=>{const o=setTimeout(()=>{i(!0)},1800);return()=>clearTimeout(o)},[]),p.useEffect(()=>{if(s&&e){r(!0);const o=setTimeout(t,400);return()=>clearTimeout(o)}},[s,e,t]),c.jsxs("div",{className:`fixed inset-0 z-[500] bg-background flex flex-col items-center justify-center transition-opacity duration-400 ease-in-out ${n?"opacity-0 pointer-events-none":"opacity-100"}`,children:[c.jsxs("div",{className:"flex flex-col items-center gap-6 animate-splash-in",children:[c.jsxs("div",{className:"relative",children:[c.jsx("div",{className:"absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-soft"}),c.jsx(Ro,{size:"lg"})]}),c.jsx("div",{className:"flex flex-col items-center gap-2",children:c.jsx("p",{className:"text-sm text-muted-foreground uppercase tracking-[0.2em] font-medium",children:"Power Tools. One App."})})]}),c.jsx("div",{className:"absolute bottom-20 flex flex-col items-center gap-3",children:c.jsxs("div",{className:"flex gap-1.5",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-primary animate-bounce",style:{animationDelay:"0ms"}}),c.jsx("div",{className:"w-2 h-2 rounded-full bg-primary animate-bounce",style:{animationDelay:"150ms"}}),c.jsx("div",{className:"w-2 h-2 rounded-full bg-primary animate-bounce",style:{animationDelay:"300ms"}})]})})]})}const np=po("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.97]",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_2px_8px_-2px_hsl(262_60%_50%/0.3)]",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-primary/25 bg-background hover:bg-primary/5 text-primary",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-muted hover:text-foreground",link:"text-primary underline-offset-4 hover:underline",accent:"bg-accent text-accent-foreground hover:bg-accent/90 shadow-[0_2px_8px_-2px_hsl(159_100%_42%/0.3)]"},size:{default:"h-11 px-4 py-2.5",sm:"h-9 rounded-lg px-3",lg:"h-12 rounded-xl px-8",icon:"h-10 w-10"}},defaultVariants:{variant:"default",size:"default"}}),jt=p.forwardRef(({className:t,variant:e,size:n,asChild:r=!1,...s},i)=>{const o=r?fa:"button";return c.jsx(o,{className:$(np({variant:e,size:n,className:t})),ref:i,...s})});jt.displayName="Button";var Ls;(function(t){t[t.Sunday=1]="Sunday",t[t.Monday=2]="Monday",t[t.Tuesday=3]="Tuesday",t[t.Wednesday=4]="Wednesday",t[t.Thursday=5]="Thursday",t[t.Friday=6]="Friday",t[t.Saturday=7]="Saturday"})(Ls||(Ls={}));const ot=Ft("LocalNotifications",{web:()=>Q(()=>import("./web-D-VgWZX5.js"),__vite__mapDeps([4,1,2])).then(t=>new t.LocalNotificationsWeb)}),Jn=Ft("StickyCalendar"),rp={2e3:[30,32,31,32,31,30,30,30,29,30,29,31],2001:[31,31,32,31,31,31,30,29,30,29,30,30],2002:[31,31,32,32,31,30,30,29,30,29,30,30],2003:[31,32,31,32,31,30,30,30,29,29,30,31],2004:[30,32,31,32,31,30,30,30,29,30,29,31],2005:[31,31,32,31,31,31,30,29,30,29,30,30],2006:[31,31,32,32,31,30,30,29,30,29,30,30],2007:[31,32,31,32,31,30,30,30,29,29,30,31],2008:[31,31,31,32,31,31,29,30,30,29,29,31],2009:[31,31,32,31,31,31,30,29,30,29,30,30],2010:[31,31,32,32,31,30,30,29,30,29,30,30],2011:[31,32,31,32,31,30,30,30,29,29,30,31],2012:[31,31,31,32,31,31,29,30,30,29,30,30],2013:[31,31,32,31,31,31,30,29,30,29,30,30],2014:[31,31,32,32,31,30,30,29,30,29,30,30],2015:[31,32,31,32,31,30,30,30,29,29,30,31],2016:[31,31,31,32,31,31,29,30,30,29,30,30],2017:[31,31,32,31,31,31,30,29,30,29,30,30],2018:[31,32,31,32,31,30,30,29,30,29,30,30],2019:[31,32,31,32,31,30,30,30,29,30,29,31],2020:[31,31,31,32,31,31,30,29,30,29,30,30],2021:[31,31,32,31,31,31,30,29,30,29,30,30],2022:[31,32,31,32,31,30,30,30,29,29,30,30],2023:[31,32,31,32,31,30,30,30,29,30,29,31],2024:[31,31,31,32,31,31,30,29,30,29,30,30],2025:[31,31,32,31,31,31,30,29,30,29,30,30],2026:[31,32,31,32,31,30,30,30,29,29,30,31],2027:[30,32,31,32,31,30,30,30,29,30,29,31],2028:[31,31,32,31,31,31,30,29,30,29,30,30],2029:[31,31,32,31,32,30,30,29,30,29,30,30],2030:[31,32,31,32,31,30,30,30,29,29,30,31],2031:[30,32,31,32,31,30,30,30,29,30,29,31],2032:[31,31,32,31,31,31,30,29,30,29,30,30],2033:[31,31,32,32,31,30,30,29,30,29,30,30],2034:[31,32,31,32,31,30,30,30,29,29,30,31],2035:[30,32,31,32,31,31,29,30,30,29,29,31],2036:[31,31,32,31,31,31,30,29,30,29,30,30],2037:[31,31,32,32,31,30,30,29,30,29,30,30],2038:[31,32,31,32,31,30,30,30,29,29,30,31],2039:[31,31,31,32,31,31,29,30,30,29,30,30],2040:[31,31,32,31,31,31,30,29,30,29,30,30],2041:[31,31,32,32,31,30,30,29,30,29,30,30],2042:[31,32,31,32,31,30,30,30,29,29,30,31],2043:[31,31,31,32,31,31,29,30,30,29,30,30],2044:[31,31,32,31,31,31,30,29,30,29,30,30],2045:[31,32,31,32,31,30,30,29,30,29,30,30],2046:[31,32,31,32,31,30,30,30,29,29,30,31],2047:[31,31,31,32,31,31,30,29,30,29,30,30],2048:[31,31,32,31,31,31,30,29,30,29,30,30],2049:[31,32,31,32,31,30,30,30,29,29,30,30],2050:[31,32,31,32,31,30,30,30,29,30,29,31],2051:[31,31,31,32,31,31,30,29,30,29,30,30],2052:[31,31,32,31,31,31,30,29,30,29,30,30],2053:[31,32,31,32,31,30,30,30,29,29,30,30],2054:[31,32,31,32,31,30,30,30,29,30,29,31],2055:[31,31,32,31,31,31,30,29,30,29,30,30],2056:[31,31,32,31,32,30,30,29,30,29,30,30],2057:[31,32,31,32,31,30,30,30,29,29,30,31],2058:[30,32,31,32,31,30,30,30,29,30,29,31],2059:[31,31,32,31,31,31,30,29,30,29,30,30],2060:[31,31,32,32,31,30,30,29,30,29,30,30],2061:[31,32,31,32,31,30,30,30,29,29,30,31],2062:[31,31,31,32,31,31,29,30,29,30,29,31],2063:[31,31,32,31,31,31,30,29,30,29,30,30],2064:[31,31,32,32,31,30,30,29,30,29,30,30],2065:[31,32,31,32,31,30,30,30,29,29,30,31],2066:[31,31,31,32,31,31,29,30,30,29,29,31],2067:[31,31,32,31,31,31,30,29,30,29,30,30],2068:[31,31,32,32,31,30,30,29,30,29,30,30],2069:[31,32,31,32,31,30,30,30,29,29,30,31],2070:[31,31,31,32,31,31,29,30,30,29,30,30],2071:[31,31,32,31,31,31,30,29,30,29,30,30],2072:[31,32,31,32,31,30,30,29,30,29,30,30],2073:[31,32,31,32,31,30,30,30,29,29,30,31],2074:[31,31,31,32,31,31,30,29,30,29,30,30],2075:[31,31,32,31,31,31,30,29,30,29,30,30],2076:[31,32,31,32,31,30,30,30,29,29,30,30],2077:[31,32,31,32,31,30,30,30,29,30,29,31],2078:[31,31,31,32,31,31,30,29,30,29,30,30],2079:[31,31,32,31,31,31,30,29,30,29,30,30],2080:[31,32,31,32,31,30,30,30,29,29,30,30],2081:[31,32,31,32,31,30,30,30,29,30,29,31],2082:[31,31,32,31,31,31,30,29,30,29,30,30],2083:[31,31,32,31,31,31,30,29,30,29,30,30],2084:[31,31,32,31,31,30,30,30,29,30,30,30],2085:[31,32,31,32,30,31,30,30,29,30,30,30],2086:[30,32,31,32,31,30,30,30,29,30,30,31],2087:[30,32,31,32,31,31,30,30,30,30,30,30],2088:[30,31,32,32,30,31,30,30,29,30,30,30],2089:[30,32,31,32,31,30,30,30,29,30,30,30],2090:[30,32,31,32,31,30,30,30,29,30,30,30],2091:[31,31,31,32,31,31,29,30,30,29,30,30],2092:[31,31,32,31,31,31,30,29,30,29,30,30],2093:[31,32,31,32,31,30,30,30,29,29,30,31],2094:[31,31,31,32,31,30,30,30,29,30,29,31],2095:[31,31,32,31,31,31,30,29,30,29,30,30],2096:[31,31,32,32,31,30,30,29,30,29,30,30],2097:[31,32,31,32,31,30,30,30,29,29,30,31],2098:[31,31,31,32,31,31,29,30,30,29,30,30],2099:[31,31,32,31,31,31,30,29,30,29,30,30],2100:[31,32,31,32,31,30,30,30,29,29,30,31]},Kt=rp,Oo=2e3,sp=1,ip=1,Do=new Date(Date.UTC(1943,3,14)),op=["Baisakh","Jestha","Ashadh","Shrawan","Bhadra","Ashwin","Kartik","Mangsir","Poush","Magh","Falgun","Chaitra"],Sm=["January","February","March","April","May","June","July","August","September","October","November","December"];function Mo(){return Object.keys(Kt).map(Number).sort((t,e)=>t-e)}function Nr(t,e){const n=Kt[String(t)];if(!n)throw new Error(`BS year ${t} not found in bs-calendar.json`);if(e<1||e>12)throw new Error(`Invalid BS month: ${e}`);return n[e-1]}function jo(t){const e=Kt[String(t)];if(!e)throw new Error(`BS year ${t} not found in bs-calendar.json`);return e.reduce((n,r)=>n+r,0)}function Os(t,e,n){if(!Kt[String(t)])return null;let r=0;for(let i=Oo;i<t;i++)r+=jo(i);for(let i=1;i<e;i++)r+=Nr(t,i);r+=n-1;const s=new Date(Do.getTime()+r*864e5);return new Date(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate())}function ap(t){const e=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),n=Do.getTime();if(e<n)return null;let r=Math.round((e-n)/864e5),s=Oo,i=sp,o=ip;const a=Mo(),d=a[a.length-1];for(;r>0;){const l=jo(s);if(r>=l){if(r-=l,s++,s>d)return null}else break}for(;r>0;){const l=Nr(s,i);if(r>=l){if(r-=l,i++,i>12&&(i=1,s++,s>d))return null}else break}return o+=r,Kt[String(s)]?{year:s,month:i,day:o}:null}function km(){const t=Mo(),e=t[0],n=t[t.length-1],r=Os(e,1,1),s=Nr(n,12),i=Os(n,12,s);if(!r||!i)throw new Error("Unable to calculate AD year range from BS data");return{min:r.getFullYear(),max:i.getFullYear()}}function cp(t){return t%4===0&&t%100!==0||t%400===0}function Cm(t,e){return[31,cp(t)?29:28,31,30,31,30,31,31,30,31,30,31][e-1]}const Pt=Ft("PushNotifications",{}),Ds=t=>{if(t!=null&&t.route){window.location.hash=t.route;return}if(t!=null&&t.toolId){window.location.hash=`#/tool/${t.toolId}`;return}},lp=async()=>{try{const t=await Pt.checkPermissions();$s.addListener("notificationReceived",e=>{const{title:n,body:r,data:s}=e.notification;try{ot.schedule({notifications:[{id:Math.floor(Math.random()*1e6),title:n||"ClickTools Pro",body:r||"",extra:s||{},channelId:"messages",smallIcon:"ic_notification",largeIcon:"res://ic_launcher",iconColor:"#4834d4"}]})}catch(i){console.error(i)}}),Pt.addListener("pushNotificationReceived",async e=>{var i,o;const n=e.title||((i=e.data)==null?void 0:i.title)||"",r=e.body||((o=e.data)==null?void 0:o.body)||"",s=e.data||{};try{await ot.schedule({notifications:[{id:Math.floor(Math.random()*1e6),title:n||"ClickTools Pro",body:r,extra:s,channelId:"messages",smallIcon:"ic_notification",largeIcon:"res://ic_launcher",iconColor:"#4834d4"}]})}catch(a){console.error(a)}}),Pt.addListener("pushNotificationActionPerformed",e=>{Ds(e.notification.data)}),ot.addListener("localNotificationActionPerformed",e=>{Ds(e.notification.extra||{})}),t.receive==="granted"&&await Uo()}catch(t){console.error("❌ initPush error:",t)}},dp=async()=>{try{return(await Pt.requestPermissions()).receive==="granted"?(await Uo(),!0):!1}catch(t){return console.error("Permission request failed",t),!1}};async function Uo(){await ot.createChannel({id:"messages",name:"App Messages",importance:5,visibility:1,vibration:!0}),await Pt.register();try{await $s.subscribeToTopic({topic:"all"})}catch(t){console.error("Topic subscribe failed:",t)}}const up={2082:{Baisakh:{},Jestha:{},Ashadh:{},Shrawan:{},Bhadra:{},Ashwin:{},Kartik:{},Mangsir:{},Poush:{},Magh:{},Falgun:{3:[{title:"महा शिवरात्रि",description:"Maha Shivaratri",holiday:!0},{title:"नेपाली सेना दिवस",description:"Nepal Army Day",holiday:!1}],6:[{title:"ग्याल्पो ल्होसार",description:"Gyalpo Lhosar",holiday:!0}],7:[{title:"प्रजातन्त्र दिवस",description:"Democracy Day",holiday:!0},{title:"रमदान सुरु",description:"Ramadan Starts",holiday:!1}],8:[{title:"सामाजिक न्याय दिवस",description:"Social Justice Day",holiday:!1}],9:[{title:"अन्तर्राष्ट्रिय मातृभाषा दिवस",description:"International Mother Tounge Day",holiday:!1}],18:[{title:"फागु पूर्णिमा / होली (पहाडी जिल्ला)",description:"Fagu Purnima / Holi (Hilly Region)",holiday:!0}],19:[{title:"फागु पूर्णिमा / होली (तराइ जिल्ला)",description:"Fagu Purnima / Holi (Terai Region)",holiday:!0}],21:[{title:"प्रतिनिधिसभा निर्वाचन",description:"House of Representatives Election",holiday:!0}],24:[{title:"नारी दिवस",description:"Womens Day",holiday:!0}]},Chaitra:{1:[{title:"चैत्र नवरात्र",description:"Chaitra Navratri begins",holiday:!1}],4:[{title:"घोडेजात्रा",description:"Ghode Jatra",holiday:!0}],13:[{title:"राम नवमी",description:"Ram Nawami",holiday:!0}]}}},dr=5,hp={welcome:{en:"Welcome",np:"स्वागत छ"},welcomeSub:{en:"The ultimate toolkit for networking, security, and your daily digital life.",np:"नेटवर्किङ, सुरक्षा र तपाईंको दैनिक डिजिटल जीवनको लागि उत्तम टूलकिट।"},getStarted:{en:"Get Started",np:"सुरु गर्नुहोस्"},continue:{en:"Continue",np:"जारी राख्नुहोस्"},skip:{en:"Skip",np:"छोड्नुहोस्"},stepOf:{en:"Step",np:"चरण"},of:{en:"of",np:"मा"},chooseLang:{en:"Choose Language",np:"भाषा छान्नुहोस्"},chooseLangSub:{en:"Select your preferred language.",np:"आफ्नो मनपर्ने भाषा छान्नुहोस्।"},pickTheme:{en:"Pick Your Theme",np:"थीम छान्नुहोस्"},pickThemeSub:{en:"Choose how the app looks.",np:"एप कस्तो देखिन्छ छान्नुहोस्।"},system:{en:"System",np:"प्रणाली"},followDevice:{en:"Follow device",np:"उपकरण अनुसार"},light:{en:"Light",np:"उज्यालो"},alwaysLight:{en:"Always light",np:"सधैं उज्यालो"},dark:{en:"Dark",np:"अँध्यारो"},alwaysDark:{en:"Always dark",np:"सधैं अँध्यारो"},stickyCalendar:{en:"Sticky Calendar",np:"स्टिकी पात्रो"},stickySub:{en:"Show today's Nepali date in your status bar.",np:"स्टेटस बारमा आजको नेपाली मिति देखाउनुहोस्।"},enable:{en:"Enable",np:"सक्रिय गर्नुहोस्"},enableSub:{en:"Always show BS date in status bar",np:"स्टेटस बारमा सधैं बि.सं. मिति देखाउनुहोस्"},notNow:{en:"Not Now",np:"अहिले होइन"},notNowSub:{en:"Enable later in Settings",np:"पछि सेटिङमा सक्रिय गर्नुहोस्"},appPermissions:{en:"App Permissions",np:"एप अनुमतिहरू"},appPermSub:{en:"Grant access for the best experience.",np:"उत्तम अनुभवको लागि पहुँच दिनुहोस्।"},allow:{en:"Allow",np:"अनुमति दिनुहोस्"},notifications:{en:"Notifications",np:"सूचनाहरू"},notifDesc:{en:"Get updates & alerts",np:"अपडेट र अलर्ट पाउनुहोस्"},camera:{en:"Camera",np:"क्यामेरा"},cameraDesc:{en:"QR code scanning",np:"QR कोड स्क्यान"},storage:{en:"Storage",np:"भण्डारण"},storageDesc:{en:"File uploads & exports",np:"फाइल अपलोड र निर्यात"},startUsing:{en:"Start Using ClickTools Pro",np:"ClickTools Pro प्रयोग गर्नुहोस्"},completePerm:{en:"Complete permissions above",np:"माथिका अनुमतिहरू पूरा गर्नुहोस्"},skipAll:{en:"Skip All Permissions",np:"सबै अनुमतिहरू छोड्नुहोस्"}};function fp({current:t}){return c.jsx("div",{className:"flex items-center gap-1.5",children:Array.from({length:dr}).map((e,n)=>c.jsx("div",{className:$("h-1 rounded-full transition-all duration-500",n+1===t?"w-8 bg-primary":n+1<t?"w-3 bg-primary/40":"w-3 bg-border")},n))})}function Qt({selected:t,onClick:e,icon:n,title:r,subtitle:s,flagClass:i}){return c.jsxs("button",{onClick:e,className:$("w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 transition-all duration-200 active:scale-[0.97]",t?"border-primary bg-primary/8 shadow-sm shadow-primary/10":"border-border/40 bg-card hover:border-border/60"),children:[i?c.jsx("span",{className:$("fi rounded-md shrink-0",i),style:{width:28,height:20}}):c.jsx("div",{className:$("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors",t?"bg-primary/15":"bg-muted"),children:n}),c.jsxs("div",{className:"flex flex-col items-start min-w-0",children:[c.jsx("span",{className:"text-sm font-bold text-foreground",children:r}),c.jsx("span",{className:"text-xs text-muted-foreground truncate",children:s})]}),t&&c.jsx("div",{className:"ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0",children:c.jsx(Vs,{className:"w-3 h-3 text-primary-foreground",strokeWidth:3})})]})}function pp(){var l,h;const t=ap(new Date);if(!t)return{title:"Click Calendar",content:"Date unavailable"};const{year:e,month:n,day:r}=t,s=op[n-1],i=up[String(e)],o=(h=(l=i==null?void 0:i[s])==null?void 0:l[String(r)])==null?void 0:h[0],a=`${e} ${s} ${r}`,d=o?o.title:new Date().toLocaleDateString("en-US",{weekday:"long"});return{title:a,content:d}}function mp({icon:t,title:e,description:n,status:r,isActive:s,onAllow:i,onSkip:o,allowLabel:a="Allow",skipLabel:d="Skip"}){return c.jsxs("div",{className:$("w-full rounded-2xl border-2 p-5 transition-all duration-300",s?"border-primary/40 bg-primary/5 shadow-sm":r==="granted"?"border-primary/20 bg-primary/5":r==="denied"?"border-border/30 bg-muted/30 opacity-60":"border-border/20 bg-card opacity-40"),children:[c.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[c.jsx("div",{className:$("w-10 h-10 rounded-xl flex items-center justify-center shrink-0",r==="granted"||s?"bg-primary/15":"bg-muted"),children:r==="granted"?c.jsx(Vs,{className:"w-5 h-5 text-primary"}):r==="denied"?c.jsx(Bs,{className:"w-5 h-5 text-muted-foreground"}):c.jsx(t,{className:$("w-5 h-5",s?"text-primary":"text-muted-foreground"),strokeWidth:1.75})}),c.jsxs("div",{className:"flex flex-col items-start min-w-0",children:[c.jsx("span",{className:"text-sm font-bold text-foreground",children:e}),c.jsx("span",{className:"text-xs text-muted-foreground",children:n})]})]}),s&&r==="pending"&&c.jsxs("div",{className:"flex gap-2 mt-3",children:[c.jsx(jt,{size:"sm",onClick:i,className:"flex-1 h-10 rounded-xl text-xs font-bold",children:a}),c.jsx(jt,{size:"sm",variant:"ghost",onClick:o,className:"h-10 rounded-xl text-xs font-bold text-muted-foreground",children:d})]})]})}function gp({onFinish:t}){const[e,n]=p.useState(1),{theme:r,setTheme:s,language:i,setLanguage:o}=Cr(),a=S=>{var _;return((_=hp[S])==null?void 0:_[i])||S},{requestCameraPermission:d,requestStoragePermission:l,completeFirstTimeSetup:h}=Co(),[m,f]=p.useState(!1),[u,v]=p.useState(!1),[g,y]=p.useState(0),[x,I]=p.useState({notifications:"pending",camera:"pending",storage:"pending"}),E=()=>{X.light(),n(S=>S+1)},R=async S=>{v(!0),f(S);try{if((await To.getInfo()).platform!=="android"){f(!1),await _e.set({key:"sticky_calendar_enabled",value:"false"}),v(!1);return}if(S){const U=await ot.checkPermissions();if((U.display==="granted"?U:await ot.requestPermissions()).display!=="granted"){f(!1),await _e.set({key:"sticky_calendar_enabled",value:"false"});return}const{title:W,content:se}=pp();await Jn.stop().catch(()=>{}),await Jn.start({title:W,content:se}),await _e.set({key:"sticky_calendar_enabled",value:"true"})}else await Jn.stop().catch(()=>{}),await _e.set({key:"sticky_calendar_enabled",value:"false"})}catch{f(!1),await _e.set({key:"sticky_calendar_enabled",value:"false"})}finally{v(!1)}},N=[{id:"notifications",icon:en,title:a("notifications"),description:a("notifDesc"),request:dp},{id:"camera",icon:xa,title:a("camera"),description:a("cameraDesc"),request:d},{id:"storage",icon:Ia,title:a("storage"),description:a("storageDesc"),request:l}],O=async()=>{const S=N[g];X.medium();const _=await S.request();I(U=>({...U,[S.id]:_?"granted":"denied"})),_&&X.success(),setTimeout(()=>{g<N.length-1&&y(g+1)},300)},Y=()=>{X.light();const S=N[g];I(_=>({..._,[S.id]:"denied"})),g<N.length-1&&y(g+1)},te=x.notifications!=="pending"&&x.camera!=="pending"&&x.storage!=="pending",ne=()=>{X.notification(),h(),t()},he=[{value:"system",icon:Ea,label:a("system"),sub:a("followDevice")},{value:"light",icon:$r,label:a("light"),sub:a("alwaysLight")},{value:"dark",icon:Ta,label:a("dark"),sub:a("alwaysDark")}],re=[{value:"en",flag:"fi-gb",label:"English",native:"English"},{value:"np",flag:"fi-np",label:"Nepali",native:"नेपाली"}],T=e===1?null:`${a("stepOf")} ${e-1} ${a("of")} ${dr-1}`;return c.jsxs("div",{className:"fixed inset-0 z-[200] bg-background flex flex-col items-center justify-between px-6 py-14 pt-safe-top pb-safe-bottom",children:[c.jsxs("div",{className:"flex flex-col items-center pt-4 gap-5",children:[c.jsx("div",{className:"w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center overflow-hidden shadow-md shadow-primary/20",children:c.jsx("img",{src:Po,alt:"ClickTools",className:"w-full h-full object-contain"})}),c.jsx(fp,{current:e})]}),c.jsxs("div",{className:"w-full max-w-sm flex flex-col items-center text-center flex-1 justify-center overflow-y-auto py-4",children:[e===1&&c.jsxs("div",{className:"animate-in fade-in zoom-in-95 duration-400 w-full flex flex-col items-center",children:[c.jsx("div",{className:"w-24 h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center border border-primary/15 mb-8",children:c.jsx(Sa,{className:"w-10 h-10 text-primary"})}),c.jsx("h1",{className:"text-3xl font-black tracking-tight text-foreground mb-3",children:a("welcome")}),c.jsx("p",{className:"text-sm text-muted-foreground leading-relaxed px-4",children:a("welcomeSub")})]}),e===2&&c.jsxs("div",{className:"animate-in fade-in slide-in-from-right-4 duration-400 w-full flex flex-col items-center",children:[c.jsx("div",{className:"w-16 h-16 bg-card rounded-[1.5rem] flex items-center justify-center border border-border/40 shadow-sm mb-6",children:c.jsx(ka,{className:"w-8 h-8 text-primary",strokeWidth:1.5})}),c.jsx("span",{className:"text-[10px] uppercase tracking-[0.2em] font-black text-primary mb-2",children:T}),c.jsx("h2",{className:"text-2xl font-black tracking-tight text-foreground mb-1.5",children:a("chooseLang")}),c.jsx("p",{className:"text-sm text-muted-foreground mb-6",children:a("chooseLangSub")}),c.jsx("div",{className:"w-full flex flex-col gap-3",children:re.map(S=>c.jsx(Qt,{selected:i===S.value,onClick:()=>o(S.value),flagClass:S.flag,title:S.label,subtitle:S.native},S.value))})]}),e===3&&c.jsxs("div",{className:"animate-in fade-in slide-in-from-right-4 duration-400 w-full flex flex-col items-center",children:[c.jsx("div",{className:"w-16 h-16 bg-card rounded-[1.5rem] flex items-center justify-center border border-border/40 shadow-sm mb-6",children:c.jsx($r,{className:"w-8 h-8 text-primary",strokeWidth:1.5})}),c.jsx("span",{className:"text-[10px] uppercase tracking-[0.2em] font-black text-primary mb-2",children:T}),c.jsx("h2",{className:"text-2xl font-black tracking-tight text-foreground mb-1.5",children:a("pickTheme")}),c.jsx("p",{className:"text-sm text-muted-foreground mb-6",children:a("pickThemeSub")}),c.jsx("div",{className:"w-full flex flex-col gap-3",children:he.map(S=>c.jsx(Qt,{selected:r===S.value,onClick:()=>s(S.value),icon:c.jsx(S.icon,{className:$("w-5 h-5",r===S.value?"text-primary":"text-muted-foreground"),strokeWidth:1.75}),title:S.label,subtitle:S.sub},S.value))})]}),e===4&&c.jsxs("div",{className:"animate-in fade-in slide-in-from-right-4 duration-400 w-full flex flex-col items-center",children:[c.jsx("div",{className:"w-16 h-16 bg-card rounded-[1.5rem] flex items-center justify-center border border-border/40 shadow-sm mb-6",children:c.jsx(en,{className:"w-8 h-8 text-primary",strokeWidth:1.5})}),c.jsx("span",{className:"text-[10px] uppercase tracking-[0.2em] font-black text-primary mb-2",children:T}),c.jsx("h2",{className:"text-2xl font-black tracking-tight text-foreground mb-1.5",children:a("stickyCalendar")}),c.jsx("p",{className:"text-sm text-muted-foreground mb-6",children:a("stickySub")}),c.jsxs("div",{className:"w-full flex flex-col gap-3",children:[c.jsx(Qt,{selected:m,onClick:()=>!u&&R(!0),icon:c.jsx(en,{className:$("w-5 h-5",m?"text-primary":"text-muted-foreground"),strokeWidth:1.75}),title:a("enable"),subtitle:a("enableSub")}),c.jsx(Qt,{selected:!m,onClick:()=>!u&&R(!1),icon:c.jsx(Ca,{className:$("w-5 h-5",m?"text-muted-foreground":"text-primary"),strokeWidth:1.75}),title:a("notNow"),subtitle:a("notNowSub")})]})]}),e===5&&c.jsxs("div",{className:"animate-in fade-in slide-in-from-right-4 duration-400 w-full flex flex-col items-center",children:[c.jsx("div",{className:"w-16 h-16 bg-card rounded-[1.5rem] flex items-center justify-center border border-border/40 shadow-sm mb-6 relative",children:c.jsx(Pa,{className:"w-8 h-8 text-primary",strokeWidth:1.5})}),c.jsx("span",{className:"text-[10px] uppercase tracking-[0.2em] font-black text-primary mb-2",children:T}),c.jsx("h2",{className:"text-2xl font-black tracking-tight text-foreground mb-1.5",children:a("appPermissions")}),c.jsx("p",{className:"text-sm text-muted-foreground mb-6",children:a("appPermSub")}),c.jsx("div",{className:"w-full flex flex-col gap-3",children:N.map((S,_)=>c.jsx(mp,{icon:S.icon,title:S.title,description:S.description,status:x[S.id],isActive:g===_,onAllow:O,onSkip:Y,allowLabel:a("allow"),skipLabel:a("skip")},S.id))})]})]}),c.jsx("div",{className:"w-full max-w-sm pt-2 pb-[calc(env(safe-area-inset-bottom)+12px)]",children:e<dr?c.jsxs(c.Fragment,{children:[c.jsxs(jt,{className:"w-full h-14 rounded-2xl font-bold text-base shadow-lg shadow-primary/20 active:scale-[0.97] transition-all flex items-center justify-center gap-2",onClick:E,children:[a(e===1?"getStarted":"continue"),c.jsx(Ra,{className:"w-4 h-4"})]}),e>1&&c.jsx("button",{onClick:E,className:"w-full text-center text-xs text-muted-foreground mt-3 active:opacity-60 transition-opacity py-2",children:a("skip")})]}):c.jsxs(c.Fragment,{children:[c.jsx(jt,{className:"w-full h-14 rounded-2xl font-bold text-base shadow-lg shadow-primary/20 active:scale-[0.97] transition-all",onClick:ne,disabled:u||!te&&e===5,children:a(te?"startUsing":"completePerm")}),!te&&c.jsx("button",{onClick:()=>{X.heavy(),h(),t()},className:"w-full text-center text-[10px] uppercase tracking-[0.15em] font-bold text-muted-foreground/40 mt-4 active:opacity-60 transition-opacity py-2 hover:text-primary",children:a("skipAll")})]})})]})}function yp({isOverlayVisible:t}){const e=gn(),n=Ut();return p.useEffect(()=>{let r=0,s;return(async()=>{s=await dn.addListener("backButton",()=>{if(!t)if(n.pathname!=="/")X.light(),e(-1);else{const o=Date.now();o-r<2e3?(X.notification(),dn.exitApp()):(r=o,X.heavy(),Ir({title:"Press back again to exit"}))}})})(),()=>{s&&s.remove()}},[t,n.pathname,e]),null}const bp=p.lazy(()=>Q(()=>import("./Index-5-0Ii3uW.js"),__vite__mapDeps([5,6,7,8,9,10,11,2,1]))),wp=p.lazy(()=>Q(()=>import("./Tools-FamPlAp-.js"),__vite__mapDeps([12,6,7,8,9,10,11,2,1]))),vp=p.lazy(()=>Q(()=>import("./More-CAtQF2oB.js"),__vite__mapDeps([13,6,7,2,1,14,9,11]))),_p=p.lazy(()=>Q(()=>import("./CalendarPage-B3Juzlkv.js"),__vite__mapDeps([15,6,7,16,11,9,17,18,2,1]))),xp=p.lazy(()=>Q(()=>import("./Election-sicnlbTB.js"),__vite__mapDeps([19,6,7,20,11,9,21,2,1]))),Ip=p.lazy(()=>Q(()=>import("./About-GQTKfZdJ.js"),__vite__mapDeps([22,6,7,23,9,11,2,1]))),Ep=p.lazy(()=>Q(()=>import("./Contact-BDj3iqxi.js"),__vite__mapDeps([24,6,7,23,9,11,2,1]))),Tp=p.lazy(()=>Q(()=>import("./Privacy-DWv6IF3j.js"),__vite__mapDeps([25,6,7,23,9,11,2,1]))),Sp=p.lazy(()=>Q(()=>import("./Feedback-BV7HhmgV.js"),__vite__mapDeps([26,6,7,18,17,27,11,9,2,1]))),kp=p.lazy(()=>Q(()=>import("./Notifications-DTPh44Wm.js"),__vite__mapDeps([28,2,1,6,7,14,9,11]))),Cp=p.lazy(()=>Q(()=>import("./ToolPage-jlk7_Cl3.js"),__vite__mapDeps([29,6,7,8,9,17,20,11,16,27,2,1]))),Pp=p.lazy(()=>Q(()=>import("./SupportDeveloper-D2RdVFAq.js"),__vite__mapDeps([30,6,7,14,2,1,9,11]))),Rp=p.lazy(()=>Q(()=>import("./CalendarAdmin-CZ4TC-Nu.js"),__vite__mapDeps([31,6,7,9]))),Ap=p.lazy(()=>Q(()=>import("./NotFound-DJ-v0hWw.js"),__vite__mapDeps([32,6,7])));function Np(){return c.jsx("div",{className:"flex items-center justify-center min-h-[60vh]",children:c.jsxs("div",{className:"flex gap-1.5",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-primary animate-bounce",style:{animationDelay:"0ms"}}),c.jsx("div",{className:"w-2 h-2 rounded-full bg-primary animate-bounce",style:{animationDelay:"150ms"}}),c.jsx("div",{className:"w-2 h-2 rounded-full bg-primary animate-bounce",style:{animationDelay:"300ms"}})]})})}function Lp({user:t,handleLogin:e}){Co();const[n,r]=p.useState(()=>localStorage.getItem("onboarding_done")==="true"?"main":"onboarding"),[s,i]=p.useState(!1),[o,a]=p.useState(()=>!!sessionStorage.getItem("splashShown")),d=()=>{localStorage.setItem("onboarding_done","true"),X.light(),r("main")},l=()=>{sessionStorage.setItem("splashShown","true"),a(!0)};return n==="onboarding"?c.jsx(gp,{onFinish:d}):c.jsxs(c.Fragment,{children:[!o&&c.jsx(tp,{onComplete:l,isReady:s}),c.jsxs(ta,{children:[c.jsx(yp,{isOverlayVisible:!o}),c.jsx(ep,{user:t,children:c.jsx(p.Suspense,{fallback:c.jsx(Np,{}),children:c.jsxs(na,{children:[c.jsx(le,{path:"/",element:c.jsx(bp,{user:t,onReady:()=>i(!0)})}),c.jsx(le,{path:"/tools",element:c.jsx(wp,{})}),c.jsx(le,{path:"/more",element:c.jsx(vp,{user:t,onLogin:e})}),c.jsx(le,{path:"/about",element:c.jsx(Ip,{})}),c.jsx(le,{path:"/calendar",element:c.jsx(_p,{})}),c.jsx(le,{path:"/nepalelection",element:c.jsx(xp,{})}),c.jsx(le,{path:"/contact",element:c.jsx(Ep,{})}),c.jsx(le,{path:"/privacy",element:c.jsx(Tp,{})}),c.jsx(le,{path:"/feedback",element:c.jsx(Sp,{})}),c.jsx(le,{path:"/notifications",element:c.jsx(kp,{})}),c.jsx(le,{path:"/tool/:id",element:c.jsx(Cp,{})}),c.jsx(le,{path:"/support",element:c.jsx(Pp,{})}),c.jsx(le,{path:"/calendar-admin",element:c.jsx(Rp,{})}),c.jsx(le,{path:"*",element:c.jsx(Ap,{})})]})})})]})]})}const Op=new Zo,Dp=()=>{const[t,e]=p.useState(null);p.useEffect(()=>{const r=o=>{(o.includes("clicktoolspro://calendar")||o.includes("/calendar"))&&(X.medium(),window.location.hash="#/calendar")};(async()=>{try{const{user:o}=await Dn.getCurrentUser().catch(()=>({user:null}));o&&e(o),await lp().catch(()=>{});const a=await dn.getLaunchUrl().catch(()=>null);a!=null&&a.url&&r(a.url),dn.addListener("appUrlOpen",d=>{d.url&&r(d.url)}),setTimeout(async()=>{await zr.hide({fadeOutDuration:400}).catch(()=>{})},600)}catch(o){console.warn("App init error (expected in web preview):",o);try{await zr.hide()}catch{}}})();let i=null;try{i=Dn.addListener("authStateChange",o=>{e(o.user),o.user&&X.success()})}catch{console.warn("Firebase auth listener not available in web preview")}return()=>{var o;i&&((o=i.then)==null||o.call(i,a=>a==null?void 0:a.remove()))}},[]);const n=async()=>{try{X.medium(),await Dn.signInWithGoogle()}catch{X.error(),Ir({title:"Login Failed",variant:"destructive"})}};return c.jsx(Qo,{client:Op,children:c.jsx(Ff,{children:c.jsx($f,{children:c.jsxs(zf,{children:[c.jsx(of,{}),c.jsx(Uf,{}),c.jsx(Lp,{user:t,handleLogin:n})]})})})})};function Mp(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,d,l;const h=async(f=!0)=>{await d,l==null||l()};async function m(){if("serviceWorker"in navigator){if(a=await Q(async()=>{const{Workbox:f}=await import("./workbox-window.prod.es5-vqzQaGvo.js");return{Workbox:f}},[]).then(({Workbox:f})=>new f("/sw.js",{scope:"/",type:"classic"})).catch(f=>{o==null||o(f)}),!a)return;l=()=>{a==null||a.messageSkipWaiting()};{let f=!1;const u=()=>{f=!0,a==null||a.addEventListener("controlling",v=>{v.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",v=>{typeof v.isUpdate>"u"?typeof v.isExternal<"u"&&v.isExternal?u():!f&&(r==null||r()):v.isUpdate||r==null||r()}),a.addEventListener("waiting",u)}a.register({immediate:e}).then(f=>{i?i("/sw.js",f):s==null||s(f)}).catch(f=>{o==null||o(f)})}}return d=m(),h}Wi(document.getElementById("root")).render(c.jsx(Dp,{}));const jp=Mp({onNeedRefresh(){var e,n;const t=document.createElement("div");t.id="sw-update-toast",t.style.cssText="position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:9999;background:hsl(var(--primary));color:hsl(var(--primary-foreground));padding:12px 20px;border-radius:12px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 32px rgba(0,0,0,0.3);font-size:14px;font-family:inherit;animation:slideUp .3s cubic-bezier(0.22,1,0.36,1)",t.innerHTML=`
      <span>New version available!</span>
      <button id="sw-update-btn" style="background:hsl(var(--primary-foreground));color:hsl(var(--primary));
        border:none;padding:6px 14px;border-radius:8px;font-weight:600;cursor:pointer;font-size:13px">
        Update
      </button>
      <button id="sw-dismiss-btn" style="background:transparent;color:hsl(var(--primary-foreground));
        border:none;cursor:pointer;font-size:18px;line-height:1;padding:4px">✕</button>
    `,document.body.appendChild(t),(e=document.getElementById("sw-update-btn"))==null||e.addEventListener("click",()=>{jp(!0)}),(n=document.getElementById("sw-dismiss-btn"))==null||n.addEventListener("click",()=>{t.remove()})},onOfflineReady(){console.log("App ready for offline use")}});export{cm as $,Sm as A,op as B,nm as C,To as D,Ye as E,je as F,Fe as G,Ue as H,gm as I,Nl as J,hm as K,ot as L,im as M,Jp as N,rn as O,_e as P,tm as Q,pm as R,Jn as S,Be as T,um as U,Kp as V,Yp as W,em as X,rm as Y,mm as Z,qp as _,ap as a,lm as a0,am as a1,sd as a2,om as a3,wm as a4,ym as a5,vm as a6,bm as a7,Sd as a8,Pe as a9,dm as aa,os as ab,Xd as ac,Li as ad,Fd as ae,et as af,At as ag,ct as ah,Zs as ai,Bt as aj,He as ak,_c as al,Xa as am,Ja as an,Hp as ao,B as ap,rl as aq,Gp as ar,Tm as as,up as b,$ as c,Nr as d,Os as e,jt as f,Mo as g,X as h,Hf as i,Wf as j,km as k,Po as l,Gf as m,Cm as n,Em as o,po as p,xm as q,Zp as r,Lo as s,Ir as t,Cr as u,Qp as v,Xp as w,fm as x,sm as y,_m as z};
