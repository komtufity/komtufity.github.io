(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var M=Array.isArray,me=Array.prototype.indexOf,hs=Array.prototype.includes,Cs=Array.from,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyDescriptors,s=Object.prototype,c=Array.prototype,l=Object.getPrototypeOf,u=Object.isExtensible,d=Object.prototype.hasOwnProperty,f=()=>{},p=2048,m=4096,h=8192,g=16384,_=32768,v=1<<25,y=65536,b=1<<19,x=1<<28,S=1<<21,C=1<<22,w=1<<23,T=1<<26,E=Symbol(`$state`),D=Symbol(`component`),O=Symbol(`attributes`),k=Symbol(`class`),A=Symbol(`style`),j=Symbol(`text`),ee=Symbol(`form reset`),e=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),te={},N=Symbol(`uninitialized`);function ne(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}var P=!1;function re(e){P=e}var ie=!1;function ae(e){ie=e}var F;function I(e){if(e===null)throw ne(),te;return F=e}function oe(){return I(ur(F))}function L(e){if(P){if(ur(F)!==null)throw ne(),te;F=e}}function se(e=1){if(P){for(var t=e,n=F;t--;)n=ur(n);F=n}}function ce(e=!0){for(var t=0,n=F;;){if(_r(n)===8){var r=wr(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=ur(n);e&&Cr(n),n=i}}function le(e){if(!e||_r(e)!==8)throw ne(),te;return wr(e)??``}function ue(e){return e===this.v}function de(e){return!function(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}(e,this.v)}function fe(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}function pe(e){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function t(e){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}var he=[];function ge(){var e=he;he=[],function(e){for(var t=0;t<e.length;t++)e[t]()}(e)}function _e(e){if(he.length===0&&!xt){var t=he;queueMicrotask(()=>{t===he&&ge()})}he.push(e)}function ve(){for(;he.length>0;)ge()}var ye=~(p|m);function be(e,t){e.f=e.f&ye|t}function R(e){e.f&512||e.edges===null?be(e,0):be(e,m)}var xe=null;function Se(e){xe=e}function Ce(e,t=!1,n){xe={p:xe,i:!1,c:null,e:null,s:e,x:null,r:da,l:null}}function z(e){var t=xe,n=t.e;if(n!==null){t.e=null;for(var r of n)ui(r)}return e!==void 0&&(t.x=e),t.i=!0,xe=t.p,we(e)}function we(e={}){return i(e,D,{value:!0}),e}function B(){return!0}var Te=null;function Ee(e){for(;e.merged!==null;)e=e.merged;return e}function et(e){var t=2|p;return da!==null&&(da.f|=b),{ctx:xe,deps:null,dv:null,edges:null,effects:null,equals:ue,f:t,fn:e,reactions:null,mv:0,rv:0,v:N,wv:0,parent:da,ac:null}}function tt(e){let t=et(e);return ma(t),t}function nt(e){let t=et(e);return t.equals=de,t}function rt(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)bi(t[n])}}function it(e){var t=da,n=e.parent;if(!ra&&n!==null&&e.v!==N&&n.f&24576)return console.warn(`https://svelte.dev/e/derived_inert`),R(e),e.v;fa(n);try{return rt(e),go(e)}finally{fa(t)}}function at(e){if(po(e)){var t=yt?.records,n=t?.get(e),r=n===void 0?null:uo(e);if(n!==void 0&&so(n.deps,n.dv,r)){if(fo(r))return;t.delete(e),xo(e,n)}else it(e)}}function ot(e){return e}function st(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&es(t)}var ct=null,lt=null,ut=null,dt=null,ft=null;function pt(e){ft=e}function mt(e){var t=ft={reverted_values:new Map(ft?.reverted_values),derived_cache:null,parent:ft};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function ht(e,t){for(var n=ft;n!==null;n=n.parent){var r=n.reverted_values;if(t!==void 0){var i=r.get(e);if(i===void 0||i.v===_t(e))continue;r.set(t,{v:t.v,wv:ao(),e:!1,assigned:!1})}r.delete(e),n.derived_cache?.clear()}}var gt=null;function _t(e){return(gt?.get(e)??e).v}var vt=null,yt=null,bt=null,xt=!1,St=null,Ct=null,wt=0,Tt=0;function Et(){return++Tt}var en=1,tn=null,nn=0,rn=[],an=[],on=class e{id=en++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#e=null;#t=null;#n=null;#r=[];#i=null;#a=null;#o=[];#s=null;#c=null;is_fork=!1;merged=null;merge_requests=null;constructor(){lt===null?ct=lt=this:(lt.next=this,this.prev=lt),lt=this}#l(){return!1}#u(e){if(this.#s?.has(e))return!0;if(this.#c?.has(e))return!1;if(e.f&268435456)return!0;for(var t=this.folded.length-1;t>=0;t--){var n=this.folded[t];if(n.#s?.has(e))return!0;if(n.#c?.has(e))return!1}return!1}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#u(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#s??=new Set).add(e),this.#c?.delete(e)}unskip_effect(e){(this.#s?.delete(e)||!this.#c?.has(e)&&e.f&268435456)&&this.revalidate_branch(e),(this.#c??=new Set).add(e)}get has_skipped_branches(){return this.#s!==null&&this.#s.size>0}unskip_new_effect(e){(this.#c??=new Set).add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#u(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,m),this.revalidate_branch(t))}}#d(e){var t=[];for(let i of this.#o)if(!(i.f&24576||!(i.f&6144))){for(var n=i,r=!1;n.parent!==null;)if((n=n.parent).f&96){if(n.wv===e){r=!0;break}n.wv=e}r||t.push(n)}return this.#o=[],t}#f(){for(var e=this;e!==null;)e=e.#p()}#p(){if(ut=dt=this,this.#n!==null&&this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(ft?.derived_cache?.clear(),this.started=!0,tn=this.id,this.#a!==null){for(let[e,t]of this.#a)this.#x(e,t);this.#a.clear()}this.activate();var n=St=[],r=[],i=Ct=[];for(nn+1;this.#o.length>0;){wt++>1e3&&(this.#C(),ln());var a=++nn,o=this.#d(a);rn.push(o),an.push(a);try{for(let e=0;e<o.length;e++){var s=o[e];s.f&16384||this.#m(s,n,r,a)}}catch(e){let t=this.#l();if(t)this.#y(r),this.#y(n),this.#y(this.#o),this.#y(i);else{for(let e of this.#o)be(e,0);for(let e of i)be(e,0)}this.#o=[];for(let e of o)yn(e,0);throw t||this.discard(),e}finally{rn.pop(),an.pop()}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(ut=null,i.length>0){var c=e.ensure();for(let e of i)e.f&6144&&c.schedule(e,m)}if(Ct=St=null,this.merge_requests!==null&&this.merge_requests.size>0){let e=Array.from(this.merge_requests,Ee).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#y(r),this.#y(n);for(var l=this,u=e.length;u--;){var d=e[u];d!==l&&(d.#_(l),l=d)}return l}}let f=this.#h();if(f)return this.#y(r),this.#y(n),f.#_(this),f;this.#S(!0),this.#b(this.#e);var p=un,h=dn;try{un=!0,hn(n,hn(r))}finally{un=p,dn=h}this.#i?.resolve();var g=ut;if(this.#n?.size||this.#o.length!==0&&g===null||this.#C(),g!==null&&ft!==null)for(let[e,t]of ft.reverted_values)g.previous.get(e)?.wv!==t.wv&&ft.reverted_values.delete(e);return g}#m(e,t,n,r){e.wv=r-1;for(var i=e.first;i!==null;){var a=i.f,o=!!(a&96);if(!(o&&i.wv<r||a&139264||this.#u(i))&&i.fn!==null){o?a&64&&(i.wv=r-1):a&4?t.push(i):a&1048576?n.push(i):po(i)&&es(i);var s=i.first;if(s!==null){i=s;continue}}for(;i!==null;){var c=i.next;if(c!==null){i=c;break}i=i.parent}}}#h(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#g(e))return e;return null}#g(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#_(e){if(e.merge_requests!==null){for(let t of e.merge_requests)(this.merge_requests??=new Set).add(t);e.merge_requests.clear()}for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a!==null){for(let[t,n]of e.#a)this.#v(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#C()}#v(e,t){(t===2048||this.#a?.get(e)!==2048)&&(this.#a??=new Map).set(e,t)}#y(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(p|m);r!==0&&(this.#v(n,n.dv===null?m:r),be(n,0))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=function(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}(this,e);a===void 0&&((a=o?.previous.get(e))!==void 0||e.v===N&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&w)!==0,assigned:(e.f&T)!==0}),a!==void 0&&this.previous.set(e,a)),ra?ht(e):a!==void 0&&(ft?.reverted_values.set(e,a),ft?.derived_cache?.clear());var s={v:t,wv:n?e.wv:ao(),e:r,assigned:!!(e.f&2),async:(e.f&C)!==0};this.current.set(e,s),un&&(dn??=new Set).add(e),gt?.set(e,s),n&&ro(),vt?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&function(e,t){ro(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|w:e.f&~w,e.f&2&&(e.f|=T,R(e))}(e,s),n||(Tt++,this.mark(e,p,i))}deactivate(){ut=dt=yt=null}flush(){var e=mt(this.previous);try{this.#f()}finally{wt=0,Ct=St=bt=null,ft=e.parent,this.deactivate()}}discard(){this.#b(this.#t),this.#C(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#e??=new Map).set(e,pn?.size?pn:null)}ondiscard(e){(this.#t??=new Map).set(e,pn?.size?pn:null)}#b(e){e!==null&&e.size!==0&&(as(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=mt();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{ft=t.parent}}}),e.clear())}settled(){return(this.#i??=function(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}()).promise}static ensure(){if(ut===null){let t=ut=new e;dt===null&&!xt&&_e(()=>{t.started||t.flush()})}return ut}activate(){ut=this,yt=this,tn!==this.id&&(tn=null)}with_view(e){return yt===this?e():function(e){var t=yt;yt=null;try{return e()}finally{yt=t}}(()=>(this.activate(),e()))}get_record(e){return this.records?.get(e)}mark(e,t,n=null){var r=e.reactions;if(r!==null)for(var i=B(),a=r.length,o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==da){var l=(c&p)===0;if(di&&c&131072){if(!this.is_fork){l&&be(s,t);var u=s;gn.size===0&&_e(_n),gn.set(u,this)}}else if(c&2){l&&be(s,t);var d=s;vt?.delete(d),d.mv!==Tt&&(d.mv=Tt,this.mark(d,m,n))}else if(l){var f=s;c&16&&fn!==null&&(be(f,t),fn.add(f)),n===null?this.schedule(f,t):(be(f,t),n.push(f))}}}}schedule(e,t){bt=e,dt===this||!this.started&&!this.is_fork&&e===sa||!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&yt===null?this.#x(e,t):(e.f&2097152||(t=m),this.#v(e,t))}#x(e,t){e.f&2048||be(e,t),this.#o.push(e)}#S(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[n,r]of t)n.f&16386||(e&&xo(n,r),Co(n))}}#C(){if(this.linked){var e=this.prev,t=this.next;e===null?ct=t:e.next=t,t===null?lt=e:t.prev=e,this.linked=!1,this.#S()}}};function sn(e){return cn(e)}function cn(e){var t=xt,n=yt===ut?null:yt;xt=!0;try{var r;for(e&&(cn(),r=e());;){if(ve(),ut===null)return r;ut.flush()}}finally{xt=t,yt=n}}function ln(){try{pe()}catch(e){si(e,bt)}}var un=!1,dn=null,fn=null,pn=null;function mn(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function hn(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!ut?.is_skipped(i)&&!mn(i)&&po(i)){fn=new Set;var a=va;if(es(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&xi(i),fn?.size>0){var o=ft;t!==null&&mt(t);var s=pn;pn=new Map(t);try{for(let e of fn){if(e.f&24576||ut?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)fn.has(n)&&(fn.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||ut?.is_skipped(n)||es(n)}}}finally{pn=s,fn?.clear(),ft=o}}if(va!==a&&ut!==null&&dn!==null)for(let e of dn){var c=ut.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}dn?.clear()}return fn=null,t}var gn=new Map;function _n(){sn(()=>{let e=gn;gn=new Map;for(let[t,n]of e){let e=vn.get(t);t.f&16384||!(t.f&10240)&&(t.f&4096||be(t,m),po(t)===!1)||er(e)}})}var vn=new WeakMap;function yn(e,t){if(!(t!==0&&e.f&32&&e.wv<t)){be(e,0);for(var n=e.first;n!==null;)yn(n,t),n=n.next}}function bn(e,t){return{f:0,v:e,reactions:null,equals:ue,rv:0,wv:0}}function xn(e,t){let n=bn(e,t);return ma(n),n}function Sn(e,t=!1,n=!0){let r=bn(e);return t||(r.equals=de),r}function Cn(e){if(sa!==null){var t=sa.f;(t&131072||!la&&t&4194322)&&B()&&(pa===null||!pa.has(e))&&function(e){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}()}}function wn(e,t,n=!1){return Cn(e),Tn(e,t,n)}function Tn(e,t,n=!1){return En(e,n?rr(t):t,Ct)}function En(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=gt?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=on.ensure();(e.f&67110914)==2050&&it(e),a.capture(e,t,r,!1,n),B()&&da!==null&&!(da.f&6240)&&function(e){ca!==null&&(_a??=[]).push(e)}(e)}else ra&&ht(e);return t}function er(e){{let t=e.v+1;Cn(e),En(e,t,Ct)}}function tr(e){Tn(e,e.v+1)}function nr(e){return((ra&&e.wv<=ia?ft?.reverted_values.get(e):void 0)??gt?.get(e)??e).v}function rr(e){if(typeof e!=`object`||!e||E in e||D in e)return e;let t=l(e);if(t!==s&&t!==c)return e;var n=new Map,r=M(e),i=xn(0),o=null,f=wa,p=e=>{if(wa===f)return e();var t=sa,n=wa;ua(null),Ta(f);var r=e();return ua(t),Ta(n),r};r&&n.set(`length`,xn(e.length,o));var m=(e,t)=>p(()=>{var e=t?.writable?t.value:N,n=xn(e,o);try{n.v=rr(e)}catch{}return n});return new Proxy(e,{defineProperty(e,t,r){`value`in r&&r.configurable!==!1&&r.enumerable!==!1&&r.writable!==!1||function(e){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}(),Cn(i);var a=n.get(t);return a===void 0?p(()=>{var e=xn(r.value,o);return n.set(t,e),e}):Tn(a,r.value,!0),!0},deleteProperty(e,t){Cn(i);var r=n.get(t);if(r===void 0){var o=a(e,t);if(o===void 0)return!0;r=m(t,o),n.set(t,r)}else if(_t(r)===N)return ra&&ht(r,i),!0;return Tn(r,N),tr(i),!0},get(r,i,s){if(i===E)return e;var c=n.get(i);if(c===void 0){var l=i in r,u=l?a(r,i):void 0;(!l||u?.writable||!u&&sa!==null)&&(c=p(()=>xn(u?rr(r[i]):N,o)),n.set(i,c))}if(c!==void 0){var d=W(c);return d===N?Reflect.get(t,i,s):d}return Reflect.get(r,i,s)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var r=Reflect.getOwnPropertyDescriptor(e,t),i=n.get(t);if(i===void 0&&r===void 0&&sa!==null&&(i=m(t,r),n.set(t,i)),i!==void 0){var a=W(i);if(a===N)return;if(r&&`value`in r)r.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return r},has(e,r){if(r===E)return!0;var i=n.get(r),s=i===void 0&&Reflect.has(e,r);return i!==void 0||(da!==null||sa!==null)&&(!s||a(e,r)?.writable)?(i===void 0&&(i=p(()=>xn(s?rr(e[r]):N,o)),n.set(r,i)),W(i)!==N||r in t):s},set(e,o,c,l){Cn(i);var d=n.get(o),f=a(e,o),h=d===void 0?f!==void 0:_t(d)!==N;if(!h&&f===void 0&&o in e&&(!(a(t,o)??a(s,o))?.writable||!u(e)))return!0;if(r&&o===`length`)for(var g=c;g<_t(d);g+=1){var _=n.get(g+``);_===void 0&&g in e&&(_=m(g+``,a(e,g)),n.set(g+``,_)),_!==void 0&&Tn(_,N)}if(d===void 0)(!h||f?.writable)&&(d=m(o,f),Tn(d,rr(c)),n.set(o,d));else{var v=p(()=>rr(c));Tn(d,v)}if(f?.set&&f.set.call(l,c),!h){if(r&&typeof o==`string`){var y=n.get(`length`),b=Number(o);Number.isInteger(b)&&b>=_t(y)&&Tn(y,b+1)}tr(i)}return!0},ownKeys(e){W(i);var t=Reflect.ownKeys(e).filter(e=>{var t=n.get(e);return t===void 0||nr(t)!==N});for(var[r,a]of n)nr(a)!==N&&!d.call(e,r)&&t.push(r);return t},setPrototypeOf(){(function(e){throw Error(`https://svelte.dev/e/state_prototype_fixed`)})()}})}var ir,ar=t,or=t;function sr(){return document.createTextNode(``)}function cr(){return document.createTextNode(``)}function lr(e){return ar.call(e)}function ur(e){return or.call(e)}function V(e,t){if(!P)return lr(e);var n=lr(F);if(n===null)n=xr(F,sr());else if(t&&_r(n)!==3){var r=sr();return Sr(n,r),I(r),r}return t&&gr(n),I(n),n}function dr(e,t=!1){if(!P){var n=lr(e);return n instanceof Comment&&wr(n)===``?ur(n):n}if(t){if(_r(F)!==3){var r=sr();return F&&Sr(F,r),I(r),r}gr(F)}return F}function H(e,t=!1){if(!P)return lr(e);var n=V(e,t);return L(e),n}function U(e,t=1,n=!1){let r=P?F:e;for(var i;t--;)i=r,r=ur(r);if(!P)return r;if(n){if(_r(r)!==3){var a=sr();return r===null?i&&function(e,t){e.after(t)}(i,a):Sr(r,a),I(a),a}gr(r)}return I(r),r}function fr(){return pn!==null&&(da.f&_)!==0}function pr(){return document.createDocumentFragment()}function mr(e=``){return document.createComment(e)}function hr(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function gr(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&_r(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function _r(e){if(e!=null)return e.nodeType}function vr(e){return e.nodeName}function yr(e){return e.lastChild}function br(e){return e.parentNode}function xr(e,t){return e.appendChild(t)}function Sr(e,t){e.before(t)}function Cr(e){e.remove()}function wr(e){return e.nodeValue}function Tr(e,t){return e.getAttribute(t)}function Er(e,t){e.removeAttribute(t)}function ei(e,t){return e.hasAttribute(t)}function ti(e,t){return document.importNode(e,t)}function ni(e,t,n,r){e.addEventListener(t,n,r)}function ri(e,t,n,r){e.style.setProperty(t,n,r)}function ii(e,t){e.style.removeProperty(t)}function ai(e,t,n){e.classList.toggle(t,n)}function oi(e){var t=da;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;si(e,t)}function si(e,t){if(e===te)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function ci(e,t){var n=da;n!==null&&n.f&8192&&(e|=h);var r={ctx:xe,deps:null,dv:null,edges:null,nodes:null,f:e|p|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:Te},i=r;if(e&4)St===null?on.ensure().schedule(r,p):St.push(r);else if(t!==null){try{es(r)}catch(e){throw bi(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=y))}if(i!==null&&(i.parent=n,n!==null&&function(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}(i,n),sa!==null&&sa.f&2&&!(e&64))){var a=sa;(a.effects??=[]).push(i)}return r}function li(e){{let e=`$effect`;da===null&&(sa===null&&function(e){throw Error(`https://svelte.dev/e/effect_orphan`)}({rune:e}),function(e){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}()),ra&&function(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}({rune:e})}var t=da.f;if(!sa&&t&32&&xe!==null&&!xe.i){var n=xe;(n.e??=[]).push(e)}else return ui(e)}function ui(e){return ci(4,e)}var di=!1;function fi(e,t=0){return ci(t,e)}function pi(e,t=[],n=[],r=[]){(function(e,t,n,r){r(t.map(B()?et:nt))})(r,t,n,t=>{ci(0,()=>{e(...t.map(W))})})}function mi(e,t=0){return ci(16|t,e)}function hi(e){return ci(32|b,e)}function gi(e){var t=e.teardown;if(t!==null){e.teardown=null;let n=ra,r=ia,i=ft,a=sa;aa(!0),ua(null);try{t.call(null)}catch(t){si(t,e.parent)}finally{aa(n,r),pt(i),ua(a)}}}function _i(e,t=!1,n=null){var r=n===null?e.first:n.next;for(n===null&&(e.first=e.last=null);r!==null;){var i=r.next;r.f&64?(n!==null&&xi(r),yi(r)):bi(r,t),r=i}}function vi(e){for(var t=e.first;t!==null;){var n=t.next;t.f&64?(xi(t),yi(t)):t.f&32||bi(t),t=n}}function yi(e){e.parent=e.prev=e.next=null,function(e){for(let t=an.length-1;t>=0;t--)e.wv>=an[t]&&rn[t].push(e)}(e)}function bi(e,t=!0){var n=!1;t&&e.nodes!==null&&e.nodes.end!==null&&(function(e,t){for(;e!==null;){var n=e===t?null:ur(e);Cr(e),e=n}}(e.nodes.start,e.nodes.end),n=!0),e.f|=v,_i(e,t&&!n),Eo(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();gi(e),e.f^=v,e.f|=g;var i=e.parent;i!==null&&i.first!==null&&xi(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function xi(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function Si(e,t,n=!0){var r=[];e.f|=256,Ci(e,r,!0);var i=()=>{n&&bi(e),t&&t()},a=r.length;if(a>0){var o=ft,s=()=>{if(!--a){var e=ft;try{o&&(o.derived_cache?.clear(),pt(o)),i()}finally{o&&pt(e)}}};for(var c of r)c.out(s)}else i()}function Ci(e,t,n){if(!(e.f&8192)){e.f^=h;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&268435520)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);Ci(i,t,o?n:!1)}i=a}}}function wi(e){if(e.f&8448){var t=(e.f&x)===0;t&&(e.f&=-257),Ti(e,!0,t)}}function Ti(e,t,n){e.f&=~h,e.f&6144&&on.ensure().schedule(e,m);for(var r=e.first;r!==null;){var i=r.next,a=!!(r.f&65536)||!!(r.f&32);r.f&268435776||Ti(r,a?t:!1,n),r=i}var o=e.nodes&&e.nodes.t;if(n&&o!==null)for(let e of o)(e.is_global||t)&&e.in()}function Ei(e,t){if(e.nodes)for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:ur(n);xr(t,n),n=i}}var ea=null,ta=!1;function na(e){var t=sa,n=da;ua(null),fa(null);try{return e()}finally{ua(t),fa(n)}}var ra=!1,ia=0;function aa(e,t=va){ra=e,ia=t}var oa={v:void 0,wv:0,e:!1,assigned:!1},sa=null,ca=null,la=!1;function ua(e){sa=e}var da=null;function fa(e){da=e}var pa=null;function ma(e){sa!==null&&(sa.f&2097152||sa.f&2)&&(pa??=new Set).add(e)}var ha=null,ga=null,_a=null,va=1,ya=[],ba=1,xa=1;function Sa(){return xa-ba-(ha===null?0:ha.length)}var Ca=0,wa=0;function Ta(e){wa=e}var Ea=0,eo=null,to=0,no=0;function ro(){(Ea!==0||gt!==null)&&(eo?.clear(),no++,to=Et())}function io(){Ea=0,eo=null}function ao(e=!1){return e||ro(),++va}function oo(e){return gt===null?(at(e),e.wv):e.f&2?ot(e).wv:(gt.get(e)??e).wv}function so(e,t,n=null){if(e!==null){Ea!==0&&gt!==null&&(Ea+=t.length)>1e5&&(eo??=new Map);for(var r=0;r<t.length;r++){var i=oo(e[r]);if(fo(n))return!0;if(i!==t[r])return!1}}return!0}function co(e,t,n=null,r=null){if(e!==null)for(var i=0;i<e.length;i++){if(fo(n))return!1;var a=e[i];if(a.f&2){var o=a;if(gt===null?at(a):o=ot(a),fo(n))return!1;if(o.wv>t){if(o===a?a.f&67108864:!(`dv`in o))return!0;if(r===null)r=new Set;else if(r.has(o))continue;if(co(o.deps,t,n,r))return!0;r.add(o)}}else if(oo(a)>t)return!0}return!1}function lo(e){return!!(e.f&4194320)&&yt?.get_record(e)||e}function uo(e){var t=e.f&2?e.parent:e;return fo(t)?null:t}function fo(e){return e!==null&&!!(e.f&16384)}function po(e){var t=e.f;if(!(t&6144))return!1;if((t&67110912)==2048)return!0;var n=uo(e);if(t&67108864){if(co(e.deps,e.wv,n))return!0}else{var r=lo(e),i=r.deps,a=r.dv;if(a===null)return!0;if(Ea!==0&&(t&514)==2&&gt===null){var o=e,s=to;if(o.mv===s)return!1;if(!so(i,a,n))return!0;s===to&&!fo(n)&&(o.mv=s)}else if(!so(i,a,n))return!0}return fo(n)||t&512&&be(e,0),!1}function mo(e,t,n,r=p){var i=e.reactions;if(i!==null&&!(pa!==null&&pa.has(e)))for(var a=0;a<i.length;a++){var o=i[a];if(o.f&2){var s=o;if(s.mv===n)continue;s.mv=n,mo(s,t,n,m)}else t===o&&on.ensure().schedule(t,r)}}var ho=null;function go(e){var t=ha,n=ba,r=ga,i=_a,a=sa,o=ca,s=pa,c=xe,l=la,u=wa,d=e.f,f=e.deps;ba=xa,_a=ga=ha=null,sa=d&96?null:e,pa=null,ca=e,Se(e.ctx),la=!1,wa=++Ca;var p=ho;ho=null;try{e.f|=S;var m=(0,e.fn)();if(e.f|=_,vo(e,d,m,!1),_a!==null&&B()&&!la&&xa>ba&&!(e.f&6146))for(var h=Et(),g=0;g<_a.length;g++)mo(_a[g],e,h);return _a!==null&&a!==null&&a===o&&a!==e&&(i===null?i=_a:i.push(..._a)),m}catch(t){var v=t;try{v=oi(t)}finally{vo(e,d,v,v===t)}return v}finally{ho?.signal,ha!==null&&_o(ha,ha.length),f!==null&&_o(f,Sa()),e.f^=S,xa=ba,ba=n,ha=t,ga=r,_a=i,sa=a,ca=o,pa=s,Se(c),la=l,wa=u,ho=p}}function _o(e,t){if(ba===1)for(let n=0;n<t;n++)e[n].rv=0;else for(let n=t-1;n>=0;n--)e[n].rv=ya.pop()}function vo(e,t,n,r){var i=e.deps,a=xa-ba,o=e.dv;if(!(e.f&16384)){if(t&2&&ra)(function(e,t,n,r,i){for(var a=0,o=Sa(),s=0;s<t;s++){var c=s<o?e[s]:ha[s-o];a=Math.max(a,is(c))}oa={v:r,wv:a,e:i,assigned:(n&T)!==0}})(i,a,t,n,r);else if(t&2&&gt===null&&ct!==null&&ct.next!==null&&bo(e,t),ha===null&&gt===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var s=0;s<a;s++)o[s]=i[s].wv;o.length!==a&&(o.length=a),t&2&&yo(e,n,r)}else(function(e,t,n,r,i){var a=!(t&4194304)&&(t&32784)!=32784?!1:yt!==null&&yt===ut,o=e.deps,s=o,c=Sa();(ha!==null||c!==o?.length)&&(s=c===0?ha:o.slice(0,c).concat(ha??[]));var l=(!a&&gt===null?e.dv:ga)??[];if(gt===null)for(var u=0;u<n;u++)l[u]=s[u].wv;else for(u=0;u<n;u++){var d=s[u];d.f&2?l[u]??=-1:l[u]=(gt.get(d)??d).wv}if(gt!==null&&t&2){var f=e,p=gt.get(f);for(a=p!==void 0&&p.wv!==f.wv,u=0;!a&&u<n;u++)d=s[u],a=l[u]!==d.wv||!!(d.f&6144);a||bo(f,t)}l.length!==n&&(l.length=n);var m=a||So(e),h=sa!==null&&!la&&!!(e.f&512),g=e.edges;if(a&&g!==null){if(ha!==null){e.edges=g=g.slice();for(d of ha)hs.call(g,d)||(g.push(d),h&&(d.reactions??=[]).push(e))}}else if(!m&&g===o){if(g!==null)for(u=c;u<g.length;u++)To(e,g[u]);if(h&&ha!==null)for(d of ha)(d.reactions??=[]).push(e);e.edges=s}else{var _=new Set(s);if(m)for(var v=ct;v!==null;v=v.next)for(d of v.records?.get(e)?.deps??[])_.add(d);var y=m?Array.from(_):s;for(d of g??[])_.delete(d)||To(e,d);if(h)for(d of _)(d.reactions??=[]).push(e);e.edges=y}if(a){var b=yt;(b.records??=new Map).set(e,t&2?{deps:s,dv:l,v:r,e:i,wv:function(e,t,n,r){return e.wv}(e,b,r,i),ac:ho}:{deps:s,dv:l,ac:ho})}else e.deps=s,e.dv=l,t&2&&(yo(e,r,i),yt?.records?.delete(e))})(e,t,a,n,r)}}function yo(e,t,n){var r=e.f&~T;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=ao(!0),r=n?r|w:r&~w),e.f=r,R(e)}function bo(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864))for(var r,i=ct;i!==null;i=i.next)i!==yt&&!i.records?.has(e)&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&w)!==0},(i.records??=new Map).set(e,r))}function xo(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|w:n.f&~w)&~T,R(n)}e.ac=t.ac??null,t.ac=null}function So(e){for(var t=ct;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function Co(e){var t=e.edges,n=e.deps;if(!(t===n||So(e))){for(var r of t)n!==null&&hs.call(n,r)||To(e,r);e.edges=n}}function wo(e,t){var n=e.reactions??=[];hs.call(n,t)||n.push(t)}function To(e,t){let n=t.reactions;if(n!==null){var r=me.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&t.f&2&&(ha===null||!hs.call(ha,t))){var a=t;a.f&512&&(a.f^=512,vt?.delete(a)),a.v!==N&&R(a),function(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=f),Eo(t),_i(t))}(a),Eo(a)}}function Eo(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)To(e,t[n])}function es(e){var t=e.f;if(!(t&16384)){be(e,0);var n=da;da=e;try{if(t&16777232?vi(e):_i(e),gi(e),e.f&16384)return;var r=go(e);e.teardown=typeof r==`function`?r:null,t&96||(e.wv=va)}finally{da=n}}}async function ts(){await Promise.resolve(),sn()}function W(e){var t=e.f,n=!!(t&2),r=!1;ea?.add(e);var i=null,a=!1;if(sa!==null&&!la&&!(da!==null&&da.f&16384)&&(pa===null||!pa.has(e))){r=n&&!(e.f&512)&&!!(sa.f&512);var o=sa.deps;if(sa.f&2097152)e.rv<ba&&(ba!==1&&ya.push(e.rv),e.rv=xa++,ha===null?(o===null||o[e.rv-ba]!==e)&&(ha=[e]):ha.push(e)),a=!0;else{i=sa;var s=sa.edges;s!==null&&hs.call(s,e)||(sa.edges=s===null?[e]:[...s,e]),wo(e,sa)}}if(ra){var c=rs(e);if(c!==void 0){if(c.e)throw c.v;return c.v}}var l;if(n){var u=e,d=!(t&32768)&&u.edges===null;if(r&&(u.f|=512),!(t&512)&&!d){var f=Ea===0;f&&(Ea=1,to=Et());try{gt===null?at(u):l=ot(u)}finally{f&&io(),r&&(st(u),ns(u))}}else gt===null?at(u):l=ot(u);if(l!==void 0&&a){var p=e.rv-ba,m=ga??=Array(p+1),h=m[p];h===void 0?m[p]=l.wv:h!==l.wv&&(m[p]=-1)}}else gt!==null&&(l=gt.get(e));if(i!==null&&function(e,t,n){var r=lo(e),i=r.deps;r.dv===null||i!==null&&hs.call(i,t)||(r.deps=i===null?[t]:[...i,t],r.dv.push(n))}(i,e,l===void 0?e.wv:l.wv),l!==void 0&&l!==e){if(l.e)throw l.v;return l.v}if(e.f&8388608)throw e.v;return e.v}function ns(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)wo(t,e),t.f&2&&!(t.f&512)&&(st(t),ns(t))}function rs(e){var t=e.wv>ia?void 0:ft?.reverted_values.get(e);if(!(e.f&2))return t;var n=(ft??mt()).derived_cache??=new Map,r=n.get(e);if(r!==void 0)return r;var i=t??gt?.get(e),a=i===void 0?(e.f&T)!==0:i.assigned,o=i===void 0&&!a?e.dv:null,s=e.deps??[],c=a||o!==null,l=o?.length??s.length;i??={v:e.v,wv:e.wv,e:(e.f&w)!==0,assigned:(e.f&T)!==0};for(var u=0;c&&u<l;u++){var d=is(s[u]);c=o===null?d<=i.wv:d===o[u]}return c?r=i:(it(e),r=oa,i.wv<r.wv&&!i.e&&!r.e&&e.equals.call(i,r.v)&&(r.wv=i.wv)),n.set(e,r),r}function is(e){return(rs(e)??gt?.get(e)??e).wv}function as(e){var t=la;try{return la=!0,e()}finally{la=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];var os=[`touchstart`,`touchmove`];function ss(e){return os.includes(e)}var cs=Symbol(`events`),ls=Symbol(`propagation stopped at`),us=new Set,ds=new Set;function fs(e,t,n,r={}){var i=Te!=null;function a(...e){if(i)return na(()=>n?.apply(this,e));var a=e[0];if(r.capture||ys.call(t,a),r.capture||a[ls]!==t)return na(()=>n?.call(this,a))}return ni(t,e,a,r),a}function ps(e,t,n,r,i){var a={capture:r,passive:i},o=fs(e,t,n,a);Te==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&function(e){let t=ci(0,null);return be(t,0),t.teardown=e,t}(()=>{{let n=t,r=e,i=o,s=a;n.removeEventListener(r,i,s)}})}function ms(e,t,n){(t[cs]??={})[e]=n}function n(e){for(var t=0;t<e.length;t++)us.add(e[t]);for(var n of ds)n(e)}var gs=new Map,_s=null,vs=!1;function ys(e){var t=this,n=e.cancelBubble;if(!(n&&e[ls]===t)){n||delete e[ls];var r=t.ownerDocument,a=e.type,o=e.composedPath?.()||[],s=o[0]||e.target;_s=e,vs||(vs=!0,setTimeout(()=>{vs=!1,_s=null}));var c=0,l=_s===e&&e[cs];if(l){var u=o.indexOf(l);if(u!==-1&&(t===document||t===window)){e[cs]=t;return}var d=o.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if((s=o[c]||e.target)!==t){i(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=sa,p=da;ua(null),fa(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[cs]?.[a];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[ls]=t);break}c++,s=c<o.length?o[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[cs]=t,delete e.currentTarget,ua(f),fa(p)}}}}var bs=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function xs(e){var t,n=document.createElement(`template`);return n.innerHTML=(t=e.replaceAll(`<!>`,`<!---->`),bs?.createHTML(t)??t),n.content}function Ss(e,t){var n=da;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function r(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(P)return Ss(F,null),F;r===void 0&&(r=xs(i?e:`<!>`+e),n||(r=lr(r)));var t=ti(r,!0);return n?Ss(lr(t),yr(t)):Ss(t,t),t}}function ws(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(P)return Ss(F,null),F;if(!o){var e=lr(xs(a));if(i)for(o=pr();lr(e);)xr(o,lr(e));else o=lr(e)}var t=ti(o,!0);return i?Ss(lr(t),yr(t)):Ss(t,t),t}}function Ts(e,t){return ws(e,t,`svg`)}function G(e,t){if(P){var n=da;n.f&32768&&n.nodes.end!==null||(n.nodes.end=F),oe()}else e!==null&&Sr(e,t)}var Es=y|b,ec=class{parent;is_pending=!1;transform_error;#e;#t=P?F:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=da;t.b=this,t.f|=128,n(e)},this.parent=da.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=mi(()=>{if(P){let e=le(this.#t);if(oe(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},Es),P&&(this.#e=F)}#u(){var e=P;try{this.#a=hi(()=>this.#r(this.#e))}catch(t){e&&re(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);_e(r),t&&(this.#s=hi(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`):(t=!0,n&&function(e){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}(),this.#s!==null&&Si(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){si(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(g|v))!==0}#m(){try{this.local_pending_count=0,this.#a=hi(()=>{this.#r(this.#e)}),on.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=da,n=sa,r=xe;fa(this.#i),ua(this.#i),Se(this.#i.ctx);try{return on.ensure().with_view(e)}finally{fa(t),ua(n),Se(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){this.is_pending=!1,this.#o&&Si(this.#o,()=>{this.#o=null}),this.#c&&=(Sr(this.#e,this.#c),null)}queue_effects(e){for(let t of this.#l)be(t,p),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}};function K(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[j]??=wr(e))&&(e[j]=n,e.nodeValue=`${n}`)}function tc(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=function(e){on.ensure();let t=ci(64|b,e);return(e={})=>new Promise(n=>{e.outro?Si(t,()=>{bi(t),n(void 0)}):(bi(t),n(void 0))})}(()=>{var o=n??xr(t,cr());new ec(o,{pending:()=>{}},t=>{Ce({});var n=xe;if(a&&(n.c=a),i&&(r.$$events=i),P&&Ss(t,null),l=e(t,r)||we(),P&&(da.nodes.end=F,F===null||_r(F)!==8||wr(F)!==`]`))throw ne(),te;z()},s);var u=c?null:function(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=ss(i);for(let t of[e,document]){var o=gs.get(t);o===void 0&&(o=new Map,gs.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,ys,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(Cs(us)),ds.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=gs.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,ys),i.delete(r),i.size===0&&gs.delete(t)):i.set(r,a)}ds.delete(n)}}(t);return()=>{if(u?.(),o!==n){var e=br(o);e&&function(e,t){return e.removeChild(t)}(e,o)}}});return nc.set(l,u),l}var nc=new WeakMap,rc=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;#o=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=Te}#s(e,t){if(this.#e.has(t)){if(e&&t.is_skipped(e))be(e,p),this.#c(t);else{var n=this.#e.get(t),r=this.#t.get(n);if(r)wi(r),this.#r.delete(n);else{var i=this.#n.get(n);i&&(this.#t.set(n,i.effect),this.#n.delete(n),Cr(yr(i.fragment)),Sr(this.anchor,i.fragment),r=i.effect,r.f&=~x,wi(r))}this.#c(t);for(let[e,t]of this.#t){if(e===n||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var n=pr();Ei(t,n),t.f|=x,wi(t),xr(n,cr()),this.#n.set(e,{effect:t,fragment:n})}else bi(t);this.#r.delete(e),this.#t.delete(e)};this.#i||!r?(this.#r.add(e),Si(t,i,!1)):i()}}}}#c=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(bi(n.effect),this.#n.delete(e))};ensure(e,t){var n=ut,r=fr();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=pr(),a=cr();xr(i,a);var o=hi(()=>t(a));o.f|=x,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,hi(()=>t(this.anchor)))}if(this.#e.set(n,e),P&&(this.anchor=F),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);this.#o??=this.#s.bind(this,da),n.oncommit(this.#o),n.ondiscard(this.#c)}else if(this.#s(null,n),n!==null&&n.has_skipped_branches){var s=this.#t.get(e);s!==void 0&&n.unskip_effect(s)}}};function ic(e,t,n=!1){var r;P&&(r=F,oe());var i=new rc(e);function a(e,t){if(P){var n=le(r);if(e!==parseInt(n.substring(1))){var a=ce();I(a),i.anchor=a,re(!1),i.ensure(e,t),re(!0);return}}i.ensure(e,t)}mi(()=>{var e=!1;t((t,n=0)=>{e=!0,a(n,t)}),e||a(-1,null)},n?y:0)}var ac=/[ \t\n\r\f\v\u00a0\ufeff]+/;function oc(e,t){for(var n=0;(n=e.indexOf(t,n))>=0;){var r=n+t.length;if((n===0||ac.test(e[n-1]))&&(r===e.length||ac.test(e[r]))){if(r===e.length)return e.substring(0,n-1);e=e.substring(0,n)+e.substring(r+1)}else n=r}return e}function sc(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function cc(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function lc(e,t){return t}function uc(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function dc(e,t,n=!0){for(var r=e.pending.size>0?uc(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=x,Ei(a,pr()),wi(a),a!==e.effect.last&&(bc(e,a.prev,a.next),bc(e,e.effect.last,a),bc(e,a,null))):bi(t[i],n)}}function fc(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var pc=new WeakMap,mc={};function hc(){var e=pc.get(Te??mc);if(e)return e;var t=cr();return pc.set(Te??mc,t),t}function gc(e,t,n,r,i,a=null){var o=e,s=new Map;if(t&4){var c=e;o=P?I(lr(c)):xr(c,cr())}P&&oe();var l=null,u=nt(()=>{var e=n();return M(e)?e:e==null?[]:Cs(e)}),d=new Map,f=0;function p(e){if(!(g.effect.f&16384)){if(g.pending.delete(e),f===1)return;var n=W(u);g.fallback=l,function(e,t,n,r,i){var a=!!(r&8),o=t.length,s=e.items,c=_c(e.effect.first),l,u=null,d,f=[],p=[],m,h,g,_;if(a)for(_=0;_<o;_+=1)m=t[_],h=i(m,_),(g=s.get(h).e).f&268435456||(g.nodes?.a?.measure(),(d??=new Set).add(g));for(_=0;_<o;_+=1){if(m=t[_],h=i(m,_),g=s.get(h).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(g),t.done.delete(g);if(g.f&8192&&(wi(g),a&&(g.nodes?.a?.unfix(),(d??=new Set).delete(g))),g.f&268435456){if(g.f^=x,a&&g.nodes?.a?.unfix(),g===c)yc(g,null,n),wi(g);else{var v=u?u.next:c;g===e.effect.last&&(e.effect.last=g.prev),g.prev&&(g.prev.next=g.next),g.next&&(g.next.prev=g.prev),bc(e,u,g),bc(e,g,v),yc(g,v,n),wi(g),u=g,f=[],p=[],c=_c(u.next);continue}}if(g!==c){if(l!==void 0&&l.has(g)){if(f.length<p.length){var y=p[0],b;u=y.prev;var S=f[0],C=f[f.length-1];for(b=0;b<f.length;b+=1)yc(f[b],y,n);for(b=0;b<p.length;b+=1)l.delete(p[b]);bc(e,S.prev,C.next),bc(e,u,S),bc(e,C,y),c=y,u=C,--_,f=[],p=[]}else l.delete(g),yc(g,c,n),bc(e,g.prev,g.next),bc(e,g,u===null?e.effect.first:u.next),bc(e,u,g),u=g;continue}for(f=[],p=[];c!==null&&c!==g;)(l??=new Set).add(c),p.push(c),c=_c(c.next);if(c===null)continue}g.f&268435456||f.push(g),u=g,c=_c(g.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(dc(e,Cs(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(c!==null||l!==void 0){var w=[];if(l!==void 0)for(g of l)g.f&8192||w.push(g);for(;c!==null;)!(c.f&268443648)&&c!==e.fallback&&w.push(c),c=_c(c.next);var T=w.length;if(T>0){var E=r&4&&o===0?n:null;if(a){for(_=0;_<T;_+=1){var D=w[_].nodes?.a;D?.measure(),D?.capture_size()}for(_=0;_<T;_+=1)w[_].nodes?.a?.set_position();for(_=0;_<T;_+=1)w[_].nodes?.a?.set_transform()}(function(e,t,n){for(var r=[],i=t.length,a,o=0;o<i;o++){let n=t[o];Si(n,()=>{if(a){if(a.pending.delete(n),a.done.add(n),a.pending.size===0){var t=e.outrogroups;dc(e,Cs(a.done)),t.delete(a),t.size===0&&(e.outrogroups=null)}}else r.push(n)},!1)}if(r.length===i){var s=n!==null&&e.pending.size===0;if(s){var c=n,l=br(c);(function(e){e.textContent=``})(l),xr(l,c),e.items.clear()}dc(e,t,!s)}else{a={pending:new Set(t),done:new Set(r)};for(let e of r)a.pending.delete(e);(e.outrogroups??=new Set).add(a)}})(e,w,E)}}a&&_e(()=>{if(d!==void 0)for(g of d)g.nodes?.a?.apply()})}(g,n,o,t,r),l!==null&&(n.length===0?l.f&268435456?(l.f^=x,yc(l,null,o)):wi(l):Si(l,()=>{l=null})),h()}}function m(e){g.pending.delete(e),g.effect.f&16384||h()}function h(){for(var e,t=g.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==l){if(!(t.f&268435456))break;!(e??=uc(g)).has(t)&&!fc(g,t)&&bi(t)}t=n}}var g={effect:mi(()=>{var e=++f===1,c=W(u),h=c.length;let g=!1;P&&le(o)===`[!`!=(h===0)&&(o=ce(),I(o),re(!1),g=!0);for(var _=new Set,v=ut,y=fr()||!1,b=0;b<h;b+=1){P&&_r(F)===8&&wr(F)===`]`&&(o=F,g=!0,re(!1));var S=c[b],C=r(S,b),w=e?null:s.get(C);w?(w.v&&En(w.v,S),w.i&&En(w.i,b),y&&v.unskip_effect(w.e)):(w=vc(s,e?o:hc(),S,C,b,i,t,n),e||(w.e.f|=x),y&&v.unskip_new_effect(w.e),s.set(C,w)),_.add(C)}if(h===0&&a&&!l&&(e?l=hi(()=>a(o)):(l=hi(()=>a(hc())),l.f|=x,y&&v.unskip_new_effect(l))),y&&l!==null&&(h===0?v.unskip_effect(l):v.skip_effect(l)),h>_.size&&function(e){throw Error(`https://svelte.dev/e/each_key_duplicate`)}({a:``,b:``,value:``}),P&&h>0&&I(ce()),!e||y){if(d.set(v,_),y){if(s.size!==_.size)for(let[e,t]of s)_.has(e)||v.skip_effect(t.e);v.oncommit(p),v.ondiscard(m)}else if(p(v),v!==null&&v.has_skipped_branches){for(let e of _){var T=s.get(e);T!==void 0&&v.unskip_effect(T.e)}h===0&&l!==null&&v.unskip_effect(l)}}g&&re(!0),W(u)}),flags:t,items:s,pending:d,outrogroups:null,fallback:l};P&&(o=F)}function _c(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function vc(e,t,n,r,i,a,o,s){var c=o&1?o&16?bn(n):Sn(n,!1,!1):null,l=o&2?bn(i):null;return{v:c,i:l,e:hi(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function yc(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&268435456)?t.nodes.start:n;r!==null;){var o=ur(r);if(Sr(a,r),r===i)return;r=o}}function bc(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function xc(e,t,n,r,i,a){var o=e[k];if(P||o!==n||o===void 0){var s=function(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n)for(var i of Object.keys(n))n[i]?r=r?r+` `+i:i:r.length&&(r=oc(r,i));return r===``?null:r}(n,r,a);P&&s===Tr(e,`class`)||(s==null?Er(e,`class`):t?e.className=s:hr(e,`class`,s)),e[k]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&ai(e,c,l)}return a}function Sc(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?ii(e,i):ri(e,i,a,r))}}function Cc(e,t,n,r){var i=e[A];if(P||i!==t){var a=function(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).trim();var a=!1,o=0,s=[];r&&s.push(...Object.keys(r).map(cc)),i&&s.push(...Object.keys(i).map(cc));var c=0,l=``,u=null;let t=e.length;for(var d=0;d<=t;d++){var f=e[d];if(a)a===f&&(a=!1);else if(f===`/`&&e[d+1]===`*`){var p=e.indexOf(`*/`,d+2);if(p===-1)break;l+=e.slice(c,d),d=p+1,c=d+1}else f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`?o--:o===0&&(f===`:`&&u===null?u=cc((l+e.slice(c,d)).trim()):(f===`;`||d===t)&&(u!==null&&!s.includes(u)&&(l+=e.slice(c,d),n+=` `+l.trim()+`;`),c=d+1,l=``,u=null))}}return r&&(n+=sc(r)),i&&(n+=sc(i,!0)),(n=n.trim())===``?null:n}return e==null?null:String(e)}(t,r);P&&a===Tr(e,`style`)||(a==null?Er(e,`style`):function(e,t){e.style.cssText=t}(e,a)),e[A]=t}else r&&(Array.isArray(r)?(Sc(e,n?.[0],r[0]),Sc(e,n?.[1],r[1],`important`)):Sc(e,n,r));return r}var wc=Symbol(`is custom element`),Tc=Symbol(`is html`),Ec=e?`link`:`LINK`;function el(e){if(P){var t=!1,n=()=>{if(!t){if(t=!0,ei(e,`value`)){var n=e.value;q(e,`value`,null),e.value=n}if(ei(e,`checked`)){var r=e.checked;q(e,`checked`,null),e.checked=r}}};e[ee]=n,_e(n),ta||(ta=!0,ni(document,`reset`,e=>{if(!(e.target instanceof HTMLFormElement))return;let t=e.target;Promise.resolve().then(function n(){if(e.eventPhase!==Event.NONE)setTimeout(n);else if(!e.defaultPrevented){var r=Reflect.get(HTMLFormElement.prototype,`elements`,t);for(let e of r)e[ee]?.()}})},{capture:!0}))}}function tl(e,t){var n=nl(e);n.value===(n.value=t??void 0)||Te==null&&typeof t==`string`&&e.value===t||function(e,t){e.value=t??``}(e,t)}function q(e,t,n,r){var i=nl(e);if(!(P&&(i[t]=Tr(e,t),t===`src`||t===`srcset`||t===`href`&&vr(e)===Ec))){var a=i[t];a!==(i[t]=n)&&(n==null?Er(e,t):typeof n!=`string`&&function(e){var t=Tr(e,`is`),n=t||vr(e),r=rl.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||rl.set(n,r);for(var i,a=e,s=Element.prototype;s!==a;){for(var c in i=o(a))i[c].set&&c!==`innerHTML`&&c!==`textContent`&&c!==`innerText`&&r.add(c);a=l(a)}return r}(e).has(t)?e[t]=n:(!P||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&hr(e,t,n))}}function nl(e){return e[O]??={[wc]:vr(e).includes(`-`),[Tc]:Te==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var rl=new Map;function il(e,t){return e===t||e?.[E]===t}function al(e=we(),t,n,r){var i=xe.r,a=da;return function(e){return ci(4,e)}(()=>{var o,s;return fi(()=>{o=s,s=r?.()||[],as(()=>{il(n(...s),e)||(t(e,...s),o&&il(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&il(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}function ol(e){xe===null&&fe({name:`onMount`}),li(()=>{let t=as(e);if(typeof t==`function`)return t})}(function(){if(ir===void 0){ir=window;var e=Element.prototype,t=Node.prototype,n=Text.prototype;ar=a(t,`firstChild`).get,or=a(t,`nextSibling`).get,u(e)&&(e[k]=void 0,e[O]=null,e[A]=void 0,e.__e=void 0),u(n)&&(n[j]=void 0)}})(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var sl=1e3,cl=1001,ll=1002,ul=1003,dl=1004,fl=1005,pl=1006,ml=1007,hl=1008,gl=1009,_l=1010,vl=1011,yl=1012,bl=1013,xl=1014,Sl=1015,Cl=1016,wl=1017,Tl=1018,El=1020,eu=35902,tu=35899,nu=1021,ru=1022,iu=1023,au=1026,ou=1027,su=1028,cu=1029,lu=1030,uu=1031,du=1033,fu=33776,pu=33777,mu=33778,hu=33779,gu=35840,_u=35841,vu=35842,yu=35843,bu=36196,xu=37492,Su=37496,Cu=37488,wu=37489,Tu=37490,Eu=37491,ed=37808,td=37809,nd=37810,rd=37811,id=37812,ad=37813,od=37814,sd=37815,cd=37816,ld=37817,ud=37818,dd=37819,fd=37820,pd=37821,md=36492,hd=36494,gd=36495,_d=36283,vd=36284,yd=36285,bd=36286,xd=2300,Sd=2301,Cd=2302,wd=2303,Td=2400,Ed=2401,ef=2402,tf=3200,nf=`srgb`,rf=`srgb-linear`,af=`linear`,of=`srgb`,sf=7680,cf=35044,lf=35048,uf=2e3;function df(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ff={};function pf(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mf(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function hf(...e){e=mf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function gf(...e){e=mf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _f(...e){let t=e.join(` `);t in ff||(ff[t]=!0,hf(...e))}var vf={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yf=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bf=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xf=1234567,Sf=Math.PI/180,Cf=180/Math.PI;function wf(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bf[e&255]+bf[e>>8&255]+bf[e>>16&255]+bf[e>>24&255]+`-`+bf[t&255]+bf[t>>8&255]+`-`+bf[t>>16&15|64]+bf[t>>24&255]+`-`+bf[n&63|128]+bf[n>>8&255]+`-`+bf[n>>16&255]+bf[n>>24&255]+bf[r&255]+bf[r>>8&255]+bf[r>>16&255]+bf[r>>24&255]).toLowerCase()}function Tf(e,t,n){return Math.max(t,Math.min(n,e))}function Ef(e,t){return(e%t+t)%t}function ep(e,t,n){return(1-n)*e+n*t}function tp(e){return 2**Math.floor(Math.log2(e))}function np(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function rp(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=np(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ip(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=np(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ap={DEG2RAD:Sf,RAD2DEG:Cf,generateUUID:wf,clamp:Tf,euclideanModulo:Ef,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ep,damp:function(e,t,n,r){return ep(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Ef(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(xf=e);let t=xf+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Sf},radToDeg:function(e){return e*Cf},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:tp,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:hf(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ip,denormalize:rp},op=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tf(this.x,e.x,t.x),this.y=Tf(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tf(this.x,e,t),this.y=Tf(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tf(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tf(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sp=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:hf(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tf(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tf(this.x,e.x,t.x),this.y=Tf(this.y,e.y,t.y),this.z=Tf(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tf(this.x,e,t),this.y=Tf(this.y,e,t),this.z=Tf(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tf(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cp.copy(this).projectOnVector(e),this.sub(cp)}reflect(e){return this.sub(cp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tf(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cp=new J,lp=new sp,up=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _f(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dp.makeScale(e,t)),this}rotate(e){return _f(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dp.makeRotation(-e)),this}translate(e,t){return _f(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dp=new up,fp=new up().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new up().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mp=function(){let e={enabled:!0,workingColorSpace:rf,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hp(e.r),e.g=hp(e.g),e.b=hp(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gp(e.r),e.g=gp(e.g),e.b=gp(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?af:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rf]:{primaries:t,whitePoint:r,transfer:af,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nf},outputColorSpaceConfig:{drawingBufferColorSpace:nf}},[nf]:{primaries:t,whitePoint:r,transfer:of,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nf}}}),e}();function hp(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gp(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _p,vp=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_p===void 0&&(_p=df(`canvas`)),_p.width=e.width,_p.height=e.height;let t=_p.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_p}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=df(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hp(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hp(t[e]/255)*255):t[e]=hp(t[e]);return{data:t,width:e.width,height:e.height}}return hf(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yp=0,bp=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=wf(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xp(r[t].image)):e.push(xp(r[t]))}else e=xp(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xp(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(hf(`Texture: Unable to serialize Texture.`),{})}var Sp=0,Cp=new J,wp=class e extends yf{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cl,i=cl,a=pl,o=hl,s=iu,c=gl,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=wf(),this.name=``,this.source=new bp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new op(0,0),this.repeat=new op(1,1),this.center=new op(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new up,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cp).x}get height(){return this.source.getSize(Cp).y}get depth(){return this.source.getSize(Cp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){hf(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?hf(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sl:e.x-=Math.floor(e.x);break;case cl:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case sl:e.y-=Math.floor(e.y);break;case cl:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wp.DEFAULT_IMAGE=null,wp.DEFAULT_MAPPING=300,wp.DEFAULT_ANISOTROPY=1;var Tp=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tf(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tf(this.x,e.x,t.x),this.y=Tf(this.y,e.y,t.y),this.z=Tf(this.z,e.z,t.z),this.w=Tf(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tf(this.x,e,t),this.y=Tf(this.y,e,t),this.z=Tf(this.z,e,t),this.w=Tf(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tf(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ep=class extends yf{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pl,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tp(0,0,e,t),this.scissorTest=!1,this.viewport=new Tp(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wp({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pl,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bp(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},em=class extends Ep{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tm=class extends wp{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ul,this.minFilter=ul,this.wrapR=cl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nm=class extends wp{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ul,this.minFilter=ul,this.wrapR=cl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rm=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/im.setFromMatrixColumn(e,0).length(),i=1/im.setFromMatrixColumn(e,1).length(),a=1/im.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,sm)}lookAt(e,t,n){let r=this.elements;return um.subVectors(e,t),um.lengthSq()===0&&(um.z=1),um.normalize(),cm.crossVectors(n,um),cm.lengthSq()===0&&(Math.abs(n.z)===1?um.x+=1e-4:um.z+=1e-4,um.normalize(),cm.crossVectors(n,um)),cm.normalize(),lm.crossVectors(um,cm),r[0]=cm.x,r[4]=lm.x,r[8]=um.x,r[1]=cm.y,r[5]=lm.y,r[9]=um.y,r[2]=cm.z,r[6]=lm.z,r[10]=um.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=im.set(r[0],r[1],r[2]).length(),o=im.set(r[4],r[5],r[6]).length(),s=im.set(r[8],r[9],r[10]).length();i<0&&(a=-a),am.copy(this);let c=1/a,l=1/o,u=1/s;return am.elements[0]*=c,am.elements[1]*=c,am.elements[2]*=c,am.elements[4]*=l,am.elements[5]*=l,am.elements[6]*=l,am.elements[8]*=u,am.elements[9]*=u,am.elements[10]*=u,t.setFromRotationMatrix(am),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=uf,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=uf,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},im=new J,am=new rm,om=new J(0,0,0),sm=new J(1,1,1),cm=new J,lm=new J,um=new J,dm=new rm,fm=new sp,pm=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Tf(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Tf(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Tf(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Tf(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Tf(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Tf(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:hf(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fm.setFromEuler(this),this.setFromQuaternion(fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pm.DEFAULT_ORDER=`XYZ`;var mm=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hm=0,gm=new J,_m=new sp,vm=new rm,ym=new J,bm=new J,xm=new J,Sm=new sp,Cm=new J(1,0,0),wm=new J(0,1,0),Tm=new J(0,0,1),Em={type:`added`},eh={type:`removed`},th={type:`childadded`,child:null},nh={type:`childremoved`,child:null},rh=!0,ih=!0,ah=class e extends yf{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=wf(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new pm,r=new sp,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rm},normalMatrix:{value:new up}}),this.matrix=new rm,this.matrixWorld=new rm,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=ih,this.matrixWorldNeedsUpdate=!1,this.layers=new mm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _m.setFromAxisAngle(e,t),this.quaternion.multiply(_m),this}rotateOnWorldAxis(e,t){return _m.setFromAxisAngle(e,t),this.quaternion.premultiply(_m),this}rotateX(e){return this.rotateOnAxis(Cm,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(Tm,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cm,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(Tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vm.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ym.copy(e):ym.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bm.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vm.lookAt(bm,ym,this.up):vm.lookAt(ym,bm,this.up),this.quaternion.setFromRotationMatrix(vm),r&&(vm.extractRotation(r.matrixWorld),_m.setFromRotationMatrix(vm),this.quaternion.premultiply(_m.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?gf(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Em),th.child=e,this.dispatchEvent(th),th.child=null):gf(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eh),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vm.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vm.multiply(e.parent.matrixWorld)),e.applyMatrix4(vm),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Em),th.child=e,this.dispatchEvent(th),th.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bm,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bm,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _f(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_f(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _f(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_f(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ih=e}};ah.DEFAULT_UP=new J(0,1,0);var oh=class extends ah{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sh={type:`move`},ch=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oh,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oh,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oh,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sh)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oh;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lh={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},uh={h:0,s:0,l:0},dh={h:0,s:0,l:0};function fh(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nf){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mp.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mp.workingColorSpace){return this.r=e,this.g=t,this.b=n,mp.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mp.workingColorSpace){if(e=Ef(e,1),t=Tf(t,0,1),n=Tf(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fh(i,r,e+1/3),this.g=fh(i,r,e),this.b=fh(i,r,e-1/3)}return mp.colorSpaceToWorking(this,r),this}setStyle(e,t=nf){function n(t){t!==void 0&&parseFloat(t)<1&&hf(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:hf(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);hf(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nf){let n=lh[e.toLowerCase()];return n===void 0?hf(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hp(e.r),this.g=hp(e.g),this.b=hp(e.b),this}copyLinearToSRGB(e){return this.r=gp(e.r),this.g=gp(e.g),this.b=gp(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nf){return mp.workingToColorSpace(ph.copy(this),e),Math.round(Tf(ph.r*255,0,255))*65536+Math.round(Tf(ph.g*255,0,255))*256+Math.round(Tf(ph.b*255,0,255))}getHexString(e=nf){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mp.workingColorSpace){mp.workingToColorSpace(ph.copy(this),t);let n=ph.r,r=ph.g,i=ph.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mp.workingColorSpace){return mp.workingToColorSpace(ph.copy(this),t),e.r=ph.r,e.g=ph.g,e.b=ph.b,e}getStyle(e=nf){mp.workingToColorSpace(ph.copy(this),e);let t=ph.r,n=ph.g,r=ph.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(uh),this.setHSL(uh.h+e,uh.s+t,uh.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(uh),e.getHSL(dh),uh.s===0&&(uh.h=dh.h),dh.s===0&&(dh.h=uh.h);let n=ep(uh.h,dh.h,t),r=ep(uh.s,dh.s,t),i=ep(uh.l,dh.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ph=new Y;Y.NAMES=lh;var mh=class extends ah{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pm,this.environmentIntensity=1,this.environmentRotation=new pm,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hh=new J,gh=new J,_h=new J,vh=new J,yh=new J,bh=new J,xh=new J,Sh=new J,Ch=new J,wh=new J,Th=new Tp,Eh=new Tp,eg=new Tp,tg=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hh.subVectors(e,t),r.cross(hh);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){hh.subVectors(r,t),gh.subVectors(n,t),_h.subVectors(e,t);let a=hh.dot(hh),o=hh.dot(gh),s=hh.dot(_h),c=gh.dot(gh),l=gh.dot(_h),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vh)!==null&&vh.x>=0&&vh.y>=0&&vh.x+vh.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,vh)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,vh.x),s.addScaledVector(a,vh.y),s.addScaledVector(o,vh.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Th.setScalar(0),Eh.setScalar(0),eg.setScalar(0),Th.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,n),eg.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Th,i.x),a.addScaledVector(Eh,i.y),a.addScaledVector(eg,i.z),a}static isFrontFacing(e,t,n,r){return hh.subVectors(n,t),gh.subVectors(e,t),hh.cross(gh).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hh.subVectors(this.c,this.b),gh.subVectors(this.a,this.b),hh.cross(gh).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;yh.subVectors(r,n),bh.subVectors(i,n),Sh.subVectors(e,n);let s=yh.dot(Sh),c=bh.dot(Sh);if(s<=0&&c<=0)return t.copy(n);Ch.subVectors(e,r);let l=yh.dot(Ch),u=bh.dot(Ch);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(yh,a);wh.subVectors(e,i);let f=yh.dot(wh),p=bh.dot(wh);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(bh,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return xh.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(xh,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(yh,a).addScaledVector(bh,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ng=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ig.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ig.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ig.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ig):ig.fromBufferAttribute(r,t),ig.applyMatrix4(e.matrixWorld),this.expandByPoint(ig);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ag.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ag.copy(e.boundingBox)),ag.applyMatrix4(e.matrixWorld),this.union(ag)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ig),ig.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fg),pg.subVectors(this.max,fg),og.subVectors(e.a,fg),sg.subVectors(e.b,fg),cg.subVectors(e.c,fg),!_g(gg,og,sg,cg,pg)))return!1;lg.subVectors(sg,og),ug.subVectors(cg,sg),dg.subVectors(og,cg);let t=[0,-lg.z,lg.y,0,-ug.z,ug.y,0,-dg.z,dg.y,lg.z,0,-lg.x,ug.z,0,-ug.x,dg.z,0,-dg.x,-lg.y,lg.x,0,-ug.y,ug.x,0,-dg.y,dg.x,0];return _g(t,og,sg,cg,pg)?(mg.crossVectors(lg,ug),t=[mg.x,mg.y,mg.z],_g(t,og,sg,cg,pg)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ig).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ig).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rg[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rg[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rg[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rg[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rg[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rg[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rg[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rg[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rg)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rg=[new J,new J,new J,new J,new J,new J,new J,new J],ig=new J,ag=new ng,og=new J,sg=new J,cg=new J,lg=new J,ug=new J,dg=new J,fg=new J,pg=new J,mg=new J,hg=new J,gg=[1,0,0,0,1,0,0,0,1];function _g(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hg.fromArray(e,a);let o=i.x*Math.abs(hg.x)+i.y*Math.abs(hg.y)+i.z*Math.abs(hg.z),s=t.dot(hg),c=n.dot(hg),l=r.dot(hg);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vg=new J,yg=new op,bg=0,xg=class extends yf{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=Sl,this.version=0,this._normalizationScale=e===void 0?void 0:np(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yg.fromBufferAttribute(this,t),yg.applyMatrix3(e),this.setXY(t,yg.x,yg.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vg.fromBufferAttribute(this,t),vg.applyMatrix3(e),this.setXYZ(t,vg.x,vg.y,vg.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vg.fromBufferAttribute(this,t),vg.applyMatrix4(e),this.setXYZ(t,vg.x,vg.y,vg.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vg.fromBufferAttribute(this,t),vg.applyNormalMatrix(e),this.setXYZ(t,vg.x,vg.y,vg.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vg.fromBufferAttribute(this,t),vg.transformDirection(e),this.setXYZ(t,vg.x,vg.y,vg.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?rp(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ip(e,this.array):Math.round(e*t)}},Sg=class extends xg{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cg=class extends xg{constructor(e,t,n){super(new Uint32Array(e),t,n)}},wg=class extends xg{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tg=new ng,Eg=new J,e_=new J,t_=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Tg.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eg.subVectors(e,this.center);let t=Eg.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Eg,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(e_.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eg.copy(e.center).add(e_)),this.expandByPoint(Eg.copy(e.center).sub(e_)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},n_=0,r_=new rm,i_=new ah,a_=new J,o_=new ng,s_=new ng,c_=new J,l_=new J,u_=new J,d_=class e extends yf{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=wf(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Cg:Sg)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new up().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return r_.makeRotationFromQuaternion(e),this.applyMatrix4(r_),this}rotateX(e){return r_.makeRotationX(e),this.applyMatrix4(r_),this}rotateY(e){return r_.makeRotationY(e),this.applyMatrix4(r_),this}rotateZ(e){return r_.makeRotationZ(e),this.applyMatrix4(r_),this}translate(e,t,n){return r_.makeTranslation(e,t,n),this.applyMatrix4(r_),this}scale(e,t,n){return r_.makeScale(e,t,n),this.applyMatrix4(r_),this}lookAt(e){return i_.lookAt(e),i_.updateMatrix(),this.applyMatrix4(i_.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a_).negate(),this.translate(a_.x,a_.y,a_.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new wg(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&hf(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ng);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)gf(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];o_.setFromBufferAttribute(n),this.morphTargetsRelative?(l_.addVectors(this.boundingBox.min,o_.min),u_.addVectors(this.boundingBox.max,o_.max),this.boundingBox.expandByPoint(l_),this.boundingBox.expandByPoint(u_)):(this.boundingBox.expandByPoint(o_.min),this.boundingBox.expandByPoint(o_.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gf(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new t_);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)gf(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(o_.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];s_.setFromBufferAttribute(n),this.morphTargetsRelative?(l_.addVectors(o_.min,s_.min),u_.addVectors(o_.max,s_.max),o_.expandByPoint(l_),o_.expandByPoint(u_)):(o_.expandByPoint(s_.min),o_.expandByPoint(s_.max))}o_.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)c_.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(c_));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)c_.fromBufferAttribute(a,t),o&&(a_.fromBufferAttribute(e,t),c_.add(a_)),r=Math.max(r,n.distanceToSquared(c_))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gf(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gf(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xg(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new op,p=new op,m=new op,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xg(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)c_.fromBufferAttribute(e,t),c_.normalize(),e.setXYZ(t,c_.x,c_.y,c_.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xg(a,r,i)}if(this.index===null)return hf(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},f_=new J,p_=new J,m_=new up,h_=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=f_.subVectors(n,t).cross(p_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(f_),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||m_.getNormalMatrix(e),r=this.coplanarPoint(f_).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},g_=0,__=class extends yf{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=wf(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sf,this.stencilZFail=sf,this.stencilZPass=sf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){hf(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?hf(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new h_().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new op().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new op().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},v_=new J,y_=new J,b_=new J,x_=new J,S_=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,v_)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=v_.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(v_.copy(this.origin).addScaledVector(this.direction,t),v_.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){y_.copy(e).add(t).multiplyScalar(.5),b_.copy(t).sub(e).normalize(),x_.copy(this.origin).sub(y_);let i=e.distanceTo(t)*.5,a=-this.direction.dot(b_),o=x_.dot(this.direction),s=-x_.dot(b_),c=x_.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(y_).addScaledVector(b_,d),f}intersectSphere(e,t){if(e.radius<0)return null;v_.subVectors(e.center,this.origin);let n=v_.dot(this.direction),r=v_.dot(v_)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,v_)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,P=T-te*D,re=E-N*D,ie=O-te*A,ae=k-N*A,F=j-te*M,I=ee-N*M,oe=F*ae-I*ie,L=P*I-re*F,se=ie*re-ae*P;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=ne*(oe*D+L*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},C_=class extends __{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pm,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},w_=new rm,T_=new S_,E_=new t_,e1=new J,t1=new J,n1=new J,r1=new J,i1=new J,a1=new J,o1=new J,s1=new op,c1=new op,l1=new op,u1=new Tp,d1=new Tp,f1=new J,p1=new J,m1=class extends ah{constructor(e=new d_,t=new C_){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){d1.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(u1.fromBufferAttribute(a[e],t),o?d1.addScaledVector(u1,r):d1.addScaledVector(u1.sub(n),r))}n.add(d1)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),E_.copy(n.boundingSphere),E_.applyMatrix4(i),T_.copy(e.ray).recast(e.near),E_.containsPoint(T_.origin)===!1&&(T_.intersectSphere(E_,e1)===null||T_.origin.distanceToSquared(e1)>(e.far-e.near)**2)||(w_.copy(i).invert(),T_.copy(e.ray).applyMatrix4(w_),(n.boundingBox===null||T_.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,T_)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=h1(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=h1(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=h1(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=h1(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function h1(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,t1),e.getVertexAttribute(`position`,c,n1),e.getVertexAttribute(`position`,l,r1);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;p1.copy(s),p1.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(p1);return c<n.near||c>n.far?null:{distance:c,point:p1.clone(),object:e}}(e,t,n,r,t1,n1,r1,f1);if(u){let t=new J;tg.getBarycoord(f1,t1,n1,r1,t),i&&(e.getVertexAttribute(`uv`,s,s1),e.getVertexAttribute(`uv`,c,c1),e.getVertexAttribute(`uv`,l,l1),u.uv=new op().addScaledVector(s1,t.x).addScaledVector(c1,t.y).addScaledVector(l1,t.z)),a&&(e.getVertexAttribute(`uv1`,s,s1),e.getVertexAttribute(`uv1`,c,c1),e.getVertexAttribute(`uv1`,l,l1),u.uv1=new op().addScaledVector(s1,t.x).addScaledVector(c1,t.y).addScaledVector(l1,t.z)),o&&(e.getVertexAttribute(`normal`,s,i1),e.getVertexAttribute(`normal`,c,a1),e.getVertexAttribute(`normal`,l,o1),u.normal=new J().addScaledVector(i1,t.x).addScaledVector(a1,t.y).addScaledVector(o1,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};tg.getNormal(t1,n1,r1,n.normal),u.face=n,u.barycoord=t}return u}var g1=class extends wp{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ul,l=ul,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_1=class extends xg{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},v1=new rm,y1=new rm,b1=[],x1=new ng,S1=new rm,C1=new m1,w1=new t_,T1=class extends m1{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _1(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,S1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ng),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,v1),x1.copy(e.boundingBox).applyMatrix4(v1),this.boundingBox.union(x1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new t_),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,v1),w1.copy(e.boundingSphere).applyMatrix4(v1),this.boundingSphere.union(w1)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(C1.geometry=this.geometry,C1.material=this.material,C1.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),w1.copy(this.boundingSphere),w1.applyMatrix4(n),e.ray.intersectsSphere(w1)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,v1),y1.multiplyMatrices(n,v1),C1.matrixWorld=y1,C1.raycast(e,b1);for(let e=0,n=b1.length;e<n;e++){let n=b1[e];n.instanceId=i,n.object=this,t.push(n)}b1.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new g1(new Float32Array(r*this.count),r,this.count,su,Sl));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},E1=new t_,e0=new op(.5,.5),t0=new J,n0=class{constructor(e=new h_,t=new h_,n=new h_,r=new h_,i=new h_,a=new h_){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=uf,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),E1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),E1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(E1)}intersectsSprite(e){return E1.center.set(0,0,0),E1.radius=.7071067811865476+e0.distanceTo(e.center),E1.applyMatrix4(e.matrixWorld),this.intersectsSphere(E1)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(t0.x=r.normal.x>0?e.max.x:e.min.x,t0.y=r.normal.y>0?e.max.y:e.min.y,t0.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(t0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},r0=new rm,i0=class e{constructor(){this.coordinateSystem=uf,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];r0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new n0),n[e].setFromProjectionMatrix(r0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new n0),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},a0=class extends __{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},o0=new rm,s0=new S_,c0=new t_,l0=new J,u0=class extends ah{constructor(e=new d_,t=new a0){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),c0.copy(n.boundingSphere),c0.applyMatrix4(r),c0.radius+=i,e.ray.intersectsSphere(c0)===!1)return;o0.copy(r).invert(),s0.copy(e.ray).applyMatrix4(o0);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);l0.fromBufferAttribute(l,n),d0(l0,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)l0.fromBufferAttribute(l,a),d0(l0,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function d0(e,t,n,r,i,a,o){let s=s0.distanceSqToPoint(e);if(s<n){let n=new J;s0.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var f0=class extends wp{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},p0=class extends wp{constructor(e,t,n=xl,r,i,a,o=ul,s=ul,c,l=au,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},m0=class extends p0{constructor(e,t=xl,n=301,r,i,a=ul,o=ul,s,c=au){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},h0=class extends wp{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},g0=class e extends d_{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new wg(c,3)),this.setAttribute(`normal`,new wg(l,3)),this.setAttribute(`uv`,new wg(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_0=class e extends d_{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new op,s=new op,c=new op;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new wg(i,3)),this.setAttribute(`normal`,new wg(i.slice(),3)),this.setAttribute(`uv`,new wg(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},v0=class e extends _0{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},y0=class e extends d_{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new wg(p,3)),this.setAttribute(`normal`,new wg(m,3)),this.setAttribute(`uv`,new wg(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},b0=class e extends d_{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new wg(p,3)),this.setAttribute(`normal`,new wg(m,3)),this.setAttribute(`uv`,new wg(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function x0(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(C0(i))i.isRenderTargetTexture?(hf(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(C0(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function S0(e){let t={};for(let n=0;n<e.length;n++){let r=x0(e[n]);for(let e in r)t[e]=r[e]}return t}function C0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function w0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mp.workingColorSpace}var T0={clone:x0,merge:S0},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tv=class extends __{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=x0(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new op().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tp().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new up().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rm().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nv=class extends tv{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rv=class extends __{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iv=class extends __{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function av(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ov(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sv=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cv=class extends sv{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ed:i=e,o=2*t-n;break;case ef:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ed:a=e,s=2*n-t;break;case ef:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lv=class extends sv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uv=class extends sv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dv=class extends sv{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mv(n,t,g,y,r);i[p]=fv(x,o,_,b,m)}return i}};function fv(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pv(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mv(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fv(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pv(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hv=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=av(t,this.TimeBufferType),this.values=av(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:av(e.times,Array),values:av(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ov(e.settings)&&(n.settings={inTangents:av(e.settings.inTangents,Array),outTangents:av(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xd:t=this.InterpolantFactoryMethodDiscrete;break;case Sd:t=this.InterpolantFactoryMethodLinear;break;case Cd:t=this.InterpolantFactoryMethodSmooth;break;case wd:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return hf(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xd;case this.InterpolantFactoryMethodLinear:return Sd;case this.InterpolantFactoryMethodSmooth:return Cd;case this.InterpolantFactoryMethodBezier:return wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ov(this.settings)&&(gv(this.settings.inTangents,e),gv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ov(this.settings)&&(_v(this.settings.inTangents,e),_v(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gf(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(gf(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){gf(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){gf(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){gf(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Cd,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ov(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _v(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hv.prototype.ValueTypeName=``,hv.prototype.TimeBufferType=Float32Array,hv.prototype.ValueBufferType=Float32Array,hv.prototype.DefaultInterpolation=Sd;var vv=class extends hv{constructor(e,t,n){super(e,t,n)}};vv.prototype.ValueTypeName=`bool`,vv.prototype.ValueBufferType=Array,vv.prototype.DefaultInterpolation=xd,vv.prototype.InterpolantFactoryMethodLinear=void 0,vv.prototype.InterpolantFactoryMethodSmooth=void 0;var yv=class extends hv{constructor(e,t,n,r){super(e,t,n,r)}};yv.prototype.ValueTypeName=`color`;var bv=class extends hv{constructor(e,t,n,r){super(e,t,n,r)}};bv.prototype.ValueTypeName=`number`;var xv=class extends sv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sp.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sv=class extends hv{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xv(this.times,this.values,this.getValueSize(),e)}};Sv.prototype.ValueTypeName=`quaternion`,Sv.prototype.InterpolantFactoryMethodSmooth=void 0;var Cv=class extends hv{constructor(e,t,n){super(e,t,n)}};Cv.prototype.ValueTypeName=`string`,Cv.prototype.ValueBufferType=Array,Cv.prototype.DefaultInterpolation=xd,Cv.prototype.InterpolantFactoryMethodLinear=void 0,Cv.prototype.InterpolantFactoryMethodSmooth=void 0;var wv=class extends hv{constructor(e,t,n,r){super(e,t,n,r)}};wv.prototype.ValueTypeName=`vector`;var Tv=new J,Ev=new sp,ey=new J,ty=class extends ah{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rm,this.projectionMatrix=new rm,this.projectionMatrixInverse=new rm,this.coordinateSystem=uf,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tv,Ev,ey),ey.x===1&&ey.y===1&&ey.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tv,Ev,ey.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tv,Ev,ey),ey.x===1&&ey.y===1&&ey.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tv,Ev,ey.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ny=new J,ry=new op,iy=new op,ay=class extends ty{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cf*2*Math.atan(Math.tan(Sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ny.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ny.x,ny.y).multiplyScalar(-e/ny.z),ny.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ny.x,ny.y).multiplyScalar(-e/ny.z)}getViewSize(e,t){return this.getViewBounds(e,ry,iy),t.subVectors(iy,ry)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oy=class extends ty{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sy=-90,cy=1,ly=class extends ah{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ay(sy,cy,e,t);r.layers=this.layers,this.add(r);let i=new ay(sy,cy,e,t);i.layers=this.layers,this.add(i);let a=new ay(sy,cy,e,t);a.layers=this.layers,this.add(a);let o=new ay(sy,cy,e,t);o.layers=this.layers,this.add(o);let s=new ay(sy,cy,e,t);s.layers=this.layers,this.add(s);let c=new ay(sy,cy,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uy=class extends ay{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dy=RegExp(`[\\[\\]\\.:\\/]`,`g`),fy=`[^\\[\\]\\.:\\/]`,py=`((?:WC+[\\/:])*)`.replace(`WC`,fy),my=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fy),hy=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fy),gy=RegExp(`^`+py+`([^\\[\\]:\\/]+)?`+my+hy+`$`),_y=[`material`,`materials`,`bones`,`map`],vy=[`__proto__`,`constructor`,`prototype`],yy=class{constructor(e,t,n){let r=n||by.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},by=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dy,``)}static parseTrackName(e){let t=gy.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_y.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){hf(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vy.includes(r)||vy.includes(n.objectIndex)||vy.includes(i)||vy.includes(a)){gf(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){gf(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){gf(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){gf(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){gf(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){gf(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){gf(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){gf(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){gf(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){gf(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){gf(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){gf(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};by.Composite=yy,by.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},by.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},by.prototype.GetterByBindingType=[by.prototype._getValue_direct,by.prototype._getValue_array,by.prototype._getValue_arrayElement,by.prototype._getValue_toArray],by.prototype.SetterByBindingTypeAndVersioning=[[by.prototype._setValue_direct,by.prototype._setValue_direct_setNeedsUpdate,by.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[by.prototype._setValue_array,by.prototype._setValue_array_setNeedsUpdate,by.prototype._setValue_array_setMatrixWorldNeedsUpdate],[by.prototype._setValue_arrayElement,by.prototype._setValue_arrayElement_setNeedsUpdate,by.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[by.prototype._setValue_fromArray,by.prototype._setValue_fromArray_setNeedsUpdate,by.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new rm,Sy=class{constructor(e,t,n=0,r=1/0){this.ray=new S_(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gf(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return xy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xy),this}intersectObject(e,t=!0,n=[]){return wy(e,this,n,t),n.sort(Cy),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)wy(e[r],this,n,t);return n.sort(Cy),n}};function Cy(e,t){return e.distance-t.distance}function wy(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)wy(r[e],t,n,!0)}}function Ty(e,t,n,r){let i=function(e){switch(e){case gl:case _l:return{byteLength:1,components:1};case yl:case vl:case Cl:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case xl:case bl:case Sl:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case nu:return e*t;case su:case cu:return e*t/i.components*i.byteLength;case lu:case uu:return e*t*2/i.components*i.byteLength;case ru:return e*t*3/i.components*i.byteLength;case iu:case du:return e*t*4/i.components*i.byteLength;case fu:case pu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mu:case hu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _u:case yu:return Math.max(e,16)*Math.max(t,8)/4;case gu:case vu:return Math.max(e,8)*Math.max(t,8)/2;case bu:case xu:case Cu:case wu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Su:case Tu:case Eu:case ed:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case td:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case id:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ad:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case od:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case cd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ld:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ud:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case md:case hd:case gd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _d:case vd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yd:case bd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?hf(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Ey(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function e2(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var t2={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},n2=class extends em{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new f0(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new g0(5,5,5),i=new tv({name:`CubemapFromEquirect`,uniforms:x0(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new m1(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pl),new ly(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},r2=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ly(1,10,null),this._boxMesh=new m1(new g0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=s2(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o2(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s2(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o2(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function i2(e,t,n){return new n2(e,{minFilter:hl,generateMipmaps:t,type:Cl,colorSpace:rf,depthBuffer:n})}function a2(e,t,n){return new tv({name:e,uniforms:t,vertexShader:t2.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function o2(e){return a2(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function s2(e){return a2(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c2=256,l2=256,u2=512,d2=class{constructor(e){this._cubeMapGenerator=new r2(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(tp(6/i),16),c2),o=Math.min(2*a,l2),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=i2(a,!1,!1),n.texture.minFilter=pl);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a2(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tp(n),l2),u2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=i2(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new up},alphaMap:{value:null},alphaMapTransform:{value:new up},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new up}},envmap:{envMap:{value:null},envMapRotation:{value:new up},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new up}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new up}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new up},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new up},normalScale:{value:new op(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new up},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new up}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new up}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new up}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new up},alphaTest:{value:0},uvTransform:{value:new up}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new op(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new up},alphaMap:{value:null},alphaMapTransform:{value:new up},alphaTest:{value:0}}},f2={basic:{uniforms:S0([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:t2.meshbasic_vert,fragmentShader:t2.meshbasic_frag},lambert:{uniforms:S0([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:t2.meshlambert_vert,fragmentShader:t2.meshlambert_frag},phong:{uniforms:S0([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:t2.meshphong_vert,fragmentShader:t2.meshphong_frag},standard:{uniforms:S0([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:t2.meshphysical_vert,fragmentShader:t2.meshphysical_frag},toon:{uniforms:S0([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Y(0)}}]),vertexShader:t2.meshtoon_vert,fragmentShader:t2.meshtoon_frag},matcap:{uniforms:S0([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:t2.meshmatcap_vert,fragmentShader:t2.meshmatcap_frag},points:{uniforms:S0([X.points,X.fog]),vertexShader:t2.points_vert,fragmentShader:t2.points_frag},dashed:{uniforms:S0([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:t2.linedashed_vert,fragmentShader:t2.linedashed_frag},depth:{uniforms:S0([X.common,X.displacementmap]),vertexShader:t2.depth_vert,fragmentShader:t2.depth_frag},normal:{uniforms:S0([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:t2.meshnormal_vert,fragmentShader:t2.meshnormal_frag},sprite:{uniforms:S0([X.sprite,X.fog]),vertexShader:t2.sprite_vert,fragmentShader:t2.sprite_frag},background:{uniforms:{uvTransform:{value:new up},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:t2.background_vert,fragmentShader:t2.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new up}},vertexShader:t2.backgroundCube_vert,fragmentShader:t2.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:t2.cube_vert,fragmentShader:t2.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:t2.equirect_vert,fragmentShader:t2.equirect_frag},distance:{uniforms:S0([X.common,X.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:t2.distance_vert,fragmentShader:t2.distance_frag},shadow:{uniforms:S0([X.lights,X.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:t2.shadow_vert,fragmentShader:t2.shadow_frag}};f2.physical={uniforms:S0([f2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new up},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new up},clearcoatNormalScale:{value:new op(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new up},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new up},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new up},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new up},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new up},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new up},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new up},transmissionSamplerSize:{value:new op},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new up},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new up},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new up},anisotropyVector:{value:new op},anisotropyMap:{value:null},anisotropyMapTransform:{value:new up}}]),vertexShader:t2.meshphysical_vert,fragmentShader:t2.meshphysical_frag};var p2={r:0,b:0,g:0},m2=new rm,h2=new up;h2.set(-1,0,0,0,1,0,0,0,1);function g2(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new d2(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(p2,w0(e)),n.buffers.color.setClear(p2.r,p2.g,p2.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new m1(new g0(1,1,1),new tv({name:`BackgroundCubeMaterial`,uniforms:x0(f2.backgroundCube.uniforms),vertexShader:f2.backgroundCube.vertexShader,fragmentShader:f2.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h2),l.material.toneMapped=mp.getTransfer(i.colorSpace)!==of,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new m1(new y0(2,2),new tv({name:`BackgroundMaterial`,uniforms:x0(f2.background.uniforms),vertexShader:f2.background.vertexShader,fragmentShader:f2.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mp.getTransfer(i.colorSpace)!==of,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function v2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function y2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(hf(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&hf(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&hf(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function b2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new h_,s=new up,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var x2=256,S2=3,C2=20,w2=256,T2=16,E2=3,e4=new J,t4=new Y,n4=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new r2(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=e4}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(t4));let h=new ly(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x2,tp(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?x2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=i2(e,!1,!1),n=Math.log2(e)-S2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i2(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a2(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=a2(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/T2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-E2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(w2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a2(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function r4(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new n4(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new n4(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new n2(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i4(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_f(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a4(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Cg:Sg)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function o4(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:gf(`WebGLInfo: Unknown draw mode:`,r)}}}}function c4(e,t,n){let r=new WeakMap,i=new Tp;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new tm(h,p,m,u);g.type=Sl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new op(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l4(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d4(e,t,n,r,i,a){let o=new em(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new d_;u.setAttribute(`position`,new wg([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new wg([0,2,0,0,2,0],2));let d=new nv({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new m1(u,d),p=new oy(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new em(t,n,{type:Cl,depthBuffer:!1,stencilBuffer:!1}),c=new em(t,n,{type:Cl,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new p0(t,n),a===!0&&(l.format=ou,l.type=El)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mp.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=u4[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var f4=new wp,p4=new p0(1,1),m4=new m0(1),h4=new tm,g4=new nm,_4=new f0,v4=[],y4=[],b4=new Float32Array(16),x4=new Float32Array(9),S4=new Float32Array(4);function C4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=v4[i];if(a===void 0&&(a=new Float32Array(i),v4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function w4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function T4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function E4(e,t){let n=y4[t];n===void 0&&(n=new Int32Array(t),y4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w4(n,t))return;e.uniform2fv(this.addr,t),T4(n,t)}}function n3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(w4(n,t))return;e.uniform3fv(this.addr,t),T4(n,t)}}function r3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w4(n,t))return;e.uniform4fv(this.addr,t),T4(n,t)}}function i3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),T4(n,t)}else{if(w4(n,r))return;S4.set(r),e.uniformMatrix2fv(this.addr,!1,S4),T4(n,r)}}function a3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),T4(n,t)}else{if(w4(n,r))return;x4.set(r),e.uniformMatrix3fv(this.addr,!1,x4),T4(n,r)}}function o3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),T4(n,t)}else{if(w4(n,r))return;b4.set(r),e.uniformMatrix4fv(this.addr,!1,b4),T4(n,r)}}function s3(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w4(n,t))return;e.uniform2iv(this.addr,t),T4(n,t)}}function l3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w4(n,t))return;e.uniform3iv(this.addr,t),T4(n,t)}}function u3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w4(n,t))return;e.uniform4iv(this.addr,t),T4(n,t)}}function d3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w4(n,t))return;e.uniform2uiv(this.addr,t),T4(n,t)}}function p3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w4(n,t))return;e.uniform3uiv(this.addr,t),T4(n,t)}}function m3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w4(n,t))return;e.uniform4uiv(this.addr,t),T4(n,t)}}function h3(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?h3(p4):f4,n.setTexture2D(t||a,i)}function _3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||g4,i)}function v3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?h3(m4):_4,n.setTextureCube(t||a,i)}function y3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||h4,i)}function b3(e,t){e.uniform1fv(this.addr,t)}function x3(e,t){let n=C4(t,this.size,2);e.uniform2fv(this.addr,n)}function S3(e,t){let n=C4(t,this.size,3);e.uniform3fv(this.addr,n)}function C3(e,t){let n=C4(t,this.size,4);e.uniform4fv(this.addr,n)}function w3(e,t){let n=C4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function T3(e,t){let n=C4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function E3(e,t){let n=C4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e6(e,t){e.uniform1iv(this.addr,t)}function t6(e,t){e.uniform2iv(this.addr,t)}function n6(e,t){e.uniform3iv(this.addr,t)}function r6(e,t){e.uniform4iv(this.addr,t)}function i6(e,t){e.uniform1uiv(this.addr,t)}function a6(e,t){e.uniform2uiv(this.addr,t)}function o6(e,t){e.uniform3uiv(this.addr,t)}function s6(e,t){e.uniform4uiv(this.addr,t)}function c6(e,t,n){let r=this.cache,i=t.length,a=E4(n,i),o;w4(r,a)||(e.uniform1iv(this.addr,a),T4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?h3(p4):f4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l6(e,t,n){let r=this.cache,i=t.length,a=E4(n,i);w4(r,a)||(e.uniform1iv(this.addr,a),T4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||g4,a[e])}function u6(e,t,n){let r=this.cache,i=t.length,a=E4(n,i),o;w4(r,a)||(e.uniform1iv(this.addr,a),T4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?h3(m4):_4;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d6(e,t,n){let r=this.cache,i=t.length,a=E4(n,i);w4(r,a)||(e.uniform1iv(this.addr,a),T4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||h4,a[e])}var f6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return e3;case 35664:return t3;case 35665:return n3;case 35666:return r3;case 35674:return i3;case 35675:return a3;case 35676:return o3;case 5124:case 35670:return s3;case 35667:case 35671:return c3;case 35668:case 35672:return l3;case 35669:case 35673:return u3;case 5125:return d3;case 36294:return f3;case 36295:return p3;case 36296:return m3;case 35678:case 36198:case 36298:case 36306:case 35682:return g3;case 35679:case 36299:case 36307:return _3;case 35680:case 36300:case 36308:case 36293:return v3;case 36289:case 36303:case 36311:case 36292:return y3}}(t.type)}},p6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return b3;case 35664:return x3;case 35665:return S3;case 35666:return C3;case 35674:return w3;case 35675:return T3;case 35676:return E3;case 5124:case 35670:return e6;case 35667:case 35671:return t6;case 35668:case 35672:return n6;case 35669:case 35673:return r6;case 5125:return i6;case 36294:return a6;case 36295:return o6;case 36296:return s6;case 35678:case 36198:case 36298:case 36306:case 35682:return c6;case 35679:case 36299:case 36307:return l6;case 35680:case 36300:case 36308:case 36293:return u6;case 36289:case 36303:case 36311:case 36292:return d6}}(t.type)}},m6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},h6=/(\w+)(\])?(\[|\.)?/g;function g6(e,t){e.seq.push(t),e.map[t.id]=t}function _6(e,t,n){let r=e.name,i=r.length;for(h6.lastIndex=0;;){let a=h6.exec(r),o=h6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){g6(n,l===void 0?new f6(s,e,t):new p6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new m6(s),g6(n,e)),n=e}}}var v6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function y6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var b6=37297,x6=0,S6=new up;function C6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var w6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},T6=new J;function E6(e){return e!==``}function eb(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tb(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function rb(e){return e.replace(nb,ib)}function ib(e,t){let n=t2[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return rb(n)}var ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ob(e){return e.replace(ab,sb)}function sb(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cb(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var lb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ub={302:`ENVMAP_MODE_REFRACTION`},db={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return lb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ub[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:db[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(E6).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(E6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(E6).join(`
`)).length>0&&(g+=`
`)):(h=[cb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(E6).join(`
`),g=[cb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:t2.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=w6[t];return n===void 0?(hf(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,t2.colorspace_pars_fragment,function(e,t){let n=function(e){mp._getMatrix(S6,mp.workingColorSpace,e);let t=`mat3( ${S6.elements.map(e=>e.toFixed(4))} )`;switch(mp.getTransfer(e)){case af:return[t,`LinearTransferOETF`];case of:return[t,`sRGBTransferOETF`];default:return hf(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mp.getLuminanceCoefficients(T6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${T6.x.toFixed(4)}, ${T6.y.toFixed(4)}, ${T6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(E6).join(`
`)),o=rb(o),o=eb(o,n),o=tb(o,n),s=rb(s),s=eb(s,n),s=tb(s,n),o=ob(o),s=ob(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=y6(i,i.VERTEX_SHADER,v),x=y6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=C6(i,b,`vertex`),n=C6(i,x,`fragment`);gf(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):hf(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new v6(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,b6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=x6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var pb=0,mb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hb(e),t.set(e,n)),n}},hb=class{constructor(e){this.id=pb++,this.code=e,this.usedTimes=0}};function gb(e,t,n,r,i,a){let o=new mm,s=new mb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&hf(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=f2[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,P=!!x,re=P&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=ge&&!!i.transmissionMap,et=ge&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mp.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:re,envMapMaxLod:re?st.length-1:null,envMapSize:re?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:B,specularIntensityMap:Te,transmission:ge,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&mp.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&mp.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=f2[t];n=T0.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new fb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _b(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function vb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||vb),r.length>1&&r.sort(t||yb),i.length>1&&i.sort(t||yb)}}}function xb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new bb,e.set(t,[i])):n>=r.length?(i=new bb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Sb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Y};break;case`SpotLight`:n={position:new J,direction:new J,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var Cb=0;function wb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Tb(e){let t=new Sb,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new op};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new op,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new rm,o=new rm;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(wb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Cb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Eb(e){let t=new Tb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e8(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Eb(e),t.set(n,[a])):r>=i.length?(a=new Eb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n8=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r8=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],i8=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],a8=new rm,o8=new J,s8=new J;function c8(e,t,n){let r=new n0,i=new op,a=new op,o=new Tp,s=new rv,c=new iv,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new tv({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new op},radius:{value:4}},vertexShader:t8,fragmentShader:n8}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new d_;m.setAttribute(`position`,new xg(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new m1(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(hf(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){hf(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){hf(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new em(i.x,i.y,{format:lu,type:Cl,minFilter:pl,magFilter:pl,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new p0(i.x,i.y,Sl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=au,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ul,d.map.depthTexture.magFilter=ul}else l.isPointLight?(d.map=new n2(i.x),d.map.depthTexture=new m0(i.x,xl)):(d.map=new em(i.x,i.y),d.map.depthTexture=new p0(i.x,i.y,xl)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=au,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pl,d.map.depthTexture.magFilter=pl):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ul,d.map.depthTexture.magFilter=ul);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o8.setFromMatrixPosition(l.matrixWorld),e.position.copy(o8),s8.copy(e.position),s8.add(r8[t]),e.up.copy(i8[t]),e.lookAt(s8),e.updateMatrixWorld(),n.makeTranslation(-o8.x,-o8.y,-o8.z),a8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(a8,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new em(i.x,i.y,{format:lu,type:Cl}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l8(e,t){let n=new function(){let t=!1,n=new Tp,r=null,i=new Tp(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vf[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new Tp().fromArray(N),re=new Tp().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),F(e.CULL_FACE),se(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:gf(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:gf(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:gf(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:gf(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){gf(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){gf(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){gf(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){gf(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){gf(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){gf(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){gf(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){gf(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){gf(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){gf(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new op,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):df(`canvas`)}function v(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),hf(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&hf(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];hf(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||hf(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?af:mp.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,hf(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)hf(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)hf(`WebGLRenderer: Texture marked for update but image is incomplete`);else{F(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mp.getPrimaries(mp.workingColorSpace),r=o.colorSpace===``?null:mp.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=de(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ou,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?hf(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let N={[sl]:e.REPEAT,[cl]:e.CLAMP_TO_EDGE,[ll]:e.MIRRORED_REPEAT},ne={[ul]:e.NEAREST,[dl]:e.NEAREST_MIPMAP_NEAREST,[fl]:e.NEAREST_MIPMAP_LINEAR,[pl]:e.LINEAR,[ml]:e.LINEAR_MIPMAP_NEAREST,[hl]:e.LINEAR_MIPMAP_LINEAR},P={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_f(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ul,s=s!==1003&&s!==1006&&a.mipmaps.length>0?dl:ul),e.texParameteri(n,e.TEXTURE_WRAP_S,N[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,N[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,N[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,P[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mp.getPrimaries(mp.workingColorSpace),r=o.colorSpace===``?null:mp.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=de(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ou,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=Ty(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else hf(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?hf(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=Ty(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=fe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=fe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function L(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)L(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?L(i.__webglFramebuffer[0],t,0):L(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mp.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&hf(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):gf(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&hf(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=I,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function d8(e,t){return{convert:function(n,r=``){let i,a=mp.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,m8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new h0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tv({vertexShader:f8,fragmentShader:p8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new m1(new y0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h8=class extends yf{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new m8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new op,C=null,w=null,T=new ay;T.viewport=new Tp;let E=new ay;E.viewport=new Tp;let D=[T,E],O=new uy,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ch,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ch,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ch,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&hf(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&hf(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ou:au,a=_.stencil?El:xl);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new em(d.textureWidth,d.textureHeight,{format:iu,type:gl,depthTexture:new p0(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new em(f.framebufferWidth,f.framebufferHeight,{format:iu,type:gl,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Cf*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null,ne=new Ey;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ay,o.layers.enable(n),o.viewport=new Tp,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new h0,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},g8=new rm,_8=new up;_8.set(-1,0,0,0,1,0,0,0,1);function v8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,w0(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function y8(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?hf(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):hf(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var b8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x8=null,S8=class{constructor(e={}){let{canvas:t=function(){let e=df(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gl}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([du,uu,cu]),g=new Set([gl,xl,yl,El,wl,Tl]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=nf;let j=0,ee=0,M=null,te=-1,N=null,ne=new Tp,P=new Tp,re=null,ie=new Y(0),ae=0,F=t.width,I=t.height,oe=1,L=null,se=null,ce=new Tp(0,0,F,I),le=new Tp(0,0,F,I),ue=!1,de=new n0,fe=new i0,pe=!1,me=!1,he=new rm,ge=new J,_e=new Tp,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return M===null?oe:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,B,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),gf(`WebGLRenderer: `+e.message),e}function gt(){Se=new i4(R),Se.init(),pt=new d8(R,Se),Ce=new y2(R,Se,e,pt),z=new l8(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new s4(R),B=new _b,Te=new u8(R,Se,z,B,Ce,pt,we),Ee=new r4(T),et=new e2(R),mt=new _2(R,et),tt=new a4(R,et,we,mt),nt=new l4(R,tt,et,mt,we),ut=new c4(R,Ce,Te),st=new b2(B),rt=new gb(T,Ee,Se,Ce,mt,st),it=new v8(T,B),at=new xb,ot=new e8(Se),lt=new g2(T,Ee,z,nt,p,s),ct=new c8(T,nt,Ce),ht=new y8(R,we,Ce,z),dt=new v2(R,Se,we),ft=new o4(R,Se,we),we.programs=rt.programs,T.capabilities=Ce,T.extensions=Se,T.properties=B,T.renderLists=at,T.shadowMap=ct,T.state=z,T.info=we}m!==1009&&(w=new d4(m,t.width,t.height,o,r,i));let _t=new h8(T,R);function vt(e){e.preventDefault(),pf(`WebGLRenderer: Context Lost.`),E=!0}function yt(){pf(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),we.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function bt(e){gf(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&rt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.xr=_t,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&e!==oe&&(oe=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){_t.isPresenting?hf(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*oe,I*oe).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)gf(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){hf(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(ne.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(P.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){L=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),w!==null&&w.dispose(),lt.dispose(),at.dispose(),ot.dispose(),Te.dispose(),B.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,wt),_t.removeEventListener(`sessionend`,Tt),Et.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ve),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:mp.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==N)){let t=e===N&&r.id===te;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Te),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Te),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Te),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Te)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,Te),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,Te),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,Te));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(x8===null&&(x8=new g1(b8,16,16,lu,Cl),x8.name=`DFG_LUT`,x8.minFilter=pl,x8.magFilter=pl,x8.wrapS=cl,x8.wrapT=cl,x8.generateMipmaps=!1,x8.needsUpdate=!0),x8)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,oe,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}v6.upload(R,cn(v),j,Te)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(v6.upload(R,cn(v),j,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=st.init(this.clippingPlanes,me))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new Ey;function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&st.setGlobalState(T.clippingPlanes,n),r&&z.viewport(ne.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new em(1,1,{generateMipmaps:!0,type:e?Cl:gl,minFilter:hl,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mp.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&st.setGlobalState(T.clippingPlanes,r),rn(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ln(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),ln(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=v6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ln(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function un(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?Et.stop():Et.start()},_t.addEventListener(`sessionstart`,wt),_t.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){gf(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=Te.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,uf,t.reversedDepth),me=this.localClippingEnabled,pe=st.init(this.clippingPlanes,me),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,T.sortObjects)}en(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(L,se),(ye=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),pe===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);ye&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),ye&&lt.render(e),tn(b,e,t)}M!==null&&ee===0&&(Te.updateMultisampleRenderTarget(M),Te.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],Te.setTextureUnits(x.state.textureUnits),pe===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),P.copy(e.scissor),re=e.scissorTest,z.viewport(ne),z.scissor(P),z.setScissorTest(re),te=-1;return}if(o.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(o.__hasExternalTextures)Te.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Te.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),P.copy(e.scissor),re=e.scissorTest}else ne.copy(ce).multiplyScalar(oe).round(),P.copy(le).multiplyScalar(oe).round(),re=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ne),z.scissor(P),z.setScissorTest(re),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){gf(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=un(o);if(u.__formatReadable===!1){gf(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){gf(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=un(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,pt.convert(u),pt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,z.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return uf}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mp._getDrawingBufferColorSpace(e),t.unpackColorSpace=mp._getUnpackColorSpace()}},C8={name:`Tidefall`,kicker:`Shoal Study Nº 01`,tagline:`A living coral shoal between day and night.`,shortTagline:`Living coral shoal`,subline:`A stylised real-time reef: drift through twenty-four hours of light, current and bioluminescence.`,coordinates:`12°34′ N · 04°21′ E — fictional lagoon`},w8={secondsPerDay:210,startHour:10.4,clockCallbackHz:4},T8=[.5,1,2,4],E8={eyebrow:`Naturalist instrument · underwater observatory`,title:`Tidefall`,promise:C8.tagline,subline:C8.subline,enter:`Enter the shoal`,enterMuted:`Enter muted`,guide:`Read the field guide`,soundNote:`Best with sound — synthesized live in your browser, headphones recommended.`,disclaimer:`A stylised simulation of a fictional reef. Everything is procedural.`,preview:`Live preview`,previewFallback:`Illustrated preview`,loading:`Charting the shoal…`,loadingDetail:`Waking water, coral and light`},ex={instrumentLabel:`Shoal instruments`,timeOfDay:`Time of day`,current:`Current`,currentLow:`Slack`,currentMid:`Drift`,currentHigh:`Surge`,sound:`Sound`,volume:`Volume`,guide:`Field guide`,collapse:`Collapse HUD`,expand:`Show instruments`,play:`Play tide cycle`,pause:`Pause tide cycle`,speed:`Clock speed`,shortcuts:`Space play · ←/→ orbit · M mute · H hide`,quality:`Quality`,modeLive:`Live reef`,modeReduced:`Reduced motion`,modeFallback:`Illustrated mode`,liveRegion:`Shoal status`,mute:`Mute soundscape`,unmute:`Unmute soundscape`,hint:`Drag to orbit · move to stir the water`},tx={eyebrow:C8.kicker,title:`Field Guide`,close:`Close field guide`,intro:`A fictional teardrop bommie on the edge of a lagoon drop-off. The species below are real names used for stylised inhabitants; notes are accurate at the level of natural history, while colours, sizes and behaviours are composed for this shoal.`,speciesTitle:`Species of the shoal`,speciesIntro:`Twelve residents to look for between daylight and bioluminescence.`,builtTitle:`How it is built`,builtLine:`Svelte 5 — interface, HUD and field guide. Three.js — instanced reef, boids and water optics. GLSL — caustics, sway and bioluminescence. Everything is procedural; zero downloaded models, textures or audio.`,badges:[`Svelte 5`,`Three.js`,`GLSL`,`Vite`,`TypeScript`],creditsTitle:`Credits & disclaimer`,credits:`Tidefall is an independent portfolio piece — a stylised simulation of a fictional reef. Species notes are drawn from general marine natural history and deliberately hedged where the scene departs from nature. Sound is synthesized locally with the Web Audio API; fonts are bundled from Fontsource (Newsreader, Instrument Sans). No remote models, textures, audio or analytics are loaded.`,stylisedNote:`Stylised: fictional bommie, composed species mix, bioluminescent moon jellies and glowing coral tips are artistic licence, not field identification.`},nx={"hardware-acceleration-off":{title:`Hardware acceleration is off`,note:`Tidefall draws its reef on a hardware GPU only, so the live scene is resting.`,detail:`Showing an illustrated reef instead. The clock, current, field guide and soundscape still work.`},"webgl-unavailable":{title:`WebGL unavailable`,note:`This browser or device could not open a hardware WebGL2 context.`,detail:`Showing an illustrated reef instead. The clock, current, field guide and soundscape still work.`},"init-failed":{title:`The live reef could not start`,note:`Something interrupted the WebGL scene while it was being charted.`,detail:`Showing an illustrated reef instead. The clock, current, field guide and soundscape still work.`},"context-lost":{title:`WebGL context was lost`,note:`The graphics context was released by the browser or driver.`,detail:`Showing an illustrated reef instead. The clock, current, field guide and soundscape still work.`}},rx=[{id:`deep-night`,label:`Deep night`,note:`Bioluminescent drift`,phase:`night`,from:0,to:5},{id:`first-light`,label:`First light`,note:`Before sunrise`,phase:`dawn`,from:5,to:7},{id:`morning-tide`,label:`Morning tide`,note:`Warm water, waking shoal`,phase:`day`,from:7,to:11},{id:`high-sun`,label:`High sun`,note:`Snell’s window open`,phase:`day`,from:11,to:15},{id:`amber-drift`,label:`Amber drift`,note:`Golden hour through the water`,phase:`golden`,from:15,to:17.5},{id:`dusk-bloom`,label:`Dusk bloom`,note:`Blue hour, first sparks`,phase:`dusk`,from:17.5,to:19.5},{id:`bio-night`,label:`Bioluminescent night`,note:`Moonbeams and living light`,phase:`night`,from:19.5,to:24}];function ix(e){let t=(e%24+24)%24;for(let e of rx)if(t>=e.from&&t<e.to)return e;return rx[0]}function ax(e){let t=(e%24+24)%24,n=Math.floor(t*60+.5)%1440,r=Math.floor(n/60),i=n%60;return`${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`}function ox(e){return e===.5?`½×`:`${e}×`}function sx(e){return e<.2?ex.currentLow:e<.66?ex.currentMid:ex.currentHigh}var cx={low:{tier:`low`,maxPixelRatio:1,bloom:!1,msaa:0,fishPerSchool:20,coralDensity:.5,coralDetail:.62,seagrassBlades:180,snowParticles:220,bubbleParticles:30,planktonParticles:90,godRayCount:4,jellyfishCount:2,surfaceDetail:0,anisotropy:1},medium:{tier:`medium`,maxPixelRatio:1.5,bloom:!0,msaa:2,fishPerSchool:58,coralDensity:.78,coralDetail:.82,seagrassBlades:330,snowParticles:500,bubbleParticles:58,planktonParticles:200,godRayCount:7,jellyfishCount:4,surfaceDetail:1,anisotropy:2},high:{tier:`high`,maxPixelRatio:2,bloom:!0,msaa:4,fishPerSchool:112,coralDensity:1,coralDetail:1,seagrassBlades:560,snowParticles:860,bubbleParticles:84,planktonParticles:360,godRayCount:11,jellyfishCount:7,surfaceDetail:1,anisotropy:4}},lx=[{id:`anthias`,number:`01`,commonName:`Sea goldie anthias`,scientificName:`Pseudanthias squamipinnis`,kind:`Reef bass · schooling fish`,depth:`1–35 m, outer slopes and current-swept coral heads`,diet:`Zooplankton plucked from the passing current`,behaviour:`Lives in harems; males are larger and orange-pink, females smaller and lilac-orange. Schools hover facing into the current, dipping to feed.`,activity:`Diurnal — feeds through daylight`,activityKind:`day`,note:`The apricot-orange school in Tidefall compresses the species’ colour range into a single bright shoal for legibility.`},{id:`chromis`,number:`02`,commonName:`Blue-green chromis`,scientificName:`Chromis viridis`,kind:`Damselfish · schooling fish`,depth:`1–12 m, shallow lagoon reefs and sheltered bommies`,diet:`Zooplankton, especially copepods and larvae`,behaviour:`Shelters among branching corals when threatened, then rises in loose clouds above the reef to feed in the current.`,activity:`Diurnal — retreats into coral at dusk`,activityKind:`day`,note:`The sea-glass blue school above the bommie; at night it thins out and settles lower around the coral heads.`},{id:`manta`,number:`03`,commonName:`Reef manta ray`,scientificName:`Mobula alfredi`,kind:`Cartilaginous fish · mobulid ray`,depth:`0–30 m+, often near the surface or cleaning stations`,diet:`Zooplankton strained through cephalic lobes`,behaviour:`Glides on broad, slow wingbeats, often looping over reef cleaning stations. Reef mantas commonly reach 3–3.5 m across.`,activity:`Diurnal and crepuscular — most active in daylight`,activityKind:`day`,note:`Tidefall’s manta traces a wide loop through the light shafts; its wingbeat is slowed and exaggerated for calm.`},{id:`turtle`,number:`04`,commonName:`Green sea turtle`,scientificName:`Chelonia mydas`,kind:`Marine reptile · sea turtle`,depth:`Coastal shallows to about 40 m`,diet:`Seagrass and algae as an adult; juveniles are more omnivorous`,behaviour:`Patrols between seagrass meadows and resting ledges, surfacing to breathe every so often. Long-lived and slow to mature.`,activity:`Diurnal — rests in crevices at night`,activityKind:`day`,note:`A stylised adult with an amber-olive shell; its slow circuit passes over the seagrass beds on the shelf.`},{id:`jelly`,number:`05`,commonName:`Moon jellyfish`,scientificName:`Aurelia aurita`,kind:`Cnidarian · scyphozoan jelly`,depth:`Surface to roughly 30 m`,diet:`Zooplankton and small invertebrates trapped on mucus`,behaviour:`Pulses its bell to drift and feed, often gathering in sheltered water or blooms. Real moon jellies are only weakly luminescent, if at all.`,activity:`Pulses upward here from dusk into night`,activityKind:`night`,note:`Artistic licence: Tidefall’s moon jellies drift upward at night and glow cyan-magenta for the bioluminescent scene.`},{id:`staghorn`,number:`06`,commonName:`Staghorn coral`,scientificName:`Acropora spp. (stylised thicket)`,kind:`Scleractinian coral · branching colony`,depth:`Usually 0–20 m on well-lit reef slopes`,diet:`Symbiotic zooxanthellae plus captured plankton at night`,behaviour:`Fast-growing branching skeleton; thickets build three-dimensional shelter for small fish. Branches are fragile in storms and heat stress causes bleaching.`,activity:`Day and night — polyps extend to feed after dark`,activityKind:`both`,note:`Apricot, ochre and rose thickets across the crest and upper slope; glowing tips at night are artistic licence.`},{id:`brain`,number:`07`,commonName:`Brain coral`,scientificName:`Platygyra spp.`,kind:`Scleractinian coral · massive colony`,depth:`0–30 m, reef flats and slopes`,diet:`Zooxanthellae plus night-time plankton capture`,behaviour:`Builds slow-growing boulder-like mounds with meandering valleys shared by adjacent polyps. Retracts polyps by day and feeds after dark.`,activity:`Day and night — polyps open more at night`,activityKind:`both`,note:`Tidefall’s domes use a shader-grown meander pattern; green and violet rim tones mark the growing margins.`},{id:`clam`,number:`08`,commonName:`Giant clam`,scientificName:`Tridacna gigas (stylised)`,kind:`Bivalve mollusc`,depth:`Shallow sunlit reef flats and upper slopes, 0–20 m`,diet:`Mostly photosynthetic symbionts housed in its mantle, plus filter feeding`,behaviour:`Gapes its ridged valves to expose brightly pigmented mantle to sunlight; can snap shut when disturbed. Large individuals can live a century or more.`,activity:`Diurnal — mantle open to the sun`,activityKind:`day`,note:`Tidefall’s clam is scaled down and placed in the foreground; its electric mantle tones are heightened for the palette.`},{id:`anemonefish`,number:`09`,commonName:`Clown anemonefish & host anemone`,scientificName:`Amphiprion ocellaris & Heteractis magnifica (stylised host)`,kind:`Damselfish + sea anemone · mutualism`,depth:`Usually 1–12 m on reef slopes and lagoons`,diet:`Fish: algae and zooplankton; anemone: plankton and symbionts`,behaviour:`The fish shelters among stinging tentacles protected by a special mucus coat, rarely straying far from its host. In return it chases off some predators and brings food scraps.`,activity:`Diurnal — both active in daylight`,activityKind:`day`,note:`The pair stays inside a tight orbit around their anemone in Tidefall, retreating closer as night falls.`},{id:`parrotfish`,number:`10`,commonName:`Parrotfish`,scientificName:`Scarus spp. (stylised)`,kind:`Labrid fish · parrotfish`,depth:`1–25 m on coral reefs`,diet:`Benthic algae scraped from coral and rock; some coral tissue`,behaviour:`A fused beak scrapes algae, producing sand as a by-product and shaping reef bioerosion. Many species rest in reef crevices at night, some in mucus cocoons.`,activity:`Diurnal — seeks shelter after dusk`,activityKind:`day`,note:`Teal-bodied cruisers with rose accents; their bright colour is a stylised composite of Indo-Pacific species.`},{id:`butterflyfish`,number:`11`,commonName:`Raccoon butterflyfish`,scientificName:`Chaetodon lunula`,kind:`Chaetodontid fish · butterflyfish`,depth:`0–30 m, reef flats, slopes and lagoon patches`,diet:`Benthic invertebrates, algae and small tentacles`,behaviour:`Often seen in pairs, probing crevices with a pointed snout; the dark eye-band masks the eye from predators.`,activity:`Diurnal and crepuscular — roams by day`,activityKind:`day`,note:`The paired golden fish with a black eye mask and white bands; proportions follow the real fish loosely.`},{id:`puffer`,number:`12`,commonName:`Spotted pufferfish`,scientificName:`Arothron sp. (stylised)`,kind:`Tetraodontid fish · pufferfish`,depth:`1–30 m over reef and sand`,diet:`Molluscs, crustaceans, corals and algae`,behaviour:`Hovers with laboured fin sculls and crushes hard-shelled prey with fused beak-like teeth. Inflates with water when threatened; tissues can contain tetrodotoxin.`,activity:`Diurnal — shelters on the reef at night`,activityKind:`day`,note:`Tidefall’s puffer is a plump, slow hoverer near the brain corals; it does not inflate in this scene.`}],ux={current:.42,volume:.72,muted:!1,speed:1,playing:!0};function dx(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function fx(e,t,n){return e<t?t:e>n?n:e}function px(e){return e<0?0:e>1?1:e}function mx(e,t,n){return e+(t-e)*n}function hx(e,t,n){let r=px((n-e)/(t-e));return r*r*(3-2*r)}function Z(e,t,n){return t+(n-t)*e()}function gx(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^=n>>>16)>>>0)/4294967296}function _x(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=gx(n,r),l=gx(n+1,r),u=gx(n,r+1),d=gx(n+1,r+1);return mx(mx(c,l,o),mx(u,d,o),s)}function vx(e,t,n=4){let r=0,i=.5,a=0,o=e,s=t;for(let e=0;e<n;e+=1)r+=_x(o,s)*i,a+=i,i*=.5,o=o*2.03+17.3,s=s*2.03-9.1;return r/a}var yx={hour:0,fogTop:`#163f61`,fogMid:`#081f3d`,fogDeep:`#030b1b`,surfaceBright:`#9dc4e8`,surfaceDeep:`#0a1c39`,ambientTop:`#1d4468`,ambientBottom:`#07162c`,sunColor:`#9fc0ea`,shaftColor:`#8fc4f2`,causticColor:`#73b6dc`,sunIntensity:0,moonIntensity:.72,causticStrength:.09,shaftStrength:.66,surfaceLight:.7,bloomStrength:1,exposure:1},bx={hour:6.25,fogTop:`#c99c92`,fogMid:`#456987`,fogDeep:`#1a2f57`,surfaceBright:`#ffd8b8`,surfaceDeep:`#41628a`,ambientTop:`#a4868a`,ambientBottom:`#243c5e`,sunColor:`#ffd0a2`,shaftColor:`#ffcba6`,causticColor:`#ffd9b0`,sunIntensity:.52,moonIntensity:.12,causticStrength:.42,shaftStrength:1,surfaceLight:.88,bloomStrength:.9,exposure:1.02},xx={hour:11.5,fogTop:`#45c4c2`,fogMid:`#107c9c`,fogDeep:`#07345e`,surfaceBright:`#e4fff6`,surfaceDeep:`#0c6f8d`,ambientTop:`#58bcc6`,ambientBottom:`#184b69`,sunColor:`#fff0ce`,shaftColor:`#e8f8e2`,causticColor:`#ffedbd`,sunIntensity:1,moonIntensity:0,causticStrength:1,shaftStrength:1,surfaceLight:1,bloomStrength:.4,exposure:.95},Sx={hour:17.7,fogTop:`#da9f74`,fogMid:`#697687`,fogDeep:`#243a61`,surfaceBright:`#ffe0ad`,surfaceDeep:`#5c7194`,ambientTop:`#bb977f`,ambientBottom:`#2b415d`,sunColor:`#ffd09a`,shaftColor:`#ffd2a0`,causticColor:`#ffe0ae`,sunIntensity:.86,moonIntensity:.05,causticStrength:.72,shaftStrength:1.18,surfaceLight:.98,bloomStrength:.62,exposure:.98},Cx={hour:19,fogTop:`#6d6f9b`,fogMid:`#30497c`,fogDeep:`#152653`,surfaceBright:`#c4b4dc`,surfaceDeep:`#2b4277`,ambientTop:`#5f6f94`,ambientBottom:`#172c50`,sunColor:`#c8b6db`,shaftColor:`#b8b2de`,causticColor:`#c0c4e8`,sunIntensity:.22,moonIntensity:.38,causticStrength:.22,shaftStrength:.8,surfaceLight:.8,bloomStrength:.95,exposure:1},wx={...yx,hour:20.6},Tx=[{...yx,hour:0},{...yx,hour:4.55},{...bx,hour:6.25},{...Sx,hour:7.4,causticStrength:.58,shaftStrength:1.02,sunIntensity:.68},{...xx,hour:9.2},{...xx,hour:15.2},{...Sx,hour:17.7},{...Cx,hour:19},{...wx,hour:20.6},{...yx,hour:24}],Ex=new Y,e5=new Y;function t5(e,t,n,r){Ex.set(t),e5.set(n),e.copy(Ex).lerp(e5,r)}function n5(e,t,n){return e+(t-e)*n}function r5(e,t){let n=(e%24+24)%24,r=Tx[0],i=Tx[Tx.length-1];for(let e=0;e<Tx.length-1;e+=1){let t=Tx[e],a=Tx[e+1];if(n>=t.hour&&n<=a.hour){r=t,i=a;break}}let a=Math.max(1e-5,i.hour-r.hour),o=px((n-r.hour)/a),s=o*o*(3-2*o);t5(t.fogTop,r.fogTop,i.fogTop,s),t5(t.fogMid,r.fogMid,i.fogMid,s),t5(t.fogDeep,r.fogDeep,i.fogDeep,s),t5(t.surfaceBright,r.surfaceBright,i.surfaceBright,s),t5(t.surfaceDeep,r.surfaceDeep,i.surfaceDeep,s),t5(t.ambientTop,r.ambientTop,i.ambientTop,s),t5(t.ambientBottom,r.ambientBottom,i.ambientBottom,s),t5(t.sunColor,r.sunColor,i.sunColor,s),t5(t.shaftColor,r.shaftColor,i.shaftColor,s),t5(t.causticColor,r.causticColor,i.causticColor,s),t.sunIntensity=n5(r.sunIntensity,i.sunIntensity,s),t.moonIntensity=n5(r.moonIntensity,i.moonIntensity,s),t.causticStrength=n5(r.causticStrength,i.causticStrength,s),t.shaftStrength=n5(r.shaftStrength,i.shaftStrength,s),t.surfaceLight=n5(r.surfaceLight,i.surfaceLight,s),t.bloomStrength=n5(r.bloomStrength,i.bloomStrength,s),t.exposure=n5(r.exposure,i.exposure,s);let c=hx(18.1,20.3,n),l=1-hx(4.5,6.5,n);return t.night=n>=12?c:l,t.glow=hx(.28,.95,t.night),t.golden=px(Math.exp(-(((n-6.8)/1.25)**2))+Math.exp(-(((n-17.7)/1.35)**2))),t}var i5=new J,a5=new J(-.3,.86,-.36).normalize();function o5(e,t,n){t.uHour.value=n,t.uFogTop.value.copy(e.fogTop),t.uFogMid.value.copy(e.fogMid),t.uFogDeep.value.copy(e.fogDeep),t.uSurfaceBright.value.copy(e.surfaceBright),t.uSurfaceDeep.value.copy(e.surfaceDeep),t.uAmbientTop.value.copy(e.ambientTop),t.uAmbientBottom.value.copy(e.ambientBottom),t.uSunColor.value.copy(e.sunColor),t.uShaftColor.value.copy(e.shaftColor),t.uCausticColor.value.copy(e.causticColor),t.uSunIntensity.value=e.sunIntensity,t.uMoonIntensity.value=e.moonIntensity,t.uCausticStrength.value=e.causticStrength,t.uShaftStrength.value=e.shaftStrength,t.uSurfaceLight.value=e.surfaceLight,t.uBloomStrength.value=e.bloomStrength,t.uExposure.value=e.exposure,t.uNight.value=e.night,t.uGlow.value=e.glow,t.uGolden.value=e.golden,function(e,t){let n=((e%24+24)%24-6)/12,r=Math.PI*ap.clamp(n,-.12,1.12),i=-Math.cos(r)*.78,a=.42+Math.sin(r)*.55,o=-.24+Math.sin(r*.5)*.12;return t.set(i,a,o).normalize()}(n,i5),t.uSunDir.value.copy(i5)}var s5=`
  uniform float uTime;
  uniform float uCurrent;
  uniform vec3 uSunDir;
  uniform vec3 uMoonDir;
  uniform vec3 uFogTop;
  uniform vec3 uFogMid;
  uniform vec3 uFogDeep;
  uniform vec3 uAmbientTop;
  uniform vec3 uAmbientBottom;
  uniform vec3 uSunColor;
  uniform float uSunIntensity;
  uniform float uMoonIntensity;
  uniform float uNight;
  uniform float uGlow;
  uniform float uGolden;
  uniform vec4 uWake;

  float tideHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float tideNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(tideHash(i), tideHash(i + vec2(1.0, 0.0)), u.x),
               mix(tideHash(i + vec2(0.0, 1.0)), tideHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  // Underwater water column colour along a view ray (used by fog and the backdrop).
  vec3 tideWaterColor(vec3 dir) {
    float up = smoothstep(-0.32, 0.62, dir.y);
    vec3 col = mix(uFogDeep, uFogMid, smoothstep(0.0, 0.55, up));
    col = mix(col, uFogTop, smoothstep(0.42, 1.0, up));
    float sunScatter = pow(max(dot(normalize(dir), uSunDir), 0.0), 5.0);
    float moonScatter = pow(max(dot(normalize(dir), uMoonDir), 0.0), 7.0);
    col += uSunColor * sunScatter * (0.28 * uSunIntensity);
    col += vec3(0.42, 0.6, 0.88) * moonScatter * (0.36 * uMoonIntensity);
    return col;
  }

  vec3 tideFog(vec3 color, vec3 worldPos, float density) {
    vec3 ray = worldPos - cameraPosition;
    float dist = length(ray);
    vec3 dir = ray / max(dist, 0.0001);
    float fogAmount = 1.0 - exp(-pow(dist * density, 1.55));
    // Deeper / lower points sink into the cobalt abyss faster.
    float depthSink = smoothstep(1.0, -7.0, worldPos.y) * 0.18;
    fogAmount = clamp(fogAmount + depthSink * smoothstep(10.0, 34.0, dist), 0.0, 1.0);
    vec3 fogCol = tideWaterColor(dir);
    return mix(color, fogCol, fogAmount);
  }

  vec3 tideLight(vec3 albedo, vec3 normal, vec3 worldPos, float ambientBoost) {
    float sunUp = clamp(uSunDir.y * 1.12 + 0.08, 0.0, 1.0);
    float downFacing = normal.y * 0.5 + 0.5;
    vec3 ambient = mix(uAmbientBottom, uAmbientTop, downFacing) * (0.36 + ambientBoost);
    float ndl = max(dot(normal, uSunDir), 0.0);
    float wrap = max(dot(normal, uSunDir) * 0.5 + 0.5, 0.0);
    vec3 sun = uSunColor * (ndl * 0.74 + wrap * 0.14) * uSunIntensity * sunUp;
    // Cool moonlight from above fills the night palette.
    float moonWrap = max(dot(normal, uMoonDir) * 0.5 + 0.5, 0.0);
    vec3 moon = vec3(0.36, 0.56, 0.9) * moonWrap * 0.3 * uMoonIntensity;
    // A little upward bounce from the bright sand.
    float bounce = max(-normal.y, 0.0) * 0.07 * (uSunIntensity + uMoonIntensity * 0.5);
    return albedo * (ambient + sun + moon + vec3(0.72, 0.92, 1.0) * bounce);
  }
`;function c5(e){return e}var l5=`
  uniform sampler2D uCausticMap;
  uniform vec3 uCausticColor;
  uniform float uCausticStrength;

  vec3 tideSampleCaustics(vec2 xz, float t) {
    vec2 drift = vec2(0.35 + uCurrent * 0.65, 0.18) * t * 0.018;
    float c1 = texture2D(uCausticMap, xz * 0.068 + vec2(t * 0.015, t * 0.010) + drift).r;
    float c2 = texture2D(uCausticMap, xz * 0.103 + vec2(-t * 0.012, t * 0.017) - drift * 0.55).r;
    float c3 = texture2D(uCausticMap, xz * 0.041 + vec2(t * 0.007, -t * 0.009) + drift * 0.3).r;
    float net = c1 * 0.58 + c2 * 0.42 + c1 * c2 * 1.4;
    net = pow(max(net, 0.0), 1.65) * 1.45 + pow(c3, 2.0) * 0.35;
    return vec3(net);
  }
`,u5=`
  attribute vec3 aSway;
  attribute vec3 aGlow;

  uniform float uTime;
  uniform float uCurrent;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying float vFlex;
  varying float vSand;
  varying vec2 vObjXZ;

  void main() {
    vec3 objPos = position;
    vec3 objNormal = normal;
    #ifdef USE_INSTANCING
      objPos = (instanceMatrix * vec4(objPos, 1.0)).xyz;
      objNormal = mat3(instanceMatrix) * objNormal;
    #endif

    vec4 world = modelMatrix * vec4(objPos, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * objNormal);

    float cur = 0.36 + uCurrent * 1.45;
    float flex = aSway.x;
    float phase = aSway.y + world.x * 0.31 + world.z * 0.23;
    float freq = 0.85 + uCurrent * 0.62;
    float waveA = sin(uTime * freq + phase) + 0.32 * sin(uTime * freq * 2.17 + phase * 1.6);
    float waveB = cos(uTime * freq * 0.82 + phase * 0.75 + world.y * 0.35);
    float gust = 0.72 + 0.28 * sin(uTime * 0.31 + world.x * 0.11 + world.z * 0.09);
    world.x += waveA * flex * cur * gust;
    world.z += waveB * flex * cur * 0.55 * gust;
    world.y += (sin(uTime * freq * 0.9 + phase * 1.2) * 0.12 + 0.08) * flex * cur * 0.28;
    n = normalize(n + vec3(-waveA * flex * 0.2, 0.0, waveB * flex * 0.13));

    vWorldPos = world.xyz;
    vNormal = n;
    #ifdef USE_INSTANCING_COLOR
      vColor = color * instanceColor;
    #else
      vColor = color;
    #endif
    vGlow = aGlow;
    vFlex = flex;
    vSand = aSway.z;
    vObjXZ = objPos.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,d5=`
  ${s5}
  ${l5}

  uniform float uFogDensity;
  uniform float uWaterY;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying float vFlex;
  varying float vSand;
  varying vec2 vObjXZ;

  void main() {
    vec3 N = normalize(vNormal);
    #ifdef TIDEFALL_DOUBLE
      if (!gl_FrontFacing) N = -N;
    #endif
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 albedo = vColor;

    // Warm sand detail: wind/water ripples and fine carbonate grain.
    if (vSand > 0.01) {
      float ripplePhase = vWorldPos.x * 2.3 + vWorldPos.z * 0.72 + 1.7 * sin(vWorldPos.z * 0.55 + vWorldPos.x * 0.18);
      float ripple = sin(ripplePhase) * 0.5 + 0.5;
      float grain = tideNoise(vWorldPos.xz * 13.0) * 0.6 + tideNoise(vWorldPos.xz * 37.0) * 0.4;
      albedo *= 0.9 + 0.1 * ripple * vSand + (grain - 0.5) * 0.11 * vSand;
      albedo += vec3(0.035, 0.028, 0.012) * pow(ripple, 3.0) * vSand;
    }

    // Weathered rock and coral mottling: lichen-like patches, pale flecks and
    // darker pits so boulders and the arch read as reef rock, not clay.
    float rockMask = (1.0 - smoothstep(0.02, 0.22, vFlex)) * (1.0 - vSand);
    if (rockMask > 0.01) {
      float m1 = tideNoise(vWorldPos.xz * 2.3 + vec2(vWorldPos.y * 1.4, 2.7));
      float m2 = tideNoise(vec2(vWorldPos.y * 4.6 + 1.7, (vWorldPos.x + vWorldPos.z) * 2.05));
      float m3 = tideNoise(vWorldPos.xz * 7.5 - vec2(vWorldPos.y * 5.2, 4.1));
      albedo *= 1.0 + (m1 * 0.52 + m2 * 0.3 + m3 * 0.18 - 0.5) * 0.5 * rockMask;
      float fleck = smoothstep(0.7, 0.9, m2 * 0.6 + m3 * 0.4) * rockMask;
      albedo = mix(albedo, vec3(0.74, 0.6, 0.54), fleck * 0.3);
      float algae = smoothstep(0.62, 0.86, m1) * smoothstep(0.35, 0.75, 1.0 - abs(N.y)) * rockMask;
      albedo = mix(albedo, vec3(0.44, 0.46, 0.24), algae * 0.42);
    }

    vec3 lit = tideLight(albedo, N, vWorldPos, 0.06);

    // Projected caustic web — strongest on up-facing surfaces.
    vec3 caustic = tideSampleCaustics(vWorldPos.xz + N.xz * 0.35, uTime);
    float caMask = clamp(N.y * 0.82 + 0.22, 0.0, 1.0);
    float depthFade = smoothstep(uWaterY + 2.5, 2.0, vWorldPos.y) * 0.55 + 0.45;
    vec3 causticLight = uCausticColor * caustic * uCausticStrength * caMask * depthFade;
    lit += albedo * causticLight * 1.05 + causticLight * 0.055;

    // Soft wet rim from the water column.
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    lit += (uAmbientTop * 0.6 + uSunColor * (0.22 * uSunIntensity)) * rim * 0.2;

    // Night bioluminescence + pointer-wake sparkle.
    float pulse = 0.72 + 0.28 * sin(uTime * 1.35 + vWorldPos.x * 0.85 + vWorldPos.z * 0.62 + vWorldPos.y * 0.4);
    float wakeDist = distance(vWorldPos, uWake.xyz);
    float wakePulse = smoothstep(3.8, 0.0, wakeDist) * uWake.w;
    vec3 glow = vGlow * (uGlow * 1.8 * pulse + wakePulse * (0.35 + 1.25 * uGlow));
    lit += glow;

    vec3 fogged = tideFog(lit, vWorldPos, uFogDensity);
    gl_FragColor = vec4(fogged, 1.0);
  }
`;function f5(e,t={}){let n=new tv({name:t.doubleSided?`Tidefall / reef lit (double sided)`:`Tidefall / reef lit`,uniforms:{...c5(e),uFogDensity:{value:t.fogDensity??.023}},defines:t.doubleSided?{TIDEFALL_DOUBLE:1}:{},vertexColors:!0,vertexShader:u5,fragmentShader:d5});return t.doubleSided&&(n.side=2),n}var p5=`
  attribute vec3 aGlow;
  attribute vec2 aPattern;

  uniform float uTime;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec2 vPattern;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vColor = color;
    vGlow = aGlow;
    vPattern = aPattern;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,m5=`
  ${s5}
  ${l5}

  uniform float uFogDensity;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec2 vPattern;

  float brainRidge(vec2 p) {
    vec2 q = p * 2.35;
    q.x += 1.32 * sin(q.y * 1.55 + 0.45) + 0.42 * sin(q.y * 3.3 - 0.8);
    q.y += 1.18 * sin(q.x * 1.72 - 0.62) + 0.38 * sin(q.x * 3.1 + 1.1);
    float m = sin(q.x * 2.45 + 0.35 * sin(q.y * 2.0));
    return smoothstep(0.16, 0.66, abs(m));
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);

    float ridge = brainRidge(vPattern);
    float fine = brainRidge(vPattern * 2.3 + 4.7);
    float ridgeMix = clamp(ridge * 0.82 + fine * 0.18, 0.0, 1.0);
    float groove = 1.0 - smoothstep(0.08, 0.52, ridgeMix);

    vec3 ridgeColor = vColor * (0.76 + 0.3 * ridgeMix) + vec3(0.028, 0.034, 0.018) * ridgeMix;
    vec3 grooveColor = vColor * vec3(0.1, 0.115, 0.13) + vec3(0.004, 0.009, 0.012);
    vec3 albedo = mix(ridgeColor, grooveColor, groove);

    // Carve the meanders slightly into the lighting so they read at distance.
    float grooveNormal = (brainRidge(vPattern + vec2(0.045, 0.0)) - ridgeMix);
    N = normalize(N + vec3(grooveNormal * 2.6, 0.0, (brainRidge(vPattern + vec2(0.0, 0.045)) - ridgeMix) * 2.6));

    vec3 lit = tideLight(albedo, N, vWorldPos, 0.08);

    vec3 caustic = tideSampleCaustics(vWorldPos.xz + N.xz * 0.2, uTime);
    float caMask = clamp(N.y * 0.8 + 0.28, 0.0, 1.0);
    vec3 causticLight = uCausticColor * caustic * uCausticStrength * caMask;
    lit += (albedo + vec3(0.015)) * causticLight * (0.85 + 0.7 * ridgeMix);

    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    lit += (uAmbientTop * 0.6 + uSunColor * 0.2 * uSunIntensity) * rim * 0.2;

    float pulse = 0.7 + 0.3 * sin(uTime * 1.2 + vWorldPos.x * 0.6 + vWorldPos.z * 0.5);
    float wakePulse = smoothstep(3.8, 0.0, distance(vWorldPos, uWake.xyz)) * uWake.w;
    lit += vGlow * (uGlow * 1.45 * pulse + wakePulse * (0.3 + 0.9 * uGlow)) * (0.4 + 0.6 * ridgeMix);

    gl_FragColor = vec4(tideFog(lit, vWorldPos, uFogDensity), 1.0);
  }
`;function h5(e,t=.023){return new tv({name:`Tidefall / brain coral meander`,uniforms:{...c5(e),uFogDensity:{value:t}},vertexColors:!0,vertexShader:p5,fragmentShader:m5})}var g5=`
  attribute vec3 aSway;
  attribute vec3 aGlow;
  uniform float uTime;
  uniform float uCurrent;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec2 vUvClam;

  void main() {
    vec3 p = position;
    float wave = sin(uTime * 1.7 + position.x * 4.6 + aSway.y) * 0.035 + sin(uTime * 2.4 + position.z * 5.2) * 0.016;
    p.y += wave * aSway.x * (0.55 + 0.75 * uCurrent);
    p.x += sin(uTime * 1.1 + position.z * 3.8 + aSway.y) * 0.012 * aSway.x;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vColor = color;
    vGlow = aGlow;
    vUvClam = position.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,_5=`
  ${s5}
  ${l5}
  uniform float uFogDensity;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec2 vUvClam;

  void main() {
    vec3 N = normalize(vNormal);
    #ifdef TIDEFALL_DOUBLE
      if (!gl_FrontFacing) N = -N;
    #endif
    vec3 V = normalize(cameraPosition - vWorldPos);
    float waveBand = 0.5 + 0.5 * sin(vUvClam.x * 11.0 + vUvClam.y * 7.0 + sin(vUvClam.y * 5.0) * 1.6 + uTime * 0.45);
    float speck = tideNoise(vUvClam * 26.0 + vec2(3.1, 8.7));
    vec3 deepMantle = vec3(0.012, 0.12, 0.22);
    vec3 tealMantle = vec3(0.02, 0.48, 0.46);
    vec3 violetMantle = vec3(0.24, 0.12, 0.52);
    vec3 irid = mix(deepMantle, tealMantle, waveBand);
    irid = mix(irid, violetMantle, smoothstep(0.62, 0.95, waveBand) * 0.6);
    irid += vColor * (0.25 + 0.75 * smoothstep(0.55, 0.92, speck));
    float fres = pow(1.0 - max(dot(N, V), 0.0), 2.2);
    irid += vec3(0.18, 0.5, 0.75) * fres * 0.55;

    vec3 lit = tideLight(irid, N, vWorldPos, 0.16) * 1.18;
    vec3 caustic = tideSampleCaustics(vWorldPos.xz, uTime);
    lit += (vColor + vec3(0.02, 0.12, 0.13)) * caustic * uCausticColor * uCausticStrength * 1.2;
    lit += vGlow * (0.05 + uGlow * 2.1 * (0.72 + 0.28 * sin(uTime * 1.5 + vUvClam.x * 5.0)));
    gl_FragColor = vec4(tideFog(lit, vWorldPos, uFogDensity), 1.0);
  }
`;function v5(e,t=.023){return new tv({name:`Tidefall / giant clam mantle`,uniforms:{...c5(e),uFogDensity:{value:t}},defines:{TIDEFALL_DOUBLE:1},side:2,vertexColors:!0,vertexShader:g5,fragmentShader:_5})}var y5=`
  attribute vec3 aSwim;
  attribute vec3 aGlow;
  #ifdef TIDEFALL_INSTANCED
    attribute float aPhase;
  #endif
  uniform float uTime;
  uniform float uSwimAmp;
  uniform float uSwimFreq;
  uniform float uSwimPhase;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec3 vLocalPos;

  void main() {
    vec3 p = position;
    vec3 n = normal;
    float phase = uSwimPhase;
    #ifdef TIDEFALL_INSTANCED
      phase += aPhase;
    #endif
    float angle = uTime * uSwimFreq + phase;

    #if defined(TIDEFALL_MODE_MANTA)
      float span = aSwim.x;
      float flap = sin(angle - span * 2.5 + position.z * 1.1) * uSwimAmp * pow(span, 1.62);
      p.y += flap;
      p.x *= 1.0 - abs(flap) * 0.12;
      p.z += abs(flap) * 0.1 * span;
      n.y += cos(angle - span * 2.5 + position.z * 1.1) * uSwimAmp * 0.9 * span;
    #elif defined(TIDEFALL_MODE_TURTLE)
      float w = aSwim.x;
      // Front and rear flippers scull; body stays steady.
      p.y += sin(angle - w * 0.9) * uSwimAmp * w + sin(angle * 0.5 + 0.7) * 0.03;
      p.z += cos(angle - w * 0.9) * uSwimAmp * 0.32 * w;
    #else
      float w = aSwim.x;
      float bend = sin(angle - position.z * 2.15) * 0.22 + sin(angle * 0.7 - position.z * 1.1) * 0.08;
      p.x += bend * uSwimAmp * (pow(w, 1.4) + w * 0.35);
      // Pectoral fin flutter for hovering species.
      p.y += sin(angle * 1.35 + position.z * 2.2) * aSwim.y * uSwimAmp * 0.7;
      n.x += cos(angle - position.z * 2.15) * w * uSwimAmp * 1.2;
    #endif

    vec3 worldPos = p;
    vec3 worldN = n;
    #ifdef USE_INSTANCING
      worldPos = (instanceMatrix * vec4(worldPos, 1.0)).xyz;
      worldN = mat3(instanceMatrix) * worldN;
    #endif
    vec4 world = modelMatrix * vec4(worldPos, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * worldN);
    #ifdef USE_INSTANCING_COLOR
      vColor = color * instanceColor;
    #else
      vColor = color;
    #endif
    vGlow = aGlow;
    vLocalPos = position;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,b5=`
  ${s5}
  ${l5}
  uniform float uFogDensity;
  uniform float uGlowBoost;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 albedo = vColor;

    vec3 lit = tideLight(albedo, N, vWorldPos, 0.14);

    // Caustics shimmering across backs and wings.
    vec3 caustic = tideSampleCaustics(vWorldPos.xz, uTime);
    float caMask = clamp(N.y * 0.75 + 0.32, 0.0, 1.0);
    vec3 causticLight = uCausticColor * caustic * uCausticStrength * caMask;
    lit += albedo * causticLight * 0.95 + causticLight * 0.04;

    // Wet, glassy rim — stronger on fish flanks.
    float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);
    lit += (uAmbientTop * 0.85 + uSunColor * 0.35 * uSunIntensity) * fres * 0.32;

    float wakePulse = smoothstep(3.8, 0.0, distance(vWorldPos, uWake.xyz)) * uWake.w;
    lit += vGlow * (uGlow * uGlowBoost + wakePulse * 0.4 * (0.3 + uGlow));
    lit += (uAmbientTop * 0.45 + uMoonIntensity * vec3(0.2, 0.3, 0.45)) * wakePulse * 0.14;

    gl_FragColor = vec4(tideFog(lit, vWorldPos, uFogDensity), 1.0);
  }
`;function x5(e,t){let n={};return t.mode===`manta`?n.TIDEFALL_MODE_MANTA=1:t.mode===`turtle`?n.TIDEFALL_MODE_TURTLE=1:n.TIDEFALL_MODE_FISH=1,t.instanced&&(n.TIDEFALL_INSTANCED=1),new tv({name:`Tidefall / creature ${t.mode}`,uniforms:{...c5(e),uFogDensity:{value:t.fogDensity??.02},uSwimAmp:{value:t.swimAmp},uSwimFreq:{value:t.swimFreq},uSwimPhase:{value:t.phase??0},uGlowBoost:{value:t.glowBoost??.8}},defines:n,vertexColors:!0,side:2,vertexShader:y5,fragmentShader:b5})}var S5=`
  attribute vec3 aSwim;
  uniform float uTime;
  uniform float uSwimPhase;
  uniform float uJellyT;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying float vKind;
  varying float vHeight;

  void main() {
    vec3 p = position;
    float phase = uTime * 1.45 + uSwimPhase;
    float pulse = sin(phase) * 0.5 + 0.5;
    float kind = aSwim.y; // 0 = bell, 1 = trailing appendage
    float w = aSwim.x;
    if (kind < 0.5) {
      // Bell: contract radially and stretch along the axis.
      float rim = w;
      p.xz *= 1.0 + pulse * 0.15 * rim - 0.04 * rim;
      p.y *= 1.0 - pulse * 0.12 * (0.4 + rim);
    } else {
      // Tentacles and oral arms trail and lag behind the pulse.
      float sway = sin(phase * 0.9 - w * 3.0 + position.x * 2.2);
      p.x += sway * 0.14 * w + sin(uTime * 0.7 + p.y * 1.8 + w * 2.0) * 0.06 * w;
      p.z += cos(phase * 0.8 - w * 2.4 + position.z * 2.0) * 0.11 * w;
      p.y += pulse * 0.08 * w;
    }
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vColor = color;
    vKind = kind;
    vHeight = position.y;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,C5=`
  ${s5}
  uniform float uJellyT;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying float vKind;
  varying float vHeight;

  void main() {
    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fres = pow(1.0 - abs(dot(N, V)), 1.7);
    float pulse = 0.72 + 0.28 * sin(uTime * 1.45 + uJellyT + vHeight * 2.2);
    float rim = smoothstep(0.1, 0.95, 1.0 - abs(N.y));
    vec3 core = vColor * (0.36 + 0.56 * uJellyT);
    vec3 col = mix(core, vec3(0.6, 0.9, 1.0), fres * 0.62) * (0.42 + 0.95 * fres + 0.38 * pulse);
    col += vec3(0.5, 0.82, 1.0) * rim * 0.24 * uJellyT;
    float alpha = mix(0.16 + 0.44 * fres + 0.22 * rim, 0.86 * fres + 0.1, vKind);
    alpha *= (0.45 + 0.55 * uJellyT);
    col *= 0.82 + 0.72 * uGlow;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;function w5(e,t){return new tv({name:`Tidefall / moon jellyfish`,uniforms:{...c5(e),uSwimPhase:{value:t},uJellyT:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexColors:!0,vertexShader:S5,fragmentShader:C5})}var T5=class{positions=[];normals=[];colors=[];sways=[];glows=[];patterns;swims;indices=[];constructor(e={}){this.patterns=e.pattern?[]:null,this.swims=e.swim?[]:null}get vertexCount(){return this.positions.length/3}get indexCount(){return this.indices.length}addVertex(e,t,n,r=0,i=0,a,o=0,s=0,c=0,l=0,u=0,d=0,f=0){let p=this.positions.length/3;return this.positions.push(e.x,e.y,e.z),this.normals.push(t.x,t.y,t.z),this.colors.push(n.r,n.g,n.b),this.sways.push(r,i,f),a&&o>0?this.glows.push(a.r*o,a.g*o,a.b*o):this.glows.push(0,0,0),this.patterns&&this.patterns.push(s,c),this.swims&&this.swims.push(l,u,d),p}addTri(e,t,n){this.indices.push(e,t,n)}addQuad(e,t,n,r){this.indices.push(e,t,n,e,n,r)}append(e){let t=this.vertexCount;this.positions.push(...e.positions),this.normals.push(...e.normals),this.colors.push(...e.colors),this.sways.push(...e.sways),this.glows.push(...e.glows),this.patterns&&e.patterns&&this.patterns.push(...e.patterns),this.swims&&e.swims&&this.swims.push(...e.swims);for(let n of e.indices)this.indices.push(n+t)}build(){let e=new d_;return e.setAttribute(`position`,new wg(this.positions,3)),e.setAttribute(`normal`,new wg(this.normals,3)),e.setAttribute(`color`,new wg(this.colors,3)),e.setAttribute(`aSway`,new wg(this.sways,3)),e.setAttribute(`aGlow`,new wg(this.glows,3)),this.patterns&&e.setAttribute(`aPattern`,new wg(this.patterns,2)),this.swims&&e.setAttribute(`aSwim`,new wg(this.swims,3)),e.setIndex(this.indices),e.computeBoundingSphere(),e.computeBoundingBox(),e}},E5=12.6,e7=-12.5,t7=.15,n7={x:-.7,z:-.7},r7={x:-5.15,z:2.1};function i7(e,t){return hx(-9.2,1.8,t-(-7-.034*(e-1.2)*(e-1.2)-.55*Math.sin(e*.34+.4)))}function a7(e,t){let n=e-n7.x,r=t-n7.z,i=Math.atan2(r,n),a=1+.1*Math.sin(i*3-.5)+.06*Math.sin(i*5+1.2)+.04*Math.sin(i*2+2.2),o=7.6*a,s=8.5*a,c=r<0?1+r*.028:1+r*.01;return 1-hx(.08,1.06,Math.sqrt((n/(o*c))**2+(r/s)**2))}function o7(e,t,n,r,i,a){let o=e-n,s=t-r,c=Math.sqrt(o*o+s*s)/a;return c>1.2?0:i*(1-hx(.08,1.1,c))*(.82+.36*vx(e*.7+4.1,t*.7-2.2,2))}function s7(e,t){let n=i7(e,t),r=.15*vx(e*.13+3.1,t*.13-1.7,3),i=.032*Math.sin(e*2.05+t*.52)+.018*Math.sin(e*.74-t*1.65+1.1),a=t7+r+i*(.55+.45*_x(e*.2,t*.2)),o=a7(e,t);if(o>1e-4){let n=vx(e*.48+8.2,t*.48+1.4,4),r=1-Math.abs(_x(e*.62-3,t*.62+7.9)*2-1),i=o**.78;a+=i*4.65+o*(n-.5)*1.25+o*r*i*.42}return a+=o7(e,t,-6.3,-3.6,2.35,2.7),a+=o7(e,t,4.8,-3,1.65,2.35),a+=o7(e,t,5.6,3.4,.85,1.65),a+=o7(e,t,-2.7,4.3,.62,1.3),mx(e7+.65*(vx(e*.24-5,t*.24+9,3)-.5)-hx(-14,-32,t)*2.2,a,n)}function c7(e,t,n=.14){let r=s7(e,t),i=s7(e+n,t)-s7(e-n,t),a=s7(e,t+n)-s7(e,t-n),o=-i/(2*n),s=-a/(2*n),c=1/Math.sqrt(o*o+1+s*s);return{height:r,nx:o*c,ny:c,nz:s*c,slope:1-c,bommie:a7(e,t),shelf:i7(e,t)}}var l7={minX:-16,maxX:15,minZ:-10.5,maxZ:12.5,minY:1,maxY:10.8},Q=e=>new Y(e),u7=new Y;function d7(e){return(t,n,r,i,a=0)=>e.addVertex(t,n,r,0,0,null,0,0,0,i,a,0)}function f7(e,t,n,r,i){let a=d7(e),o=[];for(let e=0;e<t.length;e+=1){let s=t[e],c=s.cy??0,l=t[Math.max(0,e-1)],u=t[Math.min(t.length-1,e+1)],d=(u.rx-l.rx)/Math.max(1e-4,Math.abs(u.z-l.z)),f=[];for(let t=0;t<n;t+=1){let o=t/n*Math.PI*2,l=Math.cos(o),u=Math.sin(o),p=l*s.rx,m=c+u*s.ry,h=l/Math.max(.02,s.rx),g=u/Math.max(.02,s.ry),_=-d*.22,v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v;let y=i(s.z);f.push(a({x:p,y:m,z:s.z},{x:h,y:g,z:_},r(u,l,e,s.z),y,0))}o.push(f)}for(let t=0;t<o.length-1;t+=1){let r=o[t],i=o[t+1];for(let t=0;t<n;t+=1){let a=(t+1)%n;e.addQuad(r[t],i[t],i[a],r[a])}}let s=t[0],c=t[t.length-1],l=o[0],u=r(0,1,0,s.z),d=a({x:0,y:s.cy??0,z:s.z+Math.max(.012,s.rx*.35)},{x:0,y:0,z:1},u,i(s.z),0);for(let t=0;t<n;t+=1){let r=(t+1)%n;e.addTri(d,l[t],l[r])}let f=o[o.length-1],p=r(0,0,t.length-1,c.z),m=a({x:0,y:c.cy??0,z:c.z-.004},{x:0,y:0,z:-1},p,i(c.z),0);for(let t=0;t<n;t+=1){let r=(t+1)%n;e.addTri(m,f[r],f[t])}}function p7(e,t,n,r,i,a=0){let o=d7(e),s=[];for(let e of t)s.push(o(e,n,r,i,a));for(let t=1;t<s.length-1;t+=1)e.addTri(s[0],s[t],s[t+1])}function m7(e,t,n,r,i,a,o,s){let c=d7(e),l={x:i,y:0,z:.1},u=c({x:t+i*.003,y:n,z:r},l,Q(`#070b12`),s,0),d=[];for(let e=0;e<8;e+=1){let u=e/8*Math.PI*2;d.push(c({x:t+i*.002,y:n+Math.sin(u)*a,z:r+Math.cos(u)*a},l,o,s,0))}for(let t=0;t<8;t+=1){let n=d[t],r=d[(t+1)%8];i>0?e.addTri(u,n,r):e.addTri(u,r,n)}let f=c({x:t+i*.004,y:n,z:r},l,Q(`#020408`),s,0),p=a*.58,m=[];for(let e=0;e<6;e+=1){let a=e/6*Math.PI*2;m.push(c({x:t+i*.004,y:n+Math.sin(a)*p,z:r+Math.cos(a)*p},l,Q(`#03060c`),s,0))}for(let t=0;t<6;t+=1){let n=m[t],r=m[(t+1)%6];i>0?e.addTri(f,n,r):e.addTri(f,r,n)}let h=c({x:t+i*.005,y:n+a*.28,z:r+a*.34},l,Q(`#f5fbff`),s,0),g=a*.2,_=[];for(let e=0;e<5;e+=1){let o=e/5*Math.PI*2;_.push(c({x:t+i*.005,y:n+a*.28+Math.sin(o)*g,z:r+a*.34+Math.cos(o)*g},l,Q(`#f5fbff`),s,0))}for(let t=0;t<5;t+=1){let n=_[t],r=_[(t+1)%5];i>0?e.addTri(h,n,r):e.addTri(h,r,n)}}function h7(e){return px((.12-e)/.6)**1.5}var g7=new J(0,0,1),_7=new J,v7=new J,y7=new sp,b7=new sp,x7=new J(0,0,1),S7=new ah;function C7(e,t,n,r){let i=function(){let e=new T5({swim:!0});f7(e,[{z:.47,rx:.012,ry:.02},{z:.38,rx:.06,ry:.1,cy:.005},{z:.2,rx:.092,ry:.15,cy:.015},{z:-.02,rx:.098,ry:.165,cy:.01},{z:-.22,rx:.07,ry:.12,cy:.005},{z:-.36,rx:.034,ry:.06},{z:-.42,rx:.02,ry:.035}],9,(e,t,n,r)=>{let i=e>0?mx(1,.55,e):mx(1,1.3,-e);return u7.setRGB(i,i,i)},e=>h7(e)),p7(e,[{x:0,y:0,z:-.39},{x:0,y:.25,z:-.68},{x:0,y:.06,z:-.55},{x:0,y:-.23,z:-.68},{x:0,y:-.01,z:-.39}],{x:0,y:.15,z:1},Q(`#ffffff`).multiplyScalar(.92),1,0),p7(e,[{x:0,y:.15,z:.2},{x:0,y:.3,z:.04},{x:0,y:.26,z:-.14},{x:0,y:.12,z:-.26}],{x:0,y:.4,z:1},Q(`#d8d8d8`),.15,0),p7(e,[{x:0,y:-.14,z:-.02},{x:0,y:-.27,z:-.14},{x:0,y:-.19,z:-.26},{x:0,y:-.08,z:-.22}],{x:0,y:-.4,z:1},Q(`#d0d0d0`),.35,0),p7(e,[{x:.07,y:0,z:.12},{x:.21,y:.05,z:-.02},{x:.17,y:-.05,z:-.08}],{x:.4,y:-.2,z:1},Q(`#e6e6e6`),.05,1),p7(e,[{x:-.07,y:0,z:.12},{x:-.21,y:.05,z:-.02},{x:-.17,y:-.05,z:-.08}],{x:-.4,y:-.2,z:1},Q(`#e6e6e6`),.05,1);for(let t of[1,-1])m7(e,t*.07,.035,.33,t,.034,Q(`#f4c24f`),h7(.33));return e.build()}(),a=new Float32Array(t);for(let e=0;e<t;e+=1)a[e]=r()*Math.PI*2;i.setAttribute(`aPhase`,new _1(a,1));let o=x5(e,{mode:`fish`,swimAmp:.13,swimFreq:8.6,instanced:!0,fogDensity:.0185,glowBoost:.35}),s=new T1(i,o,t);s.name=`school-${n.id}`,s.frustumCulled=!1,s.instanceMatrix.setUsage(lf);let c=new Float32Array(t*3),l=new Float32Array(t*3),u=new Float32Array(t*3),d=new Float32Array(t),f=new Float32Array(t),p=n.colors.map(e=>Q(e)),m=new J(n7.x,n.targetHeight,n7.z);for(let e=0;e<t;e+=1){let t=p[Math.floor(r()*p.length)]??p[0]??Q(`#ff9d4d`);s.setColorAt(e,t);let i=r()*Math.PI*2,a=Math.sqrt(r())*1.7;c[e*3]=m.x+Math.cos(i)*a,c[e*3+1]=m.y+Z(r,-.9,.9),c[e*3+2]=m.z+Math.sin(i)*a+1.2,l[e*3]=Z(r,-.5,.5),l[e*3+1]=Z(r,-.1,.1),l[e*3+2]=Z(r,-.5,.5);let o=r()*Math.PI*2,h=Z(r,.3,2);u[e*3]=Math.cos(o)*h,u[e*3+1]=Z(r,-.75,.75),u[e*3+2]=Math.sin(o)*h,d[e]=r()*Math.PI*2,f[e]=Z(r,n.scaleMin,n.scaleMax)}s.instanceColor&&(s.instanceColor.needsUpdate=!0);let h=new J,g=new J,_=new J,v=new J;return{mesh:s,geometry:i,material:o,count:t,update(e,r){let i=r.elapsed,a=r.night,o=r.current,p=1-.32*a,m=i*n.targetSpeed+(n.id===`chromis`?2.2:.2),y=(n.id===`chromis`?1:.82)*(1-.22*a);h.set(n7.x+Math.cos(m)*n.targetRadiusX*y,n.targetHeight-a*1.15+Math.sin(i*.27+1.2)*.45,n7.z+Math.sin(m)*n.targetRadiusZ*y+.9);let b=r.wakePosition,x=r.wakeStrength,S=n.maxSpeed*(1-.32*a)*(.9+o*.22),C=n.preferredSpeed*(1-.28*a)*(.86+o*.3);for(let r=0;r<t;r+=1){let m=r*3,y=c[m],w=c[m+1],T=c[m+2],E=d[r],D=i*.24+E,O=Math.cos(D),k=Math.sin(D),A=u[m],j=u[m+1],ee=u[m+2];g.set(h.x+(A*O-ee*k)*p,h.y+j*p+Math.sin(i*.8+E*2.1)*.18,h.z+(A*k+ee*O)*p),_.set((g.x-y)*.95,(g.y-w)*.85,(g.z-T)*.95),v.set(0,0,0);let M=0,te=0,N=0,ne=0;for(let e=0;e<t;e+=1){if(e===r)continue;let t=e*3,i=y-c[t],a=w-c[t+1],o=T-c[t+2],s=i*i+a*a+o*o;if(s<2.25&&s>1e-5&&(M+=l[t],te+=l[t+1],N+=l[t+2],ne+=1,s<n.separationRadius*n.separationRadius)){let e=1/Math.max(.08,Math.sqrt(s)),t=(n.separationRadius-Math.sqrt(s))*5.5*e;v.x+=i*t,v.y+=a*t*.7,v.z+=o*t}}_.add(v),ne>0&&(_.x+=(M/ne-l[m])*.55,_.y+=(te/ne-l[m+1])*.4,_.z+=(N/ne-l[m+2])*.55);let P=(o-.42)*.55;if(_.x+=Math.cos(i*.17+E*.2)*P+Math.sin(i*1.3+E)*(.16+o*.24),_.z+=Math.sin(i*.13+E*.2)*P*.8,_.y+=Math.cos(i*1.1+E*1.7)*(.1+o*.08),x>.01){let e=y-b.x,t=w-b.y,n=T-b.z,r=Math.hypot(e,t,n);if(r<4.3){let i=(1-r/4.3)**1.6,a=1/Math.max(.35,r),o=i*x*17;_.x+=e*a*o,_.y+=(t*a*.7+.6)*o,_.z+=n*a*o}}y<l7.minX&&(_.x+=(l7.minX-y)*2.2),y>l7.maxX&&(_.x+=(l7.maxX-y)*2.2),T<l7.minZ&&(_.z+=(l7.minZ-T)*2.2),T>l7.maxZ&&(_.z+=(l7.maxZ-T)*2.2);let re=s7(y,T)+.65;w<re&&(_.y+=(re-w)*9),w>l7.maxY&&(_.y+=(l7.maxY-w)*3),h.distanceToSquared(_7.set(y,w,T))>42&&(_.x+=(h.x-y)*.9,_.z+=(h.z-T)*.9);let ie=l[m]+_.x*e,ae=l[m+1]+_.y*e,F=l[m+2]+_.z*e,I=Math.exp(-1.15*e);ie*=I,ae*=I,F*=I;let oe=Math.hypot(ie,ae,F);if(oe>S){let e=S/oe;ie*=e,ae*=e,F*=e,oe=S}else if(oe<C&&oe>1e-4){let e=C/oe;ie*=e,ae*=e,F*=e,oe=C}else oe<=1e-4&&(ie=C,F=.2,oe=C);let L=y+ie*e,se=w+ae*e,ce=T+F*e,le=s7(L,ce)+.42;se<le&&(se=le,ae=Math.max(0,ae)+.25),se>l7.maxY+.5&&(se=l7.maxY+.5),L=fx(L,l7.minX-2,l7.maxX+2),ce=fx(ce,l7.minZ-2,l7.maxZ+2),c[m]=L,c[m+1]=se,c[m+2]=ce,l[m]=ie,l[m+1]=ae,l[m+2]=F,v7.set(ie,ae+.04,F).normalize(),y7.setFromUnitVectors(g7,v7);let ue=fx(v.x*.2+Math.sin(i*2.2+E)*.16,-.42,.42)*(1-.4*a);b7.setFromAxisAngle(x7,ue),y7.multiply(b7),S7.position.set(L,se,ce),S7.quaternion.copy(y7),S7.scale.setScalar(f[r]),S7.updateMatrix(),s.setMatrixAt(r,S7.matrix)}s.instanceMatrix.needsUpdate=!0},dispose(){i.dispose(),o.dispose(),s.dispose()}}}function w7(e,t,n,r,i,a,o){let s=r*.22,c={x:0,y:.2,z:1},l=d7(e),u=[{x:0,y:s,z:t,c:o??a},{x:0,y:r,z:n,c:a},{x:0,y:.01,z:t-(t-n)*(1-i),c:a},{x:0,y:-r,z:n,c:a},{x:0,y:-s,z:t,c:o??a}].map(e=>l(e,c,e.c,1,0));for(let t=1;t<u.length-1;t+=1)e.addTri(u[0],u[t],u[t+1])}function T7(e,t,n,r,i,a=0){p7(e,t,n,r,i,a)}function E7(e){let t=new T5({swim:!0}),n=Q(`#123eaf`),r=Q(`#1f67df`),i=Q(`#3a8cf2`),a=Q(`#0a1230`),o=Q(`#ffd23c`),s=Q(`#f0a51f`);f7(t,[{z:.29,rx:.02,ry:.03,cy:0},{z:.22,rx:.048,ry:.085,cy:.005},{z:.11,rx:.062,ry:.145,cy:.012},{z:-.02,rx:.066,ry:.172,cy:.012},{z:-.13,rx:.051,ry:.135,cy:.005},{z:-.21,rx:.028,ry:.065,cy:0},{z:-.26,rx:.017,ry:.035,cy:0}],12,(e,t,o,s)=>e>.25&&s>-.15&&s<.12&&e<.88||e>.52&&s>.12&&s<.22?u7.copy(a):e>=0?u7.copy(r).lerp(n,e):u7.copy(r).lerp(i,-e),e=>h7(e)),w7(t,-.24,-.45,.16,.25,o,s),T7(t,[{x:0,y:.145,z:.11},{x:0,y:.215,z:-.08},{x:0,y:.1,z:-.2}],{x:0,y:.3,z:1},a,.3),T7(t,[{x:0,y:-.13,z:.08},{x:0,y:-.2,z:-.1},{x:0,y:-.075,z:-.2}],{x:0,y:-.3,z:1},n,.35);for(let e of[1,-1])T7(t,[{x:e*.055,y:0,z:.09},{x:e*.15,y:.03,z:0},{x:e*.11,y:-.05,z:-.06}],{x:e*.4,y:-.1,z:1},o,.08,1),m7(t,e*.045,.055,.19,e,.028,Q(`#f6b93b`),h7(.19));return{geometry:t.build(),material:void 0}}function e9(e){let t=new T5({swim:!0}),n=Q(`#ffc53a`),r=Q(`#f39a1f`),i=Q(`#fff2cf`),a=Q(`#151318`),o=Q(`#fff9ea`);f7(t,[{z:.31,rx:.012,ry:.014,cy:-.01},{z:.25,rx:.032,ry:.036,cy:-.005},{z:.18,rx:.058,ry:.085,cy:0},{z:.08,rx:.082,ry:.155,cy:.01},{z:-.04,rx:.088,ry:.195,cy:.015},{z:-.15,rx:.064,ry:.135,cy:.005},{z:-.23,rx:.028,ry:.05,cy:0},{z:-.27,rx:.016,ry:.03}],12,(e,t,s,c)=>c>.185?u7.copy(r).lerp(n,.5+e*.3):c>.125&&c<=.185?u7.copy(a):c>.085&&c<=.125?u7.copy(o):c<-.17&&e>.45?u7.copy(a):e>.15?u7.copy(n).lerp(r,e*.62):u7.copy(n).lerp(i,-e*.82),e=>h7(e)),w7(t,-.26,-.4,.13,.12,Q(`#ffcf45`),Q(`#1a171b`)),T7(t,[{x:0,y:.15,z:.09},{x:0,y:.255,z:-.06},{x:0,y:.14,z:-.22}],{x:0,y:.3,z:1},Q(`#ffcf45`),.3),T7(t,[{x:0,y:-.15,z:.02},{x:0,y:-.24,z:-.09},{x:0,y:-.11,z:-.22}],{x:0,y:-.3,z:1},Q(`#ffbf3a`),.4);for(let e of[1,-1])T7(t,[{x:e*.078,y:0,z:.07},{x:e*.17,y:.04,z:-.02},{x:e*.13,y:-.05,z:-.09}],{x:e*.4,y:-.1,z:1},Q(`#ffd15a`),.05,1),m7(t,e*.052,.03,.19,e,.03,Q(`#f4c04e`),h7(.19));return{geometry:t.build(),material:void 0}}function t9(e){let t=new T5({swim:!0}),n=Q(`#1fa98e`),r=Q(`#106b7a`),i=Q(`#a4efd8`),a=Q(`#f37c95`),o=Q(`#c94f86`),s=Q(`#e9e2c8`);f7(t,[{z:.44,rx:.028,ry:.04,cy:0},{z:.36,rx:.085,ry:.12,cy:.01},{z:.22,rx:.13,ry:.185,cy:.02},{z:.04,rx:.145,ry:.21,cy:.02},{z:-.15,rx:.115,ry:.17,cy:.01},{z:-.3,rx:.06,ry:.095,cy:0},{z:-.38,rx:.03,ry:.055}],13,(e,t,c,l)=>{if(l>.38)return u7.copy(s);let u=Math.sin(l*26+e*4),d;d=e>.35?u7.copy(n).lerp(r,e*.65):u7.copy(n).lerp(i,-e*.85);let f=hx(.62,.9,u)*+(l<.28);return d.lerp(l<-.1?a:o,f*.62)},e=>h7(e)),w7(t,-.36,-.64,.24,.28,Q(`#2aa892`),Q(`#f37c95`)),T7(t,[{x:0,y:.18,z:.24},{x:0,y:.31,z:.02},{x:0,y:.22,z:-.28}],{x:0,y:.25,z:1},Q(`#31b99b`),.25),T7(t,[{x:0,y:-.16,z:.12},{x:0,y:-.28,z:-.06},{x:0,y:-.16,z:-.3}],{x:0,y:-.25,z:1},Q(`#2a9f8f`),.3);for(let e of[1,-1])T7(t,[{x:e*.13,y:0,z:.16},{x:e*.27,y:.07,z:.02},{x:e*.22,y:-.06,z:-.1}],{x:e*.4,y:-.1,z:1},a,.08,1),m7(t,e*.105,.065,.31,e,.036,Q(`#f0b04a`),h7(.31)),T7(t,[{x:e*.02,y:.01,z:.47},{x:e*.046,y:-.04,z:.37},{x:e*.01,y:-.075,z:.39}],{x:e*.35,y:.15,z:1},s,0);return{geometry:t.build(),material:void 0}}function n9(e){let t=new T5({swim:!0}),n=Q(`#ff6a12`),r=Q(`#d94a08`),i=Q(`#ff9a3c`),a=Q(`#fff8ea`),o=Q(`#0d0c0d`);f7(t,[{z:.28,rx:.025,ry:.04},{z:.22,rx:.078,ry:.115,cy:.006},{z:.13,rx:.115,ry:.163,cy:.012},{z:0,rx:.128,ry:.18,cy:.01},{z:-.12,rx:.1,ry:.14,cy:0},{z:-.21,rx:.05,ry:.075,cy:0},{z:-.26,rx:.028,ry:.052}],12,(e,t,s,c)=>{let l=(e,t)=>1-hx(t-.018,t,Math.abs(c-e)),u=(e,t)=>1-hx(t+.018,t+.038,Math.abs(c-e))-l(e,t+.012),d=Math.max(l(.19,.026),l(.015,.036),l(-.2,.03)),f=Math.max(u(.19,.028),u(.015,.038),u(-.2,.032)),p=e>0?u7.copy(n).lerp(r,e*.58):u7.copy(n).lerp(i,-e*.75);return f>.42&&(p=p.lerp(o,.95)),d>.5&&(p=p.lerp(a,.96)),p},e=>h7(e)),w7(t,-.25,-.39,.115,.13,Q(`#ff7a1e`),Q(`#fff5e4`)),T7(t,[{x:0,y:.145,z:.14},{x:0,y:.23,z:0},{x:0,y:.16,z:-.16}],{x:0,y:.3,z:1},Q(`#ff7a1e`),.25),T7(t,[{x:0,y:.225,z:.008},{x:0,y:.245,z:-.02},{x:0,y:.165,z:-.155}],{x:0,y:.3,z:1},o,.25),T7(t,[{x:0,y:-.15,z:0},{x:0,y:-.235,z:-.07},{x:0,y:-.1,z:-.2}],{x:0,y:-.3,z:1},Q(`#ff7a1e`),.3);for(let e of[1,-1])T7(t,[{x:e*.11,y:0,z:.08},{x:e*.23,y:.05,z:.01},{x:e*.19,y:-.06,z:-.07}],{x:e*.4,y:-.1,z:1},Q(`#ff8b2d`),.05,1),m7(t,e*.075,.055,.2,e,.03,Q(`#f2b24a`),h7(.2));return{geometry:t.build(),material:void 0}}function r9(e,t,n,r,i){let a=t*e.speed*e.direction+e.phase,o=1-.2*n,s=e.rx*o,c=e.rz*o,l=Math.sin(a*2.3+e.phase)*(.15+r*.4);i.set(e.cx+Math.cos(a)*s+l,e.height-n*1.25+Math.sin(a*2+e.phase)*e.bob+Math.cos(a*3.1+e.phase)*.14,e.cz+Math.sin(a)*c*e.tilt+Math.sin(a*2)*.3+1.1)}var i9=e=>new Y(e),a9=new J(0,0,1),o9=new J(0,0,1),s9=new Y;function c9(e,t,n){let r=Math.hypot(e,t,n)||1;return{x:e/r,y:t/r,z:n/r}}function l9(e,t,n){let r=new T5({swim:!0}),i=i9(e),a=i9(t),o=i9(n),s=(e,t,n,i,a,o,s,c,l)=>r.addVertex({x:e,y:t,z:n},{x:i,y:a,z:o},s,0,0,null,0,0,0,c,l,0),c=s(0,.16,0,0,1,0,o.clone().lerp(i,.55),0,0),l=[];for(let e=1;e<=6;e+=1){let t=e/6,n=t*1.66,r=1+.045*Math.sin(t*5)*t,c=.46*Math.sin(n)*r+.012,u=.15-.49*(1-Math.cos(n)),d=[];for(let e=0;e<16;e+=1){let r=e/16*Math.PI*2,l=1+.055*Math.sin(r*8+t*2.2)*t,f=Math.cos(r)*c*l,p=Math.sin(r)*c*l,m=Math.cos(n)*.75+.28,h=c9(Math.cos(r)*Math.sin(n),m,Math.sin(r)*Math.sin(n)),g=.5+.5*Math.sin(r*8+.6),_=s9.copy(i).lerp(o,(1-t)*.52+g*.16).lerp(a,t**1.7*.82);t>.86&&_.lerp(i9(`#ffffff`),.24+.3*g),d.push(s(f,u,p,h.x,h.y,h.z,_,t**1.2,0))}l.push(d)}let u=l[0];for(let e=0;e<16;e+=1){let t=(e+1)%16;r.addTri(c,u[t],u[e])}for(let e=0;e<l.length-1;e+=1){let t=l[e],n=l[e+1];for(let e=0;e<16;e+=1){let i=(e+1)%16;r.addQuad(t[e],t[i],n[i],n[e])}}let d=s(0,.1,0,0,1,0,o.clone().lerp(i9(`#ffffff`),.3),0,0),f=[];for(let e=1;e<=4;e+=1){let t=e/4,n=t*1.46,r=.33*Math.sin(n)+.01,i=.1-.32*(1-Math.cos(n)),c=[];for(let e=0;e<12;e+=1){let n=e/12*Math.PI*2,l=s9.copy(o).lerp(a,t*.7);c.push(s(Math.cos(n)*r,i,Math.sin(n)*r,Math.cos(n)*.4,.6,Math.sin(n)*.4,l,t*.8,0))}f.push(c)}let p=f[0];for(let e=0;e<12;e+=1){let t=(e+1)%12;r.addTri(d,p[e],p[t])}for(let e=0;e<f.length-1;e+=1){let t=f[e],n=f[e+1];for(let e=0;e<12;e+=1){let i=(e+1)%12;r.addQuad(t[e],n[e],n[i],t[i])}}for(let e=0;e<14;e+=1){let t=e/14*Math.PI*2+.12*Math.sin(e*2.1),n=.44+.02*Math.sin(t*8),i=.9+.45*(.5+.5*Math.sin(e*2.7+.4)),o=-1,c=-1;for(let l=0;l<=5;l+=1){let u=l/5,d=n+.11*u**1.3+.05*Math.sin(u*5+e*1.7)*u,f=Math.cos(t+.12*u)*d,p=Math.sin(t+.12*u)*d,m=-.335-u*i,h=(.013*(1-u)+.003)*(1+.4*Math.sin(e)),g=-Math.sin(t),_=Math.cos(t),v=s9.copy(a).lerp(i9(`#e8fbff`),.35+.35*u).multiplyScalar(.95),y=s(f-g*h,m,p-_*h,g,.4,_,v,u,1),b=s(f+g*h,m,p+_*h,g,.4,_,v,u,1);o>=0&&c>=0&&r.addQuad(o,c,b,y),o=y,c=b}}for(let e=0;e<4;e+=1){let t=e/4*Math.PI*2+.6,n=.82+.22*Math.sin(e*1.9+.5),i=-1,c=-1;for(let l=0;l<=7;l+=1){let u=l/7,d=.045+.2*u**1.2+.06*Math.sin(u*7+e*1.4)*u,f=t+.22*Math.sin(u*3+e),p=Math.cos(f)*d,m=Math.sin(f)*d,h=-.05-u*n,g=.095*(1-u*.62)*(.72+.28*Math.sin(u*11+e*2)),_=-Math.sin(f),v=Math.cos(f),y=s9.copy(o).lerp(a,.45+.4*u).lerp(i9(`#ffffff`),.18),b=s(p-_*g,h,m-v*g,Math.cos(f),.55,Math.sin(f),y,u,1),x=s(p+_*g,h,m+v*g,Math.cos(f),.55,Math.sin(f),y,u,1);i>=0&&c>=0&&r.addQuad(i,c,x,b),i=b,c=x}}return r.build()}var u9=e=>new Y(e);function d9(e,t,n,r=`#63f2ff`){return{base:u9(e),mid:u9(t),tip:u9(n),glow:u9(r)}}var f9=new J(0,1,0),p9=new Y,m9=new Y;function h9(e=0,t=0,n=0){return new J(e,t,n)}function g9(e){let t=e.length();return t<1e-6?new J(0,1,0):e.multiplyScalar(1/t)}function _9(e,t,n,r){let i=Math.abs(e.y)>.92?new J(1,0,0):f9,a=new J().crossVectors(e,i).normalize(),o=new J().crossVectors(a,e).normalize();return r.copy(e).multiplyScalar(Math.cos(t)),r.addScaledVector(a,Math.cos(n)*Math.sin(t)),r.addScaledVector(o,Math.sin(n)*Math.sin(t)),g9(r)}function v9(e,t,n){let r=t.length;if(r<2)return;let i=Math.max(3,Math.round(n.radial)),a=n.phase??0,o=[];for(let e=0;e<r;e+=1){let n=t[Math.max(0,e-1)],i=t[Math.min(r-1,e+1)];o.push(new J().subVectors(i,n).normalize())}let s=o[0],c=new J().crossVectors(s,Math.abs(s.y)>.9?new J(1,0,0):f9).normalize(),l=new J,u=[],d=new Y,f=new Y,p=n.capColor??new Y(1,1,1);for(let s=0;s<r;s+=1){let p=t[s],m=o[s];c.sub(m.clone().multiplyScalar(c.dot(m))),c.lengthSq()<1e-6&&(c=new J().crossVectors(m,Math.abs(m.y)>.9?new J(1,0,0):f9)),c.normalize(),l.crossVectors(m,c).normalize();let h=s/(r-1),g=Math.max(.001,n.radiusAt(h));n.colorAt(h,d);let _=n.swayAt?n.swayAt(h,p):0,v=null,y=0;n.glowAt&&(n.glowAt(h,f),v=f,y=1);let b=[];for(let t=0;t<i;t+=1){let n=t/i*Math.PI*2,r=Math.cos(n),o=Math.sin(n),s=c.x*r+l.x*o,u=c.y*r+l.y*o,f=c.z*r+l.z*o,m=p.x+s*g,h=p.y+u*g,x=p.z+f*g;b.push(e.addVertex({x:m,y:h,z:x},{x:s,y:u,z:f},d,_,a,v,y))}u.push(b)}for(let t=0;t<r-1;t+=1){let n=u[t],r=u[t+1];for(let t=0;t<i;t+=1){let a=(t+1)%i;e.addQuad(n[t],n[a],r[a],r[t])}}if(n.capEnd){let s=t[r-1],c=o[r-1],l=u[r-1],d=Math.max(.001,n.radiusAt(1)),m=new J().copy(s).addScaledVector(c,d*.9),h=p9.copy(p);n.colorAt(1,h);let g=n.swayAt?n.swayAt(1,m):0,_=null;n.glowAt&&(n.glowAt(1,f),_=f);let v=e.addVertex(m,{x:c.x,y:c.y,z:c.z},h,g,a,_,1);for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addTri(l[t],l[n],v)}}if(n.capStart){let r=t[0],s=o[0],c=u[0],l=new J().copy(r);n.colorAt(0,p9);let d=e.addVertex(l,{x:-s.x,y:-s.y,z:-s.z},p9,0,a,null,0);for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addTri(d,c[n],c[t])}}}function y9(e,t,n,r){let i=r.detail>=.9?28:r.detail>=.72?22:16,a=r.radius,o=r.stemHeight,s=n()*Math.PI*2,c=n()*Math.PI*2,l=t.y+o,u=r.palette.base.clone().multiplyScalar(.72),d=r.palette.base.clone().lerp(r.palette.mid,.5);v9(e,[new J(t.x,t.y-.08,t.z),new J(t.x+(n()-.5)*.1,t.y+o*.5,t.z+(n()-.5)*.1),new J(t.x,l-.04,t.z)],{radial:r.detail>=.72?7:5,radiusAt:e=>mx(a*.24,a*.15,e)*(1+.28*(1-e)),colorAt:(e,t)=>t.copy(u).lerp(d,e),swayAt:e=>e*.024,phase:s,capEnd:!0,capColor:d});let f=e=>1+.11*Math.sin(e*3+s)+.065*Math.sin(e*5+s*1.7)+.03*Math.sin(e*9+c),p=(e,t)=>{let n=.05*Math.sin(e*3+s+.5)+.025*Math.sin(e*6+c);return l+.065*(1-t*t)+n*t-.105*t*t},m=[.3,.56,.8,1],h=[],g=[],_=Math.max(.055,a*.075),v=.022,y=r.palette.mid.clone().lerp(r.palette.tip,.28),b=e.addVertex({x:t.x,y:l+.075,z:t.z},{x:0,y:1,z:0},y,v,s);for(let n=0;n<m.length;n+=1){let o=m[n],l=[];for(let n=0;n<i;n+=1){let u=n/i*Math.PI*2+c,d=a*o*f(u),m=t.x+Math.cos(u)*d,h=t.z+Math.sin(u)*d,g=p(u,o),_=p9.copy(r.palette.base).lerp(r.palette.mid,px(o*1.1));o>.7&&_.lerp(r.palette.tip,(o-.7)/.3*.82);let y=Math.sin(u*11+o*17+s)*.5+.5;_.multiplyScalar(.82+.32*y);let b=Math.cos(u)*(.12+.3*o*o),x=Math.sin(u)*(.12+.3*o*o),S=v+o*o*.018;l.push(e.addVertex({x:m,y:g,z:h},g9(h9(b,1,x)),_,S,s+u*.25))}h.push(l)}let x=h[0];for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addTri(b,x[n],x[t])}for(let t=0;t<h.length-1;t+=1){let n=h[t],r=h[t+1];for(let t=0;t<i;t+=1){let a=(t+1)%i;e.addQuad(n[t],n[a],r[a],r[t])}}let S=[.98,.72,.4],C=r.palette.base.clone().multiplyScalar(.46),w=e.addVertex({x:t.x,y:l-_,z:t.z},{x:0,y:-1,z:0},C,v,s);for(let n=0;n<S.length;n+=1){let r=S[n],o=[];for(let n=0;n<i;n+=1){let l=n/i*Math.PI*2+c,u=a*r*.96*f(l),d=t.x+Math.cos(l)*u,m=t.z+Math.sin(l)*u,h=p(l,r)-_*(.35+.65*r);o.push(e.addVertex({x:d,y:h,z:m},g9(h9(Math.cos(l)*.25,-1,Math.sin(l)*.25)),C,v+r*r*.012,s+l*.2))}g.push(o)}let T=g[0];for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addTri(w,T[t],T[n])}for(let t=0;t<g.length-1;t+=1){let n=g[t],r=g[t+1];for(let t=0;t<i;t+=1){let a=(t+1)%i;e.addQuad(n[t],n[a],r[a],r[t])}}let E=h[h.length-1],D=g[0];for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addQuad(E[t],E[n],D[n],D[t])}let O=Math.round((r.detail>=.9?20:r.detail>=.72?14:9)*(a/1.35));for(let i=0;i<O;i+=1){let o=n()*Math.PI*2,c=a*Math.sqrt(n())*.74,l=t.x+Math.cos(o)*c,u=t.z+Math.sin(o)*c,d=p(o,c/(a*f(o))),m=Z(n,.08,.24)*(a/1.4),h=[h9(l,d-.02,u),h9(l+Math.cos(o)*.035,d+m*.55,u+Math.sin(o)*.035),h9(l+Math.cos(o)*.05,d+m,u+Math.sin(o)*.05)],g=r.palette.mid.clone().lerp(r.palette.tip,.7);v9(e,h,{radial:5,radiusAt:e=>mx(.052,.022,e)*(a/1.35),colorAt:(e,t)=>t.copy(g).lerp(r.palette.tip,e),glowAt:(e,t)=>t.copy(r.palette.glow).multiplyScalar(e*(r.glowStrength??.7)),swayAt:e=>.047+e*.02,phase:s+i,capEnd:!0})}}function b9(e,t,n,r){let i=r.detail>=.9?34:r.detail>=.72?26:18,a=r.detail>=.9?11:r.detail>=.72?8:6,o=n()*Math.PI*2,s=r.radius,c=r.height,l=n()*Math.PI*2,u=t.y+c,d=r.palette.glow.clone(),f=.06+n()*.05,p=e=>1+f*Math.sin(e*2+o)+.045*Math.sin(e*3-o*1.3),m=r.palette.mid.clone().lerp(r.palette.tip,.35),h=e.addVertex({x:t.x,y:u,z:t.z},{x:0,y:1,z:0},m,0,o,d,(r.glowStrength??.5)*.18,o*.1,3.1),g=[];for(let n=1;n<=a;n+=1){let u=n/a*(Math.PI/2),f=Math.sin(u),m=Math.cos(u),h=[];for(let n=0;n<i;n+=1){let a=n/i*Math.PI*2+l,g=p(a),_=s*m*g,v=t.x+Math.cos(a)*_,y=t.z+Math.sin(a)*_,b=t.y-.08*(1-f)+c*f**.86*(.96+.04*Math.sin(a*4+o)),x=Math.cos(a)*m,S=Math.sin(a)*m,C=Math.max(.05,s/c*f*.62),w=p9.copy(r.palette.base).lerp(r.palette.mid,px(f*.9));w.lerp(r.palette.tip,px((f-.7)/.3)*.4);let T=px(f*1.1)*(r.glowStrength??.5),E=Math.cos(a)*m*2.2*(s/1.1)+Math.sin(a)*.6,D=u*2.4*(s/1.1)+.35*Math.sin(a*2+o);h.push(e.addVertex({x:v,y:b,z:y},g9(h9(x,C,S)),w,0,o,d,T*.32,E,D))}g.push(h)}let _=g[0];for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addTri(h,_[n],_[t])}for(let t=0;t<g.length-1;t+=1){let n=g[t],r=g[t+1];for(let t=0;t<i;t+=1){let a=(t+1)%i;e.addQuad(n[t],n[a],r[a],r[t])}}}function x9(e,t,n,r){let i=r.detail>=.9?11:r.detail>=.72?8:6,a=3+Math.floor(n()*4),o=n()*Math.PI*2,s=[.95,.68,1.28,.52,1.06,.8];for(let c=0;c<a;c+=1){let l=c/a*Math.PI*2+n()*.8,u=Z(n,.08,.38)*r.scale,d=t.x+Math.cos(l)*u,f=t.z+Math.sin(l)*u,p=t.y-.05,m=(s[c%s.length]??.9)*Z(n,.82,1.12)*r.scale,h=Z(n,.14,.21)*r.scale,g=Z(n,.08,.3)*r.scale,_=Math.cos(l)*g,v=Math.sin(l)*g,y=n()*Math.PI*2,b=r.palette.base.clone(),x=r.palette.mid.clone(),S=r.palette.tip.clone(),C=r.palette.base.clone().multiplyScalar(.28),w=[{t:0,radius:.86,y:0},{t:.24,radius:1.08,y:.28},{t:.62,radius:.94,y:.62},{t:.86,radius:.88,y:.86},{t:1,radius:1.04,y:1}],T=e=>new J(d+_*e*e,p+m*e,f+v*e*e),E=[];if(e.patterns===null){for(let t=0;t<w.length;t+=1){let n=w[t],a=T(n.t),s=T(Math.min(1,n.t+.05)),c=g9(h9(s.x-a.x+_*.12,m*.95,s.z-a.z+v*.12)),u=Math.abs(c.y)>.92?h9(1,0,0):f9,d=g9(new J().crossVectors(c,u)),f=g9(new J().crossVectors(c,d)),p=[];for(let t=0;t<i;t+=1){let s=t/i*Math.PI*2+y,c=g9(h9(d.x*Math.cos(s)+f.x*Math.sin(s),d.y*Math.cos(s)+f.y*Math.sin(s),d.z*Math.cos(s)+f.z*Math.sin(s))),u=n.radius*h,g=a.x+c.x*u,_=a.y+c.y*u*.25+0,v=a.z+c.z*u,C=p9.copy(b).lerp(x,n.t*.85+.1*Math.sin(s*5+o));n.t>.7&&C.lerp(S,(n.t-.7)/.3*.7);let w=n.t*n.t*.05*(m/.9),T=n.t*(r.glowStrength??.45);p.push(e.addVertex({x:g,y:_,z:v},c,C,w,o+l*.3,S,T))}E.push(p)}for(let t=0;t<E.length-1;t+=1){let n=E[t],r=E[t+1];for(let t=0;t<i;t+=1){let a=(t+1)%i;e.addQuad(n[t],r[t],r[a],n[a])}}let t=T(1),n=E[E.length-1],a=[{dy:-.07,radiusMul:.84,color:S.clone().lerp(x,.35),glowMul:.9},{dy:-.32*m,radiusMul:.72,color:x.clone().lerp(C,.45),glowMul:.45},{dy:-.58*m,radiusMul:.68,color:C.clone(),glowMul:.12}],s=n;for(let n of a){let a=[];for(let s=0;s<i;s+=1){let c=s/i*Math.PI*2+y,l=h*1.04*n.radiusMul,u=g9(h9(Math.cos(c),.05,Math.sin(c))),d=t.x+Math.cos(c)*l,f=t.z+Math.sin(c)*l,p=t.y+n.dy;a.push(e.addVertex({x:d,y:p,z:f},{x:-u.x,y:-.1,z:-u.z},n.color,m/.9*.05,o,S,(r.glowStrength??.45)*n.glowMul))}for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addQuad(s[t],a[t],a[n],s[n])}s=a}let c=e.addVertex({x:t.x,y:t.y-.6*m,z:t.z},{x:0,y:1,z:0},C,.04,o,S,(r.glowStrength??.45)*.08);for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addTri(c,s[n],s[t])}}}}function S9(e,t,n,r){let i=r.radius,a=r.stem,o=r.phase??n()*Math.PI*2,s=n()*Math.PI*2,c=t.y+a,l=(n()-.5)*.16,u=(n()-.5)*.16,d=r.palette.base.clone().multiplyScalar(.62);v9(e,[h9(t.x,t.y-.05,t.z),h9(t.x+l*a,t.y+a*.55,t.z+u*a),h9(t.x+l*a*1.6,c,t.z+u*a*1.6)],{radial:6,radiusAt:e=>mx(i*.26,i*.17,e),colorAt:(e,t)=>t.copy(d).lerp(r.palette.base,e),swayAt:e=>e*.025,phase:o});let f=t.x+l*a*1.6,p=t.z+u*a*1.6,m=[.36,.68,.9,1],h=r.palette.mid.clone().lerp(r.palette.tip,.45),g=r.palette.tip.clone(),_=r.palette.tip.clone(),v=r.palette.base.clone().multiplyScalar(.55),y=(e,t)=>{let n=.5+.5*Math.cos(e*14*.5+o);return c+.09*(1-t*t)+.018*(n-.5)*t+Math.sin(e+s)*t*.025},b=e.addVertex({x:f,y:y(0,0),z:p},{x:0,y:1,z:0},h,.02,o),x=[];for(let t=0;t<m.length;t+=1){let n=m[t],a=[];for(let t=0;t<14;t+=1){let c=t/14*Math.PI*2+s,l=+(t%2==0),u=i*n*(1+.045*l),d=f+Math.cos(c)*u,m=p+Math.sin(c)*u,v=p9.copy(r.palette.base).lerp(h,px(n*1.25));v.lerp(g,l*.5*n),n>.8&&v.lerp(_,.6),a.push(e.addVertex({x:d,y:y(c,n),z:m},g9(h9(Math.cos(c)*.22*n,1,Math.sin(c)*.22*n)),v,.023+n*n*.02,o+c*.15,r.palette.glow,n*n*.35))}x.push(a)}let S=x[0];for(let t=0;t<14;t+=1){let n=(t+1)%14;e.addTri(b,S[n],S[t])}for(let t=0;t<x.length-1;t+=1){let n=x[t],r=x[t+1];for(let t=0;t<14;t+=1){let i=(t+1)%14;e.addQuad(n[t],n[i],r[i],r[t])}}let C=x[x.length-1],w=[];for(let t=0;t<14;t+=1){let n=t/14*Math.PI*2+s,r=i*.86;w.push(e.addVertex({x:f+Math.cos(n)*r,y:c-.075,z:p+Math.sin(n)*r},g9(h9(Math.cos(n)*.4,-1,Math.sin(n)*.4)),v,.022,o))}let T=e.addVertex({x:f,y:c-.1,z:p},{x:0,y:-1,z:0},v,.022,o);for(let t=0;t<14;t+=1){let n=(t+1)%14;e.addQuad(C[t],C[n],w[n],w[t]),e.addTri(T,w[t],w[n])}}function C9(e,t,n,r){let i=r.height,a=new J(Math.cos(r.yaw),0,-Math.sin(r.yaw)),o=new J(Math.sin(r.yaw),0,Math.cos(r.yaw)),s=n()*Math.PI*2,c=r.detail>=.85?5:r.detail>=.7?4:3,l=r.glowStrength??.55,u=r.lean??0,d=(e,n)=>{let r=e*e*.26+u*n*n;return new J(t.x+a.x*e+o.x*r,t.y+n,t.z+a.z*e+o.z*r)};v9(e,[h9(t.x,t.y-.08,t.z),d(0,i*.1),d(0,i*.26)],{radial:5,radiusAt:e=>mx(.14,.075,e),colorAt:(e,t)=>t.copy(r.palette.base).lerp(r.palette.mid,e),swayAt:e=>e*.025,phase:s});let f=(n,a,c,u,f,p,m)=>{let h=c-n,g=u-a,_=Math.hypot(h,g)||1,v=-g/_,y=h/_,b=f*.56,x=f*.46,S=d(n+v*b,a+y*b),C=d(n-v*b,a-y*b),w=d(c-v*x,u-y*x),T=d(c+v*x,u+y*x),E=e=>{let n=px((e.y-t.y)/i);return{flex:.035+n*n*.22,frac:n}},D=r.palette.base.clone().lerp(r.palette.mid,px(p+.2)),O=r.palette.mid.clone().lerp(r.palette.tip,px(p+(m===0?.55:.15))),k={x:o.x,y:.25,z:o.z},A=[{p:S,t:0},{p:C,t:0},{p:w,t:1},{p:T,t:1}],j=[];for(let t of A){let i=E(t.p),o=p9.copy(D).lerp(O,t.t),c=m===0?px(t.t):px(t.t)*.25;j.push(e.addVertex(t.p,k,o,i.flex,s+n*.8+a*.5,r.palette.glow,c*l))}e.addQuad(j[0],j[1],j[2],j[3])},p=(e,t,r,a,o,s)=>{let l=(n()-.5)*.18,u=e,d=t,m=r;for(let e=0;e<2;e+=1){let t=u+a/2*Math.sin(m),r=d+a/2*Math.cos(m),i=px(1-s/Math.max(1,c));f(u,d,t,r,o*(1-.14*e),i,s),u=t,d=r,m+=l+(n()-.5)*.1}if(s>0&&d<i*1.12){let e=s>=3?2:1+ +(n()<.55);for(let t=0;t<e;t+=1){let e=t===0?-1:1,r=Z(n,.3,.58)*e+(n()-.5)*.12,i=m+r,c=a*Z(n,.68,.82);p(u,d,i,c,o*.7,s-1)}}},m=Math.max(.05,i*.036);for(let e=0;e<3;e+=1){let t=(e-1)*.52+(n()-.5)*.2;p(0,i*.25,t,i*.3,m*(1+(e===1?.15:0)),c)}}function w9(e,t,n,r){let i=r.detail>=.9?20:r.detail>=.72?14:10,a=r.scale,o=n()*Math.PI*2,s=.36*a,c=.46*a,l=t.y+s,u=r.palette.base.clone(),d=r.palette.mid.clone(),f=r.palette.tip.clone(),p=[{r:.8,y:-.06},{r:1,y:.12},{r:.94,y:.56},{r:.82,y:.92},{r:.9,y:1}],m=[];for(let n=0;n<p.length;n+=1){let a=p[n],l=[];for(let n=0;n<i;n+=1){let f=n/i*Math.PI*2+o,p=c*a.r*(1+.06*Math.sin(f*4+o)),m=p9.copy(u).lerp(d,a.y);l.push(e.addVertex({x:t.x+Math.cos(f)*p,y:t.y+a.y*s,z:t.z+Math.sin(f)*p},g9(h9(Math.cos(f),.28,Math.sin(f))),m,.015+a.y*.02,o,r.palette.glow,a.y*.1))}m.push(l)}for(let t=0;t<m.length-1;t+=1){let n=m[t],r=m[t+1];for(let t=0;t<i;t+=1){let a=(t+1)%i;e.addQuad(n[t],r[t],r[a],n[a])}}let h=e.addVertex({x:t.x,y:l+.06*a,z:t.z},{x:0,y:1,z:0},d.clone().lerp(f,.35),.03,o,r.palette.glow,.12),g=m[m.length-1];for(let t=0;t<i;t+=1){let n=(t+1)%i;e.addTri(h,g[n],g[t])}let _=r.detail>=.9?46:r.detail>=.72?34:24,v=l+.5*a,y=Math.ceil(_*.46),b=Math.ceil(_*.34),x=Math.max(5,_-y-b),S=[{count:y,r:c*.86,tilt:1.05,len:.74},{count:b,r:c*.58,tilt:.68,len:.84},{count:x,r:c*.27,tilt:.34,len:.7}];for(let i=0;i<S.length;i+=1){let s=S[i];for(let c=0;c<s.count;c+=1){let u=c/s.count*Math.PI*2+i*.5+(n()-.5)*.16,p=s.r*Z(n,.88,1.05),m=new J(t.x+Math.cos(u)*p,l+.035*a+(i===2?.02:0),t.z+Math.sin(u)*p),h=s.len*a*Z(n,.82,1.12),g=Math.cos(u),_=Math.sin(u),y=s.tilt*(.45+n()*.25),b=[m.clone()];for(let e=1;e<=4;e+=1){let t=e/4,r=h*(.38*t+.42*t*t)*y;b.push(new J(m.x+g*r+(n()-.5)*.04,m.y+h*(t*.92-.06*t*t),m.z+_*r+(n()-.5)*.04))}let x=r.palette.glow.clone(),S=f.clone(),C=d.clone().lerp(S,.45),w=(.16+(i===0?.1:.06))*a,T=o+c*1.13+i*2.1;v9(e,b,{radial:r.detail>=.9?5:4,radiusAt:e=>e<.72?mx(.056,.038,e/.72)*a:mx(.038,.072,(e-.72)/.28)*a,colorAt:(e,t)=>{e<.6?t.copy(C).lerp(S,e/.6):t.copy(S).lerp(new Y(1,.72,.85),(e-.6)/.4*.5)},glowAt:(e,t)=>t.copy(x).multiplyScalar(px((e-.45)/.55)*1.2),swayAt:e=>.03+e**1.7*w,phase:T,capEnd:!0}),v=Math.max(v,b[b.length-1].y+.05)}}return{center:new J(t.x,l+.42*a,t.z),radius:c*.95,tentacleTopY:v}}function T9(e,t,n,r,i,a){return e.addVertex(t,{x:0,y:1,z:0},n,0,r,a,i*.08)}var E9={apricot:d9(`#b8552d`,`#ee8347`,`#ffd8a4`,`#5df3ff`),ochre:d9(`#9d6b25`,`#dda23e`,`#ffe8ad`,`#ffd36b`),rose:d9(`#8d3c55`,`#d5647c`,`#ffc4c9`,`#ff6bca`),violet:d9(`#4f3a8f`,`#8a62cc`,`#e2c6ff`,`#b785ff`),seaGlass:d9(`#1d6b63`,`#5bb79a`,`#d1f5dd`,`#58ffe1`),rust:d9(`#8b3e2c`,`#c76a4c`,`#f4bf9c`,`#ff9870`),fanCrimson:d9(`#6e2439`,`#b84a64`,`#f4a5b4`,`#ff7bc0`),fanViolet:d9(`#3c2b75`,`#775bb8`,`#d2b8ff`,`#a584ff`),spongeAmber:d9(`#8d5b1f`,`#d7953e`,`#ffe1a3`,`#ffc36b`),spongeViolet:d9(`#4a2d7a`,`#8055b8`,`#e5b8f6`,`#c38aff`),anemoneRose:d9(`#702b48`,`#c96b8a`,`#ffe1d2`,`#ff7dd4`),anemoneMint:d9(`#1e5b59`,`#65b8a2`,`#f1ffe3`,`#70ffe2`),mushroomGreen:d9(`#2e6652`,`#6dbb92`,`#d9f3c7`,`#7fffd8`),mushroomAmber:d9(`#a2692a`,`#d8a74e`,`#ffe4b5`,`#ffd38a`),mushroomRose:d9(`#8d405a`,`#d37891`,`#ffd1d6`,`#ff9ad2`),brainGreen:d9(`#3d5b3c`,`#7c9b54`,`#c8d88f`,`#74ffce`),brainViolet:d9(`#4a3b6b`,`#816a9f`,`#d3c0e0`,`#b38cff`),brainOchre:d9(`#75602e`,`#b49556`,`#ead7a4`,`#ffd27a`),brainRose:d9(`#6b3f44`,`#b2706f`,`#e8b9ad`,`#ff91c4`)},eS=e=>new Y(e),tS=eS(`#f1e1bd`),nS=eS(`#dfc79c`),rS=eS(`#c5aa80`),iS=eS(`#b37a78`),aS=eS(`#917c6d`),oS=eS(`#73745a`),sS=eS(`#46545a`),cS=eS(`#274353`),lS=new Y;function uS(e,t,n,r,i){let a=a7(e,t),o=i7(e,t),s=vx(e*.34+5.1,t*.34-2.3,3),c=_x(e*.9-4,t*.9+8),l=vx(e*1.8+1.1,t*1.8+6.4,2);if(i.copy(tS).lerp(nS,fx(s*1.15-.12,0,1)),i.lerp(rS,hx(.58,.86,c)*.3+hx(.2,.55,r)*.25),a>.015){let e=fx(.42+(s-.5)*1.3+c*.22,0,1),t=lS.copy(aS).lerp(iS,e*.82).lerp(oS,hx(.55,.82,l)*.5);t.lerp(sS,hx(.22,.55,r)*.62+hx(.42,.7,s)*.14);let o=hx(2.6,4.8,n)*(.22+.35*c);t.lerp(tS,o*.35);let u=hx(.015,.28,a);i.lerp(t,u)}if(o<.985){let e=hx(.9,.15,o),t=lS.copy(sS).lerp(cS,hx(.15,.55,r)*.75).lerp(oS,hx(.6,.9,s)*.2);i.lerp(t,e*.86)}return o}var dS=class{spots=[];reserve(e,t,n){for(let r of this.spots){let i=r.x-e,a=r.z-t,o=(r.r+n)*.8;if(i*i+a*a<o*o)return!1}return this.spots.push({x:e,z:t,r:n}),!0}isFree(e,t,n){for(let r of this.spots){let i=r.x-e,a=r.z-t,o=(r.r+n)*.8;if(i*i+a*a<o*o)return!1}return!0}take(e,t,n){return this.isFree(e,t,n)?(this.spots.push({x:e,z:t,r:n}),!0):!1}};function fS(e,t){let n=(e-r7.x)/2.45,r=(t-r7.z)/1.25;return n*n+r*r<1}function pS(e){let{registry:t,rng:n}=e,r=e.attempts??90;for(let i=0;i<r;i+=1){let r;r=n()<e.frontBias?Z(n,Math.PI*.08,Math.PI*.92):n()*Math.PI*2;let i=Math.sqrt(n())*9.6,a=n7.x+Math.cos(r)*i*.95,o=n7.z+Math.sin(r)*i*1.04,s=a7(a,o);if(s<e.maskMin||s>e.maskMax||i7(a,o)<.93||fS(a,o))continue;let c=e.radius;if(t.take(a,o,c))return{x:a,z:o}}return null}var mS={coralline:[u9(`#a8706d`),u9(`#8d7a70`),u9(`#6f6d55`)],dark:[u9(`#5e6662`),u9(`#7f7068`),u9(`#596166`)],warm:[u9(`#b18f78`),u9(`#917a63`),u9(`#a06f65`)]},hS=new Y;function gS(e,t,n,r,i,a,o,s,c=.42){let l=new b0(1,10,7),u=l.getAttribute(`position`),d=u.count,f=[],p=s7(t,n)+i*c;for(let e=0;e<d;e+=1){let s=u.getX(e),c=u.getY(e),l=u.getZ(e),d=_x(s*1.4+o,l*1.4+c*1.1-o),m=vx(s*2.3+o*.3,c*2.3+l*1.7,3),h=.78+.34*d+.16*m,g=s*h,_=c*h,v=l*h;f.push(new J(t+g*r,p+_*i,n+v*a)),u.setXYZ(e,g,_,v)}l.computeVertexNormals();let m=l.getAttribute(`normal`),h=l.getIndex(),g=mS[s],_=[];for(let t=0;t<d;t+=1){let n=f[t],r=_x(n.x*1.2+o,n.z*1.2+n.y*.7);hS.copy(g[0]).lerp(g[1],r).lerp(g[2],px(r*1.3-.25)),_.push(e.addVertex(n,{x:m.getX(t),y:m.getY(t),z:m.getZ(t)},hS))}if(h)for(let t=0;t<h.count;t+=3)e.addTri(_[h.getX(t)],_[h.getX(t+1)],_[h.getX(t+2)]);else for(let t=0;t<d;t+=3)e.addTri(_[t],_[t+1],_[t+2]);l.dispose()}var _S=u9(`#245b38`),vS=u9(`#4f9148`),yS=u9(`#a8c96a`),bS=u9(`#4b5723`),xS=u9(`#8a8434`),SS=u9(`#d5bf62`),CS=new Y;function wS(e,t,n,r,i,a,o,s,c,l,u,d){let f=s7(t,n)-.04,p=Math.cos(a),m=Math.sin(a),h=-m,g=[];for(let a=0;a<=s;a+=1){let _=a/s,v=o*_**1.65,y=t+p*v,b=n+m*v,x=f+r*(_-.09*_*_*(o/Math.max(.3,r))),S=i*(.5-.36*_)*(.72+.28*Math.min(1,_*5)),C=r*(.1+.13*_*_)+.015,w=a/s;w<.55?CS.copy(l[0]).lerp(l[1],w/.55):CS.copy(l[1]).lerp(l[2],(w-.55)/.45);let T=-p*.35,E=-m*.35,D=Math.hypot(T,.86,E),O=e.addVertex({x:y-h*S,y:x,z:b-p*S},{x:T/D,y:.86/D,z:E/D},CS,C,c,u,d*_),k=e.addVertex({x:y+h*S,y:x,z:b+p*S},{x:T/D,y:.86/D,z:E/D},CS,C,c+.15,u,d*_);g.push([O,k])}for(let t=0;t<s;t+=1){let n=g[t],r=g[t+1];e.addQuad(n[0],n[1],r[1],r[0])}}function TS(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x7fffffff);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/4294967296}function ES(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=10,l=10;for(let e=-1;e<=1;e+=1)for(let t=-1;t<=1;t+=1){let u=o+t,d=s+e,f=(u%n+n)%n,p=(d%n+n)%n,m=u+.12+.76*TS(f,p,r),h=d+.12+.76*TS(f,p,r+97),g=m-i,_=h-a,v=Math.sqrt(g*g+_*_);v<c?(l=c,c=v):v<l&&(l=v)}let u=l-c;return 1-Math.min(1,u/.48)}function eC(e=256){let t=new Uint8Array(e*e*4);for(let n=0;n<e;n+=1){let r=(n+.5)/e;for(let i=0;i<e;i+=1){let a=(i+.5)/e,o=ES(a,r,4,11),s=ES(a*2%1,r*2%1,7,43),c=ES(a,r,9,71),l=o**3*.72+s**2.4*.44+c**3.5*.2;l=Math.min(1,l*1.28);let u=Math.round(l**.85*255),d=(n*e+i)*4;t[d]=u,t[d+1]=Math.round(u*.96),t[d+2]=Math.round(u*.9),t[d+3]=255}}let n=new g1(t,e,e,iu,gl);return n.name=`Tidefall / generated caustic network`,n.wrapS=sl,n.wrapT=sl,n.magFilter=pl,n.minFilter=hl,n.generateMipmaps=!0,n.colorSpace=``,n.needsUpdate=!0,n}function tC(e){return e}var nC=`
  varying vec3 vWorldPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,rC=`
  ${s5}
  varying vec3 vWorldPos;

  float ridgeAt(float az) {
    float r1 = exp(-pow((az + 0.42) * 2.6, 2.0)) * 0.055;
    float r2 = exp(-pow((az - 0.78) * 3.4, 2.0)) * 0.04;
    float r3 = exp(-pow((az - 0.12) * 4.8, 2.0)) * 0.03;
    float ripple = 0.012 * sin(az * 17.0 + 0.8) + 0.008 * sin(az * 37.0 - 1.4) + 0.005 * sin(az * 71.0);
    return r1 + r2 + r3 + ripple;
  }

  void main() {
    vec3 dir = normalize(vWorldPos - cameraPosition);
    vec3 col = tideWaterColor(dir);

    // Broad glow around the sun / moon high in the water column.
    float sunHalo = pow(max(dot(dir, uSunDir), 0.0), 26.0);
    float moonHalo = pow(max(dot(dir, uMoonDir), 0.0), 34.0);
    col += uSunColor * sunHalo * 0.5 * uSunIntensity;
    col += vec3(0.55, 0.72, 0.98) * moonHalo * 0.42 * uMoonIntensity;

    // Distant silhouettes of shoals beyond the drop-off, dissolved in blue haze.
    float az = atan(dir.x, -dir.z);
    float back = smoothstep(2.25, 0.4, abs(az - 0.15));
    float ridge = ridgeAt(az);
    float line = dir.y - (-0.055 + ridge);
    float mass = smoothstep(0.035, -0.025, line) * smoothstep(-0.38, -0.1, line) * back;
    vec3 silhouette = uFogDeep * 0.56 + vec3(0.008, 0.02, 0.032) * uSunIntensity;
    col = mix(col, silhouette, mass * 0.62);

    // A second, fainter ridge further back.
    float line2 = dir.y - (-0.02 + ridgeAt(az * 1.35 + 1.7) * 0.72);
    float mass2 = smoothstep(0.028, -0.02, line2) * smoothstep(-0.22, -0.06, line2) * smoothstep(2.0, 0.2, abs(az + 0.2));
    col = mix(col, mix(uFogMid, uFogDeep, 0.6) * 0.86, mass2 * 0.35);

    // Subtle depth dithering bands and shimmering current light.
    float shimmer = sin(dir.x * 22.0 + uTime * 0.22) * sin(dir.y * 19.0 - uTime * 0.18) * 0.012;
    col += uFogTop * shimmer * (0.25 + 0.75 * uSunIntensity);

    gl_FragColor = vec4(col, 1.0);
  }
`,iC=`
  varying vec3 vWorldPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,aC=`
  ${s5}
  uniform sampler2D uCausticMap;
  uniform vec3 uSurfaceBright;
  uniform vec3 uSurfaceDeep;
  uniform vec3 uShaftColor;
  uniform float uShaftStrength;
  uniform float uSurfaceLight;
  uniform float uWaterY;
  uniform float uSurfaceDetail;
  varying vec3 vWorldPos;

  float ripple(vec2 p, float t) {
    float w = 0.0;
    w += sin(p.x * 0.42 + p.y * 0.27 + t * 0.62) * 0.5;
    w += sin(p.x * 0.21 - p.y * 0.53 - t * 0.48) * 0.36;
    w += sin(p.x * 0.87 + p.y * 0.41 + t * 0.84) * 0.2;
    w += sin(p.x * 1.63 - p.y * 0.78 - t * 1.08) * 0.12 * uSurfaceDetail;
    w += sin(p.x * 0.72 - p.y * 1.44 + t * 0.56) * 0.1 * uSurfaceDetail;
    return w;
  }

  void main() {
    vec3 ray = vWorldPos - cameraPosition;
    float dist = length(ray);
    vec3 V = ray / max(dist, 0.0001);
    vec2 p = vWorldPos.xz;
    float t = uTime;

    float wave = ripple(p, t);
    float n1 = texture2D(uCausticMap, p * 0.026 + vec2(t * 0.011, t * 0.008)).r;
    float n2 = texture2D(uCausticMap, p * 0.041 + vec2(-t * 0.014, t * 0.012)).r;
    float cells = n1 * 0.6 + n2 * 0.55 + n1 * n2 * 1.4;
    cells = pow(max(cells, 0.0), 1.5);

    // Stylised Snell window: a wave-warped bright opening overhead. The
    // threshold is art-directed so the window frames the top of the default view.
    float windowEdge = 0.215 + 0.115 * wave + 0.075 * (n1 - 0.25) + uCurrent * 0.035;
    float snell = smoothstep(windowEdge, windowEdge + 0.15, V.y + 0.03 * sin(p.x * 1.9 + p.y * 1.3 + t));

    float sunAlign = pow(max(dot(normalize(V.xz + 0.0001), normalize(uSunDir.xz)), 0.0), 5.0);
    float moonAlign = pow(max(dot(normalize(V.xz + 0.0001), normalize(uMoonDir.xz)), 0.0), 4.0);

    vec3 windowCol = mix(uSurfaceDeep, uSurfaceBright, clamp(0.42 + 0.5 * cells + 0.18 * wave, 0.0, 1.0));
    windowCol = windowCol * (0.82 + 0.55 * cells + 0.22 * uSurfaceLight);
    windowCol += uSunColor * sunAlign * (0.55 + 0.8 * cells) * uSunIntensity * 1.2;
    windowCol += vec3(0.5, 0.7, 0.96) * moonAlign * cells * uMoonIntensity * 1.25;

    vec3 reflected = mix(uFogMid * 0.62, uSurfaceDeep * 0.9, 0.45 + 0.35 * wave);
    reflected += uShaftColor * (pow(cells, 1.35) * 0.85 + 0.08) * uShaftStrength * 0.65;
    float horizonSheen = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.4);
    reflected = mix(reflected, uFogTop * 0.95, horizonSheen * 0.45);

    // Bright rayleigh glints where the window edges fold.
    float edgeGlow = (1.0 - abs(snell * 2.0 - 1.0));
    edgeGlow = pow(edgeGlow, 3.2);
    vec3 col = mix(reflected, windowCol, snell);
    col += uSurfaceBright * edgeGlow * (0.25 + 0.55 * cells) * (0.55 + 0.45 * uSurfaceLight);

    // A few crisp foam-white sparkles.
    float sparkle = pow(cells, 4.0) * smoothstep(0.25, 0.85, V.y);
    col += uSurfaceBright * sparkle * 1.8 * (0.4 + 0.6 * uSurfaceLight);

    // Merge with water-column backdrop toward the far plane so there is no hard edge.
    vec3 backdrop = tideWaterColor(V);
    float farFade = smoothstep(30.0, 88.0, dist);
    col = mix(col, backdrop, farFade);

    gl_FragColor = vec4(col, 1.0);
  }
`,oC=`
  varying vec2 vUv;
  varying float vSeed;
  varying float vIntensity;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    #ifdef USE_INSTANCING
      vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
      vSeed = instanceColor.r;
      vIntensity = instanceColor.g;
    #else
      vec4 world = modelMatrix * vec4(position, 1.0);
      vSeed = 0.5;
      vIntensity = 1.0;
    #endif
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,sC=`
  ${s5}
  uniform vec3 uShaftColor;
  uniform float uShaftStrength;
  uniform float uSurfaceLight;
  varying vec2 vUv;
  varying float vSeed;
  varying float vIntensity;
  varying vec3 vWorldPos;

  void main() {
    float across = vUv.x * 2.0 - 1.0;
    float drop = 1.0 - vUv.y; // 0 at the surface, 1 at the bottom
    float edgeNoise = sin(vUv.x * 9.0 + vSeed * 17.3) * 0.5 + 0.5;
    float width = 0.74 + 0.18 * edgeNoise;
    float core = exp(-pow(abs(across) / width, 2.0) * 2.4);
    float filaments = 0.62 + 0.38 * sin(vUv.x * 19.0 + vSeed * 31.0 + sin(drop * 7.0 + vSeed * 12.0 + uTime * 0.22) * 1.3);
    filaments *= 0.72 + 0.28 * sin(vUv.x * 43.0 - vSeed * 11.0 + drop * 11.0 - uTime * 0.16);
    float stream = 0.55 + 0.45 * sin(vUv.x * 12.0 + drop * 6.0 - uTime * (0.18 + uCurrent * 0.25) + vSeed * 21.0);
    float topFade = smoothstep(0.0, 0.06, drop);
    float lengthFade = pow(1.0 - drop, 0.5) * smoothstep(1.0, 0.74, drop);
    float alpha = core * lengthFade * (0.48 + 0.52 * filaments) * (0.62 + 0.38 * stream);
    alpha *= topFade * 0.2;

    float nightBoost = 1.0 + uGlow * 1.2;
    vec3 col = uShaftColor * uShaftStrength * vIntensity * nightBoost * (0.78 + 0.34 * filaments);
    gl_FragColor = vec4(col, alpha * (0.72 + 0.28 * uSurfaceLight));
  }
`,cC=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uCurrent;
  uniform float uPixelRatio;
  uniform vec4 uWake;
  uniform float uGlow;
  varying float vAlpha;
  varying float vWarm;
  varying float vDist;
  varying float vWake;

  void main() {
    vec3 p = position;
    float ph = aSeed.x * 6.2831;
    float drift = uTime * (0.10 + uCurrent * 0.34) * (0.45 + aSeed.z * 0.65);
    p.x += sin(drift + ph + p.y * 0.11) * 0.85 + sin(uTime * 0.21 + ph * 2.3) * 0.22;
    p.y += cos(uTime * 0.15 + ph * 1.7) * 0.32 - 0.08 * sin(uTime * 0.07 + ph);
    p.z += cos(drift * 0.8 + ph * 1.3) * 0.55;

    vec3 w = p - uWake.xyz;
    float wd = length(w);
    float wake = smoothstep(4.4, 0.2, wd) * uWake.w;
    p += normalize(w + vec3(0.001, 0.0, 0.0)) * wake * 0.85;
    p.y += wake * 0.2;
    vWake = wake;

    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vDist = -mv.z;
    float size = aSeed.y * (1.0 + wake * 1.1) * (0.75 + 0.25 * uCurrent);
    gl_PointSize = clamp(size * uPixelRatio * 150.0 / max(-mv.z, 0.6), 1.0, 8.5);
    vAlpha = (0.11 + 0.13 * aSeed.z) * smoothstep(0.8, 2.8, -mv.z) * (1.0 - smoothstep(28.0, 52.0, -mv.z));
    vWarm = aSeed.w;
  }
`,lC=`
  uniform vec3 uAmbientTop;
  uniform vec3 uSunColor;
  uniform float uGlow;
  varying float vAlpha;
  varying float vWarm;
  varying float vDist;
  varying float vWake;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float soft = smoothstep(0.5, 0.06, d);
    float core = smoothstep(0.24, 0.0, d);
    vec3 tint = mix(vec3(0.74, 0.9, 0.94), vec3(0.96, 0.88, 0.74), vWarm);
    tint *= mix(uAmbientTop * 1.6 + uSunColor * 0.3, vec3(0.6, 0.82, 1.0), uGlow * 0.6);
    vec3 col = tint * (0.62 + core * 0.7) + vec3(0.4, 0.9, 1.0) * vWake * 0.75;
    float alpha = vAlpha * (soft * 0.72 + core * 0.36) * (1.0 + vWake * 1.4);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,uC=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uCurrent;
  uniform float uWaterY;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vPhase;
  varying float vDist;
  varying float vSize;

  void main() {
    vec3 p = position;
    float ph = aSeed.x;
    float speed = 0.55 + aSeed.y * 0.85;
    float t = fract(uTime * speed * 0.052 + ph);
    float baseY = p.y;
    p.y = baseY + t * (uWaterY - baseY - 0.35);
    float wander = 0.09 + 0.24 * t;
    p.x += sin(t * 21.0 + ph * 37.0) * wander + uCurrent * t * 0.75;
    p.z += cos(t * 16.0 + ph * 23.0) * wander * 0.8 + uCurrent * t * 0.25;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vDist = -mv.z;
    vPhase = ph * 19.0;
    vSize = aSeed.z;
    float sizeWorld = aSeed.z * (0.6 + 0.6 * t);
    gl_PointSize = clamp(sizeWorld * uPixelRatio * 160.0 / max(-mv.z, 0.7), 1.4, 13.0);
    float fadeIn = smoothstep(0.0, 0.035, t);
    float fadeOut = 1.0 - smoothstep(0.955, 1.0, t);
    vAlpha = fadeIn * fadeOut * smoothstep(0.7, 2.4, -mv.z) * (1.0 - smoothstep(32.0, 55.0, -mv.z));
  }
`,dC=`
  uniform vec3 uAmbientTop;
  uniform vec3 uSunColor;
  uniform float uSunIntensity;
  varying float vAlpha;
  varying float vPhase;
  varying float vDist;
  varying float vSize;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    c.x *= 1.0;
    float r = length(c);
    float rim = smoothstep(0.5, 0.4, r) * smoothstep(0.22, 0.4, r);
    float glint = smoothstep(0.13, 0.0, length(c - vec2(-0.15, -0.17)));
    float lowerGlow = smoothstep(0.2, 0.0, length(c - vec2(0.12, 0.2))) * 0.25;
    float alpha = (rim * 0.6 + glint * 0.82 + lowerGlow) * vAlpha;
    if (alpha < 0.01) discard;
    vec3 tint = mix(uAmbientTop * 1.4, vec3(0.96, 0.94, 0.88), 0.45) + uSunColor * 0.22 * uSunIntensity;
    vec3 col = tint * (0.72 + glint * 1.25 + rim * 0.3);
    gl_FragColor = vec4(col, alpha);
  }
`,fC=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uCurrent;
  uniform float uPixelRatio;
  uniform vec4 uWake;
  uniform float uGlow;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vWake;

  void main() {
    vec3 p = position;
    float ph = aSeed.x * 6.2831;
    p.x += sin(uTime * (0.16 + aSeed.z * 0.2) + ph) * 0.5;
    p.y += cos(uTime * (0.13 + aSeed.w * 0.17) + ph * 1.3) * 0.35;
    p.z += sin(uTime * 0.11 + ph * 2.1) * 0.4;

    vec3 w = p - uWake.xyz;
    float wd = length(w);
    float wake = smoothstep(4.8, 0.15, wd) * uWake.w;
    p += normalize(w + vec3(0.0, 0.001, 0.0)) * wake * (0.45 + aSeed.z * 0.85);
    p.y += wake * 0.35;
    vWake = wake;

    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * (1.5 + aSeed.w * 2.7) + ph * 5.0), 2.0);
    float blink = smoothstep(0.15, 0.55, 0.5 + 0.5 * sin(uTime * (0.7 + aSeed.z) + ph * 3.1));
    float energy = uGlow * (0.55 + 0.85 * twinkle) * (0.45 + 0.55 * blink) + wake * (1.9 + 1.3 * twinkle);
    vec3 cyan = vec3(0.24, 0.95, 0.88);
    vec3 magenta = vec3(1.0, 0.36, 0.82);
    vec3 mint = vec3(0.55, 1.0, 0.72);
    vec3 col = mix(cyan, magenta, smoothstep(0.72, 0.98, aSeed.z));
    col = mix(col, mint, smoothstep(0.55, 0.95, aSeed.w) * 0.45);
    vColor = col * (0.5 + 2.8 * energy);
    vAlpha = clamp(0.16 * uGlow + wake * 0.95 + 0.015, 0.0, 1.0) * smoothstep(0.9, 2.4, -mv.z);
    float size = (0.9 + aSeed.z * 2.4) * (1.0 + wake * 1.2);
    gl_PointSize = clamp(size * uPixelRatio * 200.0 / max(-mv.z, 0.8), 1.0, 16.0);
  }
`,pC=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vWake;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float core = exp(-d * d * 32.0);
    float halo = exp(-d * d * 9.0) * 0.45;
    float alpha = (core + halo) * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(vColor * (core * 1.35 + halo), alpha);
  }
`,mC=new J(-.25,3.6,-.85),hC=new J(n7.x,4,n7.z+.8),gC=class{scene;camera;shared;stats;reef;atmosphere={fogTop:new Y,fogMid:new Y,fogDeep:new Y,surfaceBright:new Y,surfaceDeep:new Y,ambientTop:new Y,ambientBottom:new Y,sunColor:new Y,shaftColor:new Y,causticColor:new Y,sunIntensity:1,moonIntensity:0,causticStrength:1,shaftStrength:1,surfaceLight:1,bloomStrength:.6,exposure:1,night:0,glow:0,golden:0};causticTexture;water;fish;creatures;raycaster=new Sy;wakePoint=new J(n7.x,4,n7.z+1);baseAzimuth=.235;baseElevation=.19;baseDistance=20.4;orbitAzimuth=0;orbitElevation=0;orbitDistance=0;smoothAzimuth=0;smoothElevation=0;smoothDistance=0;smoothFocusY=mC.y;cameraInitialized=!1;viewportAspect=16/9;wakeStrength=0;wakeDistance=0;wakeTarget=new J(n7.x,4.2,n7.z+1.2);wakeFocusScratch=new J;reducedMotion=!1;cameraMatrixScratch=Array(16).fill(0);constructor(e){this.scene=new mh,this.camera=new ay(52,16/9,.1,320),this.camera.position.set(4.8,7.2,19.4),this.camera.lookAt(mC),this.causticTexture=eC(256),this.shared=function(e,t){return{uTime:{value:0},uHour:{value:10.4},uCurrent:{value:.42},uReducedMotion:{value:0},uSunDir:{value:new J(-.4,.78,-.24).normalize()},uMoonDir:{value:a5.clone()},uFogTop:{value:new Y(`#45c4c2`)},uFogMid:{value:new Y(`#107c9c`)},uFogDeep:{value:new Y(`#07345e`)},uSurfaceBright:{value:new Y(`#e4fff6`)},uSurfaceDeep:{value:new Y(`#0c6f8d`)},uAmbientTop:{value:new Y(`#58bcc6`)},uAmbientBottom:{value:new Y(`#184b69`)},uSunColor:{value:new Y(`#fff0ce`)},uShaftColor:{value:new Y(`#e8f8e2`)},uCausticColor:{value:new Y(`#ffedbd`)},uSunIntensity:{value:1},uMoonIntensity:{value:0},uCausticStrength:{value:1},uShaftStrength:{value:1},uSurfaceLight:{value:1},uBloomStrength:{value:.4},uExposure:{value:.95},uNight:{value:0},uGlow:{value:0},uGolden:{value:0},uWake:{value:new Tp(0,3,0,0)},uCausticMap:{value:e},uWaterY:{value:t}}}(this.causticTexture,E5),this.reef=function(e,t){let n=dx(0x71defa11),r=t.coralDetail,i=t.coralDensity,a=new T5,o=new T5({pattern:!0}),s=new T5,c=new T5,l=new dS,u=f5(e,{fogDensity:.022}),d=h5(e,.022),f=f5(e,{doubleSided:!0,fogDensity:.022}),p=v5(e,.02),m=function(e,t){let n=new T5,r=new Y;for(let i=0;i<=t;i+=1){let a=-31+54*i/t;for(let t=0;t<=e;t+=1){let i=-34+68*t/e,o=c7(i,a,.18);uS(i,a,o.height,o.slope,r);let s=fx((1-hx(.02,.3,o.bommie))*o.shelf,0,1);n.addVertex({x:i,y:o.height,z:a},{x:o.nx,y:o.ny,z:o.nz},r,0,0,null,0,0,0,0,0,0,s)}}let i=e+1;for(let r=0;r<t;r+=1)for(let t=0;t<e;t+=1){let e=r*i+t,a=e+1,o=e+i+1,s=e+i;n.addQuad(e,s,o,a)}return{geometry:n.build(),triangles:e*t*2}}(t.tier===`high`?124:t.tier===`medium`?96:72,t.tier===`high`?102:t.tier===`medium`?80:60);(function(e){let t=[-7.65,-7.2,-6.5,-5.6,-4.7,-3.95,-3.42,-3.02],n=[.1,1.9,3.15,3.88,4.12,3.78,2.5,.15],r=[1.25,1.42,1.62,1.8,1.96,2.12,2.32,2.58],i=[];for(let e=0;e<t.length;e+=1){let a=t[e],o=r[e],s=s7(a,o);i.push(new J(a,s+n[e],o+Math.sin(e*1.7)*.07))}let a=u9(`#9f7f6c`),o=u9(`#b27b79`),s=u9(`#747456`),c=u9(`#525d5f`);v9(e,i,{radial:12,radiusAt:e=>.72+(Math.abs(e-.5)*2)**2.4*.22+.05*Math.sin(e*27+1.1),colorAt:(e,t)=>{let n=.5+.5*Math.sin(e*21+1.7),r=.5+.5*Math.sin(e*43-.6);t.copy(a).lerp(o,n*.72),t.lerp(s,px(r*.55+(e<.25||e>.75?.25:0))),t.lerp(c,px(.5-Math.abs(e-.5))*.2)},swayAt:()=>0,phase:1.7,capEnd:!0,capStart:!0,capColor:o}),gS(e,-7.55,1.35,1.18,.95,1.02,3.2,`warm`,.45),gS(e,-7,1.7,.86,.9,.8,7.4,`coralline`,.52),gS(e,-3.1,2.55,1.05,.82,.94,9.1,`warm`,.45),gS(e,-3.8,2.2,.78,.78,.76,4.6,`coralline`,.5)})(a),gS(a,-6.2,-3.6,1.5,1.15,1.35,2.1,`coralline`,.55),gS(a,4.95,-3.1,1.7,1.25,1.45,5.8,`dark`,.5),gS(a,5.75,3.45,1.12,.82,1.05,8.2,`coralline`,.5),gS(a,-1.9,4.65,.92,.66,.86,3.9,`warm`,.5),gS(a,-8.6,3.4,1,.72,.95,1.3,`warm`,.5),gS(a,7.8,5.5,.95,.58,.85,6.4,`coralline`,.48),gS(a,8.1,.3,.9,.72,.82,9.7,`dark`,.5),gS(a,-5.9,5.7,.62,.42,.58,12.3,`coralline`,.45),gS(a,1,7.4,.7,.36,.62,14.8,`warm`,.42),gS(a,-9.8,-1.2,1.15,.78,1,17.2,`dark`,.5),gS(a,3.2,-5.3,1.05,.76,.95,19.9,`coralline`,.5),function(e,t,n){let r=new v0(1,0),i=r.getAttribute(`position`),a=[u9(`#d8c2a2`),u9(`#c5a99a`),u9(`#b6a185`),u9(`#c99a8d`),u9(`#dbcba9`),u9(`#a99988`)];for(let r=0;r<n;r+=1){let n=t()*Math.PI*2,r=Z(t,5.2,10.8),o=n7.x+Math.cos(n)*r*.92,s=n7.z+Math.sin(n)*r*.95+.7;if(i7(o,s)<.9||a7(o,s)>.32)continue;let c=s7(o,s),l=Z(t,.07,.22)*(t()<.16?1.65:1),u=t()*Math.PI*2,d=t()*.8,f=Math.cos(u),p=Math.sin(u),m=a[Math.floor(t()*a.length)]??u9(`#d8c2a2`),h=[];for(let n=0;n<i.count;n+=3){let r=0,a=0,u=0,g=[];for(let h=0;h<3;h+=1){let _=i.getX(n+h)*l*Z(t,.8,1.25),v=i.getY(n+h)*l*.72*Z(t,.8,1.15),y=i.getZ(n+h)*l*Z(t,.8,1.25),b=v*Math.cos(d)-y*Math.sin(d),x=v*Math.sin(d)+y*Math.cos(d),S=o+_*f+x*p,C=c+.03+b+l*.22,w=s-_*p+x*f;r+=S,a+=C,u+=w;let T=hS.copy(m).multiplyScalar(.82+.3*t());g.push(e.addVertex({x:S,y:C,z:w},{x:0,y:1,z:0},T))}r/=3,a/=3,u/=3;let _=g[0],v=g[1],y=g[2];for(let t of g){let n=t*3,i=e.positions[n],o=e.positions[n+1],s=e.positions[n+2],c=i-r,l=o-a,d=s-u,f=Math.hypot(c,l,d)||1;e.normals[n]=c/f,e.normals[n+1]=l/f,e.normals[n+2]=d/f}e.addTri(_,y,v),h.push(_,v,y)}}r.dispose()}(a,n,Math.round(150*i));let h=[],g=0,_=0,v=0,y=0,b=0,x=0,S=0;for(let e of[{x:-2.55,z:2.15,scale:1.04,palette:`anemoneRose`},{x:4.6,z:3.45,scale:.9,palette:`anemoneMint`},{x:-5.85,z:-.45,scale:.84,palette:`anemoneRose`}]){let t=new J(e.x,s7(e.x,e.z),e.z);l.reserve(e.x,e.z,1.15);let i=w9(a,t,n,{detail:r,scale:e.scale,palette:E9[e.palette]});h.push(i),g+=1}let C=2.55,w=new J(C,s7(C,6.4)+.02,6.4);l.reserve(C,6.4,1.75);let T=function(e,t,n,r,i,a,o){let s=Math.cos(r),c=Math.sin(r),l=(e,t,r)=>new J(n.x+(e*s+r*c)*i,n.y+t*i,n.z+(-e*c+r*s)*i),u=a()*Math.PI*2;for(let t of[-1,1]){let r=[],i=[];for(let n=0;n<=10;n+=1){let a=n/10,s=[],c=[];for(let n=0;n<=20;n+=1){let r=n/20*2-1,i=Math.sqrt(Math.max(.05,1-.62*r*r)),d=Math.sin(r*Math.PI*5+.55),f=Math.sin(r*Math.PI*9+1.2),p=a**3.2*(.18+.12*d),m=l(t*(.07*a+a*(.6+.16*a)*i+.055*d*a*a+.1*p*i),.04+a**.92*(.68+.34*i)+.045*d*a+.03*f*a,r*.6*(.32+.68*a)*i+.04*f*a);c.push(m);let h=.5+.5*d,g=p9.copy(u9(`#b89568`)).lerp(u9(`#7c6f58`),(1-h)*.72);g.lerp(u9(`#d8b995`),h*.35+a*.2),a<.35&&g.lerp(u9(`#9a6d74`),(.35-a)*1.25),s.push(T9(e,m,g,u+n*.05,a,o))}r.push(s),i.push(c)}let a=r[0]?.[0]??0;for(let t=0;t<=10;t+=1)for(let r=0;r<=20;r+=1){let o=a+t*21+r,s=i[t]?.[r]??n,c=i[t]?.[Math.min(20,r+1)]??s,l=i[t]?.[Math.max(0,r-1)]??s,u=i[Math.max(0,t-1)]?.[r]??s,d=i[Math.min(10,t+1)]?.[r]??s,f=new J().subVectors(c,l),p=new J().subVectors(d,u),m=g9(new J().crossVectors(p,f));m.dot(new J().subVectors(s,n).normalize())<-.2&&m.multiplyScalar(-1),e.normals[o*3]=m.x,e.normals[o*3+1]=m.y,e.normals[o*3+2]=m.z}for(let t=0;t<10;t+=1)for(let n=0;n<20;n+=1){let i=r[t]?.[n]??0,a=r[t]?.[n+1]??0,o=r[t+1]?.[n+1]??0,s=r[t+1]?.[n]??0;e.addQuad(i,a,o,s)}}let d=[],f=[],p=u9(`#2bd4c0`),m=u9(`#9a63e8`),h=u9(`#9cffdd`);for(let e=0;e<=9;e+=1){let n=e/9*2-1,r=[],i=[];for(let e=0;e<=22;e+=1){let a=e/22*2-1,s=Math.cos(a*Math.PI*.5),c=.33+.17*s,d=Math.sin(a*8+n*2.4+u)*.055+Math.sin(a*15-n*3)*.025,f=(1-.52*n*n)*(.72+.28*s),g=l(n*c*(.9+.1*s)+.035*Math.sin(a*13+u),.44+.6*f+d*.55+.04*Math.sin(n*5+a*2),a*.57*(.6+.4*s)+.035*Math.sin(n*4+u));i.push(g);let _=.5+.5*Math.sin(a*10+n*4+u*.7),v=p9.copy(p).lerp(m,(1-Math.abs(a))**2.2*.7);v.lerp(h,_**2.4*.55);let y=Math.max(Math.abs(a),Math.abs(n)),b=.35+.55*(1-y*.5);r.push(t.addVertex(g,{x:0,y:1,z:.15},v,.07*(.35+y*.65),u+a*.7+n*.4,o,b))}d.push(r),f.push(i)}let g=d[0]?.[0]??0;for(let e=0;e<=9;e+=1)for(let r=0;r<=22;r+=1){let i=g+e*23+r,a=f[e]?.[r]??n,o=f[e]?.[Math.min(22,r+1)]??a,s=f[e]?.[Math.max(0,r-1)]??a,c=f[Math.max(0,e-1)]?.[r]??a,l=f[Math.min(9,e+1)]?.[r]??a,u=new J().subVectors(o,s),d=new J().subVectors(l,c),p=g9(new J().crossVectors(u,d));p.y<0&&p.multiplyScalar(-1),t.normals[i*3]=p.x,t.normals[i*3+1]=p.y,t.normals[i*3+2]=p.z}for(let e=0;e<9;e+=1)for(let n=0;n<22;n+=1){let r=d[e]?.[n]??0,i=d[e]?.[n+1]??0,a=d[e+1]?.[n+1]??0,o=d[e+1]?.[n]??0;t.addQuad(r,i,a,o)}return{center:l(0,.55,0),mantleTop:l(0,1,.05)}}(s,c,w,-.24,1.34,n,u9(`#4fffe8`));g+=1;for(let e of[{x:-1.7,z:-1.3,radius:1.62,stem:1.05,palette:`ochre`},{x:.95,z:-1.9,radius:1.36,stem:.88,palette:`seaGlass`},{x:-3.55,z:-.75,radius:1.26,stem:.98,palette:`violet`},{x:.95,z:.35,radius:1.14,stem:.82,palette:`apricot`},{x:-1.35,z:1.55,radius:1.18,stem:.8,palette:`rose`},{x:3.05,z:-1.8,radius:1,stem:.72,palette:`ochre`},{x:-4.35,z:-2.75,radius:1.04,stem:.78,palette:`seaGlass`},{x:2.7,z:1.35,radius:.93,stem:.66,palette:`violet`},{x:-.9,z:-4.15,radius:1.1,stem:.8,palette:`rose`},{x:2.2,z:-4.4,radius:.96,stem:.7,palette:`apricot`}])l.isFree(e.x,e.z,e.radius*.6)&&(l.reserve(e.x,e.z,e.radius*.55),y9(a,new J(e.x,s7(e.x,e.z),e.z),n,{detail:r,radius:e.radius,stemHeight:e.stem,palette:E9[e.palette],glowStrength:.75}),v+=1,g+=1);for(let e of[{x:-3.95,z:3.7,radius:1.12,height:.74,palette:`brainGreen`},{x:3.1,z:2.85,radius:1.2,height:.78,palette:`brainViolet`},{x:4.85,z:-2.35,radius:.98,height:.66,palette:`brainOchre`},{x:-5.45,z:-1.3,radius:.94,height:.62,palette:`brainRose`},{x:.35,z:-4.7,radius:1,height:.68,palette:`brainViolet`},{x:-1.85,z:-2.35,radius:.78,height:.54,palette:`brainOchre`},{x:5.6,z:.95,radius:.82,height:.56,palette:`brainRose`}])l.take(e.x,e.z,e.radius)&&(b9(o,new J(e.x,s7(e.x,e.z)+.02,e.z),n,{radius:e.radius,height:e.height,detail:r,palette:E9[e.palette],glowStrength:.55}),y+=1,g+=1);let E=[`apricot`,`apricot`,`rose`,`ochre`,`rose`,`apricot`,`violet`],D=[{x:-1.25,z:3.15,scale:1.13,palette:`apricot`},{x:1.85,z:2.35,scale:1.2,palette:`rose`},{x:-4.25,z:1.35,scale:1.08,palette:`ochre`},{x:4.05,z:.35,scale:1.12,palette:`apricot`},{x:.55,z:3.45,scale:.94,palette:`rose`},{x:-5.95,z:2.55,scale:.9,palette:`apricot`}],O=(e,t,i,o)=>{(function(e,t,n,r){let i=r.detail>=.85||r.detail>=.62?2:1,a=r.trunks??Math.round(3+ +(n()<.5)+ +(r.detail>=.85)),o=r.detail>=.85?5:4,s=0,c=t.y,l=n()*Math.PI*2,u=(t,i,a,l,d,f,p,m)=>{s+=1;let h=d===0?3:2,g=[t.clone()],_=[i.clone()],v=i.clone(),y=t.clone();for(let e=0;e<h;e+=1)v.lerp(f9,.1+n()*.12),v.x+=(n()-.5)*.24,v.z+=(n()-.5)*.24,g9(v),y.addScaledVector(v,l/h),g.push(y.clone()),_.push(v.clone());let b=Math.max(.022,a*.34),x=m9.copy(r.palette.base).lerp(r.palette.mid,.72).clone(),S=r.palette.base.clone(),C=r.palette.tip.clone(),w=r.palette.glow,T=r.glowStrength??1;if(v9(e,g,{radial:d===0?o+1:o,radiusAt:e=>mx(a,b,e)*(1+.22*(1-e)*(1-e)),colorAt:(e,t)=>{e<.55?t.copy(S).lerp(x,e/.55):t.copy(x).lerp(C,(e-.55)/.45)},glowAt:(e,t)=>{let n=px((e-.48)/.52);t.copy(w).multiplyScalar(n*n*T)},swayAt:e=>f+e*l*.11,phase:p,capEnd:!0}),c=Math.max(c,y.y),m>0){let e=d===0?2+ +(n()<.42):n()<.72?2:1;for(let t=0;t<e;t+=1){let r=d===0?.42+t/Math.max(1,e-1)*.36+(n()-.5)*.1:.4+n()*.35,i=fx(r,0,.999)*h,o=Math.floor(i),s=i-o,c=g[o],v=g[Math.min(g.length-1,o+1)],y=new J().lerpVectors(c,v,s),x=_9(_[Math.min(_.length-1,o+1)],Z(n,.42,.95)*(d===0?1:.9),n()*Math.PI*2+t*2.1,new J);x.y+=.25,g9(x);let S=Math.max(.026,mx(a,b,r)*.74),C=l*Z(n,.56,.74),w=f+r*l*.1;u(y,x,S,C,d+1,w,p+.7+t*.9,m-1)}}};for(let e=0;e<a;e+=1){let o=e/a*Math.PI*2+n()*.7,s=Z(n,.04,.28)*r.scale,c=new J(t.x+Math.cos(o)*s,t.y-.05,t.z+Math.sin(o)*s),d=Z(n,.16,.55),f=new J(Math.cos(o)*Math.sin(d),Math.cos(d),Math.sin(o)*Math.sin(d)).normalize(),p=Z(n,.82,1.32)*r.scale;u(c,f,Z(n,.085,.135)*r.scale,p,0,0,l+e*1.37,i)}return{branches:s,topY:c}})(a,new J(e,s7(e,t),t),n,{detail:r,scale:i,palette:E9[o],glowStrength:1}),_+=1,g+=1};for(let e of D)l.take(e.x,e.z,1.05*e.scale)&&O(e.x,e.z,e.scale,e.palette);for(let e of[{x:-6.75,z:3.5,height:1.9,yaw:.3,palette:`fanCrimson`,lean:.1},{x:4.02,z:4.25,height:1.62,yaw:-.32,palette:`fanViolet`,lean:.08},{x:6.35,z:1.8,height:2.05,yaw:-.55,palette:`fanCrimson`},{x:-6.85,z:-1.35,height:1.7,yaw:.58,palette:`fanViolet`},{x:1.35,z:4.35,height:1.08,yaw:-.15,palette:`fanCrimson`},{x:.7,z:-4.05,height:1.65,yaw:3.45,palette:`fanViolet`},{x:-4.05,z:-3.65,height:1.5,yaw:2.7,palette:`fanCrimson`},{x:5.85,z:-3.9,height:1.55,yaw:3.65,palette:`fanViolet`}])l.take(e.x,e.z,.7)&&(C9(s,new J(e.x,s7(e.x,e.z),e.z),n,{detail:r,height:e.height,yaw:e.yaw,lean:e.lean??.06,palette:E9[e.palette],glowStrength:.6}),b+=1,g+=1);for(let e of[{x:4.35,z:1.2,scale:1.12,palette:`spongeAmber`},{x:-4.05,z:-2.15,scale:1,palette:`spongeViolet`},{x:2.5,z:-3.1,scale:.95,palette:`spongeAmber`},{x:-1.55,z:4.6,scale:.92,palette:`spongeViolet`},{x:5.4,z:4.15,scale:.82,palette:`spongeAmber`},{x:-7.2,z:.55,scale:.9,palette:`spongeViolet`}])l.take(e.x,e.z,.85)&&(x9(a,new J(e.x,s7(e.x,e.z),e.z),n,{detail:r,scale:e.scale,palette:E9[e.palette],glowStrength:.5}),x+=1,g+=1);let k=Math.round(28*i);for(let e=0;e<k;e+=1){let t=pS({registry:l,rng:n,count:1,radius:.82,maskMin:.14,maskMax:.9,frontBias:.58,attempts:120});t&&O(t.x,t.z,Z(n,.66,1.08)*(.8+.2*r),E[e%E.length]??`apricot`)}let A=Math.round(8*i),j=[`seaGlass`,`ochre`,`violet`,`rose`,`apricot`];for(let e=0;e<A;e+=1){let t=pS({registry:l,rng:n,count:1,radius:.86,maskMin:.22,maskMax:.88,frontBias:.5,attempts:120});t&&(y9(a,new J(t.x,s7(t.x,t.z),t.z),n,{detail:r,radius:Z(n,.58,.86),stemHeight:Z(n,.42,.7),palette:E9[j[e%j.length]??`ochre`],glowStrength:.7}),v+=1,g+=1)}let ee=Math.round(11*i),M=[`brainGreen`,`brainViolet`,`brainOchre`,`brainRose`];for(let e=0;e<ee;e+=1){let t=pS({registry:l,rng:n,count:1,radius:.78,maskMin:.2,maskMax:.88,frontBias:.52,attempts:120});if(!t)continue;let i=Z(n,.5,.88);b9(o,new J(t.x,s7(t.x,t.z)+.02,t.z),n,{radius:i,height:Z(n,.36,.6)*(i/.7),detail:r,palette:E9[M[e%M.length]??`brainGreen`],glowStrength:.5}),y+=1,g+=1}let te=Math.round(5*i),N=[`fanCrimson`,`fanViolet`];for(let e=0;e<te;e+=1){let t=pS({registry:l,rng:n,count:1,radius:.66,maskMin:.22,maskMax:.82,frontBias:.45,attempts:120});t&&(C9(s,new J(t.x,s7(t.x,t.z),t.z),n,{detail:r,height:Z(n,.95,1.5),yaw:Z(n,-.9,.9)+(t.x<n7.x?.3:-.3),lean:.07,palette:E9[N[e%N.length]??`fanCrimson`],glowStrength:.55}),b+=1,g+=1)}let ne=Math.round(5*i),P=[`spongeAmber`,`spongeViolet`];for(let e=0;e<ne;e+=1){let t=pS({registry:l,rng:n,count:1,radius:.74,maskMin:.2,maskMax:.84,frontBias:.5,attempts:120});t&&(x9(a,new J(t.x,s7(t.x,t.z),t.z),n,{detail:r,scale:Z(n,.62,.92),palette:E9[P[e%P.length]??`spongeAmber`],glowStrength:.5}),x+=1,g+=1)}let re=Math.round(38*i)+12,ie=[`mushroomGreen`,`mushroomAmber`,`mushroomRose`,`mushroomGreen`],ae=[{x:.35,z:5.55},{x:4.15,z:5.25},{x:-4.95,z:5.35},{x:6.05,z:2.65},{x:-6.25,z:4.4},{x:1.9,z:4.55},{x:-2.3,z:5.9},{x:3.6,z:-4.6},{x:-2.4,z:-4.9},{x:6.4,z:-1.4}];for(let e=0;e<re;e+=1){let t=ae[e%ae.length],r=n()*Math.PI*2,i=Math.sqrt(n())*1.35,o=t.x+Math.cos(r)*i,s=t.z+Math.sin(r)*i;i7(o,s)<.86||a7(o,s)>.72||fS(o,s)||Math.hypot(o-C,s-6.4)<1.15||(S9(a,new J(o,s7(o,s),s),n,{radius:Z(n,.2,.42),stem:Z(n,.14,.36),palette:E9[ie[Math.floor(n()*ie.length)]??`mushroomGreen`]}),S+=1,e%3==0&&(g+=1))}let F=[{x:-7.9,z:5.9,r:1.7,weight:1.1},{x:-5.6,z:7.4,r:1.5,weight:1},{x:-9.6,z:3.1,r:1.4,weight:.9},{x:6.9,z:5.6,r:1.75,weight:1.1},{x:5,z:7.7,r:1.5,weight:1},{x:9.2,z:2.6,r:1.45,weight:.9},{x:.2,z:8.9,r:1.25,weight:.72},{x:-7.5,z:1,r:1.5,weight:.86},{x:8.3,z:-2.6,r:1.6,weight:.86},{x:-1.8,z:7.6,r:1,weight:.55}],I=F.reduce((e,t)=>e+t.weight,0),oe=t.seagrassBlades,L=0,se=[_S,vS,yS];for(let e of F){let t=Math.round(oe*e.weight/I);for(let r=0;r<t;r+=1){let t=n()*Math.PI*2,r=Math.sqrt(n())*e.r,i=e.x+Math.cos(t)*r*1.15,a=e.z+Math.sin(t)*r*.82;i7(i,a)<.93||Math.hypot(i-C,a-6.4)<1.25||(wS(s,i,a,Z(n,.62,1.45),Z(n,.055,.09),n()*Math.PI*2,Z(n,.18,.65),4,n()*Math.PI*2,se,null,0),L+=1)}}let ce=[{x:-6.2,z:1.75,y:s7(-6.2,1.75)+3.5,count:5},{x:-4.75,z:1.95,y:s7(-4.75,1.95)+4.3,count:5},{x:4.95,z:-3,y:s7(4.95,-3)+1.55,count:5},{x:-6.2,z:-3.6,y:s7(-6.2,-3.6)+2.2,count:4},{x:5.65,z:3.45,y:s7(5.65,3.45)+1,count:4}];for(let e of ce){let i=Math.max(1,Math.round(e.count*(.55+.45*r)));for(let r=0;r<i;r+=1){let r=Z(n,1.9,3.3)*(t.tier===`low`?.8:1),i=n()*Math.PI*2,a=e.x+Z(n,-.42,.42),o=e.z+Z(n,-.38,.38),c=e.y+Z(n,-.15,.12),l=Math.cos(i),u=Math.sin(i),d=-u,f=[],p=n()*Math.PI*2,m=Z(n,.45,1.25)*(n()<.5?-1:1),h=Z(n,.1,.16);for(let e=0;e<=7;e+=1){let t=e/7,n=Math.sin(t*5.2+p)*.22*t,i=a+l*(m*t*t+n),g=o+u*(m*t*t+n*.6),_=c+r*t,v=h*(.55+.45*Math.sin(Math.min(1,t*2.1)*Math.PI*.5))*(.75+.25*Math.cos(t*7+p)),y=r*t*t*.16,b=CS.copy(bS).lerp(xS,Math.min(1,t*1.3)).lerp(SS,Math.max(0,t-.5)*1.4),x={x:-l*.4,y:.8,z:-u*.4};f.push([s.addVertex({x:i-d*v,y:_,z:g-l*v},x,b,y,p),s.addVertex({x:i+d*v,y:_,z:g+l*v},x,b,y,p+.2)])}for(let e=0;e<7;e+=1){let t=f[e],n=f[e+1];s.addQuad(t[0],t[1],n[1],n[0])}}}let le=new J(-3.95,s7(-3.95,3.7)+.55,3.25);for(let e=0;e<7;e+=1){let t=le.x+Z(n,-.32,.32),r=le.z+Z(n,-.2,.25),i=Z(n,.16,.34);v9(a,[new J(t,le.y-.1,r),new J(t+Z(n,-.1,.1),le.y+i,r+Z(n,-.1,.1))],{radial:5,radiusAt:e=>mx(.045,.065,e),colorAt:(e,t)=>t.copy(u9(`#7c2f45`)).lerp(u9(`#ffc2a1`),e),glowAt:(e,t)=>t.copy(u9(`#ffd38a`)).multiplyScalar(e*.8),swayAt:e=>e*.05,phase:e*1.7,capEnd:!0})}let ue=new oh;ue.name=`Tidefall / reef`;let de=new m1(m.geometry,u);de.name=`terrain`,de.matrixAutoUpdate=!1,ue.add(de);let fe=a.build(),pe=new m1(fe,u);pe.name=`coral-reef`,pe.matrixAutoUpdate=!1,ue.add(pe);let me=o.build(),he=new m1(me,d);he.name=`brain-corals`,he.matrixAutoUpdate=!1,ue.add(he);let ge=s.build(),_e=new m1(ge,f);_e.name=`soft-corals-seagrass-clam`,_e.matrixAutoUpdate=!1,ue.add(_e);let ve=c.build(),ye=new m1(ve,p);ye.name=`giant-clam-mantle`,ye.matrixAutoUpdate=!1,ue.add(ye),ue.updateMatrixWorld(!0);let be=new J(r7.x,s7(r7.x,r7.z)+1.9,r7.z);return console.info(`[Tidefall] reef built: ${g} colonies (staghorn ${_}, table ${v}, brain ${y}, fan ${b}, sponge ${x}, mushroom ${S}), ${L} seagrass blades, ${m.triangles} terrain tris, reef ${a.indexCount/3} tris, brain ${o.indexCount/3} tris, soft ${s.indexCount/3} tris, mantle ${c.indexCount/3} tris`),{group:ue,terrainMesh:de,reefMesh:pe,brainMesh:he,softMesh:_e,clamMantleMesh:ye,reefMaterial:u,brainMaterial:d,softMaterial:f,clamMaterial:p,terrainGeometry:m.geometry,reefGeometry:fe,brainGeometry:me,softGeometry:ge,clamMantleGeometry:ve,coralColonies:g,anemones:h,clam:T,archCenter:be,seagrassBlades:L,scatter:{staghorn:_,tables:v,brains:y,fans:b,sponges:x,mushrooms:S},dispose(){m.geometry.dispose(),fe.dispose(),me.dispose(),ge.dispose(),ve.dispose(),u.dispose(),d.dispose(),f.dispose(),p.dispose()}}}(this.shared,e),this.scene.add(this.reef.group),this.water=function(e,t,n){let r=new oh;r.name=`Tidefall / water`;let i=dx(0xceaba11),a=[],o=e=>(a.push(e),e),s=o(new b0(150,36,20)),c=o(new tv({name:`Tidefall / water column backdrop`,uniforms:{...tC(e)},vertexShader:nC,fragmentShader:rC,side:1,depthWrite:!1,depthTest:!1})),l=new m1(s,c);l.name=`backdrop`,l.renderOrder=-100,l.frustumCulled=!1,r.add(l);let u=o(new d_);u.setAttribute(`position`,new wg([-74,E5,-74,74,E5,-74,74,E5,74,-74,E5,74],3)),u.setIndex([0,2,1,0,3,2]),u.computeVertexNormals();let d=o(new tv({name:`Tidefall / rippling surface + Snell window`,uniforms:{...tC(e),uSurfaceBright:e.uSurfaceBright,uSurfaceLight:e.uSurfaceLight,uWaterY:e.uWaterY,uSurfaceDetail:{value:t.surfaceDetail}},vertexShader:iC,fragmentShader:aC,side:2,depthWrite:!1})),f=new m1(u,d);f.name=`surface`,f.renderOrder=2,f.frustumCulled=!1,r.add(f);let p=t.godRayCount,m=o(new y0(1,1));m.translate(0,-.5,0);let h=o(new tv({name:`Tidefall / god rays`,uniforms:{...tC(e),uShaftColor:e.uShaftColor,uShaftStrength:e.uShaftStrength,uSurfaceLight:e.uSurfaceLight},vertexShader:oC,fragmentShader:sC,transparent:!0,depthWrite:!1,blending:2,side:2})),g=new T1(m,h,p);g.name=`god-rays`,g.renderOrder=20,g.frustumCulled=!1,g.instanceMatrix.setUsage(lf);let _=[];for(let e=0;e<p;e+=1){let t=((e+.5)/p-.5)*22+Z(i,-1.4,1.4),n=Z(i,-8.5,6.5);_.push({x:t,z:n,seed:i(),strength:Z(i,.6,1.25)*(e%3==1?1.22:.86),width:Z(i,1.7,4.2),length:Z(i,15,20),tilt:Z(i,-.15,.15),drift:Z(i,.08,.22),phase:i()*Math.PI*2})}let v=new Y;for(let e=0;e<p;e+=1){let t=_[e];v.setRGB(t.seed,t.strength,1),g.setColorAt(e,v)}g.instanceColor&&(g.instanceColor.needsUpdate=!0),r.add(g);let y=new ah,b=new J,x=0,S=e=>{e.getWorldPosition(b);for(let e=0;e<p;e+=1){let t=_[e],n=Math.sin(x*t.drift+t.phase)*.55,r=t.x+n,i=t.z+Math.cos(x*t.drift*.7+t.phase)*.35,a=Math.atan2(b.x-r,b.z-i)+Math.sin(x*t.drift*.5+t.phase)*.18;y.position.set(r,E5+.4,i),y.rotation.set(0,a,t.tilt+Math.sin(x*t.drift*.6+t.phase)*.04),y.scale.set(t.width*(1+.1*Math.sin(x*.3+t.phase)),t.length,1),y.updateMatrix(),g.setMatrixAt(e,y.matrix)}g.instanceMatrix.needsUpdate=!0},C=t.snowParticles,w=new Float32Array(C*3),T=new Float32Array(C*4);for(let e=0;e<C;e+=1)w[e*3]=Z(i,-18,18),w[e*3+1]=Z(i,.7,E5-.3),w[e*3+2]=Z(i,-15,14),T[e*4]=i(),T[e*4+1]=Z(i,.9,2.9),T[e*4+2]=i(),T[e*4+3]=i();let E=o(new d_);E.setAttribute(`position`,new xg(w,3)),E.setAttribute(`aSeed`,new xg(T,4)),E.boundingSphere=new t_(new J(0,6,0),30);let D=o(new tv({name:`Tidefall / marine snow`,uniforms:{...tC(e),uPixelRatio:{value:n}},vertexShader:cC,fragmentShader:lC,transparent:!0,depthWrite:!1,blending:2})),O=new u0(E,D);O.name=`marine-snow`,O.frustumCulled=!1,O.renderOrder=10,r.add(O);let k=t.bubbleParticles,A=new Float32Array(k*3),j=new Float32Array(k*4),ee=[{x:2.85,z:6.15,weight:.2},{x:-5.3,z:2.15,weight:.17},{x:1.15,z:2.3,weight:.14},{x:-3.55,z:3.9,weight:.13},{x:4.9,z:-2.15,weight:.12},{x:-2,z:5.1,weight:.12},{x:.6,z:-2.3,weight:.12}],M=ee.reduce((e,t)=>e+t.weight,0);for(let e=0;e<k;e+=1){let t=i()*M,n=ee[0];for(let e of ee)if((t-=e.weight)<=0){n=e;break}let r=n.x+Z(i,-.32,.32),a=n.z+Z(i,-.28,.28);A[e*3]=r,A[e*3+1]=s7(r,a)+Z(i,.1,.8),A[e*3+2]=a,j[e*4]=i(),j[e*4+1]=i(),j[e*4+2]=Z(i,.05,.16),j[e*4+3]=i()}let te=o(new d_);te.setAttribute(`position`,new xg(A,3)),te.setAttribute(`aSeed`,new xg(j,4)),te.boundingSphere=new t_(new J(0,6,0),30);let N=o(new tv({name:`Tidefall / bubbles`,uniforms:{...tC(e),uPixelRatio:{value:n},uWaterY:e.uWaterY},vertexShader:uC,fragmentShader:dC,transparent:!0,depthWrite:!1,blending:2})),ne=new u0(te,N);ne.name=`bubbles`,ne.frustumCulled=!1,ne.renderOrder=12,r.add(ne);let P=t.planktonParticles,re=new Float32Array(P*3),ie=new Float32Array(P*4),ae=0,F=0;for(;ae<P&&F<P*12;){F+=1;let e=i()*Math.PI*2,t=i()**.72*12.5,n=n7.x+Math.cos(e)*t,r=n7.z+Math.sin(e)*t,a=s7(n,r);if(a<-3)continue;let o=a+Z(i,.35,4.6)+(i()<.22?Z(i,1,3.5):0);o>12.6-.8||(re[ae*3]=n,re[ae*3+1]=o,re[ae*3+2]=r,ie[ae*4]=i(),ie[ae*4+1]=Z(i,1.2,3.6),ie[ae*4+2]=i(),ie[ae*4+3]=i(),ae+=1)}let I=o(new d_);I.setAttribute(`position`,new xg(re.subarray(0,ae*3),3)),I.setAttribute(`aSeed`,new xg(ie.subarray(0,ae*4),4)),I.boundingSphere=new t_(new J(0,4,0),26);let oe=o(new tv({name:`Tidefall / bioluminescent plankton`,uniforms:{...tC(e),uPixelRatio:{value:n}},vertexShader:fC,fragmentShader:pC,transparent:!0,depthWrite:!1,blending:2})),L=new u0(I,oe);L.name=`bioluminescent-plankton`,L.frustumCulled=!1,L.renderOrder=15,r.add(L);let se=[c,d,h,D,N,oe],ce=[s,u,m,E,te,I];return{group:r,rayCount:p,updateRays(t){x=e.uTime.value,S(t)},dispose(){for(let e of ce)e.dispose();for(let e of se)e.dispose();a.length=0}}}(this.shared,e,1),this.scene.add(this.water.group);let t=this.reef.anemones[0];if(!t)throw Error(`TidefallScene: hero anemone missing.`);this.fish=function(e,t,n){let r=dx(0xf15a9001),i=new oh;i.name=`Tidefall / fish`;let a=[],o=[],s=[],c=C7(e,t.fishPerSchool,{id:`anthias`,colors:[`#ff8a3d`,`#ff9b47`,`#ff7a36`,`#f5a24e`,`#ffb15b`,`#d88fcb`,`#ed7d5e`],scaleMin:.38,scaleMax:.54,targetRadiusX:2.9,targetRadiusZ:2.5,targetHeight:4.35,targetSpeed:.2,preferredSpeed:1.25,maxSpeed:2.7,separationRadius:.62},r),l=C7(e,t.fishPerSchool,{id:`chromis`,colors:[`#7fe6d5`,`#5cd2d6`,`#9ff0db`,`#4cbfd0`,`#a8f1df`,`#63d4bd`],scaleMin:.34,scaleMax:.46,targetRadiusX:3.7,targetRadiusZ:3,targetHeight:6.05,targetSpeed:.155,preferredSpeed:1.05,maxSpeed:2.35,separationRadius:.55},r);a.push(c,l);for(let e of a)i.add(e.mesh),s.push(e);let u=(t,n,a,c)=>{let l=function(e,t,n,r,i,a){let o=x5(n,{mode:e===`puffer`?`puffer`:`fish`,swimAmp:a.amp,swimFreq:a.freq,phase:i()*Math.PI*2,fogDensity:.018,glowBoost:.3}),s=new m1(t.geometry,o);s.name=`fish-${e}`,s.scale.setScalar(a.scale),s.frustumCulled=!1;let c=new J,l=new J,u=new J,d=new sp,f=new sp;return{mesh:s,update(e){let t=1-.3*e.night,n=e.elapsed*t;r9(r,n,e.night,e.current,c),r9(r,n+.22,e.night,e.current,l),u.subVectors(l,c),u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize(),d.setFromUnitVectors(g7,u);let i=Math.sin(n*1.9+r.phase)*.2+(r.direction>0?-.12:.12);f.setFromAxisAngle(x7,i),d.multiply(f),s.position.copy(c),s.quaternion.copy(d)},dispose(){t.geometry.dispose(),o.dispose()}}}(t,n(),e,a,r,c);return i.add(l.mesh),o.push(l),s.push(l),l},d=[{cx:n7.x,cz:n7.z,rx:5.4,rz:4.8,height:4.2,bob:.45,speed:.15,phase:.4,direction:1,tilt:1},{cx:n7.x,cz:n7.z,rx:5,rz:5.2,height:4.55,bob:.5,speed:.15,phase:.55,direction:1,tilt:1},{cx:n7.x,cz:n7.z,rx:5.9,rz:5,height:3.7,bob:.4,speed:.12,phase:3.5,direction:1,tilt:1},{cx:n7.x,cz:n7.z,rx:5.55,rz:5.4,height:4,bob:.5,speed:.12,phase:3.65,direction:1,tilt:1},{cx:n7.x,cz:n7.z,rx:6.7,rz:5.6,height:5.15,bob:.55,speed:.095,phase:5.1,direction:-1,tilt:1}];for(let e of d)u(`tang`,()=>E7(r),e,{amp:.11,freq:6.8,scale:.86});let f=[{cx:n7.x,cz:n7.z,rx:4.2,rz:3.9,height:3.25,bob:.38,speed:.135,phase:1.1,direction:1,tilt:1},{cx:n7.x,cz:n7.z,rx:4.4,rz:4,height:3.45,bob:.36,speed:.135,phase:1.32,direction:1,tilt:1},{cx:n7.x,cz:n7.z,rx:4.8,rz:4.4,height:2.75,bob:.32,speed:.11,phase:4.15,direction:-1,tilt:1},{cx:n7.x,cz:n7.z,rx:4.55,rz:4.2,height:2.95,bob:.32,speed:.11,phase:4.02,direction:-1,tilt:1}];for(let e of f)u(`butterfly`,()=>e9(r),e,{amp:.095,freq:7.3,scale:.95});let p=[{cx:n7.x,cz:n7.z,rx:6.6,rz:6,height:3.05,bob:.5,speed:.088,phase:2.05,direction:1,tilt:1},{cx:n7.x,cz:n7.z,rx:7,rz:5.8,height:2.35,bob:.42,speed:.072,phase:5.35,direction:-1,tilt:1}];for(let e of p)u(`parrot`,()=>t9(r),e,{amp:.125,freq:4.9,scale:1});u(`puffer`,()=>function(e){let t=new T5({swim:!0}),n=Q(`#e0ae5b`),r=Q(`#f8e8be`),i=Q(`#3b2b22`),a=Q(`#f2c66e`);f7(t,[{z:.27,rx:.03,ry:.04},{z:.21,rx:.13,ry:.14,cy:.01},{z:.1,rx:.215,ry:.225,cy:.015},{z:-.05,rx:.225,ry:.235,cy:.01},{z:-.17,rx:.16,ry:.17,cy:0},{z:-.25,rx:.065,ry:.075},{z:-.29,rx:.03,ry:.04}],14,(e,t,a,o)=>{let s=Math.sin(t*9+a*2.7+o*33)*Math.sin(o*47+e*5),c=e>0?u7.copy(n).lerp(Q(`#b6813f`),e*.65):u7.copy(r).lerp(n,-e*.55);return s>.58&&(c=c.lerp(i,.78)),c},e=>h7(e)*.55),w7(t,-.27,-.41,.13,.1,a,Q(`#c79548`)),T7(t,[{x:0,y:.19,z:-.06},{x:0,y:.3,z:-.19},{x:0,y:.11,z:-.23}],{x:0,y:.3,z:1},a,.35),T7(t,[{x:0,y:-.2,z:-.05},{x:0,y:-.3,z:-.18},{x:0,y:-.1,z:-.23}],{x:0,y:-.3,z:1},a,.35);for(let e of[1,-1]){T7(t,[{x:e*.19,y:0,z:.1},{x:e*.35,y:.02,z:0},{x:e*.29,y:-.04,z:-.09}],{x:e*.4,y:-.1,z:1},a,.06,1),m7(t,e*.185,.085,.13,e,.038,Q(`#f4bf4c`),0);for(let n=0;n<12;n+=1){let r=n/12*Math.PI*2+(e>0?.2:-.2),a=-.18+n%4*.105,o=Math.cos(r),s=Math.sin(r),c=.19+n%3*.018,l=e*Math.abs(o)*c*.86+e*.025,u=s*c*.9+.015;if(s<-.35)continue;let d=l+e*Math.abs(o)*.085,f=u+s*.08,p=d7(t)({x:l,y:u,z:a},{x:e*o,y:s,z:.2},i,h7(a)*.5,0),m=d7(t)({x:d,y:f,z:a-.02},{x:e*o,y:s,z:.2},Q(`#6b5138`),h7(a)*.5,0),h=d7(t)({x:l,y:u+.02,z:a+.03},{x:e*o,y:s,z:.2},i,h7(a)*.5,0);t.addTri(p,h,m)}}return{geometry:t.build(),material:void 0}}(r),{cx:2,cz:3.1,rx:1.55,rz:1.25,height:2.55,bob:.28,speed:.19,phase:.6,direction:1,tilt:1},{amp:.065,freq:4.2,scale:.95});for(let t=0;t<2;t+=1){let a=n9(r),c=x5(e,{mode:`fish`,swimAmp:.085,swimFreq:8,phase:r()*Math.PI*2,fogDensity:.016,glowBoost:.3}),l=new m1(a.geometry,c);l.name=`clownfish-${t}`,l.scale.setScalar(t===0?.9:.74),l.frustumCulled=!1;let u=t===0?.2:Math.PI+.55,d=n,f=new J,p=new J,m=new J,h=new sp,g=new sp,_={mesh:l,update(e){let t=1.25-.5*e.night,n=e.elapsed*t+u,r=d.radius*(.74-.24*e.night),i=Math.sin(n*2.3)*.1,a=(e,t)=>{let n=r*(1+.18*Math.sin(e*2+u));t.set(d.center.x+Math.cos(e)*n*1.08,d.center.y+.18+Math.sin(e*2+.4)*.13+i*.3,d.center.z+Math.sin(e)*n*.82)},o=n*.9;a(o,f),a(o+.28,p),m.subVectors(p,f),m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize(),h.setFromUnitVectors(g7,m),g.setFromAxisAngle(x7,Math.sin(n*2.2)*.22),h.multiply(g),l.position.copy(f),l.quaternion.copy(h)},dispose(){a.geometry.dispose(),c.dispose()}};i.add(l),o.push(_),s.push(_)}return{group:i,actors:o,schools:a,fishCount:a.reduce((e,t)=>e+t.count,0)+o.length,update(e,t){for(let n of a)n.update(e,t);let n={elapsed:t.elapsed,night:t.night,current:t.current};for(let e of o)e.update(n)},dispose(){for(let e of s)e.dispose();i.clear()}}}(this.shared,e,t),this.scene.add(this.fish.group),this.creatures=function(e,t){let n=dx(0x6daa7a11),r=new oh;r.name=`Tidefall / creatures`;let i=[],a=[],o=(e,t,n,o)=>{e.frustumCulled=!1,e.scale.setScalar(o.scale),r.add(e),a.push({mesh:e,material:t,geometry:n,...o}),i.push(t,n)},s=function(){let e=new T5({swim:!0}),t=i9(`#0f2437`),n=i9(`#193e58`),r=i9(`#9ebbc8`),i=i9(`#2a5870`),a=i9(`#e9eff1`),o=i9(`#aabec9`),s=(e,s,c)=>{let l=Math.abs(e),u=e*2.08,d=.98-1.35*l**1.22-.05*Math.sin(l*Math.PI)-s*(1.48*(1-l**1.75)+.02),f=1+1.7*Math.exp(-((l/.21)**2))+.35*Math.exp(-(((s-.35)/.22)**2))*(1-l),p=.17*(1-l**1.55)*Math.max(0,Math.sin(Math.PI*Math.min(1,s*1.02+.02)))**.62*f,m=.035*Math.cos(e*Math.PI*.5)+.02,h=c?m+p*.58:m-p*.5,g=.2*e,_=c?c9(g,1,.16):c9(g*.7,-1,.08),v;if(c){v=s9.copy(t).lerp(n,px(.25+.55*s+.2*Math.sin(e*3.1)));let a=(l-.34)/.15,o=(s-.26)/.19,c=Math.exp(-(a*a+o*o)*1.4);v.lerp(r,hx(.32,.7,c)*.86);let u=Math.exp(-(((l-.52)/.19)**2)-((s-.2)/.1)**2);v.lerp(r,hx(.45,.8,u)*.45),l>.86&&v.lerp(i,(l-.86)*4.2*.5),v.lerp(t,Math.exp(-((l/.14)**2))*.45*(1-s))}else v=s9.copy(a).lerp(o,px((l-.45)*1.1+s*.26)),l>.82&&v.lerp(i,px((l-.82)/.18)*.72),l<.12&&s>.24&&s<.62&&Math.sin((s-.24)/.38*Math.PI*5)>.45&&v.lerp(t,.72),s<.055&&l<.2&&v.lerp(t,.42);return{p:{x:u,y:h,z:d},n:_,color:v}};for(let t of[!0,!1]){let n=[];for(let r=0;r<=8;r+=1){let i=r/8,a=[];for(let n=0;n<=26;n+=1){let r=n/26*2-1,o=s(r,i,t),c=Math.abs(r)**1.15;a.push(e.addVertex(o.p,o.n,o.color,0,0,null,0,0,0,c,0,0))}n.push(a)}for(let r=0;r<8;r+=1){let i=n[r],a=n[r+1];for(let n=0;n<26;n+=1)t?e.addQuad(i[n],i[n+1],a[n+1],a[n]):e.addQuad(i[n+1],i[n],a[n],a[n+1])}}for(let t of[-1,1]){let r=[[t*.1,.075,.94],[t*.33,.055,.82],[t*.44,0,1.12],[t*.34,-.02,1.4],[t*.25,.025,1.17],[t*.1,.055,1.04]],i=(t,n,r,i)=>{let a=t.map(([t,a,o])=>e.addVertex({x:t,y:a+i,z:o},n,r,0,0,null,0,0,0,0,0,0));e.addTri(a[0],a[1],a[2]),e.addTri(a[0],a[2],a[3]),e.addTri(a[0],a[3],a[4]),e.addTri(a[0],a[4],a[5])};i(r,c9(t*.2,1,.1),n,0),i(r,c9(t*.1,-1,.1),a,-.035)}for(let t of[-1,1]){let n={x:t*.36,y:.055,z:.66},r=i9(`#050b12`),i={x:t,y:.3,z:.1},a=e.addVertex(n,i,r,0,0,null,0,0,0,0,0,0),o=[];for(let a=0;a<6;a+=1){let s=a/6*Math.PI*2;o.push(e.addVertex({x:n.x+t*.005,y:n.y+Math.sin(s)*.035,z:n.z+Math.cos(s)*.05},i,r,0,0,null,0,0,0,0,0,0))}for(let t=0;t<6;t+=1)e.addTri(a,o[t],o[(t+1)%6])}let c=i9(`#39566b`);for(let t of[!1,!0])for(let n=0;n<10;n+=1){let r=n/10,i=(n+1)/10,a=-.44-r*1.72,o=-.44-i*1.72,s=-.02-.14*r*r+Math.sin(r*4.2)*.04,l=-.02-.14*i*i+Math.sin(i*4.2)*.04,u=.07*(1-r)**.85+.006,d=.07*(1-i)**.85+.006,f=(t,n,r,i,a,o)=>e.addVertex({x:t,y:n,z:r},{x:i,y:a,z:o},c,0,0,null,0,0,0,0,0,0);if(t){let t=f(0,s+u,a,1,0,0),n=f(0,s-u,a,1,0,0),r=f(0,l-d,o,1,0,0),i=f(0,l+d,o,1,0,0);e.addQuad(t,n,r,i)}else{let t=f(-u,s,a,0,1,0),n=f(u,s,a,0,1,0),r=f(d,l,o,0,1,0),i=f(-d,l,o,0,1,0);e.addQuad(t,n,r,i)}}return e.build()}(),c=x5(e,{mode:`manta`,swimAmp:.4,swimFreq:2.05,phase:.4,fogDensity:.014,glowBoost:.5}),l=new m1(s,c);l.name=`manta-ray`,o(l,c,s,{cx:n7.x-.3,cz:n7.z-.4,rx:6.3,rz:4.6,height:7.45,speed:.062,phase:1.05,direction:1,scale:.98,nightDrop:.75,bank:-.24,bob:.38});let u=function(){let e=new T5({swim:!0}),t=(t,n,r,i,a,o,s,c=0,l=0)=>e.addVertex({x:t,y:n,z:r},{x:i,y:a,z:o},s,0,0,null,0,0,0,c,l,0),n=i9(`#787445`),r=i9(`#b68e4b`),i=i9(`#5c4d2e`),a=i9(`#d8bc7c`),o=i9(`#403a22`),s=i9(`#ead8ad`),c=i9(`#c8b184`),l=i9(`#7d7d4b`),u=i9(`#e8dcb2`),d=i9(`#d9c48b`),f=[.2,.42,.64,.82,.94,1],p=e=>.01+.3*Math.sqrt(Math.max(0,1-e*e*.985))-.03*e**4,m=(e,t)=>({x:Math.cos(e)*.43*t,y:p(t)+.03*Math.exp(-((Math.cos(e)*t*.43/.11)**2))*(.4+.6*t),z:Math.sin(e)*.61*t-.02}),h=r.clone().lerp(n,.45),g=t(0,p(0)+.03,-.02,0,1,0,h,0,0),_=[];for(let e=0;e<f.length;e+=1){let o=f[e],s=[];for(let e=0;e<20;e+=1){let c=e/20*Math.PI*2,l=m(c,o),u=c9(Math.cos(c)*o*1.25,1.05,Math.sin(c)*o*.85),d=Math.sin(c*4+Math.floor(o*4.2)*1.5)*.5+.5,f=Math.sin(c*8-o*7)*.5+.5,p;o<.3?p=s9.copy(r).lerp(n,d*.5):(p=s9.copy(n).lerp(i,hx(.35,.85,d)*.55),p.lerp(r,hx(.45,.9,f)*.45)),o>.9&&(p=s9.copy(a).lerp(r,.25+.2*Math.sin(c*11))),o>.82&&o<.9&&p.lerp(i,.35),s.push(t(l.x,l.y,l.z,u.x,u.y,u.z,p,0,0))}_.push(s)}let v=_[0];for(let t=0;t<20;t+=1){let n=(t+1)%20;e.addTri(g,v[n],v[t])}for(let t=0;t<_.length-1;t+=1){let n=_[t],r=_[t+1];for(let t=0;t<20;t+=1){let i=(t+1)%20;e.addQuad(n[t],n[i],r[i],r[t])}}let y=[.35,.7,1],b=t(0,0,-.02,0,-1,0,s,0,0),x=[];for(let e=0;e<y.length;e+=1){let n=y[e],r=[];for(let e=0;e<20;e+=1){let i=e/20*Math.PI*2,a=m(i,n),o=.005-.085*Math.sqrt(Math.max(.1,1-n*n)),l=s9.copy(s).lerp(c,n*.55+.12*Math.sin(i*9));r.push(t(a.x*.94,o,a.z,Math.cos(i)*.3,-1,Math.sin(i)*.25,l,0,0))}x.push(r)}let S=x[0];for(let t=0;t<20;t+=1){let n=(t+1)%20;e.addTri(b,S[t],S[n])}for(let t=0;t<x.length-1;t+=1){let n=x[t],r=x[t+1];for(let t=0;t<20;t+=1){let i=(t+1)%20;e.addQuad(n[t],r[t],r[i],n[i])}}f7(e,[{z:.46,rx:.15,ry:.105,cy:.015},{z:.63,rx:.135,ry:.098,cy:.02},{z:.77,rx:.12,ry:.098,cy:.02},{z:.88,rx:.092,ry:.082,cy:.01},{z:.955,rx:.045,ry:.05,cy:-.005}],11,(e,t,n,r)=>r>.9?s9.copy(d).lerp(u,.3):e>-.15?s9.copy(l).lerp(i9(`#98925f`),e*.4).lerp(d,.12):s9.copy(u).lerp(i9(`#c9bb90`),-e*.45),()=>0);for(let n of[1,-1]){let r={x:n*.1,y:.045,z:.845},i={x:n,y:.2,z:.12},a=t(r.x+n*.006,r.y,r.z,i.x,i.y,i.z,i9(`#070a0c`),0,0),o=[];for(let e=0;e<7;e+=1){let a=e/7*Math.PI*2;o.push(t(r.x+n*.005,r.y+Math.sin(a)*.03,r.z+Math.cos(a)*.036,i.x,i.y,i.z,i9(`#c59d52`),0,0))}for(let t=0;t<7;t+=1)e.addTri(a,o[t],o[(t+1)%7])}let C=(n,r)=>{let i=[],a=[];for(let e=0;e<=7;e+=1){let u=e/7,d=[],f=[];for(let e=0;e<=3;e+=1){let i=e/3,a,p,m,h,g,_;r?(a=n*(.27+u*1.02),p=.38-u*.44-u*u*.34,m=.31*(1-u*.9)+.018,h=0-u*.11+.07*Math.sin(Math.PI*Math.min(1,u)),g=.036*(1-u)**.55+.004,_=u**1.25):(a=n*(.22+u*.38),p=-.39-u*.28,m=.24*(1-u*.86)+.015,h=-.01-u*.04,g=.028*(1-u)**.5+.004,_=u**1.2*.62);let v=p-i*m,y=.02*Math.sin(i*Math.PI)*(1-u*.5),b=.5+.5*Math.sin(u*17+i*9+(r?.5:2.2)),x=s9.copy(r?l:i9(`#6f6d42`)).lerp(i9(`#a89858`),b*.45).lerp(o,hx(.62,.9,Math.sin(u*23+i*14)*.5+.5)*.5),S=s9.copy(s).lerp(c,.25+b*.35),C=n*.12;d.push(t(a,h+g+y,v,C,.95,.22*i,x,_,0)),f.push(t(a,h-g+y,v,C,-.95,.22*i,S,_,0))}i.push(d),a.push(f)}for(let t=0;t<7;t+=1){let r=i[t],o=i[t+1],s=a[t],c=a[t+1];for(let t=0;t<3;t+=1)n>0?(e.addQuad(r[t],r[t+1],o[t+1],o[t]),e.addQuad(s[t+1],s[t],c[t],c[t+1])):(e.addQuad(r[t+1],r[t],o[t],o[t+1]),e.addQuad(s[t],s[t+1],c[t+1],c[t]))}for(let t=0;t<3;t+=1){let n=i[7][t],r=i[7][t+1],o=a[7][t],s=a[7][t+1];e.addQuad(n,r,s,o)}};C(1,!0),C(-1,!0),C(1,!1),C(-1,!1);let w=i9(`#6d6a40`);for(let n=0;n<4;n+=1){let r=n/4,i=(n+1)/4,a=-.58-r*.28,o=-.58-i*.28,s=.055*(1-r*.85),l=.055*(1-i*.85),u=.01-r*.03,d=.01-i*.03,f=t(-s,u,a,0,1,-.3,w),p=t(s,u,a,0,1,-.3,w),m=t(l,d,o,0,1,-.3,w),h=t(-l,d,o,0,1,-.3,w);e.addQuad(f,p,m,h);let g=t(-s,u-.025,a,0,-1,-.3,c),_=t(s,u-.025,a,0,-1,-.3,c),v=t(l,d-.02,o,0,-1,-.3,c),y=t(-l,d-.02,o,0,-1,-.3,c);e.addQuad(g,_,v,y)}return e.build()}(),d=x5(e,{mode:`turtle`,swimAmp:.34,swimFreq:1.75,phase:.35,fogDensity:.014,glowBoost:.4}),f=new m1(u,d);f.name=`green-sea-turtle`,o(f,d,u,{cx:n7.x+.2,cz:n7.z+.4,rx:5.3,rz:4.1,height:4.35,speed:.088,phase:.55,direction:1,scale:.92,nightDrop:.65,bank:-.16,bob:.24});let p=l9(`#3bb8e8`,`#ff8fdf`,`#f1fbff`),m=l9(`#7568f2`,`#62f2ff`,`#e4f8ff`),h=[{x:-3.7,z:1.9,baseY:6.6,rise:.17,scale:1.2,violet:!1,rangeLo:1.8,rangeHi:10.3},{x:3.25,z:1.1,baseY:7.9,rise:.14,scale:.96,violet:!0,rangeLo:2,rangeHi:10.5},{x:.65,z:-1.2,baseY:8.8,rise:.15,scale:.82,violet:!1,rangeLo:2.4,rangeHi:10.6},{x:-1.2,z:3.3,baseY:4,rise:.19,scale:.9,violet:!0,rangeLo:1.6,rangeHi:9.8},{x:5.2,z:-1.8,baseY:6.1,rise:.16,scale:1.08,violet:!1,rangeLo:2,rangeHi:10.4},{x:-5.8,z:-2.2,baseY:5.2,rise:.13,scale:1,violet:!0,rangeLo:2.2,rangeHi:10.2},{x:1.6,z:-3.8,baseY:4.6,rise:.2,scale:.74,violet:!1,rangeLo:1.8,rangeHi:9.9}],g=[],_=Math.min(t.jellyfishCount,h.length);for(let t=0;t<_;t+=1){let i=h[t],a=i.violet?m:p,o=w5(e,n()*Math.PI*2),s=new m1(a,o);s.name=`moon-jelly-${t}`,s.frustumCulled=!1,s.visible=!1,r.add(s),g.push({mesh:s,material:o,geometry:a,x:i.x,z:i.z,baseY:i.baseY,rise:i.rise,rangeLo:i.rangeLo,rangeHi:i.rangeHi,swayAmp:Z(n,.35,.95),swayZoom:Z(n,.08,.18),phase:n()*Math.PI*2,scale:i.scale,tilt:Z(n,-.22,.22)})}let v=new J,y=new J,b=new J,x=new sp,S=new sp,C=(e,t,n,r,i)=>{let a=1-.16*r.night;n.set(e.cx+Math.cos(t)*e.rx*a+Math.sin(t*2.2+e.phase)*(.22+r.current*.35),e.height-r.night*i+Math.sin(t*2+e.phase)*e.bob+Math.cos(t*3.1)*.12,e.cz+Math.sin(t)*e.rz*a+1.7+Math.cos(t*2+e.phase)*.24)};return{group:r,jellyfishCount:_,update(e){for(let t of a){let n=(1-.26*e.night)*(.92+e.current*.16),r=e.elapsed*t.speed*t.direction*n+t.phase;if(C(t,r,v,e,t.nightDrop),C(t,r+.16*t.direction,y,e,t.nightDrop),b.subVectors(y,v),b.lengthSq()<1e-8&&b.set(1,0,0),b.normalize(),x.setFromUnitVectors(a9,b),t.mesh.name===`green-sea-turtle`){let n=new pm(0,Math.atan2(b.x,b.z),Math.sin(e.elapsed*.7+t.phase)*.06+t.bank,`YXZ`);x.setFromEuler(n),v.y+=Math.sin(e.elapsed*.9+t.phase)*.08}S.setFromAxisAngle(o9,t.bank+Math.sin(e.elapsed*.42+t.phase)*.08),x.multiply(S),t.mesh.position.copy(v),t.mesh.quaternion.copy(x)}let t=hx(.22,.85,e.night);for(let n of g){let r=e.elapsed,i=n.rangeHi-n.rangeLo,a=n.rangeLo+((n.baseY-n.rangeLo+r*n.rise)%i+i)%i,o=hx(n.rangeLo,n.rangeLo+1,a)*(1-hx(n.rangeHi-1.2,n.rangeHi,a));n.mesh.visible=t*o>.012,n.material.uniforms.uJellyT.value=t*o,n.mesh.position.set(n.x+Math.sin(r*.21+n.phase)*n.swayAmp+Math.sin(r*.53+n.phase*2)*.22,a,n.z+Math.cos(r*.17+n.phase*1.4)*n.swayAmp*.8),n.mesh.rotation.set(Math.sin(r*.34+n.phase)*.18+n.tilt*.5,r*.07+n.phase,Math.cos(r*.29+n.phase)*.16+n.tilt);let s=n.scale*(1+.04*Math.sin(r*1.45+n.phase));n.mesh.scale.setScalar(s)}},dispose(){for(let e of i)e.dispose();for(let e of g)e.material.dispose();p.dispose(),m.dispose(),r.clear()}}}(this.shared,e),this.scene.add(this.creatures.group),this.stats={fish:this.fish.fishCount,coralColonies:this.reef.coralColonies,jellyfish:this.creatures.jellyfishCount,godRays:this.water.rayCount,seagrass:this.reef.seagrassBlades};let n=this.atmosphere;r5(10.4,n),o5(n,this.shared,10.4),this.updateCamera(0,0,!0),this.wakeTarget.copy(hC),this.wakePoint.copy(hC)}setViewport(e,t){let n=Math.max(.2,e/Math.max(1,t));this.viewportAspect=n,this.camera.aspect=n,this.updateProjection(),this.updateCamera(0,0,!0)}setPixelRatio(e){let t=this.water.group;for(let n of t.children)if(n instanceof u0){let t=n.material;t.uniforms.uPixelRatio&&(t.uniforms.uPixelRatio.value=e)}}updateProjection(){let e=fx(.92-this.viewportAspect,0,.6);this.camera.fov=52+e*23,this.camera.updateProjectionMatrix()}setReducedMotion(e){this.reducedMotion=e,this.shared.uReducedMotion.value=+!!e}orbitBy(e){this.orbitAzimuth+=e;let t=Math.PI*2;this.orbitAzimuth=((this.orbitAzimuth+Math.PI)%t+t)%t-Math.PI}orbitByDrag(e,t){this.orbitAzimuth-=e*.0048,this.orbitElevation=fx(this.orbitElevation+t*.0032,-.13,.3)}zoomBy(e){this.orbitDistance=fx(this.orbitDistance+e,-5.2,5.6)}pulseWake(e,t){let n=new op(e,t);this.raycaster.setFromCamera(n,this.camera);let r=this.raycaster.ray.origin,i=this.raycaster.ray.direction;this.wakeFocusScratch.copy(hC).sub(r);let a=fx(this.wakeFocusScratch.dot(i),5,30);this.wakeTarget.copy(r).addScaledVector(i,a),this.wakeTarget.x=fx(this.wakeTarget.x,-14,14),this.wakeTarget.z=fx(this.wakeTarget.z,-10,12),this.wakeTarget.y=fx(this.wakeTarget.y,.8,10.5),this.wakeStrength=Math.min(1,Math.max(this.wakeStrength,.88)+.12)}updateCamera(e,t,n){let r=1+fx(.92-this.viewportAspect,0,.6)*.7,i=+!this.reducedMotion,a=i*(Math.sin(t*.052)*.032+Math.sin(t*.021+.7)*.017),o=i*Math.sin(t*.083+.4)*.012,s=i*Math.sin(t*.39)*.07,c=i*Math.sin(t*.27+1.1)*.035,l=i*Math.sin(t*.19+.2)*.02,u=this.orbitAzimuth+a,d=fx(this.baseElevation+this.orbitElevation+o,.04,.54),f=(this.baseDistance+this.orbitDistance)*r,p=mC.y+c;if(n||!this.cameraInitialized)this.smoothAzimuth=u,this.smoothElevation=d,this.smoothDistance=f,this.smoothFocusY=p,this.cameraInitialized=!0;else{let t=1-Math.exp(-e*6.5);this.smoothAzimuth+=(u-this.smoothAzimuth)*t,this.smoothElevation+=(d-this.smoothElevation)*t,this.smoothDistance+=(f-this.smoothDistance)*t,this.smoothFocusY+=(p-this.smoothFocusY)*t}let m=this.baseAzimuth+this.smoothAzimuth,h=this.smoothElevation,g=Math.cos(h),_=this.smoothDistance,v=mC.x+l*.4,y=this.smoothFocusY,b=mC.z;this.camera.position.set(v+Math.sin(m)*g*_,y+Math.sin(h)*_+s,b+Math.cos(m)*g*_),this.camera.lookAt(v,y+.04,b),this.camera.updateMatrixWorld(),this.cameraMatrixScratch.length=0;for(let e=0;e<16;e+=1)this.cameraMatrixScratch.push(this.camera.matrixWorld.elements[e]??0)}update(e,t,n){this.reducedMotion=n.reducedMotion;let r=this.shared;r.uTime.value=t,r.uCurrent.value=fx(n.current,0,1),r.uReducedMotion.value=+!!n.reducedMotion,this.wakeStrength*=Math.exp(-e*1.15),this.wakeStrength<.004&&(this.wakeStrength=0),this.wakePoint.lerp(this.wakeTarget,1-Math.exp(-e*9)),r.uWake.value.set(this.wakePoint.x,this.wakePoint.y,this.wakePoint.z,this.wakeStrength),this.wakeDistance=this.wakePoint.distanceTo(this.camera.position),r5(n.hour,this.atmosphere),o5(this.atmosphere,r,n.hour),this.updateCamera(e,t,!1),this.water.updateRays(this.camera);let i={elapsed:t,night:this.atmosphere.night,current:r.uCurrent.value,wakePosition:this.wakePoint,wakeStrength:this.wakeStrength};this.fish.update(e,i),this.creatures.update({elapsed:t,night:this.atmosphere.night,current:r.uCurrent.value})}getWakeStrength(){return this.wakeStrength}getWakeDistance(){return this.wakeDistance}getCameraMatrix(){return this.cameraMatrixScratch}getCameraIdleEnabled(){return!this.reducedMotion}getExposure(){return this.atmosphere.exposure}getBloomStrength(){return this.atmosphere.bloomStrength}getNightAmount(){return this.atmosphere.night}dispose(){this.fish.dispose(),this.creatures.dispose(),this.water.dispose(),this.reef.dispose(),this.causticTexture.dispose(),this.scene.clear()}},_C=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,vC=`
  uniform sampler2D uSource;
  uniform vec2 uTexel;
  uniform float uThreshold;
  uniform float uKnee;
  varying vec2 vUv;

  vec3 fetch(vec2 uv) {
    vec3 c = texture2D(uSource, uv).rgb;
    // Clamp fireflies before filtering.
    float m = max(c.r, max(c.g, c.b));
    return c * min(1.0, 12.0 / max(m, 1.0));
  }

  void main() {
    vec3 c = fetch(vUv + uTexel * vec2(-0.5, -0.5));
    c += fetch(vUv + uTexel * vec2(0.5, -0.5));
    c += fetch(vUv + uTexel * vec2(-0.5, 0.5));
    c += fetch(vUv + uTexel * vec2(0.5, 0.5));
    c *= 0.25;
    float br = max(c.r, max(c.g, c.b));
    float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = soft * soft / (4.0 * uKnee + 1e-4);
    float contribution = max(soft, br - uThreshold) / max(br, 1e-4);
    gl_FragColor = vec4(c * contribution, 1.0);
  }
`,yC=`
  uniform sampler2D uSource;
  uniform vec2 uDirection;
  varying vec2 vUv;

  void main() {
    vec3 c = texture2D(uSource, vUv).rgb * 0.227027;
    c += texture2D(uSource, vUv + uDirection * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(uSource, vUv - uDirection * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(uSource, vUv + uDirection * 3.2307692308).rgb * 0.0702702703;
    c += texture2D(uSource, vUv - uDirection * 3.2307692308).rgb * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }
`,bC=`
  uniform sampler2D uScene;
  uniform sampler2D uBloom;
  uniform float uBloomOn;
  uniform float uBloomStrength;
  uniform float uExposure;
  uniform float uTime;
  uniform float uNight;
  uniform float uReducedMotion;
  uniform float uAspect;
  varying vec2 vUv;

  vec3 aces(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  }

  vec3 linearToSRGB(vec3 c) {
    vec3 higher = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
    vec3 lower = c * 12.92;
    return mix(lower, higher, step(vec3(0.0031308), c));
  }

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = vUv;
    // A barely perceptible water sway on the lens, disabled for reduced motion.
    float lens = (1.0 - uReducedMotion) * 0.00055;
    uv.x += sin(uv.y * 17.0 + uTime * 0.37) * lens;
    uv.y += cos(uv.x * 13.0 + uTime * 0.29) * lens * 0.7;

    vec3 col = texture2D(uScene, uv).rgb;
    if (uBloomOn > 0.5) {
      vec3 bloom = texture2D(uBloom, uv).rgb;
      // Slight chromatic fringe on the bloom adds a glassy aqueous feel.
      vec2 off = (uv - 0.5) * 0.006;
      bloom.r = texture2D(uBloom, uv + off).r;
      bloom.b = texture2D(uBloom, uv - off).b;
      float strength = uBloomStrength * mix(0.72, 1.18, uNight);
      col += bloom * strength * 0.78;
    }

    col *= uExposure;
    col = aces(col);

    // Filmic grade in display space: cool shadows, warm highlights, soft S-curve.
    col = linearToSRGB(col);
    float displayLuma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(displayLuma), col, 1.14);
    col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col += vec3(-0.012, 0.002, 0.022) * (1.0 - smoothstep(0.0, 0.42, luma));
    col += vec3(0.018, 0.008, -0.012) * smoothstep(0.55, 1.0, luma);
    // Daytime water leans slightly teal; night keeps ink-blue shadows.
    col = mix(col, col * vec3(0.96, 1.03, 1.035), (1.0 - uNight) * 0.5);

    vec2 centered = (vUv - 0.5) * vec2(uAspect, 1.0);
    float vig = smoothstep(1.16, 0.36, length(centered));
    col *= mix(1.0, vig, 0.36);

    float grain = hash12(vUv * vec2(1920.0, 1080.0) + fract(uTime * 7.31) * 91.7) - 0.5;
    col += grain * 0.022 * (1.0 - uReducedMotion * 0.55);
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`,xC=class{renderer;bloomEnabled;msaa;width;height;pixelRatio;sceneTarget;bloomA;bloomB;quadScene;quadCamera;quad;quadGeometry;brightMaterial;blurMaterial;compositeMaterial;blurDirection=new op;textureWidth;textureHeight;constructor(e,t){this.renderer=e,e.info.autoReset=!1,this.bloomEnabled=t.bloom,this.msaa=Math.max(0,Math.floor(t.msaa)),this.width=t.width,this.height=t.height,this.pixelRatio=t.pixelRatio,this.textureWidth=this.bufferWidth(),this.textureHeight=this.bufferHeight(),this.sceneTarget=new em(this.textureWidth,this.textureHeight,{type:Cl,format:iu,minFilter:pl,magFilter:pl,depthBuffer:!0,stencilBuffer:!1,samples:this.msaa}),this.sceneTarget.texture.name=`Tidefall / HDR scene`;let n=Math.max(2,Math.floor(this.textureWidth/2)),r=Math.max(2,Math.floor(this.textureHeight/2));this.bloomEnabled?(this.bloomA=new em(n,r,{type:Cl,format:iu,minFilter:pl,magFilter:pl,depthBuffer:!1,stencilBuffer:!1}),this.bloomB=this.bloomA.clone(),this.bloomA.texture.name=`Tidefall / bloom A`,this.bloomB.texture.name=`Tidefall / bloom B`):(this.bloomA=null,this.bloomB=null),this.quadCamera=new oy(-1,1,1,-1,0,1),this.quadScene=new mh,this.quadGeometry=new y0(2,2),this.quad=new m1(this.quadGeometry),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.brightMaterial=new tv({name:`Tidefall / bloom bright pass`,uniforms:{uSource:{value:null},uTexel:{value:new op(1/this.textureWidth,1/this.textureHeight)},uThreshold:{value:.78},uKnee:{value:.34}},vertexShader:_C,fragmentShader:vC,depthTest:!1,depthWrite:!1}),this.blurMaterial=new tv({name:`Tidefall / bloom blur`,uniforms:{uSource:{value:null},uDirection:{value:new op}},vertexShader:_C,fragmentShader:yC,depthTest:!1,depthWrite:!1}),this.compositeMaterial=new tv({name:`Tidefall / grade + composite`,uniforms:{uScene:{value:this.sceneTarget.texture},uBloom:{value:this.bloomA?this.bloomA.texture:this.sceneTarget.texture},uBloomOn:{value:+!!this.bloomEnabled},uBloomStrength:{value:.6},uExposure:{value:1.04},uTime:{value:0},uNight:{value:0},uReducedMotion:{value:0},uAspect:{value:this.width/this.height}},vertexShader:_C,fragmentShader:bC,depthTest:!1,depthWrite:!1})}bufferWidth(){return Math.max(2,Math.round(this.width*this.pixelRatio))}bufferHeight(){return Math.max(2,Math.round(this.height*this.pixelRatio))}get bloomActive(){return this.bloomEnabled}get currentMsaa(){return this.msaa}setSize(e,t,n){this.width=Math.max(2,e),this.height=Math.max(2,t),this.pixelRatio=Math.max(.5,n);let r=this.bufferWidth(),i=this.bufferHeight();this.sceneTarget.setSize(r,i);let a=Math.max(2,Math.floor(r/2)),o=Math.max(2,Math.floor(i/2));this.bloomA?.setSize(a,o),this.bloomB?.setSize(a,o),this.brightMaterial.uniforms.uTexel.value=new op(1/r,1/i),this.compositeMaterial.uniforms.uAspect.value=this.width/this.height}setFrameState(e){let t=this.compositeMaterial.uniforms;t.uExposure&&(t.uExposure.value=e.exposure),t.uBloomStrength&&(t.uBloomStrength.value=e.bloomStrength),t.uTime&&(t.uTime.value=e.time),t.uNight&&(t.uNight.value=e.night),t.uReducedMotion&&(t.uReducedMotion.value=+!!e.reducedMotion)}render(e,t){let n=this.renderer;n.info.reset(),n.setRenderTarget(this.sceneTarget),n.render(e,t);let r=n.info.render.calls,i=n.info.render.triangles,a=0;if(this.bloomEnabled&&this.bloomA&&this.bloomB){let e=this.brightMaterial;e.uniforms.uSource.value=this.sceneTarget.texture,this.runPass(e,this.bloomA),a+=1;let t=this.blurMaterial,n=this.bloomA.width,r=this.bloomA.height;for(let e=0;e<2;e+=1){let i=e===0?1:1.65;t.uniforms.uSource.value=this.bloomA.texture,this.blurDirection.set(i/n,0),t.uniforms.uDirection.value=this.blurDirection,this.runPass(t,this.bloomB),t.uniforms.uSource.value=this.bloomB.texture,this.blurDirection.set(0,i/r),t.uniforms.uDirection.value=this.blurDirection,this.runPass(t,this.bloomA),a+=2}this.compositeMaterial.uniforms.uBloom.value=this.bloomA.texture}return n.setRenderTarget(null),this.quad.material=this.compositeMaterial,n.render(this.quadScene,this.quadCamera),a+=1,{sceneDrawCalls:r,sceneTriangles:i,postDrawCalls:a,totalDrawCalls:n.info.render.calls,totalTriangles:n.info.render.triangles}}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.sceneTarget.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose(),this.quadGeometry.dispose(),this.brightMaterial.dispose(),this.blurMaterial.dispose(),this.compositeMaterial.dispose(),this.quadScene.clear()}},SC=/(swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic|warp|mesa offscreen|swrast|soft\s*ware|angle\s*\(google,\s*vulkan.*swiftshader)/i;function CC(e){return SC.test(e)}function wC(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return{renderer:String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL)??`unknown`:e.getParameter(e.RENDERER)??`unknown`),vendor:String(t?e.getParameter(t.UNMASKED_VENDOR_WEBGL)??`unknown`:e.getParameter(e.VENDOR)??`unknown`)}}function TC(e,t){try{e.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}t.width=1,t.height=1}function EC(e){let t=document.createElement(`canvas`);t.width=16,t.height=16;try{let n=t.getContext(`webgl2`,{powerPreference:`high-performance`,failIfMajorPerformanceCaveat:e,antialias:!1,alpha:!1,depth:!0,stencil:!1,preserveDrawingBuffer:!1});return n?{gl:n,canvas:t}:null}catch{return null}}var ew=`Live 3D view of Tidefall: a coral reef bommie rising from a pale lagoon floor at the edge of a blue drop-off, with schooling fish, a manta ray, a sea turtle and swaying corals. Drag to orbit the camera; move the pointer to stir the water.`,tw=class extends Error{reason;constructor(e,t){super(t),this.name=`FallbackSignal`,this.reason=e}};function nw(e){return(e%24+24)%24}function rw(e){return e<0?0:e>1?1:e}function iw(e,t){let n={getDiagnostics:()=>null,getMode:()=>`fallback`,getShaderErrors:()=>[]};return window.__tidefall=n,console.info(`[Tidefall] illustrated fallback engaged (${e}): ${t}`),{setTimeOfDay:()=>void 0,setCurrent:()=>void 0,setPlaying:()=>void 0,setSpeed:()=>void 0,setReducedMotion:()=>void 0,orbitBy:()=>void 0,getDiagnostics:()=>{throw Error(`Tidefall is running the illustrated fallback (${e}); no live diagnostics exist.`)},dispose:()=>{window.__tidefall===n&&delete window.__tidefall}}}var aw=class{container;callbacks;probe;profile=function(e){return cx[e]}(function(e){let t=Math.min(e.width,e.height),n=e.hardwareConcurrency,r=e.deviceMemoryGb;return t<600||n!==void 0&&n<=4||r!==void 0&&r<=4?`low`:e.width>=1280&&t>=720&&(n===void 0||n>=8)&&(r===void 0||r>=8)?`high`:`medium`}(function(){let e=navigator;return{width:window.innerWidth,height:window.innerHeight,devicePixelRatio:window.devicePixelRatio||1,...typeof e.hardwareConcurrency==`number`?{hardwareConcurrency:e.hardwareConcurrency}:{},...typeof e.deviceMemory==`number`?{deviceMemoryGb:e.deviceMemory}:{},...typeof e.maxTouchPoints==`number`?{touchPoints:e.maxTouchPoints}:{}}}()));canvas;renderer;scene;post;resizeObserver;intersectionObserver;debugHook;rendererString;vendorString;shaderErrors=[];width=1;height=1;pixelRatio=1;hour=w8.startHour;current=ux.current;playing=!0;speed=1;reducedMotion=!1;elapsed=0;frameCount=0;frameMsSamples=[];lastTimestampMs=null;clockAccum=0;lastStats={sceneDrawCalls:0,sceneTriangles:0,postDrawCalls:0,totalDrawCalls:0,totalTriangles:0};started=!1;ready=!1;running=!1;disposed=!1;contextLost=!1;intersecting=!0;pageVisible=!0;pointers=new Map;pinchDistance=0;constructor(e,t,n){var r;this.container=e,this.callbacks=t,this.probe=n,this.canvas=document.createElement(`canvas`),this.canvas.className=`tidefall-canvas`,this.canvas.setAttribute(`role`,`img`),this.canvas.setAttribute(`aria-label`,ew),this.canvas.style.display=`block`,this.canvas.style.width=`100%`,this.canvas.style.height=`100%`,this.canvas.style.touchAction=`none`,e.appendChild(this.canvas);try{this.renderer=new S8({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0})}catch(e){throw this.canvas.remove(),new tw(`hardware-acceleration-off`,e instanceof Error?e.message:String(e))}let i=this.renderer.getContext();if(i.isContextLost())throw this.renderer.dispose(),this.canvas.remove(),new tw(`init-failed`,`WebGL context was lost during creation.`);let a=(r=i.getExtension(`WEBGL_debug_renderer_info`),{renderer:String(r?i.getParameter(r.UNMASKED_RENDERER_WEBGL)??`unknown`:i.getParameter(i.RENDERER)??`unknown`),vendor:String(r?i.getParameter(r.UNMASKED_VENDOR_WEBGL)??`unknown`:i.getParameter(i.VENDOR)??`unknown`)});if(this.rendererString=a.renderer,this.vendorString=a.vendor,CC(a.renderer))throw this.renderer.dispose(),this.canvas.remove(),new tw(`hardware-acceleration-off`,a.renderer);this.renderer.outputColorSpace=nf,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!1,this.renderer.setClearColor(402490,1),this.renderer.debug.checkShaderErrors=!0,this.renderer.debug.onShaderError=(e,t,n,r)=>{let i=`WebGL shader error: ${[e.getProgramInfoLog(t)??``,e.getShaderInfoLog(n)??``,e.getShaderInfoLog(r)??``].map(e=>e.trim()).filter(Boolean).join(` | `)||`unknown shader compile/link failure`}`;this.shaderErrors.push(i),console.error(`[Tidefall] ${i}`)},this.resizeNow(!0),this.scene=new gC(this.profile),this.scene.setViewport(this.width,this.height),this.scene.setPixelRatio(this.pixelRatio),this.scene.setReducedMotion(this.reducedMotion),this.post=new xC(this.renderer,{bloom:this.profile.bloom,msaa:this.profile.msaa,width:this.width,height:this.height,pixelRatio:this.pixelRatio}),this.post.setSize(this.width,this.height,this.pixelRatio),this.resizeObserver=new ResizeObserver(()=>{this.disposed||this.resizeNow(!1)}),this.resizeObserver.observe(this.container),typeof IntersectionObserver<`u`?(this.intersectionObserver=new IntersectionObserver(e=>{let t=e[e.length-1];t&&(this.intersecting=t.isIntersecting,this.intersecting?this.startLoop():this.stopLoop())},{threshold:.01}),this.intersectionObserver.observe(this.container)):this.intersectionObserver=null,this.pageVisible=!document.hidden,document.addEventListener(`visibilitychange`,this.onVisibilityChange),this.canvas.addEventListener(`webglcontextlost`,this.onContextLost),this.canvas.addEventListener(`pointerdown`,this.onPointerDown),this.canvas.addEventListener(`pointermove`,this.onPointerMove),this.canvas.addEventListener(`pointerup`,this.onPointerUp),this.canvas.addEventListener(`pointercancel`,this.onPointerUp),this.canvas.addEventListener(`wheel`,this.onWheel,{passive:!1}),this.debugHook={getDiagnostics:()=>this.disposed?null:this.getDiagnostics(),getMode:()=>this.disposed?`fallback`:`live`,getShaderErrors:()=>[...this.shaderErrors]},window.__tidefall=this.debugHook}start(){this.started||this.disposed||(this.started=!0,this.startLoop())}startLoop(){this.disposed||this.running||!this.started||this.pageVisible&&this.intersecting&&(this.running=!0,this.lastTimestampMs=null,this.renderer.setAnimationLoop(this.frame))}stopLoop(){this.running&&(this.running=!1,this.renderer.setAnimationLoop(null),this.lastTimestampMs=null)}onVisibilityChange=()=>{this.disposed||(this.pageVisible=!document.hidden,this.pageVisible?this.startLoop():this.stopLoop())};onContextLost=e=>{e.preventDefault(),this.disposed||(this.contextLost=!0,this.stopLoop(),this.dispose(),this.callbacks.onFallback(`context-lost`,`The hardware WebGL context was lost.`))};onPointerDown=e=>{if(e.pointerType!==`mouse`||e.button===0){this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{this.canvas.setPointerCapture(e.pointerId)}catch{}this.pointers.size===2&&(this.pinchDistance=this.computePinchDistance())}};onPointerMove=e=>{if(this.disposed)return;let t=this.canvas.getBoundingClientRect();if(t.width>0&&t.height>0){let n=(e.clientX-t.left)/t.width*2-1,r=-((e.clientY-t.top)/t.height*2-1);this.scene.pulseWake(rw((n+1)/2)*2-1,rw((r+1)/2)*2-1)}let n=this.pointers.get(e.pointerId);if(!n)return;let r=e.clientX-n.x,i=e.clientY-n.y;if(n.x=e.clientX,n.y=e.clientY,this.pointers.size===1)Math.abs(r)+Math.abs(i)>0&&this.scene.orbitByDrag(r,i);else if(this.pointers.size===2){let e=this.computePinchDistance();this.pinchDistance>0&&e>0&&this.scene.zoomBy(-(e-this.pinchDistance)*.022),this.pinchDistance=e}};onPointerUp=e=>{this.pointers.delete(e.pointerId);try{this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId)}catch{}this.pointers.size<2&&(this.pinchDistance=0)};onWheel=e=>{this.disposed||(e.preventDefault(),this.scene.zoomBy(e.deltaY*.012))};computePinchDistance(){let e=[...this.pointers.values()],t=e[0],n=e[1];return!t||!n?0:Math.hypot(t.x-n.x,t.y-n.y)}frame=e=>{if(!this.disposed&&this.running)try{let t=0;this.lastTimestampMs!==null&&(t=Math.max(0,e-this.lastTimestampMs)),this.lastTimestampMs=e;let n=Math.min(Math.max(t/1e3,0),.1),r=this.frameCount>0;this.elapsed+=n,this.playing&&(this.hour=nw(this.hour+24/w8.secondsPerDay*this.speed*n)),this.scene.update(n,this.elapsed,{hour:this.hour,current:this.current,reducedMotion:this.reducedMotion}),this.post.setFrameState({exposure:this.scene.getExposure(),bloomStrength:this.scene.getBloomStrength(),time:this.elapsed,night:this.scene.getNightAmount(),reducedMotion:this.reducedMotion,current:this.current});let i=this.post.render(this.scene.scene,this.scene.camera);if(this.lastStats=i,this.frameCount+=1,r&&(this.frameMsSamples.push(t),this.frameMsSamples.length>300&&this.frameMsSamples.shift()),this.ready){this.clockAccum+=n;let e=1/w8.clockCallbackHz;this.clockAccum>=e&&(this.clockAccum%=e,this.callbacks.onClock(this.hour))}else{if(this.shaderErrors.length>0){this.failRuntime(Error(this.shaderErrors[0]??`Shader compilation failed.`));return}this.ready=!0,this.callbacks.onReady({renderer:this.rendererString,tier:this.profile.tier}),this.callbacks.onClock(this.hour),this.clockAccum=0}}catch(e){this.failRuntime(e)}};failRuntime(e){if(this.disposed)return;let t=e instanceof Error?e.message:String(e);this.dispose(),this.callbacks.onFallback(`init-failed`,t)}resizeNow(e){let t=Math.max(1,Math.round(this.container.clientWidth||window.innerWidth||1)),n=Math.max(1,Math.round(this.container.clientHeight||window.innerHeight||1)),r=Math.min(Math.max(window.devicePixelRatio||1,1),this.profile.maxPixelRatio);(e||t!==this.width||n!==this.height||r!==this.pixelRatio)&&(this.width=t,this.height=n,this.pixelRatio=r,this.renderer.setPixelRatio(r),this.renderer.setSize(t,n,!1),e||(this.post.setSize(t,n,r),this.scene.setViewport(t,n),this.scene.setPixelRatio(r)))}setTimeOfDay(e){this.disposed||(this.hour=nw(Number.isFinite(e)?e:0),this.callbacks.onClock(this.hour))}setCurrent(e){this.disposed||(this.current=rw(Number.isFinite(e)?e:0))}setPlaying(e){this.playing=e}setSpeed(e){this.speed=e}setReducedMotion(e){this.reducedMotion=e,this.disposed||this.scene.setReducedMotion(e)}orbitBy(e){this.disposed||this.scene.orbitBy(e)}getDiagnostics(){let e=this.frameMsSamples,t=e.length,n=0,r=0;if(t>0){let i=[...e].sort((e,t)=>e-t),a=0;for(let e of i)a+=e;n=a/t,r=i[Math.min(t-1,Math.floor(t*.95))]??0}let i=this.renderer.info.memory,a=this.renderer.info.programs?.length??0;return{renderer:this.rendererString,gpuVendor:this.vendorString||this.probe.vendor,tier:this.profile.tier,viewport:{width:this.width,height:this.height},pixelRatio:this.pixelRatio,frame:this.frameCount,fps:n>0?1e3/n:0,avgFrameMs:n,p95FrameMs:r,drawCalls:this.lastStats.totalDrawCalls,sceneDrawCalls:this.lastStats.sceneDrawCalls,triangles:this.lastStats.sceneTriangles,postDrawCalls:this.lastStats.postDrawCalls,geometries:i.geometries,textures:i.textures,programs:a,bloom:this.profile.bloom,msaa:this.profile.msaa,hour:this.hour,wakeStrength:this.scene.getWakeStrength(),wakeDistance:this.scene.getWakeDistance(),playback:this.playing,speed:this.speed,current:this.current,reducedMotion:this.reducedMotion,pausedByVisibility:!this.running,contextLost:this.contextLost,running:this.running,camera:[...this.scene.getCameraMatrix()],cameraIdle:this.scene.getCameraIdleEnabled(),counts:{fish:this.scene.stats.fish,coralColonies:this.scene.stats.coralColonies,jellyfish:this.scene.stats.jellyfish},shaderErrors:this.shaderErrors.length}}dispose(){if(!this.disposed){this.disposed=!0,this.started=!1,this.stopLoop(),this.resizeObserver.disconnect(),this.intersectionObserver?.disconnect(),document.removeEventListener(`visibilitychange`,this.onVisibilityChange),this.canvas.removeEventListener(`webglcontextlost`,this.onContextLost),this.canvas.removeEventListener(`pointerdown`,this.onPointerDown),this.canvas.removeEventListener(`pointermove`,this.onPointerMove),this.canvas.removeEventListener(`pointerup`,this.onPointerUp),this.canvas.removeEventListener(`pointercancel`,this.onPointerUp),this.canvas.removeEventListener(`wheel`,this.onWheel),this.pointers.clear();try{this.post.dispose()}catch(e){console.warn(`[Tidefall] post pipeline disposal warning`,e)}try{this.scene.dispose()}catch(e){console.warn(`[Tidefall] scene disposal warning`,e)}try{this.renderer.dispose(),this.contextLost||this.renderer.forceContextLoss()}catch(e){console.warn(`[Tidefall] renderer disposal warning`,e)}this.canvas.remove(),window.__tidefall===this.debugHook&&delete window.__tidefall}}},ow=r(`<div class="stage-host"></div>`);function sw(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function cw(e){return e<0?0:e>1?1:e}function lw(e,t,n){let r=cw((n-e)/(t-e));return r*r*(3-2*r)}function uw(e,t,n){return t+(n-t)*e()}var dw=[0,3,5,7,10,12,15,17,19],fw=[1174.66,1396.91,1760,2093,2349.32,2637.02,3135.96,3520,4186.01],pw=class{ctx=null;Ctor;rng=sw(0x50a41d1f);master=null;washGain=null;washFilter=null;swellGain=null;swellFilter=null;reefBus=null;fxBus=null;whaleBus=null;shimmerBus=null;noiseBuffer=null;sources=[];lfos=[];schedulerTimer=null;started=!1;muted=ux.muted;volume=ux.volume;hour=10.4;current=ux.current;night=0;nextBubble=0;nextCrackle=0;nextWhale=0;nextShimmer=0;disposed=!1;constructor(){this.Ctor=function(){if(typeof window>`u`)return null;let e=window;return window.AudioContext??e.webkitAudioContext??null}()}get supported(){return this.Ctor!==null}get status(){let e=this.ctx?this.ctx.state:`unavailable`;return{supported:this.Ctor!==null,started:this.started,muted:this.muted,volume:this.volume,contextState:this.Ctor===null?`unavailable`:e}}async start(){if(this.disposed||!this.Ctor)return!1;if(this.started&&this.ctx)return await this.resume(),!0;try{let e=new this.Ctor({latencyHint:`playback`});return this.ctx=e,this.buildGraph(e),this.started=!0,this.applyMasterGain(!0),this.applyCurrentLayer(!0),this.scheduleFromNow(e),this.schedulerTimer=window.setInterval(()=>this.schedule(),200),e.state===`suspended`&&await e.resume(),!0}catch{return this.started=!1,!1}}buildGraph(e){let t=e.createGain();t.gain.value=this.muted?0:this.volumeToGain(this.volume);let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=14,n.ratio.value=3,n.attack.value=.012,n.release.value=.45,t.connect(n),n.connect(e.destination),this.master=t;let r=e.createConvolver();this.noiseBuffer=function(e,t,n){let r=e.sampleRate,i=Math.floor(r*t),a=e.createBuffer(2,i,r);for(let e=0;e<2;e+=1){let t=a.getChannelData(e),o=0,s=0;for(let e=0;e<i;e+=1){let a=n()*2-1;o=(o+.018*a)/1.018,s+=(a-s)*.08;let c=Math.min(1,e/(r*.08),(i-1-e)/(r*.08));t[e]=(o*2.2+s*.24)*c}}return a}(e,6,this.rng),r.buffer=function(e,t,n){let r=e.sampleRate,i=Math.floor(r*t),a=e.createBuffer(2,i,r);for(let e=0;e<2;e+=1){let t=a.getChannelData(e),r=0;for(let a=0;a<i;a+=1){let o=a/i,s=(1-o)**2.6*Math.exp(-o*2.2),c=n()*2-1;r+=(c-r)*.22,t[a]=r*s*(e===0?.9:.84)}}return a}(e,3.4,sw(445648654));let i=e.createGain();i.gain.value=.9;let a=e.createGain();a.gain.value=.55,i.connect(r),r.connect(a),a.connect(t);let o=(n,r)=>{let a=e.createGain();a.gain.value=1;let o=e.createGain();o.gain.value=n;let s=e.createGain();return s.gain.value=r,a.connect(o),o.connect(t),a.connect(s),s.connect(i),a};this.reefBus=o(.55,.4),this.fxBus=o(.85,.28),this.whaleBus=o(.42,.95),this.shimmerBus=o(.35,.8);let s=e.createBufferSource();s.buffer=this.noiseBuffer,s.loop=!0;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=360,c.Q.value=.6;let l=e.createGain();l.gain.value=.16,s.connect(c),c.connect(l),l.connect(t),s.start(e.currentTime+.03),this.sources.push(s),this.washGain=l,this.washFilter=c,this.addLfo(e,.061,.065,l.gain),this.addLfo(e,.043,110,c.frequency);let u=e.createBufferSource();u.buffer=this.noiseBuffer,u.loop=!0;let d=e.createBiquadFilter();d.type=`bandpass`,d.frequency.value=430,d.Q.value=.85;let f=e.createGain();f.gain.value=.075,u.connect(d),d.connect(f),f.connect(t),u.start(e.currentTime+.07,2.2),this.sources.push(u),this.swellGain=f,this.swellFilter=d,this.addLfo(e,.037,.045,f.gain),this.addLfo(e,.026,160,d.frequency);let p=e.createOscillator();p.type=`sine`,p.frequency.value=52;let m=e.createGain();m.gain.value=.022,p.connect(m),m.connect(t),p.start(e.currentTime+.02),this.sources.push(p),this.addLfo(e,.05,.012,m.gain)}addLfo(e,t,n,r){let i=e.createOscillator();i.type=`sine`,i.frequency.value=t;let a=e.createGain();a.gain.value=n,i.connect(a),a.connect(r),i.start(e.currentTime+.02),this.lfos.push(i)}volumeToGain(e){return cw(e)**1.45*.92}applyMasterGain(e=!1){let t=this.ctx,n=this.master;if(!t||!n)return;let r=this.muted?1e-4:Math.max(1e-4,this.volumeToGain(this.volume)),i=t.currentTime;n.gain.cancelScheduledValues(i),e?n.gain.setValueAtTime(r,i):n.gain.setTargetAtTime(r,i,.09)}applyCurrentLayer(e=!1){let t=this.ctx,n=this.washGain,r=this.washFilter,i=this.swellGain,a=this.swellFilter;if(!t||!n||!r||!i||!a)return;let o=t.currentTime,s=e?.001:.35,c=cw(this.current);n.gain.setTargetAtTime(.1+c*.24,o,s),r.frequency.setTargetAtTime(250+c*470,o,s),i.gain.setTargetAtTime(.045+c*.085,o,s),a.frequency.setTargetAtTime(360+c*330,o,s)}setMuted(e){this.muted=e,this.applyMasterGain(!1)}setVolume(e){this.volume=cw(e),this.applyMasterGain(!1)}setHour(e){this.hour=(e%24+24)%24;let t=lw(18.2,20.3,this.hour),n=1-lw(4.7,6.5,this.hour);this.night=Math.max(t,n)}setCurrent(e){this.current=cw(e),this.applyCurrentLayer(!1)}async suspend(){if(this.ctx&&this.ctx.state===`running`)try{await this.ctx.suspend()}catch{}}async resume(){if(this.ctx&&this.ctx.state===`suspended`)try{await this.ctx.resume()}catch{}}dispose(){this.disposed=!0,this.schedulerTimer!==null&&(window.clearInterval(this.schedulerTimer),this.schedulerTimer=null);for(let e of this.sources){try{e.stop()}catch{}e.disconnect()}for(let e of this.lfos){try{e.stop()}catch{}e.disconnect()}this.sources.length=0,this.lfos.length=0;let e=this.ctx;if(this.ctx=null,this.started=!1,this.master=null,this.washGain=null,this.washFilter=null,this.swellGain=null,this.swellFilter=null,this.reefBus=null,this.fxBus=null,this.whaleBus=null,this.shimmerBus=null,this.noiseBuffer=null,e)try{e.close().catch(()=>void 0)}catch{}}scheduleFromNow(e){let t=e.currentTime;this.nextBubble=t+.4,this.nextCrackle=t+.7,this.nextWhale=t+6.5,this.nextShimmer=t+1.2}schedule(){let e=this.ctx;if(!e||this.disposed||e.state!==`running`)return;let t=e.currentTime+.55,n=0;for(;this.nextBubble<t&&n<20;)n+=1,this.scheduleBubble(e,this.nextBubble),this.nextBubble+=uw(this.rng,.45,1.9)*(1.15-this.current*.35);for(n=0;this.nextCrackle<t&&n<30;){n+=1;let t=.3+this.night*.95+this.current*.22;this.rng()<t&&(this.scheduleCrackle(e,this.nextCrackle,.45+this.night*.7),this.rng()<.35&&this.scheduleCrackle(e,this.nextCrackle+uw(this.rng,.03,.09),.35+this.night*.6)),this.nextCrackle+=uw(this.rng,.11,.42)/Math.max(.45,t+.3)}for(n=0;this.nextWhale<t&&n<4;)n+=1,this.scheduleWhaleCall(e,Math.max(t-.5,this.nextWhale)),this.nextWhale+=uw(this.rng,17,30);for(n=0;this.nextShimmer<t&&n<25;){n+=1;let t=.08+this.night*.88;this.rng()<t&&this.scheduleShimmer(e,this.nextShimmer,this.night),this.nextShimmer+=uw(this.rng,.24,1.15)/(.55+this.night*.9)}}scheduleBubble(e,t){let n=this.fxBus;if(!n)return;let r=1+Math.floor(this.rng()*4),i=t;for(let t=0;t<r;t+=1){let r=e.createOscillator();r.type=`sine`;let a=uw(this.rng,320,760)*(1+t*.07),o=a*uw(this.rng,1.7,2.6),s=uw(this.rng,.06,.13);r.frequency.setValueAtTime(a,i),r.frequency.exponentialRampToValueAtTime(o,i+s);let c=e.createGain(),l=uw(this.rng,.035,.085);c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(l,i+.018),c.gain.exponentialRampToValueAtTime(1e-4,i+s);let u=e.createStereoPanner();u.pan.value=uw(this.rng,-.7,.7),r.connect(c),c.connect(u),u.connect(n),r.start(i),r.stop(i+s+.03),r.onended=()=>{r.disconnect(),c.disconnect(),u.disconnect()},i+=uw(this.rng,.04,.17)}}scheduleCrackle(e,t,n){let r=this.reefBus,i=this.noiseBuffer;if(!r||!i)return;let a=e.createBufferSource();a.buffer=i;let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=uw(this.rng,1500,5200),o.Q.value=uw(this.rng,2.4,7.5);let s=e.createGain(),c=uw(this.rng,.018,.06),l=uw(this.rng,.04,.13)*n;s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(l,t+.004),s.gain.exponentialRampToValueAtTime(1e-4,t+c);let u=e.createStereoPanner();u.pan.value=uw(this.rng,-.85,.85),a.connect(o),o.connect(s),s.connect(u),u.connect(r);let d=uw(this.rng,0,Math.max(.1,i.duration-.2));a.start(t,d,c+.03),a.onended=()=>{a.disconnect(),o.disconnect(),s.disconnect(),u.disconnect()}}scheduleShimmer(e,t,n){let r=this.shimmerBus;if(!r)return;let i=this.rng()<.5?1:2+Math.floor(this.rng()*2),a=t;for(let t=0;t<i;t+=1){let t=fw[Math.floor(this.rng()*fw.length)]??1760,i=e.createOscillator();i.type=`sine`,i.frequency.value=t*uw(this.rng,.995,1.008);let o=e.createOscillator();o.type=`sine`,o.frequency.value=t*2.01;let s=e.createGain(),c=uw(this.rng,.012,.034)*(.25+n*.9),l=uw(this.rng,.7,1.7);s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(c,a+.08),s.gain.exponentialRampToValueAtTime(1e-4,a+l);let u=e.createGain();u.gain.value=.22;let d=e.createStereoPanner();d.pan.value=uw(this.rng,-.75,.75),i.connect(s),o.connect(u),u.connect(s),s.connect(d),d.connect(r),i.start(a),o.start(a),i.stop(a+l+.05),o.stop(a+l+.05),i.onended=()=>{i.disconnect(),o.disconnect(),s.disconnect(),u.disconnect(),d.disconnect()},a+=uw(this.rng,.08,.38)}}scheduleWhaleCall(e,t){let n=this.whaleBus;if(!n)return;let r=2+Math.floor(this.rng()*3),i=uw(this.rng,148,224),a=this.rng()<.62?1:-1,o=t;for(let t=0;t<r;t+=1){let s=i*2**(((dw[Math.floor(this.rng()*dw.length)]??0)+(t===r-1?2:0))/12),c=s*uw(this.rng,.93,1.05),l=c*(a>0?uw(this.rng,1.2,1.62):uw(this.rng,.64,.86)),u=l*uw(this.rng,.9,1.08),d=uw(this.rng,1.7,3.1),f=e.createOscillator();f.type=t===r-1||this.rng()<.5?`sine`:`triangle`,f.frequency.setValueAtTime(c,o),f.frequency.exponentialRampToValueAtTime(l,o+d*.55),f.frequency.exponentialRampToValueAtTime(u,o+d);let p=e.createOscillator();p.frequency.value=uw(this.rng,4.2,6);let m=e.createGain();m.gain.value=s*.012,p.connect(m),m.connect(f.frequency);let h=e.createBiquadFilter();h.type=`lowpass`,h.frequency.value=uw(this.rng,520,880),h.Q.value=.8;let g=e.createGain(),_=uw(this.rng,.08,.15)*(t===r-1?1.1:.85);g.gain.setValueAtTime(1e-4,o),g.gain.exponentialRampToValueAtTime(_,o+.55+d*.18),g.gain.setValueAtTime(_*.86,o+d*.62),g.gain.exponentialRampToValueAtTime(1e-4,o+d);let v=e.createStereoPanner();v.pan.value=uw(this.rng,-.42,.42),f.connect(h),h.connect(g),g.connect(v),v.connect(n),f.start(o),p.start(o),f.stop(o+d+.08),p.stop(o+d+.08),f.onended=()=>{f.disconnect(),p.disconnect(),m.disconnect(),h.disconnect(),g.disconnect(),v.disconnect()},o+=d*uw(this.rng,.72,.92)}}},$=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],mw={top:$(`#143b5d`),mid:$(`#081f3d`),deep:$(`#020914`),surface:$(`#a9c9e8`),sun:$(`#a9c5ef`),ray:$(`#9cc4f0`),sandLight:$(`#5e7085`),sandShadow:$(`#263c55`),reefLight:$(`#285369`),reefDark:$(`#071829`),night:1,warmth:0},hw={top:$(`#c9988f`),mid:$(`#456987`),deep:$(`#172c52`),surface:$(`#ffd5b2`),sun:$(`#ffc48f`),ray:$(`#ffc8a2`),sandLight:$(`#efcfb5`),sandShadow:$(`#a17e86`),reefLight:$(`#7d7a77`),reefDark:$(`#1d3049`),night:.12,warmth:.85},gw={top:$(`#54cfc9`),mid:$(`#1789a5`),deep:$(`#073459`),surface:$(`#e4fff6`),sun:$(`#fff1d1`),ray:$(`#d9f8e9`),sandLight:$(`#f2e2be`),sandShadow:$(`#c7ab80`),reefLight:$(`#9c7770`),reefDark:$(`#193f50`),night:0,warmth:0},_w={top:$(`#d69b72`),mid:$(`#667588`),deep:$(`#22375e`),surface:$(`#ffe0ad`),sun:$(`#ffd09a`),ray:$(`#ffd2a0`),sandLight:$(`#f1d1a8`),sandShadow:$(`#b18d75`),reefLight:$(`#a77c69`),reefDark:$(`#243a50`),night:.05,warmth:1},vw={top:$(`#6c6f9a`),mid:$(`#30497c`),deep:$(`#13244e`),surface:$(`#c4b4dc`),sun:$(`#c8b6db`),ray:$(`#bdb8e0`),sandLight:$(`#b8a9b0`),sandShadow:$(`#6b6686`),reefLight:$(`#5c6179`),reefDark:$(`#13223c`),night:.62,warmth:.3},yw=[{h:0,...mw},{h:4.6,...mw},{h:6.2,...hw},{h:7.5,..._w,warmth:.7},{h:9.6,...gw},{h:15.2,...gw},{h:17.7,..._w},{h:19,...vw},{h:20.6,...mw},{h:24,...mw}];function bw(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function xw(e){return`rgb(${Math.round(e[0])}, ${Math.round(e[1])}, ${Math.round(e[2])})`}var Sw=Ts(`<path fill="url(#fb-ray-grad)"></path>`),Cw=Ts(`<path fill="none" stroke-linecap="round"></path>`),ww=Ts(`<g></g>`),Tw=Ts(`<circle opacity="0.82"></circle>`),Ew=Ts(`<path opacity="0.92"></path><ellipse opacity="0.82"></ellipse><ellipse></ellipse><ellipse fill="none" stroke-width="3.6" opacity="0.9"></ellipse><ellipse opacity="0.25"></ellipse><!>`,1),eT=Ts(`<path></path><ellipse ry="4.6"></ellipse><ellipse ry="2.6" fill="#26163d" opacity="0.7"></ellipse><path stroke="#fff3d6" stroke-width="2" opacity="0.2" stroke-linecap="round"></path>`,1),tT=Ts(`<path fill="none" stroke-linecap="round"></path><circle r="4.4"></circle>`,1),nT=Ts(`<circle r="3"></circle>`),rT=Ts(`<circle fill="#eafcff"></circle>`),iT=Ts(`<use href="#fb-fish"></use>`),aT=Ts(`<circle opacity="0.2"></circle>`),oT=Ts(`<g class="fb-mote fb-anim"><use href="#fb-mote"></use></g><!>`,1),sT=Ts(`<circle opacity="0.88"></circle>`),cT=Ts(`<circle r="3.2" fill="#ff9be2" opacity="0.8"></circle>`),lT=r(`<p class="fallback-tech"> </p>`),uT=r(`<aside class="fallback-note" role="note" aria-label="Illustrated fallback status" data-testid="fallback-note"><span class="fallback-note-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="4.5" width="18" height="12.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"></rect><path d="M8 20.5h8M12 17v3.5M8.5 11.5l7-3.5M8.5 8l7 3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg></span> <div class="fallback-note-copy"><p class="fallback-note-kicker">Illustrated fallback</p> <h2> </h2> <p> </p> <p class="fallback-note-detail"> </p> <!></div></aside>`),dT=r(`<div><svg class="fallback-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated cross-section of the Tidefall coral reef, with a manta ray, sea turtle, schooling fish, giant clam and glowing corals."><defs><linearGradient id="fb-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0"></stop><stop offset="0.48"></stop><stop offset="1"></stop></linearGradient><radialGradient id="fb-snell" cx="56%" cy="5%" r="62%"><stop offset="0" stop-opacity="0.95"></stop><stop offset="0.35" stop-opacity="0.42"></stop><stop offset="1" stop-opacity="0"></stop></radialGradient><linearGradient id="fb-ray-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-opacity="0.62"></stop><stop offset="0.72" stop-opacity="0.14"></stop><stop offset="1" stop-opacity="0"></stop></linearGradient><linearGradient id="fb-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0"></stop><stop offset="1"></stop></linearGradient><linearGradient id="fb-reef" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0"></stop><stop offset="0.5"></stop><stop offset="1"></stop></linearGradient><linearGradient id="fb-cliff" x1="0" y1="0" x2="0" y2="1"><stop offset="0"></stop><stop offset="1"></stop></linearGradient><linearGradient id="fb-manta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#24495f"></stop><stop offset="0.55" stop-color="#102a3d"></stop><stop offset="1" stop-color="#081a2b"></stop></linearGradient><linearGradient id="fb-turtle" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="#c39c58"></stop><stop offset="0.55" stop-color="#8b7a48"></stop><stop offset="1" stop-color="#4d5335"></stop></linearGradient><linearGradient id="fb-clam-mantle" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a7f8f"></stop><stop offset="0.45" stop-color="#2bd4c0"></stop><stop offset="1" stop-color="#8066e0"></stop></linearGradient><radialGradient id="fb-jelly-cyan" cx="50%" cy="28%" r="72%"><stop offset="0" stop-color="#f2fdff" stop-opacity="0.95"></stop><stop offset="0.45" stop-color="#5bc8f0" stop-opacity="0.75"></stop><stop offset="1" stop-color="#ff8fdf" stop-opacity="0.35"></stop></radialGradient><radialGradient id="fb-jelly-violet" cx="50%" cy="28%" r="72%"><stop offset="0" stop-color="#f1f8ff" stop-opacity="0.95"></stop><stop offset="0.45" stop-color="#7b6cf4" stop-opacity="0.72"></stop><stop offset="1" stop-color="#62f2ff" stop-opacity="0.35"></stop></radialGradient><linearGradient id="fb-vignette" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020a12" stop-opacity="0.34"></stop><stop offset="0.22" stop-color="#020a12" stop-opacity="0"></stop><stop offset="0.8" stop-color="#020a12" stop-opacity="0"></stop><stop offset="1" stop-color="#020a12" stop-opacity="0.46"></stop></linearGradient><filter id="fb-glow" x="-120%" y="-120%" width="340%" height="340%"><feGaussianBlur stdDeviation="7" result="blur"></feGaussianBlur><feMerge><feMergeNode in="blur"></feMergeNode><feMergeNode in="blur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge></filter><filter id="fb-soft-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.2" result="blur"></feGaussianBlur><feMerge><feMergeNode in="blur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge></filter><pattern id="fb-speckle" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="4" cy="7" r="0.8" fill="#fff4dc" opacity="0.24"></circle><circle cx="17" cy="3" r="0.6" fill="#fff4dc" opacity="0.16"></circle><circle cx="21" cy="16" r="0.9" fill="#0c2a3c" opacity="0.22"></circle><circle cx="10" cy="21" r="0.7" fill="#fff4dc" opacity="0.18"></circle></pattern><g id="fb-fish"><path d="M-7 0C-3-4.2 3.4-4.2 7 0 3.4 4.2-3 4.2-7 0ZM-6.4 0-11.4-4.2-10 0-11.4 4.2Z" fill="currentColor"></path></g><g id="fb-clown"><path d="M-14 0c3-6.2 10-8.4 17-7.2 4.2.8 7.6 3.4 9.4 7.2-1.8 3.8-5.2 6.4-9.4 7.2-7 1.2-14-1-17-7.2Z" fill="#ff741c" stroke="#3a1a0c" stroke-width="1.2"></path><path d="M11 0 22-7l-3 7 3 7Z" fill="#ff8f3a" stroke="#3a1a0c" stroke-width="1.1"></path><path d="M-4-7c1.2 4.6 1.2 9.6 0 14M5-7.8c1.1 5 1.1 10.8 0 15.6" fill="none" stroke="#fff8ea" stroke-width="3.8"></path><path d="M-4-7c1.2 4.6 1.2 9.6 0 14M5-7.8c1.1 5 1.1 10.8 0 15.6" fill="none" stroke="#1a1210" stroke-width="1" opacity=".5"></path><circle cx="-8.4" cy="-1.6" r="1.5" fill="#0b0b0b"></circle></g><g id="fb-mote"><circle r="6" fill="currentColor" opacity="0.22"></circle><circle r="2.2" fill="currentColor"></circle></g></defs><rect width="1440" height="900" fill="url(#fb-water)"></rect><rect width="1440" height="560" fill="url(#fb-snell)"></rect><path d="M0 612c120-38 240-44 355-16 68 17 130 42 196 58 110 27 232 18 342-8 88-21 156-55 238-70 124-22 220 2 309 24v300H0Z" opacity="0.62"></path><path d="M0 642c152-28 286-22 412 10 98 25 190 40 292 27 96-12 176-42 268-55 100-14 192-6 288 12 64 12 122 22 180 30v234H0Z" opacity="0.82"></path><path d="M1050 900c22-112 54-214 112-292 42-58 84-86 134-106 48-18 100-24 144-28v426Z" fill="url(#fb-cliff)"></path><path d="M1120 900c18-94 46-174 94-238 32-42 64-64 108-80" fill="none" stroke-width="3" opacity="0.22"></path><g class="fb-surface"><ellipse cx="815" cy="36" rx="430" ry="128" fill="url(#fb-snell)" opacity="0.9"></ellipse><ellipse cx="815" cy="60" rx="265" ry="62"></ellipse><g fill="none" stroke-linecap="round"><path d="M402 72c82-26 166-28 250-7 86 22 170 20 252-5 66-20 130-22 198-4" stroke-width="5"></path><path d="M470 108c62-18 122-16 184 3 74 23 146 21 220-3 56-18 112-18 172-4" stroke-width="3.4" opacity=".75"></path><path d="M584 46c54-14 108-14 164 2 62 18 126 17 190-2 42-13 86-14 132-4" stroke-width="2.6" opacity=".62"></path></g></g><g class="fb-rays fb-anim"></g><path d="M0 716c176-30 322-34 474-12 188 27 350 26 536 2 162-21 286-18 430 4v190H0Z" fill="url(#fb-sand)"></path><path d="M0 742c176-26 322-28 474-8 188 24 350 24 536 2 162-18 286-16 430 4" fill="none" stroke-width="3" opacity="0.55"></path><path d="M80 800c142-22 272-24 404-6M820 790c176-16 328-12 512 6M280 852c114-16 222-16 336 0M920 846c132-14 248-10 372 4" fill="none" stroke-width="2.4" opacity="0.46" stroke-linecap="round"></path><rect y="690" width="1440" height="210" fill="url(#fb-speckle)" opacity="0.8"></rect><g class="fb-bommie"><path d="M250 868c16-104 56-184 118-252 42-46 72-82 116-112 34-24 58-52 100-56 34-3 56 20 86 34 56 26 112 54 170 98 66 50 122 126 164 208 20 38 40 58 66 80-158 38-658 42-820 0Z" fill="url(#fb-reef)"></path><path d="M372 706c44-56 96-98 156-134 42-26 76-58 116-64 36-5 58 18 86 34 44 25 86 46 132 84" fill="none" stroke-width="3" opacity="0.16"></path><path d="M456 760c64-32 142-42 220-32 88 11 166 44 250 52" fill="none" stroke="#061826" stroke-width="4" opacity="0.24"></path><path d="M330 838c4-78 18-126 54-166 26-28 56-46 84-64 22-14 42-24 62-22 24 3 34 24 34 52 0 52-10 112-18 170-8 34-24 44-62 48-52 6-106 2-154-18Zm58-32c38 14 80 14 116 2 10-38 16-82 16-122 0-12-4-18-14-16-22 4-44 20-62 38-24 24-42 58-56 98Z" fill-rule="evenodd" fill="#092234" opacity="0.94"></path><path d="M384 806c38 14 80 14 116 2 10-38 16-82 16-122 0-12-4-18-14-16-22 4-44 20-62 38-24 24-42 58-56 98Z" opacity="0.58"></path><g opacity="0.34"><ellipse cx="512" cy="666" rx="58" ry="24" fill="#d98f77" transform="rotate(-28 512 666)"></ellipse><ellipse cx="864" cy="624" rx="66" ry="26" fill="#7a6db2" transform="rotate(24 864 624)"></ellipse><ellipse cx="706" cy="610" rx="72" ry="22" fill="#d6a55e" transform="rotate(-6 706 610)"></ellipse><ellipse cx="1010" cy="712" rx="62" ry="28" fill="#bf7f8f" transform="rotate(34 1010 712)"></ellipse><ellipse cx="612" cy="740" rx="82" ry="26" fill="#4f8a7d" transform="rotate(8 612 740)"></ellipse></g></g><g class="fb-soft fb-anim"></g><g></g><!><g></g><g><g transform="translate(466 692)"><path d="M-82 34C-82-12-48-52 0-52s80 38 80 86c-46 20-116 18-162 0Z" fill="#5f7a48"></path><path d="M-82 34C-82-12-48-52 0-52s80 38 80 86c-46 20-116 18-162 0Z" fill="#8aa85a" opacity="0.5"></path><g fill="none" stroke="#2a3d2a" stroke-width="3.2" stroke-linecap="round" opacity="0.72"><path d="M-6 28c-18-14-10-40 10-42 18-2 30 14 24 30-6 18-30 22-44 8-16-16-14-46 6-60 22-16 55-8 66 14 10 20 6 46-10 62"></path><path d="M-54 8c-14 14-16 34-6 48M46-8c18 10 28 28 28 48M-36 32c12-8 28-4 34 8M26 28c10-8 24-6 32 2"></path><path d="M20-40c10-6 24-4 34 4"></path></g></g><g transform="translate(918 742)"><path d="M-88 26C-88-26-52-64 0-64s88 40 88 90c-50 20-128 18-176 0Z" fill="#5b4b82"></path><path d="M-88 26C-88-26-52-64 0-64s88 40 88 90c-50 20-128 18-176 0Z" fill="#8d6fae" opacity="0.48"></path><g fill="none" stroke="#2a2240" stroke-width="3.2" stroke-linecap="round" opacity="0.7"><path d="M-8 30c-18-14-12-42 10-46 20-4 34 12 28 30-6 20-32 24-46 8-18-18-14-50 8-64 24-16 58-6 70 16 10 22 6 48-12 66"></path><path d="M-58 6c-14 16-16 36-4 50M50-12c20 10 30 30 30 52M-38 34c14-8 30-4 36 8M28 28c10-8 26-6 34 2"></path></g></g><g transform="translate(704 732)"><path d="M-62 22C-62-20-38-48 0-48s62 30 62 68c-36 16-90 14-124 0Z" fill="#7b4b52"></path><path d="M-62 22C-62-20-38-48 0-48s62 30 62 68c-36 16-90 14-124 0Z" fill="#c17d7c" opacity="0.42"></path><g fill="none" stroke="#3a2026" stroke-width="2.8" stroke-linecap="round" opacity="0.68"><path d="M-4 22c-12-10-8-30 8-34 14-4 24 8 20 22-4 16-22 18-32 8-12-12-10-36 6-46 16-10 40-4 48 12 8 16 4 34-8 46"></path><path d="M-40 4c-10 12-12 26-4 36M36-8c14 8 22 22 22 38"></path></g></g></g><g class="fb-anemone"><path d="M518 652c-4-30 8-52 34-58 26 6 38 28 34 58-22 14-48 14-68 0Z" fill="#8c3d58"></path><g class="fb-soft fb-anim"></g><g fill="#ffe8de" filter="url(#fb-soft-glow)"></g><use href="#fb-clown" transform="translate(534 586) rotate(-8) scale(1.16)"></use><use href="#fb-clown" transform="translate(580 606) rotate(14) scale(0.94)"></use></g><g transform="translate(1022 768) scale(1.26)"><ellipse cx="0" cy="44" rx="92" ry="15" opacity="0.45"></ellipse><path d="M-4 44C-34 34-58 12-68-14c-6-16 4-28 18-26 8 1 14 8 18 16 4-6 10-10 16-8 8 2 10 12 8 22-2 14-6 28-10 42 6-14 10-28 12-40 2-8 6-12 10-10 4 2 4 10 2 18-4 14-8 28-12 44Z" fill="#c9a573"></path><path d="M-4 44C-34 34-58 12-68-14c-6-16 4-28 18-26 8 1 14 8 18 16 4-6 10-10 16-8 8 2 10 12 8 22-2 14-6 28-10 42" fill="none" stroke="#f0d6a8" stroke-width="3" opacity="0.7"></path><path d="M4 44c30-10 54-32 64-58 6-16-4-28-18-26-8 1-14 8-18 16-4-6-10-10-16-8-8 2-10 12-8 22 2 14 6 28 10 42-6-14-10-28-12-40-2-8-6-12-10-10-4 2-4 10-2 18 4 14 8 28 12 44Z" fill="#b48e63"></path><path d="M4 44c30-10 54-32 64-58 6-16-4-28-18-26-8 1-14 8-18 16-4-6-10-10-16-8-8 2-10 12-8 22 2 14 6 28 10 42" fill="none" stroke="#ecd0a0" stroke-width="3" opacity="0.6"></path><g fill="none" stroke="#6e5b44" stroke-width="2" opacity="0.55"><path d="M-24 32C-44 16-56-2-60-18M-14 38C-32 18-44-2-48-20M22 34c20-16 32-34 36-50M12 40c20-18 32-36 36-56"></path></g><path d="M-32 16c-14-18-6-34 10-26 6 3 10 8 14 14 4-8 10-16 18-18 16-4 24 12 16 30-6 16-20 28-34 30-10 0-18-12-24-30Z" fill="url(#fb-clam-mantle)" stroke="#9dffe8" stroke-width="2.4"></path><path d="M-20 8c6-10 16-14 26-12M-8 18c8-8 18-12 28-12" fill="none" stroke="#c7ffef" stroke-width="2.2" opacity="0.7" stroke-linecap="round"></path><g fill="#a8fff0" filter="url(#fb-glow)"><circle cx="-8" cy="2" r="3.6"></circle><circle cx="12" cy="-2" r="4.2"></circle><circle cx="-22" cy="12" r="2.8"></circle><circle cx="22" cy="12" r="3"></circle><circle cx="2" cy="16" r="2.4"></circle></g></g><g class="fb-soft fb-anim"></g><g class="fb-snow fb-anim"></g><g class="fb-school-a fb-anim" fill="#ff9a4f"></g><g class="fb-school-b fb-anim" fill="#83e2d6"></g><g class="fb-turtle fb-anim" transform="translate(498 326) rotate(-8)"><path d="M38 -8c28-14 54-8 66 6 7 8 2 18-12 20-16 2-34-4-50-12Z" fill="#7d7a4a"></path><path d="M-26-38c-34-26-62-24-80-8 14 24 40 38 72 42M-30 20c-32 26-60 26-80 12 14-24 38-40 70-46M26-34c8-28 24-42 46-44 4 18 0 34-10 48M24 26c10 28 28 40 50 40 2-18-4-32-16-46" fill="#7d7a4a"></path><ellipse cx="0" cy="-4" rx="62" ry="42" fill="url(#fb-turtle)"></ellipse><ellipse cx="0" cy="0" rx="54" ry="33" fill="none" stroke="#e3c98e" stroke-width="2.4" opacity="0.45"></ellipse><g fill="none" stroke="#3a3d25" stroke-width="2.4" opacity="0.6" stroke-linecap="round"><path d="M-26-14c14-12 38-12 54 0M-34 4c20-10 50-10 68 2M-10-34c6 12 8 26 4 42M22-28c0 12-4 24-10 34"></path></g><circle cx="58" cy="-4" r="4.2" fill="#0a1118"></circle><circle cx="59.5" cy="-5.5" r="1.3" fill="#ffd88a"></circle><path d="M-58 2c-14 4-22 0-26-8" fill="none" stroke="#6f6d42" stroke-width="7" stroke-linecap="round"></path></g><g class="fb-manta fb-anim" transform="translate(900 206) rotate(-12) scale(1.04)"><path d="M0-17c8-14 24-10 32 4 18 26 50 38 90 34-18 18-46 28-80 30-14 1-26-4-36-10-4 12-10 22-18 32-6-12-8-24-8-34-10 6-22 10-34 10-32 0-58-10-78-26 40 4 72-8 90-34 8-14 24-18 32-4Z" fill="url(#fb-manta)"></path><path d="M24-18c8-8 14-10 20-6M16-24c6-10 12-14 18-10" fill="none" stroke="#16364b" stroke-width="8" stroke-linecap="round"></path><path d="M-10 44c-6 34 0 68 14 96" fill="none" stroke="#102a3d" stroke-width="3.4" stroke-linecap="round"></path><path d="M16-8c8 0 12 2 16 6M-22-4c-10 8-22 16-36 22M22-2c10 8 22 14 36 18" fill="none" stroke="#4d768c" stroke-width="3" stroke-linecap="round" opacity="0.6"></path><path d="M20-4c10-8 20-6 26 0-6 8-14 14-24 14" fill="#a9c3cf" opacity="0.5"></path><circle cx="24" cy="-17" r="2" fill="#061019"></circle><circle cx="17" cy="-19" r="1.8" fill="#061019"></circle></g><g class="fb-motes fb-glow-group" filter="url(#fb-glow)"></g><g class="fb-glow-group" filter="url(#fb-soft-glow)"><!><!></g><g class="fb-jellies"><g class="fb-jelly fb-anim" transform="translate(292 398) scale(1.12)"><path d="M-46 0c2-30 22-48 46-48s44 18 46 48c-14 8-28 10-46 10S-32 8-46 0Z" fill="url(#fb-jelly-cyan)"></path><path d="M-18-4c-8 30-2 58 6 82M-2-2c-2 32 4 62 12 88M14-2c4 30 8 58 2 84M28-6c10 26 16 50 10 76" fill="none" stroke="#bfefff" stroke-width="3" stroke-linecap="round" opacity="0.72"></path><path d="M-12-10c-4 34-8 60-4 84M8-8c4 32 10 56 4 82" fill="none" stroke="#ff9ce3" stroke-width="5" stroke-linecap="round" opacity="0.55"></path><path d="M-28-28c14 10 42 10 56 0" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.55" stroke-linecap="round"></path></g><g class="fb-jelly fb-anim" transform="translate(1218 448) scale(0.95)"><path d="M-46 0c2-30 22-48 46-48s44 18 46 48c-14 8-28 10-46 10S-32 8-46 0Z" fill="url(#fb-jelly-violet)"></path><path d="M-18-4c-8 30-2 58 6 82M-2-2c-2 32 4 62 12 88M14-2c4 30 8 58 2 84M28-6c10 26 16 50 10 76" fill="none" stroke="#d7f2ff" stroke-width="3" stroke-linecap="round" opacity="0.72"></path><path d="M-12-10c-4 34-8 60-4 84M8-8c4 32 10 56 4 82" fill="none" stroke="#7ff8ff" stroke-width="5" stroke-linecap="round" opacity="0.55"></path></g><g class="fb-jelly fb-anim" transform="translate(866 178) scale(0.72)"><path d="M-46 0c2-30 22-48 46-48s44 18 46 48c-14 8-28 10-46 10S-32 8-46 0Z" fill="url(#fb-jelly-cyan)"></path><path d="M-18-4c-8 30-2 58 6 82M-2-2c-2 32 4 62 12 88M14-2c4 30 8 58 2 84M28-6c10 26 16 50 10 76" fill="none" stroke="#bfefff" stroke-width="3.4" stroke-linecap="round" opacity="0.7"></path></g><g class="fb-jelly fb-anim" transform="translate(1112 568) scale(0.62)"><path d="M-46 0c2-30 22-48 46-48s44 18 46 48c-14 8-28 10-46 10S-32 8-46 0Z" fill="url(#fb-jelly-violet)"></path><path d="M-18-4c-8 30-2 58 6 82M-2-2c-2 32 4 62 12 88M14-2c4 30 8 58 2 84M28-6c10 26 16 50 10 76" fill="none" stroke="#d7f2ff" stroke-width="3.6" stroke-linecap="round" opacity="0.7"></path></g></g><g fill="none" stroke-linecap="round" class="fb-flow"><path d="M120 342c120-38 200-28 300 2s190 34 300 4" stroke-width="2.2"></path><path d="M860 374c140-32 250-26 430 12" stroke-width="1.8"></path><path d="M70 470c90-28 160-24 250 4" stroke-width="1.6"></path></g><rect width="1440" height="900" fill="url(#fb-vignette)"></rect></svg> <div class="fallback-grain" aria-hidden="true"></div> <!></div>`),fT=Ts(`<path d="M39 22c-1.4-6-6.2-9.8-13-10-5.6-.1-9.8 3.1-12.8 7.3L4 13.8l3.2 8.2L4 30.2l9.2-5.5c3 4.2 7.2 7.4 12.8 7.3 6.8-.2 11.6-4 13-10Z" fill="currentColor"></path><path d="M24 12.4c3.8-3.2 7.4-4.8 11-5-1 3.2-2.8 5.8-5.2 8M24 31.6c3.8 3.2 7.4 4.8 11 5-1-3.2-2.8-5.8-5.2-8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"></path><path d="M16 17.6c3.4 1.8 7 2.7 11 2.8M16 26.4c3.4-1.8 7-2.7 11-2.8" fill="none" stroke="var(--icon-bg, #071c2c)" stroke-width="1.2" stroke-linecap="round" opacity=".7"></path><circle cx="15" cy="20.5" r="1.5" fill="var(--icon-bg, #071c2c)"></circle><path d="M46 22c3.2-.7 5.8-.4 7.8.5" stroke="var(--icon-accent, #e7b87a)" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".85"></path>`,1),pT=Ts(`<path d="M38 22c-1.8-5.6-6.4-9-13-9.2-5.4-.2-9.6 2.8-12.8 6.7L4.5 14.3l2.9 7.7-2.9 7.7 7.7-5.2c3.2 3.9 7.4 6.9 12.8 6.7 6.6-.2 11.2-3.6 13-9.2Z" fill="currentColor"></path><path d="M24.5 13c3.4-2.8 6.8-4.2 10.2-4.4-.8 3-2.4 5.4-4.7 7.4M24.5 31c3.4 2.8 6.8 4.2 10.2 4.4-.8-3-2.4-5.4-4.7-7.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path><path d="M18 22h17" stroke="var(--icon-bg, #071c2c)" stroke-width="1.3" stroke-linecap="round" opacity=".55"></path><circle cx="15.4" cy="20.5" r="1.5" fill="var(--icon-bg, #071c2c)"></circle><path d="M10 22c2-1.6 4.2-2.2 6.5-2.4" stroke="var(--icon-bg)" stroke-width="1.2" stroke-linecap="round" opacity=".55" fill="none"></path>`,1),mT=Ts(`<path d="M32 16.8c2.9-2.9 7-2.6 9 .3 5.3 5.4 12.6 7.6 20.5 6.4-4.3 3.6-9.3 5.9-15.6 7.6-3.6 1-6.2.1-9.2-.2-1.1 2-2.6 4-4.7 5.1-2.1-1.1-3.6-3.1-4.7-5.1-3 .3-5.6 1.2-9.2.2C12.3 29.4 7.3 27.1 3 23.5c7.9 1.2 15.2-1 20.5-6.4 2-2.9 6.1-3.2 9-.3Z" fill="currentColor"></path><path d="M32 30.6c1 4.4.4 8.4-1.9 12.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path><path d="M22 17.8c3.6 3.8 6.8 6.4 10 8.8 3.2-2.4 6.4-5 10-8.8" fill="none" stroke="var(--icon-bg)" stroke-width="1.1" stroke-linecap="round" opacity=".45"></path><path d="M27.5 31.2c2.9 1.2 6.1 1.2 9 0" fill="none" stroke="var(--icon-accent)" stroke-width="1.4" stroke-linecap="round" opacity=".8"></path><circle cx="27.5" cy="17.6" r="1.1" fill="var(--icon-bg)"></circle><circle cx="36.5" cy="17.6" r="1.1" fill="var(--icon-bg)"></circle>`,1),hT=Ts(`<path d="M45 21c3.4-2.2 7.2-1.8 9.5.9 1.5 1.7.8 4.3-1.4 5.2-2.8 1.2-5.8.8-8.4-.6Z" fill="currentColor"></path><ellipse cx="29" cy="23" rx="15.5" ry="10.5" fill="currentColor"></ellipse><path d="M23 14.5c-4.6-4.6-10-5.5-14.2-3.2 2.4 4.2 6.4 6.9 11.4 8.1M23 31.5c-4.6 4.6-10 5.5-14.2 3.2 2.4-4.2 6.4-6.9 11.4-8.1M37 14.2c1.6-4.6 4.6-7.2 8.1-7.7.8 3.2-.2 6.2-2 8.7M37 31.8c1.6 4.6 4.6 7.2 8.1 7.7.8-3.2-.2-6.2-2-8.7" fill="currentColor"></path><path d="M33 34.8c1.6 2.6 2.2 5 1.8 7.2-2.4-.8-4.1-2.4-5.2-4.6Z" fill="currentColor"></path><path d="M20 23c0-5 3-8.2 8-9.4M25 15.6c4.6-1 8.8-.4 12.6 2.2M18.2 24.5c4.2 4 9.8 5.5 16.6 4.6" fill="none" stroke="var(--icon-bg)" stroke-width="1.15" stroke-linecap="round" opacity=".55"></path><circle cx="51" cy="22.3" r="1" fill="var(--icon-bg)"></circle>`,1),gT=Ts(`<path d="M32 5.5c9.8 0 17 6.4 17.5 15.4.1 1.8-.8 2.7-2.6 2.7H17.1c-1.8 0-2.7-.9-2.6-2.7C15 11.9 22.2 5.5 32 5.5Z" fill="currentColor"></path><path d="M22 10.5c2.6-2.4 6-3.8 10-3.9" fill="none" stroke="var(--icon-accent)" stroke-width="1.6" stroke-linecap="round" opacity=".8"></path><path d="M22.5 24c-.8 4.5.7 7.6-.8 11.5-.8 2.2.5 4 1.9 5M29 24c-1 5 .6 8.5-.7 12.5-.5 1.6.3 3 1.1 4M35 24c1 5-.6 8.5.7 12.5.5 1.6-.3 3-1.1 4M41.5 24c.8 4.5-.7 7.6.8 11.5.8 2.2-.5 4-1.9 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path><path d="M29.8 24c-.3 3.8.3 6.8-.2 10.2M34.2 24c.3 3.8-.3 6.8.2 10.2" fill="none" stroke="var(--icon-accent)" stroke-width="2.2" stroke-linecap="round" opacity=".85"></path><path d="M24 16.8c3.2 2.8 6.8 4 11 3.6" fill="none" stroke="var(--icon-bg)" stroke-width="1.2" stroke-linecap="round" opacity=".5"></path>`,1),_T=Ts(`<path d="M8 37c8-2.6 16-3.2 24-3.2S47 34.6 56 37c-3.2 2.6-12.4 3.6-24 3.6S11.2 39.6 8 37Z" fill="currentColor" opacity=".55"></path><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M28 35c-.6-6.6 1-11.4-.7-17.4-1.1-3.8-3.7-6-6.2-8.3" stroke-width="3.2"></path><path d="M27.6 22.6c-3.2-1.2-5.6-3.2-7.2-6M27.2 28.2c3.6-1.5 6-4 7.6-7.2" stroke-width="2.4"></path><path d="M36 35c.6-5.4.2-10.8 2.8-15.6 1.6-3 4.2-4.8 6.6-6.2" stroke-width="2.9"></path><path d="M38.8 24.5c3.2-.2 6-1.5 8.2-3.9M38 29.2c-2.4-1.8-4-4-4.6-6.6" stroke-width="2.2"></path><path d="M20.5 35.4c.4-3.8-.2-7.2-2.4-10.4-1.3-1.9-3.2-3.2-5.2-4.2" stroke-width="2.6"></path><path d="M18.4 26.8c-2 .5-3.8.2-5.4-1.1M45 35.2c-.2-3.4.9-6.6 3-9.2 1.1-1.4 2.6-2.4 4.1-3.1" stroke-width="2.4"></path></g><g fill="var(--icon-accent)"><circle cx="21.1" cy="9.3" r="1.7"></circle><circle cx="20.4" cy="16.6" r="1.5"></circle><circle cx="34.8" cy="21" r="1.5"></circle><circle cx="45.4" cy="13.2" r="1.7"></circle><circle cx="47" cy="20.6" r="1.5"></circle><circle cx="12.9" cy="20.8" r="1.5"></circle><circle cx="52.1" cy="22.9" r="1.5"></circle></g>`,1),vT=Ts(`<path d="M62 37H2c0-9.8 5.4-18.2 14.2-22.8C20.8 11.6 26 10 32 10s11.2 1.6 15.8 4.2C56.6 18.8 62 27.2 62 37Z" fill="currentColor"></path><g fill="none" stroke="var(--icon-bg)" stroke-width="1.5" stroke-linecap="round" opacity=".72"><path d="M31 35.2c-3.4-2-2.2-5.4.6-6.2 3.2-.9 6.6 1 6.2 4.2-.4 3.1-4.4 4.2-7 2.4-2.8-1.9-3.4-5.6-1.1-8.5 2.8-3.5 8.2-4.2 11.8-1.8 3.4 2.3 4.5 7 2.6 11"></path><path d="M26.4 20.6c-3.5 1.8-5.4 4.9-6.2 8.2-1 4-.5 7.2 1.1 9.8M40 17.8c3.8 1.2 7 3.8 9.2 7.5 1.7 2.8 2.7 6.1 2.9 9.6M17.2 31.8c2.4-1.5 5.2-1 6.8 1.2 1.2 1.7.8 3.8-.6 4.9M48.2 34.8c-2.1-1.9-5-1.9-6.8.3-1.5 1.8-1 4 .6 5"></path><path d="M31.8 16.4c1.8-2.2 4.8-2.6 7.2-1.2"></path></g><path d="M52 36.5c4.2 0 7.4-.6 9.8-2.2" fill="none" stroke="var(--icon-accent)" stroke-width="1.6" stroke-linecap="round" opacity=".85"></path>`,1),yT=Ts(`<path d="M31 37c-8.2-1.4-16.4-5.8-22.6-13.2-2.2-2.6-2.6-5.6-.8-8.2 1.7-2.5 4.8-3.6 8.2-2.6 5.5 1.7 10.6 6.4 15.2 13.6Z" fill="currentColor"></path><path d="M33 37c8.2-1.4 16.4-5.8 22.6-13.2 2.2-2.6 2.6-5.6.8-8.2-1.7-2.5-4.8-3.6-8.2-2.6-5.5 1.7-10.6 6.4-15.2 13.6Z" fill="currentColor" opacity=".82"></path><path d="M32 32.6c-5.8-1.8-8.6-6.4-4.8-10 2.8-2.6 5.2.4 4.8 2.8-.4-2.4 2-5.4 4.8-2.8 3.8 3.6 1 8.2-4.8 10Z" fill="var(--icon-accent)"></path><path d="M14.6 17.2c2.6 4.6 7.2 8.4 12.4 10.6M20.4 15.2c2.4 4 6.2 7.2 10.2 9.2M49.4 17.2c-2.6 4.6-7.2 8.4-12.4 10.6M43.6 15.2c-2.4 4-6.2 7.2-10.2 9.2" fill="none" stroke="var(--icon-bg)" stroke-width="1.25" stroke-linecap="round" opacity=".65"></path>`,1),bT=Ts(`<path d="M40 22c-1.6-6-6.4-9.6-13.4-9.6-5.6 0-9.8 3-12.8 6.8L5 13.4l3 8.6-3 8.6 8.8-5.8c3 3.8 7.2 6.8 12.8 6.8C31.6 31.6 38.4 28 40 22Z" fill="currentColor"></path><path d="M23.6 12.6c3.8-3 7.4-4.4 10.8-4.6-1 3-2.8 5.6-5.2 7.6M23.6 31.4c3.8 3 7.4 4.4 10.8 4.6-1-3-2.8-5.6-5.2-7.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M20.5 13.7c.9 5.4.9 11.2 0 16.6M28.4 12.5c1 6 1 13 0 19M35.5 15.4c.8 4.2.8 9 0 13.2" fill="none" stroke="var(--icon-bg, #071c2c)" stroke-width="2.6" stroke-linecap="round"></path><circle cx="13.4" cy="20.4" r="1.6" fill="var(--icon-bg, #071c2c)"></circle><path d="M45 20c2.2-2.8 5.8-4.6 9.4-4.8M45 24.4c2.6 2.4 6 3.8 9.4 4.2" fill="none" stroke="var(--icon-accent)" stroke-width="1.5" stroke-linecap="round" opacity=".8"></path>`,1),xT=Ts(`<path d="M41 22c-2-5.2-6.6-8.4-13.2-8.4-5.6 0-10 2.6-13.2 6.4l-1.8-2.8-2 4.8 2 4.8 1.8-2.8c3.2 3.8 7.6 6.4 13.2 6.4C34.4 30.4 39 27.2 41 22Z" fill="currentColor"></path><path d="M12.8 22l3.6-3.4 2.4 3.4-2.4 3.4Z" fill="var(--icon-bg, #071c2c)" opacity=".8"></path><path d="M43 22l8.8-7.2-2.2 7.2 2.2 7.2Z" fill="currentColor"></path><path d="M23 13.6c3.2-3 6.4-4.4 9.4-4.8-.8 2.8-2.4 5.2-4.6 7.2M24 30.4c3.2 3 6.2 4.2 9 4.6-.8-2.8-2.4-5-4.4-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M24 16.4c2.6 3.4 4 7.2 4 11.4M30 14.2c2 4 2.8 8.2 2.4 12.6" fill="none" stroke="var(--icon-bg)" stroke-width="1.15" stroke-linecap="round" opacity=".6"></path><circle cx="19.5" cy="19.4" r="1.5" fill="var(--icon-bg)"></circle><path d="M36.5 20c2-2.4 4.6-3.6 7.6-3.8" fill="none" stroke="var(--icon-accent)" stroke-width="1.5" stroke-linecap="round" opacity=".85"></path>`,1),ST=Ts(`<path d="M31 22c0-6.6 3.6-11.2 9.2-11.2 6.8 0 11.8 5 11.8 11.2s-5 11.2-11.8 11.2C33 33.2 31 28.6 31 22Z" fill="currentColor"></path><path d="M31 22c-2.2-2.4-5.4-3.8-9.4-4.2l3 4.2-3 4.2c4-.4 7.2-1.8 9.4-4.2Z" fill="currentColor"></path><path d="M52 20.6 61 16l-2.8 6 2.8 6-9-4.6Z" fill="currentColor" opacity=".9"></path><path d="M42 10.8c1.4-2.2 3.2-3.4 5.4-3.8-.4 2-.8 3.8-2 5.2" fill="currentColor"></path><path d="M39.4 12.6c.8 5.8.8 12 0 18" fill="none" stroke="var(--icon-bg, #071c2c)" stroke-width="2.2" stroke-linecap="round" opacity=".82"></path><path d="M37 22c5.4-.8 10.4-.8 15 0M39.4 27.2c4.4 1.6 8.2 2.4 11.6 2.6" fill="none" stroke="var(--icon-bg)" stroke-width="1.15" stroke-linecap="round" opacity=".55"></path><circle cx="44.8" cy="19.5" r="1.5" fill="var(--icon-bg)"></circle><path d="M15 22h5.6M15 22c1.5-1.2 3-1.8 4.6-2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>`,1),CT=Ts(`<g fill="currentColor"><path d="M27.5 10.2 25 5.4l5 2.2ZM36.5 9.4l2.8-4.4.8 5.4ZM44 13.2l4.4-2.8-1.6 5ZM47.6 20.6l4.8-.8-3.4 3.8ZM47 29l4.2 2.2-4.6 1.4ZM41.8 35l2.4 4.2-4.4-2.4ZM32.5 36.6l-.4 4.6-2.8-3.8ZM24.6 34l-2.8 4.2-.8-5ZM19.2 27.6l-4.8 1.8 3.4-4.2ZM19.6 18.6l-4.6-1.4 4.4-2.2ZM19.2 22.8h-4.4l3.4 2.2Z"></path><path d="M31 22c0-8.2 4.6-13.4 11.4-13.4 6.4 0 11.2 5.2 11.2 13.4S48.8 35.4 42.4 35.4C35.6 35.4 31 30.2 31 22Z"></path><path d="M18 22c3.2-2.8 6.8-4 10.8-4v8c-4 0-7.6-1.2-10.8-4Z" opacity=".85"></path><path d="M54 25 63 19.8l-2.4 5.2 2.4 5.2Z" opacity=".9"></path><path d="M36.4 15.4c-1.8 4.2-1.8 9-.2 13.4" fill="none" stroke="var(--icon-bg)" stroke-width="1.2" stroke-linecap="round" opacity=".45"></path></g><g fill="var(--icon-bg, #071c2c)" opacity=".62"><circle cx="42.6" cy="15.6" r="1.2"></circle><circle cx="46.8" cy="19.2" r="1"></circle><circle cx="49" cy="25.4" r="1.3"></circle><circle cx="44.4" cy="29.6" r="1.25"></circle><circle cx="39.2" cy="26.8" r="1"></circle><circle cx="39.4" cy="19.8" r="1.1"></circle><circle cx="45.2" cy="23.8" r=".9"></circle></g><circle cx="47.6" cy="17.2" r="2.1" fill="var(--icon-bg, #071c2c)"></circle><circle cx="48.2" cy="16.7" r=".7" fill="var(--icon-accent, #e7b87a)"></circle>`,1),wT=Ts(`<path d="M10 24c6-8 16-12 26-12s18 4 18 12-8 12-18 12-20-4-26-12Z" fill="currentColor"></path>`),TT=Ts(`<svg class="species-svg" viewBox="0 0 64 44" role="presentation" aria-hidden="true"><!></svg>`),ET=r(`<span class="tech-badge"> </span>`),eE=r(`<li class="species-card"><div class="species-plate"><span class="plate-num" aria-hidden="true"> </span> <!></div> <article class="species-body"><div class="species-title-row"><h4> </h4> <span class="activity-tag"> </span></div> <p class="species-sci"><em> </em><span aria-hidden="true">·</span><span class="species-kind"> </span></p> <dl class="species-facts"><div><dt>Depth</dt> <dd> </dd></div> <div><dt>Diet</dt> <dd> </dd></div> <div><dt>Behaviour</dt> <dd> </dd></div> <div><dt>Activity</dt> <dd> </dd></div></dl> <p class="species-note"><span class="note-mark" aria-hidden="true">Note</span> </p></article></li>`),tE=r(`<dialog class="guide-dialog" aria-labelledby="guide-title"><div class="guide-shell"><header class="guide-header"><div class="guide-heading"><p class="eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span> </p> <h2 id="guide-title"> </h2></div> <button type="button" class="guide-close"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button></header> <div class="guide-scroll"><p class="guide-intro"> </p> <section class="guide-built" aria-labelledby="guide-built-title"><div class="built-head"><h3 id="guide-built-title"> </h3> <div class="badge-row"></div></div> <p class="built-line"> </p></section> <section class="guide-species" aria-labelledby="guide-species-title"><div class="species-section-head"><h3 id="guide-species-title"> </h3> <p> </p></div> <ol class="species-list"></ol></section> <section class="guide-credits" aria-labelledby="guide-credits-title"><p class="stylised-note"> </p> <h3 id="guide-credits-title"> </h3> <p> </p> <p class="guide-colophon"> </p></section></div></div></dialog>`);n([`click`]);var nE=r(`<span class="meta-chip meta-chip-quiet"> </span>`),rE=r(`<span class="meta-sep" aria-hidden="true">·</span> `,1),iE=Ts(`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"></rect><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"></rect></svg>`),aE=Ts(`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.2v13.6L19 12 8 5.2Z" fill="currentColor"></path></svg>`),oE=r(`<button type="button"> </button>`),sE=Ts(`<path d="M14.6 9.2c1.2 1.5 1.2 4.1 0 5.6M17.2 6.9c2.3 2.8 2.3 7.4 0 10.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path>`),cE=Ts(`<path d="m15 9.5 5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path>`),lE=r(`<aside id="instruments" class="instrument-panel" tabindex="-1"><div class="panel-etch" aria-hidden="true"></div> <div class="inst-grid"><section class="inst-cell inst-brand" aria-label="Expedition"><div class="stamp" aria-hidden="true"><svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="1" opacity=".45"></circle><circle cx="32" cy="32" r="24.5" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="1.2 4.2" opacity=".7"></circle><path d="M32 14c7.8 7.6 12.8 15.3 12.8 23.4 0 8.1-5.5 12.8-12.8 12.8s-12.8-4.7-12.8-12.8C19.2 29.3 24.2 21.6 32 14Z" fill="currentColor" opacity=".92"></path><path d="M22.8 39.6c3.9-2.8 6.7 2.4 10.4-.4 3.6-2.5 5.7-2 9.4.7-1.7 5.1-5.2 8.3-9.9 8.3-4.7 0-8.2-3.2-9.9-8.6Z" fill="#cc6f50"></path><circle cx="32" cy="31.5" r="3" fill="#d8b274"></circle></svg></div> <div class="brand-copy"><span class="mini-label">Shoal Study Nº 01</span> <span class="brand-word">Tidefall</span> <span class="brand-sub">Lagoon observatory</span></div></section> <section class="inst-cell inst-clock" aria-label="Ships clock and tide period"><div class="cell-head"><span class="mini-label">Ship’s clock</span> <span class="phase-mark"> </span></div> <div class="clock-line"><output class="clock-time" id="clock-readout" for="time-slider"> </output> <span class="clock-period"> </span></div> <p class="clock-note"> </p></section> <section class="inst-cell inst-cycle" aria-label="Tide cycle and transport"><div class="label-row"><label class="mini-label" for="time-slider"> </label> <span class="label-value"> </span></div> <div class="time-track-wrap"><input id="time-slider" class="range range-time" type="range" min="0" max="24" step="0.05" data-testid="time-slider"/> <div class="ribbon-ticks" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div> <div class="transport-row"><button class="transport-button" type="button" data-testid="play-toggle"><!></button> <div class="speed-group" role="group"></div> <span class="transport-state" aria-hidden="true"> </span></div></section> <section class="inst-cell inst-env" aria-label="Current and sound"><div class="label-row"><label class="mini-label" for="current-slider"> </label> <output class="label-value" for="current-slider" aria-live="polite"> </output></div> <input id="current-slider" class="range range-current" type="range" min="0" max="1" step="0.01" data-testid="current-slider"/> <div class="sound-row"><button type="button" data-testid="sound-toggle"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M4 9.6v4.8h3.2l4.3 3.2V6.4L7.2 9.6H4Z" fill="currentColor"></path><!></svg> <span> </span></button> <div class="volume-wrap"><label class="sr-only" for="volume-slider"> </label> <input id="volume-slider" class="range range-volume" type="range" min="0" max="1" step="0.01" data-testid="volume-slider"/> <output for="volume-slider" class="volume-value" aria-live="polite"> </output></div></div> <div class="env-actions"><button type="button" class="panel-button guide-button" data-testid="guide-open"><span> </span> <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M5 5.5c2.6-.8 5-.4 7 1.1 2-1.5 4.4-1.9 7-1.1v12c-2.6-.8-5-.4-7 1.1-2-1.5-4.4-1.9-7-1.1v-12ZM12 6.6v12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></button> <button type="button" class="panel-button icon-only" aria-controls="instruments" data-testid="collapse-toggle"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M5 9.5 12 16l7-6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg></button></div></section></div> <div class="panel-foot"><span class="panel-hint"> </span> <span class="panel-shortcuts"> </span></div></aside>`),uE=r(`<button type="button" class="collapsed-dock" aria-expanded="false" aria-controls="instruments" data-testid="collapsed-toggle"><span class="collapsed-glyph" aria-hidden="true"><svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 5c4.6 4.5 7.5 9.1 7.5 13.8 0 4.8-3.2 7.6-7.5 7.6s-7.5-2.8-7.5-7.6C8.5 14.1 11.4 9.5 16 5Z" fill="currentColor"></path></svg></span> <span class="collapsed-clock"> </span> <span class="collapsed-label"> </span> <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m5 14.5 7-6.5 7 6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>`),dE=r(`<header class="corner-bar" aria-label="Tidefall expedition status"><div class="corner-brand"><span class="brand-glyph" aria-hidden="true"><svg viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="20" r="18.2" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"></circle><path d="M20 7.5c5.6 5.4 9.2 10.9 9.2 16.8 0 5.9-4 9.2-9.2 9.2s-9.2-3.3-9.2-9.2c0-5.9 3.6-11.4 9.2-16.8Z" fill="currentColor" opacity=".92"></path><path d="M13.4 25.8c2.8-2 4.8 1.7 7.5-.2 2.6-1.8 4.1-1.5 6.8.5-1.2 3.7-3.8 6-7.1 6-3.4 0-6-2.3-7.2-6.3Z" fill="#cc6f50"></path></svg></span> <span class="corner-words"><strong> </strong> <span><span> </span><span class="brand-coords"> </span></span></span></div> <div class="corner-meta"><!> <span><span class="meta-dot" aria-hidden="true"></span> <!></span></div></header> <!>`,1);n([`input`,`change`,`click`]);var fE=r(`<p class="loading-note" role="status"><span class="loading-glyph" aria-hidden="true"></span> </p>`),pE=r(`<span class="preview-sep" aria-hidden="true">/</span> <span class="preview-reason"> </span>`,1),mE=r(`<span class="preview-sep" aria-hidden="true">/</span> <span class="preview-time"> </span>`,1),hE=r(`<section aria-labelledby="start-title" aria-describedby="start-promise"><div class="start-veil" aria-hidden="true"></div> <div class="start-inner"><div class="start-content"><p class="eyebrow start-eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span> </p> <h1 id="start-title" class="start-title"><span class="title-tide">Tide</span><em class="title-fall">fall</em><span class="title-stop" aria-hidden="true">.</span></h1> <p id="start-promise" class="start-promise"> </p> <p class="start-subline"> </p> <div class="start-actions" role="group" aria-label="Enter Tidefall"><button class="btn btn-primary" type="button"><span> </span> <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg></button> <button class="btn btn-secondary" type="button"> </button> <button class="link-button start-guide-link" type="button"><span> </span> <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M5 5.5c2.6-.8 5-.4 7 1.1 2-1.5 4.4-1.9 7-1.1v12c-2.6-.8-5-.4-7 1.1-2-1.5-4.4-1.9-7-1.1v-12ZM12 6.6v12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></button></div> <div class="start-notes"><p class="sound-note"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4 10v4h3l4 3V7L7 10H4ZM15.5 9.2c1.2 1.5 1.2 4.1 0 5.6M18 6.8c2.4 2.8 2.4 7.6 0 10.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg> <span> </span></p> <!></div></div> <footer class="start-footer"><div class="preview-chip"><span aria-hidden="true"></span> <span class="preview-label"> </span> <!></div> <p class="start-disclaimer"> </p></footer></div></section>`);n([`click`]);var gE=r(`<div class="boot-veil" aria-hidden="true"><span class="boot-glyph"></span> <span class="boot-label">Charting the shoal</span></div>`),_E=r(`<div><a class="skip-link" href="#instruments">Skip to instruments</a> <main class="stage" aria-label="Tidefall living reef"><!> <!> <!> <div class="stage-shade" aria-hidden="true"></div></main> <!> <!> <!> <p class="sr-only" role="status" aria-live="polite" aria-atomic="true"> </p></div>`);n([`click`]);var vE=document.getElementById(`app`);if(!vE)throw Error(`Tidefall: missing #app mount point.`);(function(e,t){return function(e,t){var n=ie;ae(!1);try{return tc(e,t)}finally{ae(n)}}(e,t)})(function(e,t){Ce(t,!0);let n=new pw,r=xn(`booting`),i=xn(null),a=xn(``),o=xn(null),s=xn(``),c=xn(!1),l=xn(rr(w8.startHour)),u=xn(!0),d=xn(rr(ux.speed)),f=xn(rr(ux.current)),p=xn(rr(ux.muted)),m=xn(rr(ux.volume)),h=xn(!1),g=xn(!1),_=xn(!1),v=xn(!0),y=xn(`Charting the shoal`),b=null,x=null,S=tt(()=>ix(W(l))),C=tt(()=>{var e=W(r);return e===`live`||e===`fallback`});function w(e){wn(y,e,!0)}function T(e){(function(e){wn(_,e,!0),b?.setReducedMotion(e)})(e.matches),w(e.matches?`Reduced motion enabled. Camera idle drift and bob are off.`:`Reduced motion off.`)}function E(){document.hidden?n.suspend():n.status.started&&n.status.contextState===`suspended`&&n.resume()}li(()=>{n.setHour(W(l))}),li(()=>{n.setCurrent(W(f))}),li(()=>{if(W(r)!==`fallback`||!W(u))return;let e=W(d),t=window.setInterval(()=>{wn(l,(W(l)+24/w8.secondsPerDay*e*.1)%24)},100);return()=>window.clearInterval(t)}),li(()=>{W(r)===`fallback`&&(window.__tidefall={getDiagnostics:()=>null,getMode:()=>`fallback`,getShaderErrors:()=>[]})}),ol(()=>{wn(v,n.supported,!0),n.setVolume(W(m)),n.setMuted(W(p)),n.setHour(W(l)),n.setCurrent(W(f)),x=window.matchMedia(`(prefers-reduced-motion: reduce)`),wn(_,x.matches,!0),b?.setReducedMotion(W(_)),x.addEventListener(`change`,T),document.addEventListener(`visibilitychange`,E)}),function(e){xe===null&&fe({name:`onDestroy`}),ol(()=>()=>as(e))}(()=>{x?.removeEventListener(`change`,T),document.removeEventListener(`visibilitychange`,E),n.dispose(),window.__tidefall?.getDiagnostics()===null&&delete window.__tidefall});async function D(){await ts();let e=document.getElementById(`instruments`);e instanceof HTMLElement?e.focus({preventScroll:!0}):window.setTimeout(()=>{document.getElementById(`instruments`)?.focus({preventScroll:!0})},60)}async function O(e){if(!W(C)||W(c))return;if(e){wn(p,!0),n.setMuted(!0),wn(c,!0),w(`Entered the shoal with sound muted.`),D();return}wn(p,!1),n.setMuted(!1),n.setHour(W(l)),n.setCurrent(W(f)),n.setVolume(W(m));let t=await n.start();wn(v,n.status.supported,!0),wn(c,!0),w(t?`Entered the shoal. Synthesised soundscape live.`:`Entered the shoal. Soundscape unavailable; reef running.`),D()}async function k(){if(W(v)){if(W(p)){if(wn(p,!1),n.setMuted(!1),!n.status.started){n.setHour(W(l)),n.setCurrent(W(f)),n.setVolume(W(m));let e=await n.start();if(wn(v,n.status.supported,!0),!e){wn(p,!0),n.setMuted(!0),w(`Soundscape unavailable in this browser.`);return}}w(`Soundscape on.`)}else wn(p,!0),n.setMuted(!0),w(`Soundscape muted.`)}}function A(){wn(u,!W(u)),b?.setPlaying(W(u)),w(W(u)?`Tide cycle playing.`:`Tide cycle paused.`)}function j(e){wn(d,e,!0),b?.setSpeed(e),w(`Clock speed ${ox(e)}.`)}function ee(e){let t=(e%24+24)%24;wn(l,t),b?.setTimeOfDay(t)}function M(e){let t=(e%24+24)%24;wn(l,t),b?.setTimeOfDay(t);let n=ix(t);w(`Time ${ax(t)} — ${n.label}. ${n.note}.`)}function te(e){wn(f,Math.min(1,Math.max(0,e)),!0),b?.setCurrent(W(f))}function N(e){te(e),w(`Current ${Math.round(W(f)*100)} percent — ${sx(W(f))}.`)}function ne(e){wn(m,Math.min(1,Math.max(0,e)),!0),n.setVolume(W(m))}function re(e){ne(e),w(`Volume ${Math.round(W(m)*100)} percent.`)}function ie(){wn(h,!W(h)),w(W(h)?`Instruments collapsed.`:`Instruments shown.`)}function ae(){wn(g,!0)}var I=_E();ps(`keydown`,ir,function(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||W(g))return;let t=e.target instanceof HTMLElement?e.target:null,n=t?.tagName.toLowerCase()??``;if(n!==`input`&&n!==`textarea`&&n!==`select`&&t?.isContentEditable!==!0){if(e.key===` `||e.key===`Spacebar`){if(!W(c)||n===`button`||n===`a`||n===`summary`)return;e.preventDefault(),A()}else W(c)&&(e.key===`ArrowLeft`||e.key===`ArrowRight`?(e.preventDefault(),b?.orbitBy(e.key===`ArrowLeft`?-.11:.11)):e.key===`m`||e.key===`M`?(e.preventDefault(),k()):(e.key===`h`||e.key===`H`)&&(e.preventDefault(),ie()))}});var oe=V(I),ce=U(oe,2),le=V(ce);(function(e,t){Ce(t,!0);let n=xn(void 0);ol(()=>{let e=W(n);if(!e)return;let r=function(e,t){let n=function(){if(typeof document>`u`)return{ok:!1,reason:`webgl-unavailable`,detail:`No document available for WebGL probing.`};let e=EC(!0);if(e){let t=wC(e.gl);return TC(e.gl,e.canvas),CC(t.renderer)?{ok:!1,reason:`hardware-acceleration-off`,detail:t.renderer}:{ok:!0,renderer:t.renderer,vendor:t.vendor}}let t=EC(!1);if(t){let e=wC(t.gl);return TC(t.gl,t.canvas),CC(e.renderer)?{ok:!1,reason:`hardware-acceleration-off`,detail:e.renderer}:{ok:!1,reason:`hardware-acceleration-off`,detail:`${e.renderer} (rejected because hardware acceleration is unavailable or blocklisted)`}}return{ok:!1,reason:`webgl-unavailable`,detail:`webgl2 getContext() returned null with and without the performance caveat.`}}();if(!n.ok)return t.onFallback(n.reason,n.detail),iw(n.reason,n.detail);let r=null;try{return(r=new aw(e,t,n)).start(),r}catch(e){if(r)try{r.dispose()}catch(e){console.warn(`[Tidefall] cleanup after failed engine start warned`,e)}let n=e instanceof tw?e.reason:`init-failed`,i=e instanceof Error?e.message:String(e);return t.onFallback(n,i),iw(n,i)}}(e,{onReady:t.onReady,onClock:t.onClock,onFallback:t.onFallback});return t.onController(r),()=>{t.onController(null),r.dispose()}});var r=ow();al(r,e=>wn(n,e),()=>W(n)),G(e,r),z()})(le,{onReady:function(e){wn(r,`live`),wn(o,e.tier,!0),wn(s,e.renderer,!0),w(`Live reef ready at ${e.tier} quality on ${function(e){if(!e||e===`unknown`)return`GPU`;let t=/NVIDIA[^,)]*|GeForce[^,)]*|GTX\s*\d+\w*|RTX\s*\d+\w*|AMD[^,)]*|Radeon[^,)]*|Intel\(R\)[^,)]*|UHD Graphics \d+/i.exec(e);return t?t[0].trim():e.slice(0,34)}(e.renderer)}.`)},onClock:function(e){wn(l,e,!0)},onFallback:function(e,t){wn(r,`fallback`),wn(i,e,!0),wn(a,t,!0),wn(o,null),wn(s,``),b=null;let n=nx[e];w(`${n.title}. ${n.detail}`)},onController:function(e){b=e,e&&(e.setReducedMotion(W(_)),e.setCurrent(W(f)),e.setPlaying(W(u)),e.setSpeed(W(d)),e.setTimeOfDay(W(l)))}});var ue=U(le,2),de=e=>{(function(e,t){Ce(t,!0);let n=tt(()=>function(e){let t=(e%24+24)%24,n=yw[0],r=yw[yw.length-1];for(let e=0;e<yw.length-1;e+=1){let i=yw[e],a=yw[e+1];if(t>=i.h&&t<=a.h){n=i,r=a;break}}let i=(t-n.h)/Math.max(1e-4,r.h-n.h),a=i*i*(3-2*i),o=n.night+(r.night-n.night)*a,s=n.warmth+(r.warmth-n.warmth)*a;return{waterTop:xw(bw(n.top,r.top,a)),waterMid:xw(bw(n.mid,r.mid,a)),waterDeep:xw(bw(n.deep,r.deep,a)),surface:xw(bw(n.surface,r.surface,a)),sun:xw(bw(n.sun,r.sun,a)),ray:xw(bw(n.ray,r.ray,a)),sandLight:xw(bw(n.sandLight,r.sandLight,a)),sandShadow:xw(bw(n.sandShadow,r.sandShadow,a)),reefLight:xw(bw(n.reefLight,r.reefLight,a)),reefDark:xw(bw(n.reefDark,r.reefDark,a)),night:o,warmth:s,isNight:o>.55}}(t.hour)),r=tt(()=>W(n).night),i=tt(()=>t.reason?nx[t.reason]:null),a=tt(()=>.26+t.current*.52),o=tt(()=>.28+t.current*.32),s=tt(()=>9.5-t.current*5.8),c=tt(()=>30-t.current*17),l=tt(()=>26-t.current*10),u=tt(()=>`--sway-dur:${W(s).toFixed(2)}s; --drift-dur:${W(c).toFixed(2)}s; --manta-dur:${W(l).toFixed(2)}s; --mote-dur:${(2.4+(1-t.current)*2).toFixed(2)}s;`),d=function(e){let t=0xfa11bac4;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(0xfa11bac4),f=(e,t)=>e+(t-e)*d();function p(e,t,n,r,i,a,o,s,c){let l=e+Math.cos(n)*r,u=t+Math.sin(n)*r,m=e+Math.cos(n-.18)*r*.55,h=t+Math.sin(n-.18)*r*.55,g=a===0?o[0]:a===1?o[1]:o[2];if(s.push({d:`M${e.toFixed(1)} ${t.toFixed(1)} Q${m.toFixed(1)} ${h.toFixed(1)} ${l.toFixed(1)} ${u.toFixed(1)}`,w:i,color:g,tip:a===0}),a===0){c.push({x:l,y:u});return}let _=a>=2?2+ +(d()<.35):2;for(let e=0;e<_;e+=1)p(l,u,n+(f(.36,.78)*(e%2==0?-1:1)+f(-.12,.12)),r*f(.62,.8),i*.68,a-1,o,s,c);a>=2&&d()<.5&&p(e+Math.cos(n)*r*.5,t+Math.sin(n)*r*.5,n+f(-.9,.9),r*.55,i*.58,0,o,s,c)}function m(e,t,n,r,i,a,o){let s=[],c=[];for(let e=0;e<i;e+=1){let t=r+(e-(i-1)/2)*.36+f(-.12,.12);p((e-(i-1)/2)*6,0,t,f(28,39),f(5.2,7.4),3,a,s,c)}return{x:e,y:t,scale:n,branches:s,glow:c.map(r=>({x:e+r.x*n,y:t+r.y*n,r:f(1.2,2.4),color:o}))}}let h=[m(462,548,1.34,-1.7,4,[`#b6522f`,`#eb7c43`,`#ffd09a`],`#7df4ff`),m(596,462,1.24,-1.56,4,[`#a63c55`,`#d86782`,`#ffc2c8`],`#ff8bd8`),m(716,438,1.42,-1.6,5,[`#bb6a2a`,`#e99f3d`,`#ffe6a7`],`#ffe08a`),m(848,484,1.3,-1.5,4,[`#ad4d2e`,`#eb8046`,`#ffd2a4`],`#7df4ff`),m(944,566,1.12,-1.66,3,[`#8f3d50`,`#d2607b`,`#ffc5cd`],`#ff9ade`),m(664,560,1.22,-1.65,4,[`#1f6e63`,`#55b396`,`#d2f5df`],`#7bffe4`),m(546,604,1.05,-1.72,3,[`#b0502e`,`#ec8348`,`#ffd2a0`],`#7df4ff`),m(812,612,1.05,-1.48,3,[`#a96126`,`#e29c3f`,`#ffe2a0`],`#ffd48c`)];function g(e,t,n,r,i){let a=[],o=(e,t,n,i,s,c)=>{let l=e+Math.cos(n)*i,u=t+Math.sin(n)*i;if(a.push({d:`M${e.toFixed(1)} ${t.toFixed(1)} L${l.toFixed(1)} ${u.toFixed(1)}`,w:s,color:c===0?r[2]:c===1?r[1]:r[0]}),c===0)return;let p=c>1||d()<.45?2:1;for(let e=0;e<p;e+=1)o(l,u,n+(e===0?-1:1)*f(.28,.52),i*f(.68,.82),s*.72,c-1)};for(let e of[-.42,.36])o(0,0,-Math.PI/2+e,26,4.4,i);return{x:e,y:t,scale:n,lines:a}}let _=[g(420,648,1.3,[`#6c2439`,`#b34a64`,`#f2a4b4`],4),g(1004,662,1.45,[`#3d2c76`,`#7659b8`,`#d2b9ff`],4),g(888,524,1.05,[`#6c2439`,`#b34a64`,`#f2a4b4`],3),g(638,586,.9,[`#3d2c76`,`#7659b8`,`#d2b9ff`],3)],v=[];for(let e of[{x:130,y:812,r:115,n:16},{x:355,y:800,r:80,n:11},{x:1105,y:806,r:110,n:15},{x:1310,y:786,r:95,n:12},{x:905,y:868,r:120,n:10}])for(let t=0;t<e.n;t+=1){let t=e.x+f(-e.r,e.r),n=e.y+f(-14,22),r=f(52,118),i=f(-42,42),a=[`#2c6c4c`,`#3f8556`,`#6ba760`,`#9cc36d`];v.push({d:`M${t.toFixed(1)} ${n.toFixed(1)} C${(t+i*.15).toFixed(1)} ${(n-r*.35).toFixed(1)} ${(t+i*.65).toFixed(1)} ${(n-r*.7).toFixed(1)} ${(t+i).toFixed(1)} ${(n-r).toFixed(1)}`,color:a[Math.floor(d()*a.length)]??`#4d8a5e`,w:f(3.2,5.6),delay:-f(0,6)})}let y=[];for(let e of[{x:878,y:548,colors:[`#9a6122`,`#df9c43`,`#ffe3a8`],n:5},{x:438,y:608,colors:[`#4e2f7d`,`#8359bb`,`#e6baf7`],n:4},{x:760,y:692,colors:[`#9a6122`,`#df9c43`,`#ffe3a8`],n:4}])for(let t=0;t<e.n;t+=1){let n=(t-(e.n-1)/2)*15;y.push({x:e.x+n+f(-3,3),y:e.y+f(-6,8),h:f(48,98),w:f(12,19),body:e.colors[1],rim:e.colors[2]})}let b=[{x:660,y:452,rx:74,ry:15,stem:`#9a6028`,plate:`#d99c42`,rim:`#ffe4a6`,knobs:[]},{x:802,y:486,rx:59,ry:12,stem:`#2c6f64`,plate:`#63b79a`,rim:`#d4f5df`,knobs:[]},{x:562,y:532,rx:64,ry:13,stem:`#6e2f50`,plate:`#bd6f97`,rim:`#f6c7df`,knobs:[]},{x:912,y:540,rx:52,ry:11,stem:`#9a6028`,plate:`#d99c42`,rim:`#ffe4a6`,knobs:[]},{x:735,y:558,rx:48,ry:10,stem:`#8f412e`,plate:`#de7e54`,rim:`#ffd2b0`,knobs:[]}].map(e=>{let t=[],n=Math.round(e.rx/6);for(let r=0;r<n;r+=1){let n=f(0,Math.PI*2),r=Math.sqrt(d())*.72;t.push({x:e.x+Math.cos(n)*e.rx*r,y:e.y+Math.sin(n)*e.ry*r-2,r:f(1.6,3.1)})}return{...e,knobs:t}}),x=(e,t,n,r,i,a)=>{let o=[];for(let s=0;s<i;s+=1){let i=d()*Math.PI*2,s=d()**.62;o.push({x:Math.round(e+Math.cos(i)*n*s),y:Math.round(t+Math.sin(i)*r*s),s:Number(f(a*.7,a*1.25).toFixed(2)),r:Math.round(f(-24,24)),o:Number(f(.72,1).toFixed(2))})}return o},S=x(648,500,145,70,34,.82),C=x(760,300,165,62,28,.78),w=Array.from({length:64},()=>({x:Math.round(f(20,1420)),y:Math.round(f(50,860)),r:Number(f(1.1,3.4).toFixed(1)),o:Number(f(.18,.62).toFixed(2))})),T=tt(()=>{let e=(t.current-.42)*26;return w.map((t,n)=>({...t,x:t.x+e*(n%2==0?1:-.6),y:t.y-e*.3}))}),E=Array.from({length:54},(e,t)=>{let n=t%3,r=n===0?f(300,1020):n===1?f(380,620):f(780,1010),i=n===0?f(380,700):n===1?f(520,710):f(650,800),a=[`#6ff6ff`,`#7cffe1`,`#ff8bdc`,`#b9a2ff`,`#8ef2ff`];return{x:Math.round(r),y:Math.round(i),r:Number(f(1.4,3.6).toFixed(1)),color:a[Math.floor(d()*a.length)]??`#6ff6ff`,delay:Number((-f(0,4)).toFixed(2))}}),D=[{top:610,w:150,skew:-190,op:.95},{top:720,w:105,skew:-100,op:.62},{top:810,w:190,skew:-240,op:.9},{top:900,w:95,skew:-55,op:.56},{top:990,w:150,skew:-165,op:.72},{top:1085,w:120,skew:-115,op:.5},{top:520,w:90,skew:-140,op:.55}],O=Array.from({length:26},(e,t)=>{let n=t/26*Math.PI*2,r=26+f(-5,6),i=64+f(-10,16),a=552+Math.cos(n)*r,o=616+Math.sin(n)*r*.34,s=552+Math.cos(n)*i,c=590+Math.sin(n)*i*.55+f(-6,8),l=552+Math.cos(n+.35)*i*.72,u=592+Math.sin(n)*i*.42-12;return{d:`M${a.toFixed(1)} ${o.toFixed(1)} Q${l.toFixed(1)} ${u.toFixed(1)} ${s.toFixed(1)} ${c.toFixed(1)}`,color:t%3==0?`#ffe0cc`:t%3==1?`#ef9eb9`:`#d77499`,w:Number(f(4.2,6).toFixed(1)),delay:Number((-f(0,5)).toFixed(2)),tipX:s,tipY:c}});var k=dT(),A=V(k),j=V(A),ee=V(j),M=V(ee),te=U(M),N=U(te);L(ee);var ne=U(ee),re=V(ne),ie=U(re),ae=U(ie);L(ne);var I=U(ne),oe=V(I),ce=U(oe),le=U(ce);L(I);var ue=U(I),de=V(ue),fe=U(de);L(ue);var pe=U(ue),me=V(pe),he=U(me),ge=U(he);L(pe);var _e=U(pe),ve=V(_e),ye=U(ve);L(_e),se(12),L(j);var be=U(j,2),R=U(be),xe=U(R),Se=U(xe,2),we=U(Se),B=U(V(we)),Te=U(B);L(we);var Ee=U(we);gc(Ee,21,()=>D,lc,(e,t)=>{var n=Sw();pi(()=>{q(n,`d`,`M${W(t).top} 0 L${W(t).top+W(t).w} 0 L${W(t).top+W(t).w+W(t).skew*.72} 760 L${W(t).top+W(t).skew} 700 Z`),q(n,`opacity`,W(t).op)}),G(e,n)}),L(Ee);var et=U(Ee,2),nt=U(et),rt=U(nt,2),it=U(V(rt)),at=U(it,3);se(),L(rt);var ot=U(rt);gc(ot,21,()=>_,lc,(e,t)=>{var n=ww();gc(n,21,()=>W(t).lines,lc,(e,t)=>{var n=Cw();pi(()=>{q(n,`d`,W(t).d),q(n,`stroke`,W(t).color),q(n,`stroke-width`,W(t).w)}),G(e,n)}),L(n),pi(()=>q(n,`transform`,`translate(${W(t).x} ${W(t).y}) scale(${W(t).scale})`)),G(e,n)}),L(ot);var st=U(ot);gc(st,21,()=>b,lc,(e,t)=>{var n=Ew(),r=dr(n),i=U(r),a=U(i),o=U(a),s=U(o);gc(U(s),17,()=>W(t).knobs,lc,(e,n)=>{var r=Tw();pi(()=>{q(r,`cx`,W(n).x),q(r,`cy`,W(n).y),q(r,`r`,W(n).r),q(r,`fill`,W(t).rim)}),G(e,r)}),pi(()=>{q(r,`d`,`M${W(t).x-8} ${W(t).y+W(t).ry} L${W(t).x-4} ${W(t).y+W(t).ry+46} L${W(t).x+8} ${W(t).y+W(t).ry+46} L${W(t).x+6} ${W(t).y+W(t).ry}Z`),q(r,`fill`,W(t).stem),q(i,`cx`,W(t).x),q(i,`cy`,W(t).y+5),q(i,`rx`,W(t).rx),q(i,`ry`,W(t).ry),q(i,`fill`,W(t).stem),q(a,`cx`,W(t).x),q(a,`cy`,W(t).y),q(a,`rx`,W(t).rx),q(a,`ry`,W(t).ry),q(a,`fill`,W(t).plate),q(o,`cx`,W(t).x),q(o,`cy`,W(t).y),q(o,`rx`,W(t).rx),q(o,`ry`,W(t).ry),q(o,`stroke`,W(t).rim),q(s,`cx`,W(t).x-W(t).rx*.16),q(s,`cy`,W(t).y-2),q(s,`rx`,W(t).rx*.62),q(s,`ry`,W(t).ry*.56),q(s,`fill`,W(t).rim)}),G(e,n)}),L(st);var ct=U(st);gc(ct,17,()=>h,lc,(e,t)=>{var n=ww();gc(n,21,()=>W(t).branches,lc,(e,t)=>{var n=Cw();pi(()=>{q(n,`d`,W(t).d),q(n,`stroke`,W(t).color),q(n,`stroke-width`,W(t).w)}),G(e,n)}),L(n),pi(()=>q(n,`transform`,`translate(${W(t).x} ${W(t).y}) scale(${W(t).scale})`)),G(e,n)});var lt=U(ct);gc(lt,21,()=>y,lc,(e,t)=>{var n=eT(),r=dr(n),i=U(r),a=U(i),o=U(a);pi(()=>{q(r,`d`,`M${W(t).x-W(t).w/2} ${W(t).y} L${W(t).x-W(t).w/2} ${W(t).y-W(t).h} C${W(t).x-W(t).w/2} ${W(t).y-W(t).h-7} ${W(t).x+W(t).w/2} ${W(t).y-W(t).h-7} ${W(t).x+W(t).w/2} ${W(t).y-W(t).h} L${W(t).x+W(t).w/2} ${W(t).y}Z`),q(r,`fill`,W(t).body),q(i,`cx`,W(t).x),q(i,`cy`,W(t).y-W(t).h+2),q(i,`rx`,W(t).w/2+1.8),q(i,`fill`,W(t).rim),q(a,`cx`,W(t).x),q(a,`cy`,W(t).y-W(t).h+3),q(a,`rx`,W(t).w/2-2.6),q(o,`d`,`M${W(t).x-W(t).w/4} ${W(t).y-4} L${W(t).x-W(t).w/4} ${W(t).y-W(t).h+10}`)}),G(e,n)}),L(lt);var ut=U(lt,2),dt=U(V(ut));gc(dt,21,()=>O,lc,(e,t)=>{var n=tT(),r=dr(n),i=U(r);pi(()=>{q(r,`d`,W(t).d),q(r,`stroke`,W(t).color),q(r,`stroke-width`,W(t).w),Cc(r,`animation-delay:${W(t).delay}s`),q(i,`cx`,W(t).tipX),q(i,`cy`,W(t).tipY),q(i,`fill`,W(t).color)}),G(e,n)}),L(dt);var ft=U(dt);gc(ft,21,()=>O.slice(0,12),lc,(e,t)=>{var n=nT();pi(()=>{q(n,`cx`,W(t).tipX),q(n,`cy`,W(t).tipY)}),G(e,n)}),L(ft),se(2),L(ut);var pt=U(ut),mt=V(pt),ht=U(mt,8);L(pt);var gt=U(pt);gc(gt,21,()=>v,lc,(e,t)=>{var n=Cw();pi(()=>{q(n,`d`,W(t).d),q(n,`stroke`,W(t).color),q(n,`stroke-width`,W(t).w),Cc(n,`animation-delay:${W(t).delay}s`)}),G(e,n)}),L(gt);var _t=U(gt);q(_t,`opacity`,.75),gc(_t,21,()=>W(T),lc,(e,t)=>{var n=rT();pi(()=>{q(n,`cx`,W(t).x),q(n,`cy`,W(t).y),q(n,`r`,W(t).r),q(n,`opacity`,W(t).o)}),G(e,n)}),L(_t);var vt=U(_t);gc(vt,21,()=>S,lc,(e,t)=>{var n=iT();pi(()=>{q(n,`transform`,`translate(${W(t).x} ${W(t).y}) rotate(${W(t).r}) scale(${W(t).s})`),q(n,`opacity`,W(t).o)}),G(e,n)}),L(vt);var yt=U(vt);gc(yt,21,()=>C,lc,(e,t)=>{var n=iT();pi(()=>{q(n,`transform`,`translate(${W(t).x} ${W(t).y}) rotate(${W(t).r}) scale(${W(t).s})`),q(n,`opacity`,W(t).o)}),G(e,n)}),L(yt);var bt=U(yt,3);gc(bt,21,()=>E,lc,(e,t,n)=>{var r=oT(),i=dr(r),a=H(i),o=U(i),s=e=>{var n=aT();pi(()=>{q(n,`cx`,W(t).x),q(n,`cy`,W(t).y),q(n,`r`,W(t).r*2.4),q(n,`fill`,W(t).color)}),G(e,n)};ic(o,e=>{n%9==0&&e(s)}),pi(e=>{Cc(i,`animation-delay:${W(t).delay}s; color:${W(t).color}`),q(i,`transform`,`translate(${W(t).x} ${W(t).y})`),q(a,`transform`,e),q(a,`color`,W(t).color)},[()=>`scale(${(W(t).r/2.2).toFixed(2)})`]),G(e,r)}),L(bt);var xt=U(bt),St=V(xt);gc(St,17,()=>h,lc,(e,t)=>{var n=function(){if(P)return Ss(F,null),F;var e=pr(),t=mr(``),n=cr();return xr(e,t),xr(e,n),Ss(t,n),e}();gc(dr(n),17,()=>W(t).glow.slice(0,22),lc,(e,t)=>{var n=sT();pi(()=>{q(n,`cx`,W(t).x),q(n,`cy`,W(t).y),q(n,`r`,W(t).r),q(n,`fill`,W(t).color)}),G(e,n)}),G(e,n)}),gc(U(St),17,()=>O.slice(13),lc,(e,t)=>{var n=cT();pi(()=>{q(n,`cx`,W(t).tipX),q(n,`cy`,W(t).tipY)}),G(e,n)}),L(xt);var Ct=U(xt),wt=U(Ct);se(),L(A);var Tt=U(A,4),Et=e=>{var n=uT(),r=U(V(n),2),a=U(V(r),2),o=H(a,!0),s=U(a,2),c=H(s,!0),l=U(s,2),u=H(l,!0),d=U(l,2),f=e=>{var n=lT(),r=H(n);pi(()=>K(r,`Detected: ${t.detail??``}`)),G(e,n)};ic(d,e=>{t.detail&&e(f)}),L(r),L(n),pi(()=>{K(o,W(i).title),K(c,W(i).note),K(u,W(i).detail)}),G(e,n)};ic(Tt,e=>{W(i)&&e(Et)}),L(k),pi(()=>{xc(k,1,`fallback-reef ${t.reducedMotion?`is-reduced`:``}`),q(k,`data-reduced-motion`,t.reducedMotion?`true`:`false`),q(k,`data-fallback-reason`,t.reason??``),Cc(k,W(u)),q(M,`stop-color`,W(n).waterTop),q(te,`stop-color`,W(n).waterMid),q(N,`stop-color`,W(n).waterDeep),q(re,`stop-color`,W(n).surface),q(ie,`stop-color`,W(n).surface),q(ae,`stop-color`,W(n).surface),q(oe,`stop-color`,W(n).ray),q(ce,`stop-color`,W(n).ray),q(le,`stop-color`,W(n).ray),q(de,`stop-color`,W(n).sandLight),q(fe,`stop-color`,W(n).sandShadow),q(me,`stop-color`,W(n).reefLight),q(he,`stop-color`,W(n).reefDark),q(ge,`stop-color`,W(n).waterDeep),q(ve,`stop-color`,W(n).waterMid),q(ye,`stop-color`,W(n).waterDeep),q(be,`opacity`,.55+t.current*.35),q(R,`fill`,W(n).waterDeep),q(xe,`fill`,W(n).waterDeep),q(Se,`stroke`,W(n).reefLight),q(B,`fill`,W(n).surface),q(B,`opacity`,.22+t.current*.16),q(Te,`stroke`,W(n).surface),q(Te,`opacity`,.42+t.current*.2),q(Ee,`opacity`,W(a)),Cc(Ee,`opacity:${W(a)}`),q(et,`stroke`,W(n).sandLight),q(nt,`stroke`,W(n).sandShadow),q(it,`stroke`,W(n).sandLight),q(at,`fill`,W(n).waterMid),q(ft,`opacity`,.25+W(r)*.65),q(mt,`fill`,W(n).sandShadow),q(ht,`opacity`,.3+W(r)*.7),q(bt,`opacity`,W(r)),q(xt,`opacity`,W(r)*.95),q(Ct,`opacity`,W(r)),q(wt,`stroke`,W(n).surface),q(wt,`opacity`,W(o))}),G(e,k),z()})(e,{get hour(){return W(l)},get current(){return W(f)},get reducedMotion(){return W(_)},get reason(){return W(i)},get detail(){return W(a)}})};ic(ue,e=>{W(r)===`fallback`&&e(de)});var pe=U(ue,2),me=e=>{G(e,gE())};ic(pe,e=>{W(r)===`booting`&&e(me)}),se(2),L(ce);var he=U(ce,2),ge=e=>{{let t=tt(()=>W(r)===`fallback`?`fallback`:`live`);(function(e,t){Ce(t,!0);let n=tt(()=>ix(t.hour)),r=tt(()=>ax(t.hour)),i=tt(()=>`${(w8.secondsPerDay/60).toFixed(1)} min`),a=tt(()=>t.tier?`${t.tier.charAt(0).toUpperCase()}${t.tier.slice(1)}`:``),o=tt(()=>!t.muted&&t.audioSupported),s=tt(()=>Math.round(t.current*100)),c=tt(()=>Math.round(t.volume*100)),l=tt(()=>t.hour/24*100),u=tt(()=>`--fill:${W(s)}%`),d=tt(()=>`--fill:${W(c)}%`),f=tt(()=>`--fill:${W(l)}%`),p=e=>Number(e.currentTarget.value);var m=dE(),h=dr(m),g=V(h),_=U(V(g),2),v=V(_),y=H(v,!0),b=U(v,2),x=V(b),S=H(x,!0),C=H(U(x));L(b),L(_),L(g);var w=U(g,2),T=V(w),E=e=>{var t=nE(),n=H(t,!0);pi(()=>K(n,ex.modeReduced)),G(e,t)};ic(T,e=>{t.reducedMotion&&e(E)});var D=U(T,2),O=U(V(D)),k=U(O),A=e=>{var t=rE(),n=U(dr(t),1,!0);pi(()=>K(n,W(a))),G(e,t)};ic(k,e=>{t.mode===`live`&&W(a)&&e(A)}),L(D),L(w),L(h);var j=U(h,2),ee=e=>{var a=lE(),l=U(V(a),2),m=U(V(l),2),h=V(m),g=U(V(h),2),_=H(g,!0);L(h);var v=U(h,2),y=V(v),b=H(y,!0),x=H(U(y,2),!0);L(v);var S=H(U(v,2),!0);L(m);var C=U(m,2),w=V(C),T=V(w),E=H(T,!0),D=H(U(T,2));L(w);var O=U(w,2),k=V(O);el(k),se(2),L(O);var A=U(O,2),j=V(A),ee=V(j),M=e=>{G(e,iE())},te=e=>{G(e,aE())};ic(ee,e=>{t.playing?e(M):e(te,-1)}),L(j);var N=U(j,2);gc(N,21,()=>T8,lc,(e,n)=>{var r=oE(),i=H(r,!0);pi((e,a)=>{xc(r,1,`speed-pill ${t.speed===W(n)?`is-active`:``}`),q(r,`aria-pressed`,t.speed===W(n)),q(r,`aria-label`,e),q(r,`data-testid`,`speed-${W(n)}`),K(i,a)},[()=>`Clock speed ${ox(W(n))}`,()=>ox(W(n))]),ms(`click`,r,()=>t.onSpeed(W(n))),G(e,r)}),L(N);var ne=H(U(N,2),!0);L(A),L(C);var P=U(C,2),re=V(P),ie=V(re),ae=H(ie,!0),F=H(U(ie,2));L(re);var I=U(re,2);el(I);var oe=U(I,2),ce=V(oe),le=V(ce),ue=U(V(le)),de=e=>{G(e,sE())},fe=e=>{G(e,cE())};ic(ue,e=>{W(o)?e(de):e(fe,-1)}),L(le);var pe=H(U(le,2),!0);L(ce);var me=U(ce,2),he=V(me),ge=H(he,!0),_e=U(he,2);el(_e);var ve=H(U(_e,2));L(me),L(oe);var ye=U(oe,2),be=V(ye),R=H(V(be),!0);se(2),L(be);var xe=U(be,2);L(ye),L(P),L(l);var Se=U(l,2),Ce=V(Se),z=H(Ce,!0),we=H(U(Ce,2),!0);L(Se),L(a),pi((e,l)=>{q(a,`aria-label`,ex.instrumentLabel),q(g,`data-phase`,W(n).phase),K(_,W(n).phase),q(y,`aria-label`,`Ship's clock ${W(r)}, ${W(n).label}`),K(b,W(r)),K(x,W(n).label),K(S,W(n).note),K(E,ex.timeOfDay),K(D,`24 h · ${W(i)??``}`),tl(k,t.hour),Cc(k,W(f)),q(k,`aria-valuetext`,`${W(r)}, ${W(n).label}`),q(j,`aria-label`,t.playing?ex.pause:ex.play),q(j,`aria-pressed`,t.playing),q(j,`title`,t.playing?ex.pause:ex.play),q(N,`aria-label`,ex.speed),K(ne,t.playing?`Tide running`:`Tide held`),K(ae,ex.current),K(F,`${W(s)??``}% · ${e??``}`),tl(I,t.current),Cc(I,W(u)),q(I,`aria-valuetext`,l),xc(ce,1,`sound-button ${W(o)?``:`is-off`}`),q(ce,`aria-label`,t.muted||!t.audioSupported?ex.unmute:ex.mute),q(ce,`aria-pressed`,W(o)),ce.disabled=!t.audioSupported,K(pe,W(o)?`Sound`:`Muted`),K(ge,ex.volume),tl(_e,t.volume),Cc(_e,W(d)),q(_e,`aria-valuetext`,`${W(c)} percent`),K(ve,`${W(c)??``}%`),K(R,ex.guide),q(xe,`aria-label`,ex.collapse),q(xe,`aria-expanded`,!t.collapsed),q(xe,`title`,`${ex.collapse} (H)`),K(z,ex.hint),K(we,ex.shortcuts)},[()=>sx(t.current),()=>`${W(s)} percent, ${sx(t.current)}`]),ms(`input`,k,e=>t.onTimeInput(p(e))),ms(`change`,k,e=>t.onTimeCommit(p(e))),ms(`click`,j,function(...e){t.onTogglePlay?.apply(this,e)}),ms(`input`,I,e=>t.onCurrentInput(p(e))),ms(`change`,I,e=>t.onCurrentCommit(p(e))),ms(`click`,ce,function(...e){t.onToggleMute?.apply(this,e)}),ms(`input`,_e,e=>t.onVolumeInput(p(e))),ms(`change`,_e,e=>t.onVolumeCommit(p(e))),ms(`click`,be,function(...e){t.onOpenGuide?.apply(this,e)}),ms(`click`,xe,function(...e){t.onToggleCollapse?.apply(this,e)}),G(e,a)},M=e=>{var i=uE(),a=U(V(i),2),o=H(a,!0),s=H(U(a,2),!0);se(2),L(i),pi(()=>{q(i,`aria-label`,`${ex.expand} (${W(r)}, ${W(n).label})`),K(o,W(r)),K(s,ex.expand)}),ms(`click`,i,function(...e){t.onToggleCollapse?.apply(this,e)}),G(e,i)};ic(j,e=>{t.collapsed?e(M,-1):e(ee)}),pi(()=>{K(y,C8.name),K(S,C8.kicker),K(C,`· ${C8.coordinates??``}`),xc(D,1,`meta-chip ${t.mode===`fallback`?`meta-chip-fallback`:``}`),q(D,`title`,t.rendererName||void 0),K(O,` ${(t.mode===`live`?ex.modeLive:ex.modeFallback)??``} `)}),G(e,m),z()})(e,{get mode(){return W(t)},get tier(){return W(o)},get rendererName(){return W(s)},get hour(){return W(l)},get playing(){return W(u)},get speed(){return W(d)},get current(){return W(f)},get muted(){return W(p)},get volume(){return W(m)},get collapsed(){return W(h)},get audioSupported(){return W(v)},get reducedMotion(){return W(_)},onTogglePlay:A,onSpeed:j,onTimeInput:ee,onTimeCommit:M,onCurrentInput:te,onCurrentCommit:N,onToggleMute:()=>void k(),onVolumeInput:ne,onVolumeCommit:re,onOpenGuide:ae,onToggleCollapse:ie})}};ic(he,e=>{W(c)&&e(ge)});var _e=U(he,2);{let e=tt(()=>W(r)===`booting`),t=tt(()=>W(r)===`fallback`),n=tt(()=>W(i)?nx[W(i)].title:void 0);(function(e,t){Ce(t,!0);var n=hE(),r=U(V(n),2),i=V(r),a=V(i),o=U(V(a));L(a);var s=U(a,4),c=H(s,!0),l=U(s,2),u=H(l,!0),d=U(l,2),f=V(d),p=H(V(f),!0);se(2),L(f);var m=U(f,2),h=H(m,!0),g=U(m,2),_=H(V(g),!0);se(2),L(g),L(d);var v=U(d,2),y=V(v),b=H(U(V(y),2),!0);L(y);var x=U(y,2),S=e=>{var t=fE(),n=U(V(t));L(t),pi(()=>K(n,` ${E8.loadingDetail??``}`)),G(e,t)};ic(x,e=>{t.loading&&e(S)}),L(v),L(i);var C=U(i,2),w=V(C),T=V(w),E=U(T,2),D=H(E,!0),O=U(E,2),k=e=>{var n=pE(),r=H(U(dr(n),2),!0);pi(()=>K(r,t.fallbackTitle)),G(e,n)},A=e=>{var n=mE(),r=H(U(dr(n),2));pi(e=>K(r,`${e??``} · ${t.periodLabel??``}`),[()=>ax(t.hour)]),G(e,n)};ic(O,e=>{t.fallback&&t.fallbackTitle?e(k):e(A,-1)}),L(w);var j=H(U(w,2),!0);L(C),L(r),L(n),pi(()=>{xc(n,1,`start-overlay ${t.entered?`is-hidden`:``}`),n.inert=t.entered,K(o,` ${E8.eyebrow??``}`),K(c,E8.promise),K(u,E8.subline),f.disabled=!t.canEnter,K(p,t.loading?E8.loading:E8.enter),m.disabled=!t.canEnter,K(h,E8.enterMuted),K(_,E8.guide),K(b,E8.soundNote),xc(T,1,`live-dot ${t.fallback?`is-fallback`:``}`),K(D,t.fallback?E8.previewFallback:E8.preview),K(j,E8.disclaimer)}),ms(`click`,f,function(...e){t.onEnter?.apply(this,e)}),ms(`click`,m,function(...e){t.onEnterMuted?.apply(this,e)}),ms(`click`,g,function(...e){t.onOpenGuide?.apply(this,e)}),G(e,n),z()})(_e,{get entered(){return W(c)},get canEnter(){return W(C)},get loading(){return W(e)},get fallback(){return W(t)},get hour(){return W(l)},get periodLabel(){return W(S).label},get fallbackTitle(){return W(n)},onEnter:function(){O(!1)},onEnterMuted:function(){O(!0)},onOpenGuide:ae})}var ve=U(_e,2);(function(e,t){Ce(t,!0);let n=xn(void 0),r=xn(void 0),i=null;li(()=>{let e=W(n);e&&(t.open?e.open||(i=document.activeElement instanceof HTMLElement?document.activeElement:null,e.showModal(),queueMicrotask(()=>W(r)?.focus())):e.open&&e.close())});function a(){W(n)?.open?W(n).close():t.onClose()}var o=tE(),s=V(o),c=V(s),l=V(c),u=V(l),d=U(V(u),1,!0);L(u);var f=H(U(u,2),!0);L(l);var p=U(l,2);al(p,e=>wn(r,e),()=>W(r)),L(c);var m=U(c,2),h=V(m),g=H(h,!0),_=U(h,2),v=V(_),y=V(v),b=H(y,!0),x=U(y,2);gc(x,21,()=>tx.badges,lc,(e,t)=>{var n=ET(),r=H(n,!0);pi(()=>K(r,W(t))),G(e,n)}),L(x),L(v);var S=H(U(v,2),!0);L(_);var C=U(_,2),w=V(C),T=V(w),E=H(T,!0),D=H(U(T,2),!0);L(w);var O=U(w,2);gc(O,21,()=>lx,e=>e.id,(e,t)=>{var n=eE(),r=V(n),i=V(r),a=H(i,!0);(function(e,t){var n=TT(),r=V(n),i=e=>{var t=fT();se(4),G(e,t)},a=e=>{var t=pT();se(4),G(e,t)},o=e=>{var t=mT();se(5),G(e,t)},s=e=>{var t=hT();se(5),G(e,t)},c=e=>{var t=gT();se(4),G(e,t)},l=e=>{var t=_T();se(2),G(e,t)},u=e=>{var t=vT();se(2),G(e,t)},d=e=>{var t=yT();se(3),G(e,t)},f=e=>{var t=bT();se(4),G(e,t)},p=e=>{var t=xT();se(6),G(e,t)},m=e=>{var t=ST();se(7),G(e,t)},h=e=>{var t=CT();se(3),G(e,t)},g=e=>{G(e,wT())};ic(r,e=>{t.id===`anthias`?e(i):t.id===`chromis`?e(a,1):t.id===`manta`?e(o,2):t.id===`turtle`?e(s,3):t.id===`jelly`?e(c,4):t.id===`staghorn`?e(l,5):t.id===`brain`?e(u,6):t.id===`clam`?e(d,7):t.id===`anemonefish`?e(f,8):t.id===`parrotfish`?e(p,9):t.id===`butterflyfish`?e(m,10):t.id===`puffer`?e(h,11):e(g,-1)}),L(n),pi(()=>q(n,`data-icon`,t.id)),G(e,n)})(U(i,2),{get id(){return W(t).id}}),L(r);var o=U(r,2),s=V(o),c=V(s),l=H(c,!0),u=U(c,2),d=H(u,!0);L(s);var f=U(s,2),p=V(f),m=H(p,!0),h=H(U(p,2),!0);L(f);var g=U(f,2),_=V(g),v=H(U(V(_),2),!0);L(_);var y=U(_,2),b=H(U(V(y),2),!0);L(y);var x=U(y,2),S=H(U(V(x),2),!0);L(x);var C=U(x,2),w=H(U(V(C),2),!0);L(C),L(g);var T=U(g,2),E=U(V(T),1,!0);L(T),L(o),L(n),pi(e=>{K(a,W(t).number),q(o,`aria-labelledby`,`species-${W(t).id}`),q(c,`id`,`species-${W(t).id}`),K(l,W(t).commonName),q(u,`data-kind`,W(t).activityKind),K(d,e),K(m,W(t).scientificName),K(h,W(t).kind),K(v,W(t).depth),K(b,W(t).diet),K(S,W(t).behaviour),K(w,W(t).activity),K(E,W(t).note)},[()=>{var e=W(t).activityKind;return e===`day`?`Day`:e===`night`?`Night`:`Day & night`}]),G(e,n)}),L(O),L(C);var k=U(C,2),A=V(k),j=H(A,!0),ee=U(A,2),M=H(ee,!0),te=U(ee,2),N=H(te,!0),ne=H(U(te,2));L(k),L(m),L(s),L(o),al(o,e=>wn(n,e),()=>W(n)),pi(()=>{K(d,tx.eyebrow),K(f,tx.title),q(p,`aria-label`,tx.close),K(g,tx.intro),K(b,tx.builtTitle),K(S,tx.builtLine),K(E,tx.speciesTitle),K(D,tx.speciesIntro),K(j,tx.stylisedNote),K(M,tx.creditsTitle),K(N,tx.credits),K(ne,`${C8.name??``} · ${C8.kicker??``} · ${C8.coordinates??``}`)}),ps(`close`,o,function(){let e=i;i=null,e?.focus({preventScroll:!0}),t.open&&t.onClose()}),ms(`click`,o,function(e){e.target===W(n)&&a()}),ms(`click`,p,a),G(e,o),z()})(ve,{get open(){return W(g)},onClose:function(){wn(g,!1)}});var ye=H(U(ve,2),!0);L(I),pi(()=>{xc(I,1,`app ${W(c)?`is-entered`:``}`),q(I,`data-mode`,W(r)),q(I,`data-reduced-motion`,W(_)?`true`:`false`),q(I,`data-fallback-reason`,W(i)??``),K(ye,W(y))}),ms(`click`,oe,function(e){e.preventDefault(),W(c)?document.getElementById(`instruments`)?.focus({preventScroll:!0}):document.querySelector(`.start-actions .btn-primary`)?.focus({preventScroll:!0})}),G(e,I),z()},{target:vE});
//# sourceMappingURL=index-B76SX2rA.js.map