(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=1e3,Cs=1001,bl=1002,Cl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,ee=33776,M=33777,N=33778,te=33779,ne=35840,re=35841,P=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,lt=2303,F=2400,ut=2401,dt=2402,ft=3200,I=3201,pt=`srgb`,mt=`srgb-linear`,ht=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=35048,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,L(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function sn(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mn={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:sn,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new B,_n=new hn,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new V,yn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=xt(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new B,ir=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Cs,i=Cs,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=on(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x-=Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y-=Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cl,this.minFilter=Cl,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cl,this.minFilter=Cl,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ur=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new B,fr=new ur,pr=new B(0,0,0),mr=new B(1,1,1),hr=new B,gr=new B,_r=new B,vr=new ur,yr=new hn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new B,wr=new hn,Tr=new ur,Er=new B,ei=new B,ti=new B,ni=new hn,ri=new B(1,0,0),ii=new B(0,1,0),ai=new B(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new br,r=new hn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ur},normalMatrix:{value:new V}}),this.matrix=new ur,this.matrixWorld=new ur,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new B(0,1,0);var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=cn(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=gi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return xn.workingToColorSpace(bi.copy(this),e),Math.round(sn(bi.r*255,0,255))*65536+Math.round(sn(bi.g*255,0,255))*256+Math.round(sn(bi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=pt){xn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi),_i.s===0&&(_i.h=vi.h),vi.s===0&&(vi.h=_i.h);let n=ln(_i.h,vi.h,t),r=ln(_i.s,vi.s,t),i=ln(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new H;H.NAMES=gi;var xi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new ar,sa=new ar,ca=new ar,la=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new B,new B,new B,new B,new B,new B,new B,new B],fa=new B,pa=new ua,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new B,eo=new z,to=0,no=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new ua,oo=new B,so=new B,co=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new ur,fo=new fi,po=new B,mo=new ua,ho=new ua,go=new B,_o=new B,vo=new B,yo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vt,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=on()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var So=new B,Co=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new no(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},wo=new B,To=new B,Eo=new V,es=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wo.subVectors(n,t).cross(To.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eo.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ts=0,ns=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends ns{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},is,as=new B,os=new B,ss=new B,cs=new z,ls=new z,us=new ur,ds=new B,fs=new B,ps=new B,ms=new z,hs=new z,gs=new z,_s=class extends fi{constructor(e=new rs){if(super(),this.isSprite=!0,this.type=`Sprite`,is===void 0){is=new yo;let e=new bo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);is.setIndex([0,1,2,0,2,3]),is.setAttribute(`position`,new Co(e,3,0,!1)),is.setAttribute(`uv`,new Co(e,2,3,!1))}this.geometry=is,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),os.setFromMatrixScale(this.matrixWorld),us.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ss.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;vs(ds.set(-.5,-.5,0),ss,a,os,r,i),vs(fs.set(.5,-.5,0),ss,a,os,r,i),vs(ps.set(.5,.5,0),ss,a,os,r,i),ms.set(0,0),hs.set(1,0),gs.set(1,1);let o=e.ray.intersectTriangle(ds,fs,ps,!1,as);if(o===null&&(vs(fs.set(-.5,.5,0),ss,a,os,r,i),hs.set(0,1),(o=e.ray.intersectTriangle(ds,ps,fs,!1,as))===null))return;let s=e.ray.origin.distanceTo(as);s<e.near||s>e.far||t.push({distance:s,point:as.clone(),uv:la.getInterpolation(as,ds,fs,ps,ms,hs,gs,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function vs(e,t,n,r,i,a){cs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ls.copy(cs):(ls.x=a*cs.x-i*cs.y,ls.y=i*cs.x+a*cs.y),e.copy(t),e.x+=ls.x,e.y+=ls.y,e.applyMatrix4(us)}var ys=new B,bs=new B,xs=new B,Ss=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bs.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(bs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xs),o=Ss.dot(this.direction),s=-Ss.dot(xs),c=Ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bs).addScaledVector(xs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),r=ys.dot(ys)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,P=E-te*D,ie=O-N*A,ae=k-te*A,oe=j-N*M,se=ee-te*M,ce=oe*ae-se*ie,le=re*se-P*oe,ue=ie*P-ae*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ts=new ur,Es=new t,ec=new co,tc=new B,nc=new B,rc=new B,ic=new B,ac=new B,oc=new B,sc=new B,cc=new z,lc=new z,uc=new z,dc=new ar,fc=new ar,pc=new B,mc=new B,hc=class extends fi{constructor(e=new yo,t=new ws){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){fc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(dc.fromBufferAttribute(a[e],t),o?fc.addScaledVector(dc,r):fc.addScaledVector(dc.sub(n),r))}n.add(fc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(i),Es.copy(e.ray).recast(e.near),ec.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ec,tc)===null||Es.origin.distanceToSquared(tc)>(e.far-e.near)**2)||(Ts.copy(i).invert(),Es.copy(e.ray).applyMatrix4(Ts),(n.boundingBox===null||Es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,nc),e.getVertexAttribute(`position`,c,rc),e.getVertexAttribute(`position`,l,ic);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mc.copy(s),mc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mc);return c<n.near||c>n.far?null:{distance:c,point:mc.clone(),object:e}}(e,t,n,r,nc,rc,ic,pc);if(u){let t=new B;la.getBarycoord(pc,nc,rc,ic,t),i&&(e.getVertexAttribute(`uv`,s,cc),e.getVertexAttribute(`uv`,c,lc),e.getVertexAttribute(`uv`,l,uc),u.uv=new z().addScaledVector(cc,t.x).addScaledVector(lc,t.y).addScaledVector(uc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,cc),e.getVertexAttribute(`uv1`,c,lc),e.getVertexAttribute(`uv1`,l,uc),u.uv1=new z().addScaledVector(cc,t.x).addScaledVector(lc,t.y).addScaledVector(uc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ac),e.getVertexAttribute(`normal`,c,oc),e.getVertexAttribute(`normal`,l,sc),u.normal=new B().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};la.getNormal(nc,rc,ic,n.normal),u.face=n,u.barycoord=t}return u}var _c=class extends ir{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Cl,l=Cl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new ur,bc=new ur,xc=[],Sc=new ua,Cc=new ur,wc=new hc,Tc=new co,Ec=class extends hc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Sc.copy(e.boundingBox).applyMatrix4(yc),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Tc.copy(e.boundingSphere).applyMatrix4(yc),this.boundingSphere.union(Tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(n),e.ray.intersectsSphere(Tc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yc),bc.multiplyMatrices(n,yc),wc.matrixWorld=bc,wc.raycast(e,xc);for(let e=0,n=xc.length;e<n;e++){let n=xc[e];n.instanceId=i,n.object=this,t.push(n)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},el=new co,tl=new z(.5,.5),nl=new B,rl=class{constructor(e=new es,t=new es,n=new es,r=new es,i=new es,a=new es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),el.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),el.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(el)}intersectsSprite(e){return el.center.set(0,0,0),el.radius=.7071067811865476+tl.distanceTo(e.center),el.applyMatrix4(e.matrixWorld),this.intersectsSphere(el)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},il=new ur,al=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rl),n[e].setFromProjectionMatrix(il,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ol=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sl=new ur,cl=new t,ll=new co,ul=new B,dl=class extends fi{constructor(e=new yo,t=new ol){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),ll.radius+=i,e.ray.intersectsSphere(ll)===!1)return;sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ul.fromBufferAttribute(l,n),fl(ul,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ul.fromBufferAttribute(l,a),fl(ul,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=cl.distanceSqToPoint(e);if(s<n){let n=new B;cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pl=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends ir{constructor(e,t,n=m,r,i,a,o=Cl,s=Cl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gl=class extends hl{constructor(e,t=m,n=301,r,i,a=Cl,o=Cl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_l=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vl=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yl=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},n=class e extends yl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class e extends yo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new ur;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wl=new B,Tl=new B,El=new r,eu=new r,tu=new r,nu=class extends Sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Tl.subVectors(n[0],n[1]).add(n[0]),s=Tl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(wl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=wl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),El.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),eu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),tu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(El.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),eu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),tu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(El.calc(o),eu.calc(o),tu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ru=class e extends xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},iu=class e extends xl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},au=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ou=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function su(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lu(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cu(e){let t={};for(let n=0;n<e.length;n++){let r=su(e[n]);for(let e in r)t[e]=r[e]}return t}function lu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var du={clone:su,merge:cu},fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mu=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=su(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ur().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hu=class extends mu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gu=class extends ns{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new H(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_u=class extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vu=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yu=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Su=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cu=class extends Su{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Tu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Eu=class extends Su{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nd(n,t,g,y,r);i[p]=ed(x,o,_,b,m)}return i}};function ed(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ed(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bu(t,this.TimeBufferType),this.values=bu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bu(e.times,Array),values:bu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xu(e.settings)&&(n.settings={inTangents:bu(e.settings.inTangents,Array),outTangents:bu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xu(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xu(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function id(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ad(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rd.prototype.ValueTypeName=``,rd.prototype.TimeBufferType=Float32Array,rd.prototype.ValueBufferType=Float32Array,rd.prototype.DefaultInterpolation=st;var od=class extends rd{constructor(e,t,n){super(e,t,n)}};od.prototype.ValueTypeName=`bool`,od.prototype.ValueBufferType=Array,od.prototype.DefaultInterpolation=ot,od.prototype.InterpolantFactoryMethodLinear=void 0,od.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};sd.prototype.ValueTypeName=`color`;var cd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};cd.prototype.ValueTypeName=`number`;var ld=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ud=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}};ud.prototype.ValueTypeName=`quaternion`,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends rd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`string`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=ot,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`vector`;var pd=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},md=class extends pd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hd=new ur,gd=new B,_d=new B,vd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ur,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yd=new B,bd=new hn,xd=new B,Sd=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ur,this.projectionMatrix=new ur,this.projectionMatrixInverse=new ur,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yd,bd,xd),xd.x===1&&xd.y===1&&xd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yd,bd,xd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yd,bd,xd),xd.x===1&&xd.y===1&&xd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yd,bd,xd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cd=new B,wd=new z,Td=new z,Ed=class extends Sd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cd.x,Cd.y).multiplyScalar(-e/Cd.z),Cd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cd.x,Cd.y).multiplyScalar(-e/Cd.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Td),t.subVectors(Td,wd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ef=class extends Sd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tf=class extends vd{constructor(){super(new ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nf=class extends pd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new tf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rf=class extends pd{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},af=-90,of=1,sf=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ed(af,of,e,t);r.layers=this.layers,this.add(r);let i=new Ed(af,of,e,t);i.layers=this.layers,this.add(i);let a=new Ed(af,of,e,t);a.layers=this.layers,this.add(a);let o=new Ed(af,of,e,t);o.layers=this.layers,this.add(o);let s=new Ed(af,of,e,t);s.layers=this.layers,this.add(s);let c=new Ed(af,of,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cf=class extends Ed{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=uf.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function uf(){this._document.hidden===!1&&this.reset()}var df=RegExp(`[\\[\\]\\.:\\/]`,`g`),ff=`[^\\[\\]\\.:\\/]`,pf=`((?:WC+[\\/:])*)`.replace(`WC`,ff),mf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ff),hf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ff),gf=RegExp(`^`+pf+`([^\\[\\]:\\/]+)?`+mf+hf+`$`),_f=[`material`,`materials`,`bones`,`map`],vf=[`__proto__`,`constructor`,`prototype`],yf=class{constructor(e,t,n){let r=n||bf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(df,``)}static parseTrackName(e){let t=gf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_f.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vf.includes(r)||vf.includes(n.objectIndex)||vf.includes(i)||vf.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function xf(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case ee:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ie:return Math.max(e,16)*Math.max(t,8)/4;case ne:case P:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}bf.Composite=yf,bf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bf.prototype.GetterByBindingType=[bf.prototype._getValue_direct,bf.prototype._getValue_array,bf.prototype._getValue_arrayElement,bf.prototype._getValue_toArray],bf.prototype.SetterByBindingTypeAndVersioning=[[bf.prototype._setValue_direct,bf.prototype._setValue_direct_setNeedsUpdate,bf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bf.prototype._setValue_array,bf.prototype._setValue_array_setNeedsUpdate,bf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bf.prototype._setValue_arrayElement,bf.prototype._setValue_arrayElement_setNeedsUpdate,bf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bf.prototype._setValue_fromArray,bf.prototype._setValue_fromArray_setNeedsUpdate,bf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var wf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Tf=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vl(5,5,5),i=new mu({name:`CubemapFromEquirect`,uniforms:su(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new sf(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ef=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sf(1,10,null),this._boxMesh=new hc(new vl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ep(e,t,n){return new Tf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:mt,depthBuffer:n})}function tp(e,t,n){return new mu({name:e,uniforms:t,vertexShader:wf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function np(e){return tp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function rp(e){return tp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ip=256,ap=256,op=512,sp=class{constructor(e){this._cubeMapGenerator=new Ef(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),ip),s=Math.min(2*a,ap),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ep(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),ap),op);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ep(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},cp={basic:{uniforms:cu([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:wf.meshbasic_vert,fragmentShader:wf.meshbasic_frag},lambert:{uniforms:cu([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:wf.meshlambert_vert,fragmentShader:wf.meshlambert_frag},phong:{uniforms:cu([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wf.meshphong_vert,fragmentShader:wf.meshphong_frag},standard:{uniforms:cu([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wf.meshphysical_vert,fragmentShader:wf.meshphysical_frag},toon:{uniforms:cu([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:wf.meshtoon_vert,fragmentShader:wf.meshtoon_frag},matcap:{uniforms:cu([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:wf.meshmatcap_vert,fragmentShader:wf.meshmatcap_frag},points:{uniforms:cu([W.points,W.fog]),vertexShader:wf.points_vert,fragmentShader:wf.points_frag},dashed:{uniforms:cu([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wf.linedashed_vert,fragmentShader:wf.linedashed_frag},depth:{uniforms:cu([W.common,W.displacementmap]),vertexShader:wf.depth_vert,fragmentShader:wf.depth_frag},normal:{uniforms:cu([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:wf.meshnormal_vert,fragmentShader:wf.meshnormal_frag},sprite:{uniforms:cu([W.sprite,W.fog]),vertexShader:wf.sprite_vert,fragmentShader:wf.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wf.background_vert,fragmentShader:wf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:wf.backgroundCube_vert,fragmentShader:wf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wf.cube_vert,fragmentShader:wf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wf.equirect_vert,fragmentShader:wf.equirect_frag},distance:{uniforms:cu([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wf.distance_vert,fragmentShader:wf.distance_frag},shadow:{uniforms:cu([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:wf.shadow_vert,fragmentShader:wf.shadow_frag}};cp.physical={uniforms:cu([cp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:wf.meshphysical_vert,fragmentShader:wf.meshphysical_frag};var lp={r:0,b:0,g:0},up=new ur,dp=new V;dp.set(-1,0,0,0,1,0,0,0,1);function fp(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new sp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(lp,uu(e)),n.buffers.color.setClear(lp.r,lp.g,lp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new hc(new vl(1,1,1),new mu({name:`BackgroundCubeMaterial`,uniforms:su(cp.backgroundCube.uniforms),vertexShader:cp.backgroundCube.vertexShader,fragmentShader:cp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(up.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dp),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hc(new au(2,2),new mu({name:`BackgroundMaterial`,uniforms:su(cp.background.uniforms),vertexShader:cp.background.vertexShader,fragmentShader:cp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function pp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function mp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new es,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _p=256,vp=3,yp=20,bp=256,xp=16,Sp=3,Cp=new B,wp=new H,Tp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ef(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wp));let h=new sf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_p,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_p:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ep(e,!1,!1),n=Math.log2(e)-vp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ep(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`),this._integrationMaterial=tp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yp}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Ep(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Tp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Tp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Tf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function em(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function tm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function nm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function rm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function im(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new cr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function am(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var om={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sm(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let d=new hu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new hc(u,d),p=new ef(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=om[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var cm=new ir,lm=new hl(1,1),um=new gl(1),dm=new cr,fm=new e,pm=new pl,mm=[],hm=[],gm=new Float32Array(16),_m=new Float32Array(9),vm=new Float32Array(4);function ym(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mm[i];if(a===void 0&&(a=new Float32Array(i),mm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sm(e,t){let n=hm[t];n===void 0&&(n=new Int32Array(t),hm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bm(n,t))return;e.uniform2fv(this.addr,t),xm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bm(n,t))return;e.uniform3fv(this.addr,t),xm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bm(n,t))return;e.uniform4fv(this.addr,t),xm(n,t)}}function eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xm(n,t)}else{if(bm(n,r))return;vm.set(r),e.uniformMatrix2fv(this.addr,!1,vm),xm(n,r)}}function th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xm(n,t)}else{if(bm(n,r))return;_m.set(r),e.uniformMatrix3fv(this.addr,!1,_m),xm(n,r)}}function nh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xm(n,t)}else{if(bm(n,r))return;gm.set(r),e.uniformMatrix4fv(this.addr,!1,gm),xm(n,r)}}function rh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bm(n,t))return;e.uniform2iv(this.addr,t),xm(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bm(n,t))return;e.uniform3iv(this.addr,t),xm(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bm(n,t))return;e.uniform4iv(this.addr,t),xm(n,t)}}function sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bm(n,t))return;e.uniform2uiv(this.addr,t),xm(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bm(n,t))return;e.uniform3uiv(this.addr,t),xm(n,t)}}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bm(n,t))return;e.uniform4uiv(this.addr,t),xm(n,t)}}function dh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dh(lm):cm,n.setTexture2D(t||a,i)}function ph(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fm,i)}function mh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dh(um):pm,n.setTextureCube(t||a,i)}function hh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dm,i)}function gh(e,t){e.uniform1fv(this.addr,t)}function _h(e,t){let n=ym(t,this.size,2);e.uniform2fv(this.addr,n)}function vh(e,t){let n=ym(t,this.size,3);e.uniform3fv(this.addr,n)}function yh(e,t){let n=ym(t,this.size,4);e.uniform4fv(this.addr,n)}function bh(e,t){let n=ym(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xh(e,t){let n=ym(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sh(e,t){let n=ym(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ch(e,t){e.uniform1iv(this.addr,t)}function wh(e,t){e.uniform2iv(this.addr,t)}function Th(e,t){e.uniform3iv(this.addr,t)}function Eh(e,t){e.uniform4iv(this.addr,t)}function eg(e,t){e.uniform1uiv(this.addr,t)}function tg(e,t){e.uniform2uiv(this.addr,t)}function ng(e,t){e.uniform3uiv(this.addr,t)}function rg(e,t){e.uniform4uiv(this.addr,t)}function ig(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i),o;bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dh(lm):cm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ag(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i);bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fm,a[e])}function og(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i),o;bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dh(um):pm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function sg(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i);bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dm,a[e])}var cg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Cm;case 35664:return wm;case 35665:return Tm;case 35666:return Em;case 35674:return eh;case 35675:return th;case 35676:return nh;case 5124:case 35670:return rh;case 35667:case 35671:return ih;case 35668:case 35672:return ah;case 35669:case 35673:return oh;case 5125:return sh;case 36294:return ch;case 36295:return lh;case 36296:return uh;case 35678:case 36198:case 36298:case 36306:case 35682:return fh;case 35679:case 36299:case 36307:return ph;case 35680:case 36300:case 36308:case 36293:return mh;case 36289:case 36303:case 36311:case 36292:return hh}}(t.type)}},lg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return gh;case 35664:return _h;case 35665:return vh;case 35666:return yh;case 35674:return bh;case 35675:return xh;case 35676:return Sh;case 5124:case 35670:return Ch;case 35667:case 35671:return wh;case 35668:case 35672:return Th;case 35669:case 35673:return Eh;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return sg}}(t.type)}},ug=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dg=/(\w+)(\])?(\[|\.)?/g;function fg(e,t){e.seq.push(t),e.map[t.id]=t}function pg(e,t,n){let r=e.name,i=r.length;for(dg.lastIndex=0;;){let a=dg.exec(r),o=dg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fg(n,l===void 0?new cg(s,e,t):new lg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ug(s),fg(n,e)),n=e}}}var mg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gg=37297,_g=0,vg=new V;function yg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var bg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},xg=new B;function Sg(e){return e!==``}function Cg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eg(e){return e.replace(Tg,e_)}function e_(e,t){let n=wf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Eg(n)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n_(e){return e.replace(t_,r_)}function r_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var a_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o_={302:`ENVMAP_MODE_REFRACTION`},s_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sg).join(`
`)).length>0&&(g+=`
`)):(h=[i_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sg).join(`
`),g=[i_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=bg[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wf.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(vg,xn.workingColorSpace,e);let t=`mat3( ${vg.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(xg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xg.x.toFixed(4)}, ${xg.y.toFixed(4)}, ${xg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sg).join(`
`)),o=Eg(o),o=Cg(o,n),o=wg(o,n),s=Eg(s),s=Cg(s,n),s=wg(s,n),o=n_(o),s=n_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hg(i,i.VERTEX_SHADER,v),x=hg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=yg(i,b,`vertex`),n=yg(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l_=0,u_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d_(e),t.set(e,n)),n}},d_=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function f_(e,t,n,r,i,a){let o=new xr,s=new u_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=cp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ft.length-1:null,envMapSize:P?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=cp[t];n=du.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m_),r.length>1&&r.sort(t||h_),i.length>1&&i.sort(t||h_)}}}function __(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g_,e.set(t,[i])):n>=r.length?(i=new g_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function v_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var y_=0;function b_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function x_(e){let t=new v_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ur,o=new ur;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(b_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=y_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function S_(e){let t=new x_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function C_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new S_(e),t.set(n,[a])):r>=i.length?(a=new S_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`,E_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],e1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],t1=new ur,n1=new B,r1=new B;function i1(e,t,n){let r=new rl,i=new z,a=new z,s=new ar,c=new vu,l=new yu,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new mu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:w_,fragmentShader:T_}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new yo;v.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new hc(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new sr(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new hl(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Cl,f.map.depthTexture.magFilter=Cl}else u.isPointLight?(f.map=new Tf(i.x),f.map.depthTexture=new gl(i.x,m)):(f.map=new sr(i.x,i.y),f.map.depthTexture=new hl(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Cl,f.map.depthTexture.magFilter=Cl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),n1.setFromMatrixPosition(u.matrixWorld),e.position.copy(n1),r1.copy(e.position),r1.add(E_[t]),e.up.copy(e1[t]),e.lookAt(r1),e.updateMatrixWorld(),n.makeTranslation(-n1.x,-n1.y,-n1.z),t1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(t1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function a1(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ar().fromArray(te),P=new ar().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function o1(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new z,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):xt(`canvas`)}function C(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function M(e){te(e.target)}function N(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,M),ee(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ne(t){t.removeEventListener(`dispose`,N),ee(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let P=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=be(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[lr]:e.REPEAT,[Cs]:e.CLAMP_TO_EDGE,[bl]:e.MIRRORED_REPEAT},se={[Cl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Cl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Cl),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=be(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=xf(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=xf(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ve(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let l=s.__webglTexture,u=ve(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(l.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=P;return e>=l.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}y.clear(),g.clear()}}function s1(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`,u1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _l(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mu({vertexShader:c1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hc(new au(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},d1=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new u1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,j=new Ed;j.viewport=new ar;let ee=new Ed;ee.viewport=new ar;let M=[j,ee],N=new cf,te=null,ne=null;function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new hl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new Sf;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new Ed,o.layers.enable(n),o.viewport=new ar,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new _l,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},f1=new ur,p1=new V;p1.set(-1,0,0,0,1,0,0,0,1);function m1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(p1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function h1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var g1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_1=null,v1=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,te=[],ne=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new ar,he=new ar,ge=null,_e=new H(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new ar(0,0,ye,be),Te=new ar(0,0,ye,be),Ee=!1,et=new rl,tt=new al,nt=!1,rt=!1,it=new ur,at=new B,ot=new ar,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,ht,gt,_t,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,z,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,z,!1),R(`WebGLRenderer: `+e.message),e}function dn(){dt=new em(F),dt.init(),cn=new s1(F,dt),ft=new hp(F,dt,e,cn),I=new a1(F,dt),ft.reversedDepthBuffer&&b&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new rm(F),ht=new p_,gt=new o1(F,dt,I,ht,ft,cn,mt),_t=new Ep(P),vt=new Cf(F),ln=new pp(F,vt),yt=new tm(F,vt,mt,ln),St=new am(F,yt,vt,ln,mt),an=new im(F,ft,gt),tn=new gp(ht),wt=new f_(P,_t,dt,ft,ln,tn),Tt=new m1(P,ht),Et=new __,en=new C_(dt),rn=new fp(P,_t,I,St,S,u),nn=new i1(P,St,ft),un=new h1(F,mt,ft,I),on=new mp(F,dt,mt),sn=new nm(F,dt,mt),mt.programs=wt.programs,P.capabilities=ft,P.extensions=dt,P.properties=ht,P.renderLists=Et,P.shadowMap=nn,P.state=I,P.info=mt}C!==1009&&(re=new sm(C,t.width,t.height,s,r,i));let fn=new d1(P,F);function pn(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ie=!0}function mn(){Ct(`WebGLRenderer: Context Restored.`),ie=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;dn(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function z(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=ht.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),ht.remove(e)}(t)}function gn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=fn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){fn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,z,!1),re!==null&&re.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),ht.dispose(),_t.dispose(),St.dispose(),yt.dispose(),ln.dispose(),un.dispose(),wt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,V),fn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),gt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ht.get(r),x=N.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ht.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):er(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,gt),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,gt));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(_1===null&&(_1=new _c(g1,16,16,k,g),_1.name=`DFG_LUT`,_1.minFilter=o,_1.magFilter=o,_1.wrapS=Cs,_1.wrapT=Cs,_1.generateMipmaps=!1,_1.needsUpdate=!0),_1)),E){if(O.setValue(F,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,xe,be,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}mg.upload(F,tr(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mg.upload(F,tr(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let _,v=on;if(l!==null&&(_=vt.get(l),(v=sn).setIndex(_)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=ht.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),N=en.get(n),N.init(t),ne.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),ae!==null&&ae.updateLights(N.state.lightsArray),rt=this.localClippingEnabled,(nt=tn.init(this.clippingPlanes,rt))===!0&&tn.setGlobalState(this.clippingPlanes,t),ae!==null&&nn.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),N=ne.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ht.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function V(){yn.stop()}function vn(){yn.start()}let yn=new Sf;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=St.update(e),a=e.material;a.visible&&M.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,ot.z,s,t)}}else a.visible&&M.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),nt===!0&&tn.setGlobalState(P.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(ve=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&rn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),nt===!0&&tn.setGlobalState(P.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),P.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=st);let r=ht.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=wt.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=ht.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=ht.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){_n=e,fn.setAnimationLoop(e),e===null?yn.stop():yn.start()},fn.addEventListener(`sessionstart`,V),fn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=re!==null&&(de===null||n)&&re.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),N=en.get(e,ne.length),N.init(t),N.state.textureUnits=gt.getTextureUnits(),ne.push(N),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,bt,t.reversedDepth),rt=this.localClippingEnabled,nt=tn.init(this.clippingPlanes,rt),M=Et.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,P.sortObjects)}bn(e,t,0,P.sortObjects),M.finish(),ae!==null&&ae.updateLights(N.state.lightsArray),P.sortObjects===!0&&M.sort(Se,Ce),(ct=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&rn.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&tn.beginShadows();let i=N.state.shadowsArray;if(nn.render(i,e,t),nt===!0&&tn.endShadows(),(r&&re.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);ct&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(M,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),ct&&rn.render(e),Sn(M,e,t)}de!==null&&ue===0&&(gt.updateMultisampleRenderTarget(de),gt.updateRenderTargetMipmap(de)),r&&re.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ln.resetDefaultState(),fe=-1,pe=null,ne.pop(),ne.length>0?(N=ne[ne.length-1],gt.setTextureUnits(N.state.textureUnits),nt===!0&&tn.setGlobalState(P.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,ae!==null&&ae.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=ht.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ht.get(e.texture).__webglTexture=t,ht.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ht.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=ht.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,ht.get(e.texture).__webglTexture,ht.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ht.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ht.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?ht.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ht.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ht.get(e),r=ht.get(t),h=ht.get(n.__renderTarget),g=ht.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ht.has(e)){let n=ht.get(e),r=ht.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){ht.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},y1={dayStart:5.75,dayEnd:18.25,cycleSeconds:180,startTime:8.4,defaultWind:55,defaultVolume:.75,camera:{fov:45,targetY:6.5,baseDistance:31,minDistance:30,maxDistance:54,portraitMaxDistance:66}};function b1(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(e,t)<700||e<900,r=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4;return n||r?{low:!0,pixelRatioCap:1.5,shadowSize:512,grassCount:2400,bushCount:5,limbClusters:5,crownClusters:6,flowerClumps:85,fireflies:32,butterflies:3,streaks:5,leaves:12,pollen:50,clouds:8,stars:280,birds:5,fuzzShadows:!1}:{low:!1,pixelRatioCap:2,shadowSize:1024,grassCount:5600,bushCount:6,limbClusters:8,crownClusters:9,flowerClumps:210,fireflies:56,butterflies:5,streaks:8,leaves:24,pollen:100,clouds:12,stars:520,birds:6,fuzzShadows:!0}}function x1(e){return{...e,low:!0,softwareGPU:!0,pixelRatioCap:Math.min(e.pixelRatioCap,1),shadowSize:256,grassCount:Math.min(e.grassCount,1200),bushCount:Math.min(e.bushCount,4),limbClusters:Math.min(e.limbClusters,4),crownClusters:Math.min(e.crownClusters,5),flowerClumps:Math.min(e.flowerClumps,40),fireflies:Math.min(e.fireflies,16),butterflies:Math.min(e.butterflies,2),streaks:Math.min(e.streaks,3),leaves:Math.min(e.leaves,6),pollen:Math.min(e.pollen,24),clouds:Math.min(e.clouds,6),stars:Math.min(e.stars,140),birds:Math.min(e.birds,3),fuzzShadows:!1}}var G=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),K=(e,t,n)=>e+(t-e)*n,q=(e,t,n)=>{let r=G((n-e)/(t-e));return r*r*(3-2*r)};function S1(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var J=(e,t,n)=>t+(n-t)*e(),C1=(e,t)=>t[Math.floor(e()*t.length)%t.length];function w1(e,t){let n=Math.hypot(e,t),r=q(4.2,21,n),i=q(26,88,n),a=Math.sin(e*.13+.4)*Math.cos(t*.11-.7)*.42+Math.sin((e-t)*.19+1.3)*.2,o=Math.sin(e*.052+.8)*Math.cos(t*.047-.3)*1.5+.55;return a*r+o*i}var T1=[{id:`front`,x:7.4,z:9.6,radius:3.15,seed:11,phase:.7,level:0},{id:`back`,x:-10.4,z:-8.8,radius:3.9,seed:23,phase:2.2,level:0},{id:`side`,x:-14.2,z:4.6,radius:3,seed:37,phase:4.1,level:0}];function E1(e,t){return e.radius*(1+.11*Math.sin(t*3+e.phase)+.06*Math.cos(t*5-e.phase*1.7)+.035*Math.sin(t*2+e.seed))}for(let e of T1)e.level=w1(e.x,e.z);function e0(e,t){let n=w1(e,t);for(let r of T1){let i=e-r.x,a=t-r.z,o=r.radius*1.7;if(Math.abs(i)>o||Math.abs(a)>o)continue;let s=Math.hypot(i,a);if(s>o)continue;let c=1-q(.92,1.5,s/E1(r,Math.atan2(a,i)));c>0&&(n=K(n,r.level,c))}return n}function Y(e){return new H(e)}var t0=class{constructor(e=55){this.time=-3.4,this.targetStrength=e/100*1.3,this.strength=this.targetStrength,this.angle=.42,this.dir=new z(Math.cos(this.angle),Math.sin(this.angle)),this.dir3=new B(this.dir.x,0,this.dir.y),this.gust=0,this.energy=0,this.onGust=null,this._wasGusting=!1,this._lastEvent=-100}setSlider(e){this.targetStrength=e/100*1.3}gustAt(e){let t=e*.52+1.35*Math.sin(e*.11+.7)+1.1*Math.sin(e*.037+.2);return G(q(.58,.94,.5+.5*Math.sin(t))**1.25+.32*Math.max(0,Math.sin(e*.29+2.1))**6,0,1.14)}swellAt(e){return .5+.5*Math.sin(e*.23+1.1)}energyAt(e,t=this.strength){return t*(.3+.14*this.swellAt(e)+.72*this.gustAt(e))}update(e){this.time+=e,this.strength+=(this.targetStrength-this.strength)*(1-Math.exp(-1.5*e)),this.gust=this.gustAt(this.time),this.energy=this.energyAt(this.time),this.angle=.42+.18*Math.sin(this.time*.05+.4)+.06*Math.sin(this.time*.17),this.dir.set(Math.cos(this.angle),Math.sin(this.angle)),this.dir3.set(this.dir.x,0,this.dir.y);let t=this.gust>.44;t&&!this._wasGusting&&this.time-this._lastEvent>3.5&&this.strength>.08&&(this._lastEvent=this.time,this.onGust&&this.onGust(this.gust)),this._wasGusting=t}},n0=new H(`#a6ffe2`),r0=new H(`#fffbe8`),i0=new H(`#fff2d8`),a0=class{constructor(e,t,n){this.wind=t,this.quality=n,this.clock=0,this.tint=i0.clone(),this.mint=n0.clone(),this.glow=r0.clone(),this.color=i0.clone().lerp(n0,.42),this.rng=(()=>{let e=1337;return()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe})(),this.lanes=this._buildLanes(),this.pool=[];let r=n.streaks;for(let t=0;t<r;t++){let t=new mu({uniforms:{uProgress:{value:0},uOpacity:{value:0},uTail:{value:.44},uColor:{value:this.color},uGlow:{value:this.glow},uTime:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uProgress;
          uniform float uOpacity;
          uniform float uTail;
          uniform vec3 uColor;
          uniform vec3 uGlow;
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            float vU = vUv.x;
            float head = uProgress * (1.0 + uTail);
            float local = (vU - (head - uTail)) / uTail;
            if (local <= 0.0 || local >= 1.0) discard;
            // Tapered tail and softly rounded head.
            float ends = smoothstep(0.0, 0.42, local) * smoothstep(1.0, 0.82, local);
            // Wavy inner strand: bright core with feathered edges -> wisp, not smoke.
            float across = (vUv.y - 0.5) * 2.0;
            float weave = sin(vU * 15.0 - uTime * 5.5 + vUv.y * 2.4) * 0.2;
            float prof = abs(across + weave);
            float body = smoothstep(1.0, 0.28, prof);
            float core = smoothstep(0.72, 0.0, prof);
            float strands = 0.74 + 0.26 * sin(vU * 36.0 - uTime * 9.0 + vUv.y * 5.0);
            float alpha = min(ends * (body * 0.5 + core * 0.62) * strands * uOpacity, 1.0);
            if (alpha < 0.004) discard;
            vec3 col = mix(uColor, uGlow, core * 0.7);
            gl_FragColor = vec4(col, alpha);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:2,fog:!1}),n=new hc(this.lanes[0].geometry,t);n.visible=!1,n.frustumCulled=!1,n.renderOrder=6,e.add(n),this.pool.push({mesh:n,material:t,busy:!1,start:0,duration:2,peak:0,lane:0})}this.pending=[],this._nextAmbient=1.2,t.onGust=e=>this._queue(e)}_buildLanes(){let e=(()=>{let e=4242;return()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe})(),t=[],n=new B(0,1,0),r=new B(0,0,1),i=new B;for(let a=0;a<16;a++){let o=a%4,s,c,l;o===0?(s=J(e,1.5,2.8),c=J(e,.24,.5),l=J(e,.4,.58)):o===1?(s=J(e,3.1,4.8),c=J(e,.4,.8),l=J(e,.46,.68)):o===2?(s=J(e,8.6,10.4),c=J(e,.35,.7),l=J(e,.46,.7)):(s=J(e,10.4,11.6),c=J(e,.25,.55),l=J(e,.4,.62));let u=G(s+J(e,-.8,.9),.9,11.8),d=J(e,-9,9),f=G(d+J(e,-3.5,3.5),-10.5,10.5),p=-J(e,9,17),m=p+J(e,13,19),h=J(e,.5,1.7),g=J(e,0,Math.PI*2),_=J(e,.55,1.05),v=J(e,0,Math.PI*2),y=[];for(let e=0;e<=6;e++){let t=e/6,n=Math.sin(Math.PI*t);y.push(new B(K(p,m,t),G(K(s,u,t)+Math.sin(t*Math.PI*1.25+g)*c*n+Math.sin(t*Math.PI*2.4+g*1.7)*c*.35*n,.8,12.4),K(d,f,t)+Math.sin(t*Math.PI*1.5+g)*h*n))}let b=new nu(y,!1,`centripetal`),x=[],S=[],C=[],w=new B;for(let e=0;e<=8;e++){let t=e/8;b.getPointAt(t,w);let a=Math.max(0,Math.sin(Math.PI*t))**.62,o=(l*a+.012)*.5,s=Math.sin(t*Math.PI*1.7+v)*_;if(i.copy(n).multiplyScalar(Math.cos(s)).addScaledVector(r,Math.sin(s)),x.push(w.x-i.x*o,w.y-i.y*o,w.z-i.z*o,w.x+i.x*o,w.y+i.y*o,w.z+i.z*o),S.push(t,0,t,1),e<8){let t=e*2;C.push(t,t+2,t+1,t+1,t+2,t+3)}}let T=new yo;T.setAttribute(`position`,new U(x,3)),T.setAttribute(`uv`,new U(S,2)),T.setIndex(C),t.push({geometry:T})}return t}_spawn(e,t,n=1){let r=this.pool.find(e=>!e.busy&&!this.pending.some(t=>t.entry===e));if(!r)return!1;let i=new Set(this.pending.map(e=>e.lane));for(let e of this.pool)e.busy&&this.clock>=e.start&&i.add(e.lane);let a=Math.floor(this.rng()*this.lanes.length);for(let e=0;e<8&&i.has(a);e++)a=Math.floor(this.rng()*this.lanes.length);return i.add(a),r.lane=a,r.busy=!0,r.mesh.geometry=this.lanes[a].geometry,this.pending.push({entry:r,lane:a,at:this.clock+t,duration:J(this.rng,2,2.9),peak:K(.82,1.18,G(e,0,1))*n*(this.quality.low?.92:1)}),!0}_queue(e){let t=this.quality.low?1+Math.round(G(e,0,1)*1.5):3+Math.round(G(e,0,1)*2),n=0;for(let r=0;r<t&&this._spawn(e,n+J(this.rng,0,.16));r++)n+=J(this.rng,.28,.55)}setTint(e){this.tint.copy(e),this.color.copy(this.tint).lerp(this.mint,.42)}update(e){this.clock+=e;let t=this.wind;if(t.energy>.42&&this.clock>=this._nextAmbient){this._nextAmbient=this.clock+J(this.rng,1.2,2.6)/G(.55+t.energy,.6,1.5);let e=G((t.energy-.42)/.65,0,1);this._spawn(.25+e*.6,0,.55+e*.45)}for(let e=this.pending.length-1;e>=0;e--){let n=this.pending[e];if(this.clock>=n.at){let r=n.entry;r.start=n.at,r.duration=n.duration,r.peak=n.peak,r.mesh.rotation.y=-t.angle,r.mesh.visible=!0,r.material.uniforms.uTail.value=J(this.rng,.48,.66),r.material.uniforms.uTime.value=this.clock,this.pending.splice(e,1)}}for(let e of this.pool){if(!e.busy||this.clock<e.start)continue;let n=(this.clock-e.start)/e.duration;if(n>=1){e.busy=!1,e.mesh.visible=!1;continue}let r=q(0,.12,n)*(1-q(.8,1,n));e.mesh.rotation.y=-t.angle,e.material.uniforms.uProgress.value=n,e.material.uniforms.uOpacity.value=e.peak*r,e.material.uniforms.uTime.value=this.clock}}},X={grassDeep:`#1f5a4c`,grassShadow:`#2e7a58`,grassBase:`#4f9f3f`,grassMid:`#7cc247`,grassBright:`#a8d855`,grassSun:`#e3ed7c`,grassGold:`#f0d867`,grassDry:`#cbb665`,clover:`#3f9150`,cloverLight:`#9bd66c`,meadowWarm:`#d8d966`,meadowCool:`#3f9d76`,leafDeep:`#114a45`,leafShade:`#1d6250`,leafDark:`#2b7d49`,leafMid:`#4ca347`,leafBright:`#82ca52`,leafSun:`#c2e467`,leafGold:`#f4dc74`,leafLime:`#d9ef86`,leafRim:`#fff5c4`,bloomPink:`#ffc0d2`,bloomCream:`#fff3d4`,bloomMagenta:`#f184ac`,podBrown:`#6b4b2c`,podAmber:`#bb8a44`,barkDeep:`#2c2433`,barkDark:`#3d2f36`,barkShadow:`#59434a`,barkBase:`#806150`,barkMid:`#a17b59`,barkLight:`#c69a69`,barkSun:`#e8c58d`,barkMoss:`#6f9a45`,barkMossLight:`#b1cf65`,barkLichen:`#c2cfa4`,rockShadow:`#32465e`,rockBase:`#707d85`,rockMid:`#98a09a`,rockLight:`#c6c3a8`,rockWarm:`#dfcda5`,rockMoss:`#6fa04a`,rockMossLight:`#a5cf66`,soil:`#8a6b49`,soilLight:`#b68f5d`,path:`#cdae7f`,sand:`#e6d19c`,sandWet:`#b8a47a`,waterFoam:`#f6fff8`,waterShallow:`#8ef5df`,waterMid:`#32d2d8`,waterDeep:`#1581c2`,waterAbyss:`#0b4688`,waterCaustic:`#d2fff7`,waterSun:`#fff9dd`,waterFall:`#c8f6ff`,skyZenith:`#1f6fd6`,skyMid:`#56b0ea`,skyHorizon:`#bdeff2`,skyWarm:`#ffe6b5`,skySunsetDeep:`#5259be`,skySunsetMid:`#f28488`,skySunsetHorizon:`#ffd08f`,fogDay:`#b9e7e4`,fogDawn:`#f3c1a4`,fogNight:`#172a57`,cloudLit:`#fff9ec`,cloudMid:`#f3e9df`,cloudShade:`#a9b3de`,cloudDeep:`#7383c4`,sunCore:`#fff9de`,sunGlow:`#ffdb8e`,moon:`#eef5ff`,moonShadow:`#95b1e8`,star:`#eef7ff`,daisyWhite:`#fff8ea`,daisyYellow:`#ffcd45`,butterYellow:`#ffe26a`,lavender:`#b9a0f5`,lavenderDeep:`#8067cf`,cloverPink:`#ffa4bc`,flowerBlue:`#84d4ff`,firefly:`#eaffa2`,fireflyGold:`#fff3ae`,mountainNear:`#4f83a0`,mountainMid:`#6ba0bd`,mountainFar:`#93bdd4`,mountainMist:`#c6e4ec`,uiTeal:`#54e6d6`,uiTealDeep:`#0e616c`,uiGold:`#f2cf7a`,uiInk:`#07191d`,uiSlate:`#12313a`,uiCream:`#f4ead2`},o0={exposure:1.08,bloomThreshold:.82,bloomStrength:.58,bloomRadius:1.15,saturation:1.16,contrast:1.08,shadowTint:`#3a79a6`,highlightTint:`#ffe7b4`,vignette:.28,rimWarm:`#fff3c4`,rimCool:`#8fe6ff`,backlight:`#d7f27a`},s0=e=>e instanceof H?e:new H(e);function c0(e=[.04,.38,.72],t=[.18,.46,.8,1],n=.05){let r=new Uint8Array(64),i=e.slice(0,Math.min(e.length,t.length-1));for(let e=0;e<64;e++){let a=e/63*2-1,o=t[0];for(let e=0;e<i.length;e++){let r=mn.smoothstep(a,i[e]-n,i[e]+n);o=mn.lerp(o,t[e+1],r)}r[e]=Math.round(mn.clamp(o,0,1)*255)}let a=new _c(r,64,1,D,l);return a.minFilter=o,a.magFilter=o,a.wrapS=a.wrapT=Cs,a.generateMipmaps=!1,a.colorSpace=``,a.needsUpdate=!0,a}var l0=c0([.04,.42,.72],[.12,.42,.8,1],.055),u0=c0([0,.45,.78],[.18,.5,.86,1],.11),d0=`
  // vViewPosition is already declared by three's lit-material fragment chunks.
  uniform vec3 uRimColor;
  uniform vec3 uShadowTint;
  uniform vec3 uHighlightTint;
  uniform float uRimStrength;
  uniform float uRimPower;
  uniform float uToonLift;
`,f0=`
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
  {
    float directLum = dot( reflectedLight.directDiffuse, vec3( 0.299, 0.587, 0.114 ) );
    float ndl = 0.0;
    #if NUM_DIR_LIGHTS > 0
      ndl = dot( normal, directionalLights[ 0 ].direction );
    #endif
    // Shadow mask: surfaces turned away from the key light or shadowed.
    float lit = smoothstep( -0.06, 0.3, ndl ) * smoothstep( 0.003, 0.05, directLum );
    vec3 tinted = mix( outgoingLight * uShadowTint, outgoingLight * uHighlightTint, lit );
    // Keep a little indirect light so shadows stay colourful, never black.
    outgoingLight = mix( tinted, outgoingLight, 0.18 ) + uToonLift * diffuseColor.rgb * 0.045;
    // Fresnel rim on lit edges — the BotW sunlit silhouette glow.
    vec3 viewDir = normalize( vViewPosition );
    float fres = pow( 1.0 - clamp( dot( normal, viewDir ), 0.0, 1.0 ), uRimPower );
    float rimMask = mix( 0.18, 1.0, lit );
    outgoingLight += uRimColor * fres * rimMask * uRimStrength;
  }
`,p0=new WeakMap;function m0(e,t={}){let{rimColor:n=o0.rimWarm,rimStrength:r=.42,rimPower:i=3.2,shadowTint:a=[.8,.94,1.16],highlightTint:o=[1.07,1.02,.93],lift:s=.5,key:c=`default`}=t,l=`botw-toon:${c}:${r}:${i}:${a.join(`,`)}:${o.join(`,`)}:${s}`;return e.onBeforeCompile=e=>{e.uniforms.uRimColor={value:s0(X[n]??n)},e.uniforms.uShadowTint={value:new B(...a)},e.uniforms.uHighlightTint={value:new B(...o)},e.uniforms.uRimStrength={value:r},e.uniforms.uRimPower={value:i},e.uniforms.uToonLift={value:s},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${d0}`).replace(`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;`,f0)},e.customProgramCacheKey=()=>l,e.needsUpdate=!0,p0.set(e,l),e}var h0=`
float hash21( vec2 p ) {
  p = fract( p * vec2( 123.34, 456.21 ) );
  p += dot( p, p + 45.32 );
  return fract( p.x * p.y );
}
float vnoise( vec2 p ) {
  vec2 i = floor( p );
  vec2 f = fract( p );
  vec2 u = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( hash21( i ), hash21( i + vec2( 1.0, 0.0 ) ), u.x ),
              mix( hash21( i + vec2( 0.0, 1.0 ) ), hash21( i + vec2( 1.0, 1.0 ) ), u.x ), u.y );
}
float fbm( vec2 p ) {
  float a = 0.5;
  float s = 0.0;
  for ( int i = 0; i < 4; i++ ) {
    s += a * vnoise( p );
    p = p * 2.03 + vec2( 17.3, -9.1 );
    a *= 0.5;
  }
  return s;
}
`;function g0(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function _0(e=128,t=.16){let n=g0(e,e),r=n.getContext(`2d`),i=e/2,a=r.createRadialGradient(i,i,0,i,i,i);a.addColorStop(0,`rgba(255,255,255,1)`),a.addColorStop(t,`rgba(255,255,255,0.92)`),a.addColorStop(t+(1-t)*.28,`rgba(255,255,255,0.42)`),a.addColorStop(t+(1-t)*.58,`rgba(255,255,255,0.14)`),a.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=a,r.fillRect(0,0,e,e);let s=r.getImageData(0,0,e,e),c=s.data;for(let e=0;e<c.length;e+=4)c[e]=255,c[e+1]=255,c[e+2]=255;r.putImageData(s,0,0);let l=new ml(n);return l.colorSpace=pt,l.wrapS=l.wrapT=Cs,l.minFilter=o,l.magFilter=o,l.generateMipmaps=!1,l}function v0(e=256){let t=g0(e,e),n=t.getContext(`2d`),r=e/2,i=n.createRadialGradient(r,r,0,r,r,r);i.addColorStop(0,`rgba(255,255,255,0.95)`),i.addColorStop(.1,`rgba(255,255,255,0.62)`),i.addColorStop(.24,`rgba(255,255,255,0.3)`),i.addColorStop(.42,`rgba(255,255,255,0.14)`),i.addColorStop(.58,`rgba(255,255,255,0.11)`),i.addColorStop(.72,`rgba(255,255,255,0.05)`),i.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=i,n.fillRect(0,0,e,e);let a=n.getImageData(0,0,e,e),s=a.data;for(let e=0;e<s.length;e+=4)s[e]=255,s[e+1]=255,s[e+2]=255;n.putImageData(a,0,0);let c=new ml(t);return c.colorSpace=pt,c.wrapS=c.wrapT=Cs,c.minFilter=o,c.magFilter=o,c.generateMipmaps=!1,c}function y0(e=91){let t=g0(256,128),n=t.getContext(`2d`),r=S1(e),i=n.createLinearGradient(0,0,0,128);i.addColorStop(0,`#f7fbff`),i.addColorStop(.55,`#e9f1ff`),i.addColorStop(1,`#cfdcf6`),n.fillStyle=i,n.fillRect(0,0,256,128);for(let e=0;e<9;e++){let e=J(r,40,150),t=J(r,26,96),i=J(r,14,34),a=n.createRadialGradient(e,t,0,e,t,i);a.addColorStop(0,`rgba(138,164,214,0.5)`),a.addColorStop(.55,`rgba(150,176,222,0.3)`),a.addColorStop(1,`rgba(150,176,222,0)`),n.save(),n.translate(e,t),n.scale(1,.82),n.translate(-e,-t),n.fillStyle=a,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.restore()}for(let e=0;e<26;e++){let e=J(r,12,244),t=J(r,10,118),i=J(r,2,7),a=r()<.6,o=n.createRadialGradient(e-i*.3,t-i*.3,0,e,t,i);o.addColorStop(0,a?`rgba(126,150,200,0.42)`:`rgba(255,255,255,0.6)`),o.addColorStop(1,a?`rgba(126,150,200,0)`:`rgba(255,255,255,0)`),n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()}let a=n.createRadialGradient(168,92,0,168,92,16);a.addColorStop(0,`rgba(255,255,255,0.95)`),a.addColorStop(.35,`rgba(238,246,255,0.5)`),a.addColorStop(1,`rgba(238,246,255,0)`),n.fillStyle=a,n.beginPath(),n.arc(168,92,16,0,Math.PI*2),n.fill();let s=new ml(t);return s.colorSpace=pt,s.wrapS=s.wrapT=Cs,s.minFilter=c,s.magFilter=o,s.generateMipmaps=!0,s.needsUpdate=!0,s}function b0(e,t,n,r){let i=S1(r),a=function(e,t){let n=[],r=(e,t,r)=>n.push({x:e,y:t,r}),i=(e,n,r)=>J(t,e-r,n+r);if(e===0){for(let e=0;e<8;e++){let n=e/7,i=.066+.036*Math.sin(Math.PI*n)+J(t,-.008,.008);r(.125+.75*n+J(t,-.018,.018),.405-i*.42+J(t,-.01,.01),i)}for(let e=0;e<6;e++){let n=e/5,i=.072+.03*Math.sin(Math.PI*n)+J(t,-.01,.01);r(.18+.64*n+J(t,-.025,.025),.295-.03*Math.sin(Math.PI*n)+J(t,-.014,.014),i)}r(i(.33,.33,.01),.235,.082+J(t,-.006,.006)),r(i(.395,.395,.01),.205,.09+J(t,-.006,.006)),r(i(.36,.36,.01),.14,.068+J(t,-.005,.005)),r(.285,.27,.06),r(.44,.27,.062),r(i(.645,.645,.01),.225,.086+J(t,-.006,.006)),r(i(.645,.645,.01),.16,.062+J(t,-.005,.005)),r(.585,.265,.068),r(.7,.275,.066),r(.5,.26,.075),r(.24,.32,.062),r(.77,.325,.056),r(.47,.2,.064)}else if(e===1){for(let e=0;e<6;e++){let n=e/5,i=.072+.024*Math.sin(Math.PI*n)+J(t,-.007,.007);r(.225+.55*n+J(t,-.02,.02),.408-i*.35+J(t,-.008,.008),i)}for(let e=0;e<5;e++){let n=e/4,i=.08+.02*Math.sin(Math.PI*n)+J(t,-.008,.008);r(.27+.46*n+J(t,-.025,.025),.335+J(t,-.012,.012),i)}r(.35,.255,.088+J(t,-.006,.006)),r(.49,.245,.092+J(t,-.006,.006)),r(.615,.265,.082+J(t,-.006,.006)),r(.42,.185,.08+J(t,-.005,.005)),r(.555,.195,.072+J(t,-.005,.005)),r(.475,.115,.07+J(t,-.005,.005)),r(.53,.145,.058),r(.31,.305,.062),r(.69,.32,.06)}else if(e===2){for(let e=0;e<10;e++){let n=e/9,i=.05+.03*Math.sin(Math.PI*n)+J(t,-.006,.006);r(.115+.77*n+J(t,-.016,.016),.415-i*.4+J(t,-.008,.008),i)}for(let e=0;e<8;e++){let n=e/7,i=.058+.026*Math.sin(Math.PI*n)+J(t,-.008,.008);r(.15+.7*n+J(t,-.022,.022),.352+J(t,-.012,.012),i)}r(.245,.288,.088+J(t,-.005,.005)),r(.355,.3,.07),r(.435,.275,.076+J(t,-.005,.005)),r(.585,.285,.086+J(t,-.005,.005)),r(.71,.315,.068),r(.815,.335,.056),r(.3,.235,.052),r(.52,.24,.056),r(.655,.245,.054)}else{for(let e=0;e<7;e++){let n=e/6,i=.06+.022*Math.sin(Math.PI*n)+J(t,-.007,.007);r(.105+.77*n+J(t,-.018,.018),.415-i*.42+J(t,-.008,.008),i)}r(.425,.305,.108+J(t,-.006,.006)),r(.38,.225,.094+J(t,-.006,.006)),r(.455,.18,.084+J(t,-.005,.005)),r(.405,.105,.064+J(t,-.004,.004)),r(.335,.27,.076),r(.505,.27,.072),r(.355,.165,.066),r(.495,.135,.058),r(.605,.345,.07),r(.695,.365,.056),r(.775,.385,.046),r(.845,.405,.036),r(.905,.42,.027),r(.225,.35,.062),r(.15,.398,.044),r(.575,.29,.062)}let a=n.length;for(let e=0;e<a;e++){let r=n[e];if(r.r<.05||t()>.78)continue;let i=t()<.42?2:1;for(let e=0;e<i;e++){let e=J(t,Math.PI*.96,Math.PI*2.04),i=r.r*J(t,.66,.9),a=r.r*J(t,.26,.42),o=G(r.x+Math.cos(e)*i,.04+a,.96-a),s=G(r.y+Math.sin(e)*i,.035+a,.47-a*.3);n.push({x:o,y:s,r:a})}}return n}(e,i);a.sort((e,t)=>t.y-e.y);let o=g0(t,n),s=o.getContext(`2d`),c=g0(t,n),l=c.getContext(`2d`);l.fillStyle=`#ffffff`;for(let e of a)l.beginPath(),l.arc(e.x*t,e.y*t,e.r*t,0,Math.PI*2),l.fill();for(let e of a){let n=e.x*t,r=e.y*t,i=e.r*t;if(i<1.5)continue;let a=e.r<.05;if(!a){s.globalCompositeOperation=`source-atop`;let e=n+i*.14,t=r+i*.26,a=s.createRadialGradient(e,t,i*.45,e,t,i*1.08);a.addColorStop(0,`rgba(0,0,0,0.24)`),a.addColorStop(.7,`rgba(0,0,0,0.13)`),a.addColorStop(1,`rgba(0,0,0,0)`),s.fillStyle=a,s.beginPath(),s.arc(e,t,i*1.08,0,Math.PI*2),s.fill()}s.globalCompositeOperation=`source-over`;let o=n-i*.3,c=r-i*.34,l=s.createRadialGradient(o,c,i*.05,o,c,i*1.5);if(a?(l.addColorStop(0,`rgb(252,252,252)`),l.addColorStop(.36,`rgb(242,242,242)`),l.addColorStop(.66,`rgb(226,226,226)`),l.addColorStop(.86,`rgb(208,208,208)`),l.addColorStop(1,`rgb(192,192,192)`)):(l.addColorStop(0,`rgb(253,253,253)`),l.addColorStop(.3,`rgb(245,245,245)`),l.addColorStop(.55,`rgb(232,232,232)`),l.addColorStop(.75,`rgb(216,216,216)`),l.addColorStop(.9,`rgb(202,202,202)`),l.addColorStop(1,`rgb(190,190,190)`)),s.fillStyle=l,s.beginPath(),s.arc(n,r,i,0,Math.PI*2),s.fill(),!a){s.save(),s.globalCompositeOperation=`source-atop`,s.beginPath(),s.arc(n,r,i*.995,0,Math.PI*2),s.clip(),s.beginPath(),s.arc(n,r,i*.86,Math.PI*1.06,Math.PI*1.62),s.strokeStyle=`rgba(255,255,255,0.42)`,s.lineWidth=i*.13,s.lineCap=`round`,s.stroke(),s.beginPath(),s.arc(n,r,i*.9,Math.PI*1.16,Math.PI*1.46),s.strokeStyle=`rgba(255,255,255,0.5)`,s.lineWidth=i*.065,s.stroke();let e=s.createRadialGradient(n-i*.28,r-i*.32,i*.05,n-i*.28,r-i*.32,i*.72);e.addColorStop(0,`rgba(255,255,255,0.3)`),e.addColorStop(1,`rgba(255,255,255,0)`),s.fillStyle=e,s.beginPath(),s.arc(n-i*.28,r-i*.32,i*.72,0,Math.PI*2),s.fill(),s.restore()}}s.globalCompositeOperation=`source-atop`;let u=s.createLinearGradient(0,n*.2,0,n*.95);u.addColorStop(0,`rgba(0,0,0,0)`),u.addColorStop(.4,`rgba(0,0,0,0.06)`),u.addColorStop(.7,`rgba(0,0,0,0.26)`),u.addColorStop(1,`rgba(0,0,0,0.5)`),s.fillStyle=u,s.fillRect(0,0,t,n);let d=s.createLinearGradient(0,n*.04,0,n*.56);d.addColorStop(0,`rgba(255,255,255,0.34)`),d.addColorStop(.55,`rgba(255,255,255,0.1)`),d.addColorStop(1,`rgba(255,255,255,0)`),s.fillStyle=d,s.fillRect(0,0,t,n);for(let e=0;e<12;e++){let e=J(i,.06,.17)*t,n=J(i,.005,.013)*t,r=J(i,.16,.84)*t,a=J(i,.16,.46)*t;s.fillStyle=i()<.5?`rgba(255,255,255,0.055)`:`rgba(0,0,0,0.055)`,s.beginPath(),s.ellipse(r,a,e,n,J(i,-.08,.08),0,Math.PI*2),s.fill()}s.globalCompositeOperation=`source-over`,s.globalCompositeOperation=`destination-in`,s.drawImage(c,0,0);let f=s.createLinearGradient(0,n*.76,0,n*.985);f.addColorStop(0,`rgba(0,0,0,1)`),f.addColorStop(.55,`rgba(0,0,0,0.8)`),f.addColorStop(1,`rgba(0,0,0,0)`),s.fillStyle=f,s.fillRect(0,0,t,n),s.globalCompositeOperation=`source-over`;let p=s.getImageData(0,0,t,n),m=p.data;for(let e=0;e<m.length;e+=4){let t=m[e];m[e]=t,m[e+1]=t,m[e+2]=t}return s.putImageData(p,0,0),o}function x0(e=!1){let t=e?512:1024,n=t/2,r=g0(t*2,n*2),i=r.getContext(`2d`);i.clearRect(0,0,r.width,r.height);let a=[5241,1907,8811,3301];for(let e=0;e<4;e++){let r=e%2,o=Math.floor(e/2),s=b0(e,t,n,a[e]);i.drawImage(s,r*t,o*n)}let s=new ml(r);s.colorSpace=``,s.wrapS=s.wrapT=Cs,s.minFilter=c,s.magFilter=o,s.generateMipmaps=!0,s.anisotropy=1,s.needsUpdate=!0;let l=[];for(let e=0;e<4;e++){let r=e%2,i=Math.floor(e/2),a=r/2,o=(r+1)/2,s=1-i/2,c=1-(i+1)/2;l.push({index:e,u0:a,u1:o,vTop:s,vBot:c,aspect:t/n})}return{texture:s,cells:l,cellW:t,cellH:n}}var S0=[{h:0,zenith:`#060b20`,mid:`#101c46`,horizon:`#1d2f62`,warm:`#3b4f92`,cloudLit:`#7d92d0`,cloudMid:`#465a9e`,cloudShade:`#27346e`,cloudDeep:`#151e4e`,cloudRim:`#c2d4ff`,fog:`#15234c`,hemiSky:`#3f5fa8`,hemiGround:`#141f36`,sun:`#ffb27a`,streak:`#c9dcff`,hemi:.8,ambient:.3,exposure:1.14,glow:0,warmK:.3},{h:4.7,zenith:`#0a1232`,mid:`#172856`,horizon:`#2c3b72`,warm:`#4c4280`,cloudLit:`#8b86c2`,cloudMid:`#4f5196`,cloudShade:`#292c68`,cloudDeep:`#161a48`,cloudRim:`#d6ceff`,fog:`#1d2a55`,hemiSky:`#4a5fa8`,hemiGround:`#181c30`,sun:`#ffac7a`,streak:`#d6d4ff`,hemi:.82,ambient:.3,exposure:1.12,glow:.08,warmK:.42},{h:5.75,zenith:`#2a3c8e`,mid:`#b4739f`,horizon:`#ff9d6a`,warm:`#ffd28c`,cloudLit:`#ffcf9e`,cloudMid:`#f09a8e`,cloudShade:`#7c5e9e`,cloudDeep:`#4a3d88`,cloudRim:`#ffe4bc`,fog:`#d9958f`,hemiSky:`#8f8cd2`,hemiGround:`#4c3f44`,sun:`#ff9a5e`,streak:`#ffcf9f`,hemi:.92,ambient:.27,exposure:1.03,glow:1.05,warmK:1},{h:6.45,zenith:`#2f6bd2`,mid:`#79b4ee`,horizon:`#ffd0a0`,warm:`#ffe2a6`,cloudLit:`#fff0d0`,cloudMid:`#ffd2a8`,cloudShade:`#8d86c2`,cloudDeep:`#5b599e`,cloudRim:`#fff7e0`,fog:`#efd0b8`,hemiSky:`#b4d2f2`,hemiGround:`#6f7c48`,sun:`#ffcb84`,streak:`#ffe0b0`,hemi:1.02,ambient:.25,exposure:.99,glow:.95,warmK:.85},{h:8.6,zenith:X.skyZenith,mid:`#4aa6ee`,horizon:`#b4e8f2`,warm:X.skyWarm,cloudLit:X.cloudLit,cloudMid:`#f4e6d8`,cloudShade:X.cloudShade,cloudDeep:X.cloudDeep,cloudRim:`#fffdf4`,fog:`#b4e2e6`,hemiSky:`#a4d8ff`,hemiGround:`#81994a`,sun:`#ffe2ac`,streak:`#fff0cc`,hemi:1.16,ambient:.22,exposure:.98,glow:.72,warmK:.55},{h:12.6,zenith:`#1768dc`,mid:`#3d9cee`,horizon:`#a2e2f4`,warm:`#fff1cc`,cloudLit:`#fffbf0`,cloudMid:`#f3ede4`,cloudShade:`#9aade4`,cloudDeep:`#6f82c8`,cloudRim:`#ffffff`,fog:`#ade2ec`,hemiSky:`#a2daff`,hemiGround:`#8aa64c`,sun:`#fff2d4`,streak:`#fff5da`,hemi:1.22,ambient:.2,exposure:.96,glow:.55,warmK:.45},{h:16,zenith:`#1e6ad4`,mid:`#63a8e6`,horizon:`#e8e4c6`,warm:`#ffe4ac`,cloudLit:`#fff6e0`,cloudMid:`#f6e3cf`,cloudShade:`#9aa6dc`,cloudDeep:`#6f7cc0`,cloudRim:`#fff9e8`,fog:`#c8e2da`,hemiSky:`#a6d8f8`,hemiGround:`#8c9e4a`,sun:`#ffe1a8`,streak:`#ffe9c0`,hemi:1.12,ambient:.22,exposure:.97,glow:.75,warmK:.65},{h:17.55,zenith:`#3f66c8`,mid:`#e99a86`,horizon:`#ff9d52`,warm:`#ffd27a`,cloudLit:`#ffe0a8`,cloudMid:`#ffb384`,cloudShade:`#96709e`,cloudDeep:`#5f4f96`,cloudRim:`#fff0c6`,fog:`#edb58e`,hemiSky:`#d0b8dc`,hemiGround:`#7c6c48`,sun:`#ffa050`,streak:`#ffcf92`,hemi:1,ambient:.25,exposure:1,glow:1.1,warmK:1.1},{h:18.25,zenith:`#3948a2`,mid:`#c2668e`,horizon:`#ff8248`,warm:`#ffb166`,cloudLit:`#ffac7c`,cloudMid:`#e07a78`,cloudShade:`#5e4a8e`,cloudDeep:`#3a3374`,cloudRim:`#ffd4a6`,fog:`#d48583`,hemiSky:`#9490cc`,hemiGround:`#4e4252`,sun:`#ff8244`,streak:`#ffbe88`,hemi:.88,ambient:.28,exposure:1.05,glow:1.05,warmK:1.05},{h:18.95,zenith:`#2c2f82`,mid:`#9a558c`,horizon:`#fa8656`,warm:`#ffa268`,cloudLit:`#d08a98`,cloudMid:`#8a5a9c`,cloudShade:`#3a3272`,cloudDeep:`#201f52`,cloudRim:`#ffb6ae`,fog:`#75527f`,hemiSky:`#6f66ac`,hemiGround:`#28243c`,sun:`#ff7a56`,streak:`#e6c0e2`,hemi:.8,ambient:.28,exposure:1.08,glow:.72,warmK:.9},{h:20.1,zenith:`#060b20`,mid:`#101c46`,horizon:`#1d2f62`,warm:`#3b4f92`,cloudLit:`#7d92d0`,cloudMid:`#465a9e`,cloudShade:`#27346e`,cloudDeep:`#151e4e`,cloudRim:`#c2d4ff`,fog:`#15234c`,hemiSky:`#3f5fa8`,hemiGround:`#141f36`,sun:`#ffb27a`,streak:`#c9dcff`,hemi:.8,ambient:.3,exposure:1.14,glow:0,warmK:.3},{h:24,zenith:`#060b20`,mid:`#101c46`,horizon:`#1d2f62`,warm:`#3b4f92`,cloudLit:`#7d92d0`,cloudMid:`#465a9e`,cloudShade:`#27346e`,cloudDeep:`#151e4e`,cloudRim:`#c2d4ff`,fog:`#15234c`,hemiSky:`#3f5fa8`,hemiGround:`#141f36`,sun:`#ffb27a`,streak:`#c9dcff`,hemi:.8,ambient:.3,exposure:1.14,glow:0,warmK:.3}],C0=[`zenith`,`mid`,`horizon`,`warm`,`cloudLit`,`cloudMid`,`cloudShade`,`cloudDeep`,`cloudRim`,`fog`,`hemiSky`,`hemiGround`,`sun`,`streak`],w0=[`hemi`,`ambient`,`exposure`,`glow`,`warmK`],T0=S0.map(e=>{let t={h:e.h};for(let n of C0)t[n]=Y(e[n]);for(let n of w0)t[n]=e[n];return t}),E0=[{az:.18,el:16,w:31,v:0,flip:!1,sq:.98,tint:.96},{az:.8,el:19,w:15,v:3,flip:!0,sq:.92,tint:.92},{az:1.38,el:15.5,w:22,v:1,flip:!1,sq:1.04,tint:.97,comp:{dx:.4,dy:-.16,s:.5,v:3,flip:!0}},{az:1.98,el:17.5,w:23,v:2,flip:!1,sq:.9,tint:.95},{az:2.52,el:20.5,w:13,v:3,flip:!1,sq:.95,tint:.9},{az:3.02,el:15.5,w:33,v:0,flip:!0,sq:1,tint:.97,comp:{dx:-.4,dy:-.15,s:.46,v:1,flip:!1}},{az:3.62,el:19,w:17,v:1,flip:!0,sq:.96,tint:.93},{az:4.12,el:15,w:27,v:2,flip:!0,sq:.94,tint:.95},{az:4.62,el:17.5,w:21,v:1,flip:!1,sq:1.02,tint:.96},{az:5.12,el:15.5,w:25,v:0,flip:!1,sq:.92,tint:.94,comp:{dx:.42,dy:-.18,s:.42,v:2,flip:!0}},{az:5.6,el:19.5,w:14,v:3,flip:!0,sq:.9,tint:.9},{az:6.05,el:16,w:22,v:2,flip:!1,sq:.95,tint:.96}],ev=[0,2,3,5,7,8,9,11],tv=[{az:.5,el:22,w:9,v:2,flip:!0,sq:.9,tint:.9},{az:2.25,el:22.5,w:8,v:1,flip:!0,sq:.9,tint:.88},{az:4.4,el:22,w:10,v:3,flip:!1,sq:.9,tint:.9},{az:5.85,el:22,w:8,v:0,flip:!0,sq:.88,tint:.9}],nv=`
  attribute float aTint;
  varying vec2 vUv;
  varying vec3 vDir;
  varying float vTint;
  void main() {
    vUv = uv;
    vTint = aTint;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vDir = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,rv=`
  uniform sampler2D uMap;
  uniform vec3 uLit;
  uniform vec3 uMid;
  uniform vec3 uShade;
  uniform vec3 uDeep;
  uniform vec3 uRim;
  uniform vec3 uLightDir;
  uniform vec3 uScatter;
  uniform float uWarm;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vDir;
  varying float vTint;
  void main() {
    vec4 t = texture2D(uMap, vUv);
    float a = t.a * uOpacity;
    if (a < 0.015) discard;
    float lum = t.r;
    vec3 col = mix(uDeep, uShade, smoothstep(0.3, 0.56, lum));
    col = mix(col, uMid, smoothstep(0.5, 0.78, lum));
    col = mix(col, uLit, smoothstep(0.74, 0.95, lum));
    // crisp painterly rim on the brightest sunlit shoulders
    col += uRim * smoothstep(0.9, 0.995, lum) * 0.2;
    // warm scattering for clouds on the sun side / near the sun
    vec3 d = normalize(vDir);
    float sd = max(dot(d, normalize(uLightDir)), 0.0);
    float side = pow(sd * 0.5 + 0.5, 2.5);
    float toward = pow(sd, 3.0);
    col = mix(col, col * uScatter * 1.12 + uScatter * 0.05, side * uWarm * 0.6);
    col += uScatter * toward * uWarm * (0.16 + 0.42 * lum);
    // stay just under the bloom threshold unless warmed by the sun
    col *= vTint * 0.95;
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,iv=class{constructor(e,t,n){this.scene=e,this.renderer=t,this.quality=n,this.colors={};for(let e of C0)this.colors[e]=new H;this.nums={hemi:1,ambient:.26,exposure:1,glow:.6,warmK:.6},this.hemi=1,this.exposure=1,this.fog=new H(`#b4e2e6`),this.sunColor=new H(`#ffe6b4`),this.glowColor=new H(`#ffe6b5`),this.cloudScatter=new H(`#ffd9a0`),this.moonColor=Y(`#9fb9ff`),this.moonScatter=Y(`#8fa8ee`),this.fogNear=32,this.fogFar=178,this.state={t:0,sunDir:new B(0,1,0),moonDir:new B(0,-1,0),sunAlt:1,day:1,night:0,sunColor:this.sunColor,sunIntensity:3,moonIntensity:0,hemiSky:this.colors.hemiSky,hemiGround:this.colors.hemiGround,hemiIntensity:1,fog:this.fog,streak:this.colors.streak,zenith:this.colors.zenith,horizon:this.colors.horizon,exposure:1,cloud:this.colors.cloudLit,moonVisible:0,starOpacity:0},this._buildSky(),this._buildLights(),this._buildStars(),this._buildSunMoon(),this._buildClouds(),e.fog=new xi(this.fog.getHex(),this.fogNear,this.fogFar)}_buildSky(){this.skyUniforms={uZenith:{value:new H},uMid:{value:new H},uHorizon:{value:new H},uWarm:{value:new H},uFog:{value:new H},uGlowColor:{value:new H},uSunDir:{value:new B(0,1,0)},uMoonDir:{value:new B(0,-1,0)},uGlowStrength:{value:0},uWarmStrength:{value:0},uNight:{value:0}};let e=new mu({uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uWarm;
        uniform vec3 uFog;
        uniform vec3 uGlowColor;
        uniform vec3 uSunDir;
        uniform vec3 uMoonDir;
        uniform float uGlowStrength;
        uniform float uWarmStrength;
        uniform float uNight;
        varying vec3 vDir;

        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          float hh = max(h, 0.0);

          // Vertical bands compressed to the low camera band (visible 0-21 deg):
          // fog seam -> warm horizon -> cyan mid -> azure zenith
          vec3 col = mix(uFog, uHorizon, smoothstep(0.0, 0.026, hh));
          col = mix(col, uMid, smoothstep(0.02, 0.115, hh));
          col = mix(col, uZenith, smoothstep(0.085, 0.4, hh));
          col = mix(col, uZenith * 0.8, smoothstep(0.6, 1.0, hh) * 0.45);
          col = mix(uFog * 0.82, col, smoothstep(-0.14, 0.0, h));

          // Warm sun-side horizon band + broad scattering
          vec3 sunH = normalize(vec3(uSunDir.x, 1e-4, uSunDir.z));
          vec3 dirH = normalize(vec3(d.x, 1e-4, d.z));
          float az = max(dot(sunH, dirH), 0.0);
          float band = exp(-hh * 11.0) * smoothstep(-0.03, 0.02, h);
          col = mix(col, uWarm, pow(az, 4.0) * band * 0.6 * uWarmStrength);
          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          col = mix(col, uWarm, pow(sd, 2.5) * 0.14 * uWarmStrength);
          // layered sun halo (broad + tight + core) feeding the bloom pass
          float sunGlow = pow(sd, 5.0) * 0.14 + pow(sd, 28.0) * 0.3 + pow(sd, 180.0) * 0.85 + pow(sd, 900.0) * 1.3;
          col += uGlowColor * sunGlow * uGlowStrength;
          // extra warm line hugging the horizon toward the sun
          col += uGlowColor * exp(-hh * 26.0) * pow(az, 3.0) * 0.34 * uWarmStrength;

          // Moon glow + cool horizon haze at night
          float md = max(dot(d, normalize(uMoonDir)), 0.0);
          col += vec3(0.22, 0.34, 0.7) * (pow(md, 26.0) * 0.4 + pow(md, 5.0) * 0.08) * uNight;
          vec3 moonH = normalize(vec3(uMoonDir.x, 1e-4, uMoonDir.z));
          col += vec3(0.16, 0.25, 0.52) * exp(-hh * 8.0) * pow(max(dot(moonH, dirH), 0.0), 3.0) * uNight * 0.4;

          // Fine dither to keep the indigo night gradient free of banding
          float dn = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
          col += dn * (0.6 / 255.0);
          gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,side:1,depthWrite:!1,fog:!1});this.skyDome=new hc(new ou(450,14,8),e),this.skyDome.renderOrder=-10,this.skyDome.frustumCulled=!1,this.scene.add(this.skyDome)}_buildLights(){this.sunLight=new nf(0xfff0d0,0),this.sunLight.name=`sky-sun`,this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(this.quality.shadowSize,this.quality.shadowSize),this.sunLight.shadow.camera.left=-22,this.sunLight.shadow.camera.right=22,this.sunLight.shadow.camera.top=22,this.sunLight.shadow.camera.bottom=-22,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=175,this.sunLight.shadow.bias=-3e-4,this.sunLight.shadow.normalBias=.04,this.sunLight.shadow.radius=3.2,this.sunLight.shadow.intensity=.6,this.sunLight.shadow.autoUpdate=!1,this.sunLight.target.position.set(0,5,0),this.scene.add(this.sunLight,this.sunLight.target),this.moonLight=new nf(0x9fb9ff,0),this.moonLight.name=`sky-moon`,this.moonLight.castShadow=!0;let e=Math.max(512,Math.floor(this.quality.shadowSize/2));this.moonLight.shadow.mapSize.set(e,e),this.moonLight.shadow.camera.left=-22,this.moonLight.shadow.camera.right=22,this.moonLight.shadow.camera.top=22,this.moonLight.shadow.camera.bottom=-22,this.moonLight.shadow.camera.near=10,this.moonLight.shadow.camera.far=175,this.moonLight.shadow.bias=-4e-4,this.moonLight.shadow.normalBias=.05,this.moonLight.shadow.radius=4,this.moonLight.shadow.intensity=.68,this.moonLight.shadow.autoUpdate=!1,this.moonLight.target.position.set(0,5,0),this.scene.add(this.moonLight,this.moonLight.target),this.hemiLight=new md(0xa4d8ff,8493386,1),this.hemiLight.name=`sky-hemi`,this.scene.add(this.hemiLight),this.ambient=new rf(4881564,.26),this.ambient.name=`sky-ambient`,this.scene.add(this.ambient),this.fillLight=new nf(9416959,0),this.fillLight.name=`sky-fill`,this.fillLight.castShadow=!1,this.fillLight.target.position.set(0,6,0),this.scene.add(this.fillLight,this.fillLight.target),this.white=new H(0xffffff)}_buildStars(){let e=S1(9041),t=Math.round(this.quality.stars*1.4),n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),o=Math.hypot(.42,.62,-.66),s=new B(.42/o,.62/o,-.66/o),c=new B().crossVectors(s,new B(0,1,0)).normalize(),l=new B().crossVectors(s,c).normalize();for(let o=0;o<t;o++){let t,u,d;if(o%3==0){let n=e()*Math.PI*2,r=(e()+e()+e()-1.5)*.16;t=c.x*Math.cos(n)+l.x*Math.sin(n)+s.x*r,u=c.y*Math.cos(n)+l.y*Math.sin(n)+s.y*r,d=c.z*Math.cos(n)+l.z*Math.sin(n)+s.z*r,u=Math.abs(u)+.04;let i=Math.hypot(t,u,d);t/=i,u/=i,d/=i}else{let n=e()*Math.PI*2;u=.035+e()**.85*.965;let r=Math.sqrt(Math.max(0,1-u*u));t=Math.cos(n)*r,d=Math.sin(n)*r}n[o*3]=t*402,n[o*3+1]=u*402,n[o*3+2]=d*402;let f=e(),p=f<.22?[1,.86,.68]:f<.58?[.76,.87,1]:[.96,.97,1],m=J(e,.62,1),h=e()<.08?1.35:1;r[o*3]=p[0]*m*h,r[o*3+1]=p[1]*m*h,r[o*3+2]=p[2]*m*h,i[o]=(e()**2.3*2.7+1.15)*(h>1?1.45:1),a[o]=e()*Math.PI*2}let u=new yo;u.setAttribute(`position`,new no(n,3)),u.setAttribute(`aColor`,new no(r,3)),u.setAttribute(`aSize`,new no(i,1)),u.setAttribute(`aPhase`,new no(a,1)),this.starUniforms={uOpacity:{value:0},uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,this.quality.pixelRatioCap)}};let d=new mu({uniforms:this.starUniforms,vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aPhase;
        uniform float uPixelRatio;
        uniform float uTime;
        varying vec3 vColor;
        varying float vTw;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float tw = 0.66 + 0.34 * sin(uTime * 1.7 + aPhase * 5.0);
          // crisp airy flicker: brief dips for a painterly twinkle
          tw *= 0.86 + 0.14 * sin(uTime * 4.1 + aPhase * 2.3);
          vTw = tw;
          vColor = aColor;
          gl_PointSize = aSize * uPixelRatio * (1.2 + 0.45 * tw);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vTw;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          // crisp core + faint soft halo
          float core = smoothstep(0.34, 0.08, d);
          float halo = smoothstep(0.5, 0.18, d) * 0.35;
          float a = (core + halo) * uOpacity;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vColor * (0.8 + 0.5 * vTw) * 1.15, min(a, 1.0));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1});this.stars=new dl(u,d),this.stars.frustumCulled=!1,this.stars.renderOrder=-8,this.stars.visible=!1,this.scene.add(this.stars)}_buildSunMoon(){let e=_0(128,.16),t=v0(256);this.sunMat=new ws({color:0xfff0c0,fog:!1,toneMapped:!0}),this.sunDisc=new hc(new ou(1,12,8),this.sunMat),this.sunDisc.scale.setScalar(11.5),this.sunDisc.renderOrder=-4,this.sunDisc.frustumCulled=!1,this.scene.add(this.sunDisc);let n=(e,t,n)=>new rs({map:e,color:t,transparent:!0,opacity:.8,blending:n,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!0});this.sunHaloMat=n(e,0xffc477,2),this.sunHalo=new _s(this.sunHaloMat),this.sunHalo.scale.setScalar(78),this.sunHalo.renderOrder=-4,this.scene.add(this.sunHalo),this.sunHaloWideMat=n(t,0xffd28a,2),this.sunHaloWide=new _s(this.sunHaloWideMat),this.sunHaloWide.scale.setScalar(220),this.sunHaloWide.renderOrder=-4,this.scene.add(this.sunHaloWide);let r=y0();this.moonMat=new ws({map:r,fog:!1,toneMapped:!0}),this.moonMat.color.setRGB(1.45,1.56,1.88),this.moonDisc=new hc(new ou(1,18,10),this.moonMat),this.moonDisc.scale.setScalar(9.2),this.moonDisc.renderOrder=-4,this.moonDisc.frustumCulled=!1,this.scene.add(this.moonDisc),this.moonHaloMat=n(e,0x9fb9ff,2),this.moonHalo=new _s(this.moonHaloMat),this.moonHalo.scale.setScalar(48),this.moonHalo.renderOrder=-4,this.scene.add(this.moonHalo),this.moonHaloWideMat=n(t,7312127,2),this.moonHaloWide=new _s(this.moonHaloWideMat),this.moonHaloWide.scale.setScalar(190),this.moonHaloWide.renderOrder=-4,this.scene.add(this.moonHaloWide),this._glowTex=e,this._haloTex=t,this._moonTex=r}_buildClouds(){let e=x0(!!this.quality.low),t=e.cells,n=[],r=[],i=[],a=Math.PI/180,o=(e,o,s,c,l,u,d)=>{let f=t[c%t.length],p=784*Math.tan(s*a*.5),m=p/f.aspect*u,h=Math.cos(e)*392,g=Math.sin(e)*392,_=392*Math.tan(o*a),v=-Math.sin(e),y=Math.cos(e),b=l?f.u1:f.u0,x=l?f.u0:f.u1,S=[[-p*.5,-m*.5,b,f.vBot],[p*.5,-m*.5,x,f.vBot],[p*.5,m*.5,x,f.vTop],[-p*.5,m*.5,b,f.vTop]];for(let e of[0,1,2,0,2,3]){let t=S[e];n.push(h+v*t[0],_+t[1],g+y*t[0]),r.push(t[2],t[3]),i.push(d)}},s=this.quality.low?ev.map(e=>E0[e]):E0.concat(tv);for(let e of s)if(o(e.az,e.el,e.w,e.v,e.flip,e.sq,e.tint),e.comp){let t=e.comp;o(e.az+t.dx*e.w*a,e.el+t.dy*(e.w*a/1.6)*(180/Math.PI),e.w*t.s,t.v,t.flip,e.sq*.95,e.tint*.96)}let c=new yo;c.setAttribute(`position`,new U(n,3)),c.setAttribute(`uv`,new U(r,2)),c.setAttribute(`aTint`,new U(i,1)),this.cloudUniforms={uMap:{value:e.texture},uLit:{value:new H(`#fff9ec`)},uMid:{value:new H(`#f3e9df`)},uShade:{value:new H(`#a9b3de`)},uDeep:{value:new H(`#7383c4`)},uRim:{value:new H(`#fffdf4`)},uLightDir:{value:new B(0,1,0)},uScatter:{value:new H(`#ffe6b5`)},uWarm:{value:.6},uOpacity:{value:1}},this.cloudMat=new mu({uniforms:this.cloudUniforms,vertexShader:nv,fragmentShader:rv,transparent:!0,depthWrite:!1,depthTest:!0,side:2,fog:!1}),this.cloudMesh=new hc(c,this.cloudMat),this.cloudMesh.renderOrder=-6,this.cloudMesh.frustumCulled=!1,this.cloudMesh.name=`sky-clouds`,this.scene.add(this.cloudMesh),this.clouds=this.cloudMesh,this.cloudAtlas=e}_sampleKeys(e){let t=(e%24+24)%24;for(let e=0;e<T0.length-1;e++){let n=T0[e],r=T0[e+1];if(t>=n.h&&t<=r.h)return[n,r,(t-n.h)/(r.h-n.h)]}return[T0[0],T0[1],0]}_applyPalette(e){let[t,n,r]=this._sampleKeys(e),i=q(0,1,r);for(let e of C0)this.colors[e].lerpColors(t[e],n[e],i);for(let e of w0)this.nums[e]=K(t[e],n[e],i);return this.hemi=this.nums.hemi,this.exposure=this.nums.exposure,this.fog.copy(this.colors.fog),{zenith:this.colors.zenith,horizon:this.colors.horizon,streak:this.colors.streak}}update(e,t,n){let r=(e%24+24)%24,i=this._applyPalette(r),{dayStart:a,dayEnd:o}=y1,s=o-a,c=24-s,l;if(r>=a&&r<o)l=(r-a)/s*Math.PI;else{let e=(r-o+24)%24;l=Math.PI+e/c*Math.PI}let u=this.state.sunDir.set(Math.cos(l),Math.sin(l)*.95,.28+.12*Math.sin(l)).normalize(),d;if(r>=o||r<a){let e=G((r-o+24)%24/c,0,1)*Math.PI;d=this.state.moonDir.set(-.52-.3*Math.cos(e),.25*Math.sin(e)+.04,-.66-.25*Math.cos(e)).normalize()}else d=this.state.moonDir.set(-.3,-.5,-.5).normalize();let f=u.y,p=q(.035,-.16,f),m=q(-.05,.13,f),h=q(.25,.72,f),g=this.nums;this.sunColor.copy(this.colors.sun);let _=q(-.03,.13,f)*K(2.3,2.78,q(.08,.62,f)),v=p*K(1,1.3,q(.08,.45,d.y)),y=this._lastElapsed===void 0?1:G(n-this._lastElapsed,0,.2),b=this._lastT!==void 0&&Math.abs(r-this._lastT)>.35;this._lastElapsed=n,this._lastT=r,this._shadowAcc=(this._shadowAcc||0)+y;let x=b||this._shadowAcc>=(this.quality.low?.34:.24);x&&(this._shadowAcc=0);let S=_>.01,C=v>.02;this.sunLight.color.copy(this.sunColor),this.sunLight.intensity=_,this.sunLight.position.copy(u).multiplyScalar(75).add(this.sunLight.target.position),this.sunLight.castShadow=S,this.sunLight.shadow.needsUpdate=x||S!==this._sunWasShining,this._sunWasShining=S,this.moonLight.color.copy(this.moonColor),this.moonLight.intensity=v,this.moonLight.position.copy(d).multiplyScalar(75).add(this.moonLight.target.position),this.moonLight.castShadow=C,this.moonLight.shadow.needsUpdate=x||C!==this._moonWasShining,this._moonWasShining=C,this.hemiLight.color.copy(this.colors.hemiSky),this.hemiLight.groundColor.copy(this.colors.hemiGround),this.hemiLight.intensity=this.hemi,this.ambient.color.copy(this.colors.hemiSky).multiplyScalar(.85),this.ambient.intensity=g.ambient,this.fillLight.position.set(t.position.x,t.position.y+9,t.position.z),this.fillLight.intensity=p*.95,this.renderer.toneMappingExposure=this.exposure,this.scene.fog.color.copy(this.fog);let w=1+Math.max(0,t.position.length()-31)*.008;this.scene.fog.near=this.fogNear*w,this.scene.fog.far=K(this.fogFar,150,p)*w,this.glowColor.copy(this.colors.warm).lerp(this.colors.sun,.45);let T=this.skyUniforms;T.uZenith.value.copy(this.colors.zenith),T.uMid.value.copy(this.colors.mid),T.uHorizon.value.copy(this.colors.horizon),T.uWarm.value.copy(this.colors.warm),T.uFog.value.copy(this.colors.fog),T.uGlowColor.value.copy(this.glowColor),T.uSunDir.value.copy(u),T.uMoonDir.value.copy(d),T.uGlowStrength.value=g.glow,T.uWarmStrength.value=q(0,.6,g.warmK)*K(.55,1,G(g.glow,0,1)),T.uNight.value=p;let E=t.position,D=q(-.075,.02,f);this.sunDisc.visible=D>.01,this.sunHalo.visible=D>.01,this.sunHaloWide.visible=D>.01,D>.01&&(this.sunDisc.position.copy(E).addScaledVector(u,360),this.sunHalo.position.copy(this.sunDisc.position),this.sunHaloWide.position.copy(this.sunDisc.position),this.sunMat.color.copy(this.sunColor).multiplyScalar(K(2.4,3.2,h)),this.sunHaloMat.color.copy(this.sunColor).multiplyScalar(1.2),this.sunHaloMat.opacity=.78*D,this.sunHaloWideMat.color.copy(this.glowColor).multiplyScalar(1),this.sunHaloWideMat.opacity=K(.26,.4,G(g.glow,0,1))*D);let O=p*q(-.03,.08,d.y);this.moonDisc.visible=O>.01,this.moonHalo.visible=O>.01,this.moonHaloWide.visible=O>.01,O>.01&&(this.moonDisc.position.copy(E).addScaledVector(d,360),this.moonHalo.position.copy(this.moonDisc.position),this.moonHaloWide.position.copy(this.moonDisc.position),this.moonDisc.quaternion.copy(t.quaternion),this.moonDisc.rotateY(.5),this.moonHaloMat.opacity=.62*O,this.moonHaloWideMat.opacity=.3*O);let k=q(-.015,-.17,f);if(this.stars.visible=k>.01,k>.01){this.starUniforms.uOpacity.value=k,this.starUniforms.uTime.value=n,this.stars.rotation.y=r/24*Math.PI*2;let e=Math.min(window.devicePixelRatio||1,this.quality.pixelRatioCap);this.starUniforms.uPixelRatio.value=e}let A=this.cloudUniforms;A.uLit.value.copy(this.colors.cloudLit),A.uMid.value.copy(this.colors.cloudMid),A.uShade.value.copy(this.colors.cloudShade),A.uDeep.value.copy(this.colors.cloudDeep),A.uRim.value.copy(this.colors.cloudRim),A.uLightDir.value.copy(u).lerp(d,q(.25,.75,p)).normalize(),this.cloudScatter.copy(this.glowColor).lerp(this.moonScatter,p),A.uScatter.value.copy(this.cloudScatter),A.uWarm.value=g.warmK,A.uOpacity.value=1,this.cloudMesh.rotation.y=n*.0019;let j=this.state;return j.t=r,j.sunAlt=f,j.day=m,j.night=p,j.sunIntensity=_,j.moonIntensity=v,j.sunColor=this.sunColor,j.hemiSky=this.colors.hemiSky,j.hemiGround=this.colors.hemiGround,j.hemiIntensity=this.hemi,j.fog=this.fog,j.streak=i.streak,j.exposure=this.exposure,j.moonVisible=O,j.starOpacity=k,j.sunDir=u,j.moonDir=d,j.zenith=i.zenith,j.horizon=i.horizon,j}dispose(){let e=e=>{if(e&&(e.geometry&&e.geometry.dispose(),e.material)){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.dispose()}};e(this.skyDome),e(this.sunDisc),e(this.sunHalo),e(this.sunHaloWide),e(this.moonDisc),e(this.moonHalo),e(this.moonHaloWide),e(this.cloudMesh),e(this.stars);for(let e of[this._glowTex,this._haloTex,this._moonTex])e&&e.dispose();this.cloudAtlas&&this.cloudAtlas.texture&&this.cloudAtlas.texture.dispose(),this.sunLight.shadow&&this.sunLight.shadow.map&&this.sunLight.shadow.map.dispose(),this.moonLight.shadow&&this.moonLight.shadow.map&&this.moonLight.shadow.map.dispose()}};function av(e,t,n){let r=G(n,0,1);return[Math.round(K(e[0],t[0],r)),Math.round(K(e[1],t[1],r)),Math.round(K(e[2],t[2],r))]}function ov(e,t=1){return t>=.999?`rgb(${e[0]},${e[1]},${e[2]})`:`rgba(${e[0]},${e[1]},${e[2]},${t.toFixed(3)})`}function sv(e,t,n,r,i={}){let a=document.createElement(`canvas`);a.width=e,a.height=t,n(a.getContext(`2d`),e,t);let s=new ml(a);return s.colorSpace=r?pt:``,s.wrapS=i.repeat?lr:Cs,s.wrapT=i.repeat?lr:Cs,s.minFilter=c,s.magFilter=o,s.generateMipmaps=!0,s.anisotropy=i.anisotropy??4,s.needsUpdate=!0,s}function cv(e=17){let t=S1(e);return sv(256,512,e=>{e.fillStyle=`#e9dccd`,e.fillRect(0,0,256,512),e.lineCap=`round`;for(let n=0;n<14;n++){let n=t()*256,r=J(t,14,44);e.fillStyle=t()<.5?`rgba(255,244,222,0.14)`:`rgba(92,72,92,0.13)`;let i=t()*Math.PI*2,a=J(t,3,9);for(let t of[n-256,n,n+256]){e.beginPath();for(let n=0;n<=512;n+=16){let r=t+Math.sin(n/512*Math.PI*2+i)*a;n===0?e.moveTo(r,n):e.lineTo(r,n)}e.lineWidth=r,e.strokeStyle=e.fillStyle,e.stroke()}}let n=(t,n,r,i,a,o,s,c)=>{for(let l of[t-256,t,t+256]){e.beginPath();for(let t=0;t<=512;t+=8){let s=t/512*Math.PI*2,c=l+Math.sin(s*r+a)*n+Math.sin(s*i+o)*n*.5;t===0?e.moveTo(c,t):e.lineTo(c,t)}e.strokeStyle=s,e.lineWidth=c,e.stroke()}};for(let e=0;e<86;e++){let e=t()<.56,r=t()*256,i=J(t,1.5,6.5),a=1+Math.floor(t()*2),o=2+Math.floor(t()*3),s=t()*6.28,c=t()*6.28,l=J(t,1,3.4);n(r,i,a,o,s,c,e?`rgba(66,50,70,${J(t,.22,.5).toFixed(2)})`:`rgba(255,242,214,${J(t,.22,.46).toFixed(2)})`,l)}for(let n=0;n<46;n++){let n=t()*256,r=t()*512,i=J(t,1.4,3.6),a=t()<.7?`rgba(52,40,58,${J(t,.35,.62).toFixed(2)})`:`rgba(255,238,205,${J(t,.3,.5).toFixed(2)})`,o=t()<.45;for(let s of[r-512,r,r+512])for(let r of[n-256,n,n+256])e.beginPath(),o?(e.moveTo(r-12,s+J(t,-3,3)),e.quadraticCurveTo(r,s+J(t,4,9),r+13,s+J(t,-2,2))):(e.moveTo(r+J(t,-3,3),s-11),e.quadraticCurveTo(r+J(t,-6,6),s,r+J(t,-3,3),s+11)),e.strokeStyle=a,e.lineWidth=i,e.stroke()}},!0,{repeat:!0,anisotropy:4})}var lv=Object.fromEntries(Object.entries({deep:`#0e3e3d`,shade:`#175749`,dark:`#1f6e44`,mid:`#358c46`,bright:`#57ab4b`,sun:`#8cc957`,gold:`#e2c463`,lime:`#b0dc72`,rim:`#f9efb4`}).map(([e,t])=>[e,function(e){let t=e.replace(`#`,``),n=parseInt(t.length===3?t.split(``).map(e=>e+e).join(``):t,16);return[n>>16&255,n>>8&255,n&255]}(t)]));function uv(e,t,n,r){if(e()<.055||t>.6&&n>.62&&e()<.16)return{base:lv.gold,tone:1.25,gold:!0};if(e()<.07)return{base:lv.sun,tone:1.15};if(e()<.06)return{base:lv.lime,tone:1.1};let i=e()+(t-.5)*.46+(n-.5)*.4+(r===1?.06:0);return i<.08?{base:lv.deep,tone:.9}:i<.24?{base:lv.shade,tone:.96}:i<.48?{base:lv.dark,tone:1}:i<.76?{base:lv.mid,tone:1.04}:i<.92?{base:lv.bright,tone:1.06}:{base:lv.sun,tone:1.1}}function dv(e,t){let n=function(e,t){return[G(Math.round(e[0]*t),0,255),G(Math.round(e[1]*t),0,255),G(Math.round(e[2]*t),0,255)]}(e.base,e.tone),r=t>.45?.22:.08,i=av(n,lv.bright,r*.5),a=av(av(n,lv.lime,.5+r),lv.rim,.16),o=av(av(n,lv.deep,.72),lv.shade,.2),s=av(n,lv.deep,.62),c=av(n,lv.deep,.82);return{base:ov(i),dark:ov(o,.56),light:ov(a,.66),rim:ov(av(lv.sun,lv.rim,.55),.86),vein:ov(s,.7),edge:ov(c,.86)}}function fv(e,t,n){e.beginPath(),e.moveTo(-t*.5,0),e.bezierCurveTo(-t*.32,-n*1.02,t*.16,+-n,t*.55,-n*.06),e.bezierCurveTo(t*.24,n*.9,-t*.2,n*.98,-t*.5,0),e.closePath()}function pv(e,t,n){e.save(),e.translate(t.x,t.y),e.rotate(t.rot);let{len:r,wid:i,pal:a}=t;if(fv(e,r,i),n===`alpha`)e.fillStyle=`#ffffff`,e.fill(),e.restore();else{e.fillStyle=a.base,e.fill(),e.save(),e.clip(),e.fillStyle=a.dark,e.beginPath(),e.ellipse(r*.14,i*.56,r*.58,i*.6,-.12,0,Math.PI*2),e.fill(),e.fillStyle=a.light,e.beginPath(),e.ellipse(-r*.08,-i*.44,r*.42,i*.36,-.16,0,Math.PI*2),e.fill(),e.strokeStyle=a.rim,e.lineWidth=Math.max(1.5,i*.085),e.lineCap=`round`,e.beginPath(),e.moveTo(-r*.36,-i*.4),e.quadraticCurveTo(r*.02,-i*.88,r*.42,-i*.28),e.stroke(),e.strokeStyle=a.vein,e.lineWidth=Math.max(1.1,i*.065),e.beginPath(),e.moveTo(-r*.46,0),e.quadraticCurveTo(0,-i*.08,r*.44,-i*.04),e.stroke(),e.lineWidth=Math.max(.9,i*.042);for(let t=0;t<3;t++){let n=(-.24+t*.2)*r,a=t%2==0?-1:1;e.beginPath(),e.moveTo(n,0),e.quadraticCurveTo(n+r*.1,a*i*.3,n+r*.16,a*i*.62),e.stroke()}e.restore(),fv(e,r,i),e.strokeStyle=a.edge,e.lineWidth=Math.max(1.3,i*.07),e.lineJoin=`round`,e.stroke(),e.restore()}}function mv(e,t,n){let r=S1(e),i=n*.5,a=n*.5,o=n/512,s=[],c=[],l=t===0?6:5,u=r()*Math.PI*2;for(let e=0;e<l;e++){let d=u+e/l*Math.PI*2+J(r,-.3,.3),f=(t===0?J(r,.235,.295):J(r,.2,.31))*n,p=J(r,.02,.055)*n,m=i+Math.cos(d)*p,h=a+Math.sin(d)*p,g=J(r,-.7,.7)*(t===1?1.25:1),_=i+Math.cos(d+g*.24)*f,v=a+Math.sin(d+g*.24)*f,y=(m+_)*.5+Math.cos(d+Math.PI/2)*g*f*.26,b=(h+v)*.5+Math.sin(d+Math.PI/2)*g*f*.26;s.push({x0:m,y0:h,x1:y,y1:b,x2:_,y2:v,w:J(r,4,6.2)*o});let x=e=>{let t=1-e;return[t*t*m+2*t*e*y+e*e*_,t*t*h+2*t*e*b+e*e*v]},S=e=>{let t=2*(1-e)*(y-m)+2*e*(_-y),n=2*(1-e)*(b-h)+2*e*(v-b);return Math.atan2(n,t)},C=t===0?4:3;for(let e=0;e<C;e++){let i=C===1?.6:.34+e/(C-1)*.58+J(r,-.03,.03),[a,o]=x(i),s=S(i),l=.76+i*.44+(t===1?.08:0),u=Math.sin(s)>0?1:-1;for(let e of[u,-u]){if(t===1&&e!==u&&r()<.22)continue;let d=s+J(r,.66,1.02)*e,f=n*J(r,.122,.16)*(e===u?l+.06:l)*(t===1?1.06:1),p=f*J(r,.25,.35),m=a+Math.cos(d)*f*.42,h=o+Math.sin(d)*f*.42,g=G(1-h/n),_=uv(r,i,g,t);c.push({x:m,y:h,len:f,wid:p,rot:d,pal:dv(_,g),layer:1,gold:!!_.gold})}}let[w,T]=x(1),E=S(1),D=n*J(r,.13,.168)*(t===1?1.06:1),O=w+Math.cos(E)*D*.34,k=T+Math.sin(E)*D*.34,A=G(1-k/n),j=uv(r,1,A,t);c.push({x:O,y:k,len:D,wid:D*J(r,.26,.35),rot:E+J(r,-.16,.16),pal:dv(j,A),layer:2,gold:!!j.gold});let[ee,M]=x(J(r,.12,.26)),N=n*J(r,.085,.105),te=uv(r,.3,G(1-M/n),t);c.push({x:ee,y:M,len:N,wid:N*.3,rot:d+J(r,-1.7,1.7),pal:dv(te,.3),layer:0,gold:!1})}return c.sort((e,t)=>e.layer-t.layer),{stems:s,leaves:c}}function hv(e=5,t=512){let n=t*2,r=t,i=[mv(e*7+3,0,t),mv(e*13+11,1,t)],a=(e,a)=>{e.fillStyle=a===`alpha`?`#000000`:`#3f7d47`,e.fillRect(0,0,n,r),e.lineCap=`round`,i.forEach((n,i)=>{e.save(),e.beginPath(),e.rect(i*t,0,t,r),e.clip(),e.translate(i*t,0);for(let t of n.stems)e.beginPath(),e.moveTo(t.x0,t.y0),e.quadraticCurveTo(t.x1,t.y1,t.x2,t.y2),e.strokeStyle=a===`alpha`?`#ffffff`:`#584a34`,e.lineWidth=t.w,e.stroke();for(let t of n.leaves)pv(e,t,a);e.restore()})};return{map:sv(n,r,e=>a(e,`color`),!0),alpha:sv(n,r,e=>a(e,`alpha`),!1),variants:2}}function gv(e,t,n){let r=S1(e),i=n*.5,a=n*.5,o=[],s=8+Math.floor(r()*2);for(let e=0;e<s;e++){let t=e/Math.max(1,s-1)*Math.PI*2+J(r,-.4,.4),c=e===0?n*.02:n*J(r,.09,.17);o.push({x:i+Math.cos(t)*c,y:a+Math.sin(t)*c*.9,r:n*J(r,.145,.19),i:e})}o.sort((e,t)=>e.y-t.y);let c=[];for(let e=0;e<34;e++){let e=r()*Math.PI*2,o=n*J(r,.06,.2),s=n*J(r,.27,.39),l=e+J(r,-.35,.35),u=[i+Math.cos(e)*o,a+Math.sin(e)*o],d=[i+Math.cos(e)*(o+(s-o)*.55),a+Math.sin(e)*(o+(s-o)*.55)],f=[i+Math.cos(l)*s,a+Math.sin(l)*s],p=n*J(r,.022,.036),m=r()<(t===1?.55:.3);c.push({p0:u,p1:d,p2:f,tipR:p,cream:m,w:n*J(r,.013,.022)})}return{poms:o,stamens:c}}function _v(e=13,t=256){let n=t*2,r=t,i=[gv(e*3+1,0,t),gv(e*5+7,1,t)],a=(e,a)=>{e.fillStyle=a===`alpha`?`#000000`:`#f3b9c8`,e.fillRect(0,0,n,r),e.lineCap=`round`,i.forEach((n,i)=>{e.save(),e.beginPath(),e.rect(i*t,0,t,r),e.clip(),e.translate(i*t,0);for(let t of n.stamens)e.beginPath(),e.moveTo(t.p0[0],t.p0[1]),e.quadraticCurveTo(t.p1[0],t.p1[1],t.p2[0],t.p2[1]),e.strokeStyle=a===`alpha`?`#ffffff`:t.cream?`#ffe9d6`:`#ffc6d6`,e.lineWidth=t.w,e.stroke(),e.beginPath(),e.arc(t.p2[0],t.p2[1],t.tipR,0,Math.PI*2),e.fillStyle=a===`alpha`?`#ffffff`:t.cream?`#fff6e4`:`#ffd8e2`,e.fill();for(let t of n.poms){if(a===`alpha`){e.beginPath(),e.arc(t.x,t.y,t.r,0,Math.PI*2),e.fillStyle=`#ffffff`,e.fill();continue}let n=e.createRadialGradient(t.x-t.r*.34,t.y-t.r*.38,t.r*.06,t.x,t.y,t.r*1.02);i===1?(n.addColorStop(0,`#fffbef`),n.addColorStop(.38,`#ffeedd`),n.addColorStop(.76,`#ffd0cf`),n.addColorStop(1,`#f39fb6`)):(n.addColorStop(0,`#fff8ee`),n.addColorStop(.36,`#ffe0e6`),n.addColorStop(.74,`#ffb9cb`),n.addColorStop(1,`#ee8cb0`)),e.beginPath(),e.arc(t.x,t.y,t.r,0,Math.PI*2),e.fillStyle=n,e.fill(),e.strokeStyle=`rgba(186,86,126,0.35)`,e.lineWidth=Math.max(1.4,t.r*.075),e.stroke(),e.beginPath(),e.ellipse(t.x-t.r*.26,t.y-t.r*.3,t.r*.34,t.r*.22,-.6,0,Math.PI*2),e.fillStyle=`rgba(255,252,240,0.72)`,e.fill()}if(a!==`alpha`){let r=e.createRadialGradient(o(n,t)-4,t*.5-5,2,o(n,t),t*.5,t*.1);r.addColorStop(0,`#fff0b8`),r.addColorStop(.6,`#f7d27e`),r.addColorStop(1,`rgba(238,170,96,0)`),e.beginPath(),e.arc(o(n,t),t*.5,t*.11,0,Math.PI*2),e.fillStyle=r,e.fill()}e.restore()})};function o(e,t){return t*.5}return{map:sv(n,r,e=>a(e,`color`),!0),alpha:sv(n,r,e=>a(e,`alpha`),!1),variants:2}}var vv=`
  attribute vec3 aCenter;
  attribute float aPhase;
  attribute float aFlip;
  attribute float aVar;
  uniform float uWindTime;
  uniform float uWindGust;
  uniform float uWindEnergy;
  uniform float uWindStrength;
  uniform vec3 uWindDir;
  uniform float uFold;
  varying vec2 vCardUv;
`;function yv(e,t){let{colorTex:n,alphaTex:r,wind:i,atlasCols:a=1,key:o=`foliage`,alphaPow:s=2.1,rimStrength:c=.3,rimPower:l=3,upMix:u=.58,foldTint:d=[.72,.86,.92]}=t,f=new H(o0.rimWarm),p=Number(a).toFixed(1),m=`tree-foliage-v2:${o}:${p}:${s}:${c}:${l}:${u}`;return e.onBeforeCompile=e=>{e.uniforms.uColorTex={value:n},e.uniforms.uAlphaTex={value:r},e.uniforms.uTexSize={value:n.image.width/a},e.uniforms.uWindTime=i.time,e.uniforms.uWindGust=i.gust,e.uniforms.uWindEnergy=i.energy,e.uniforms.uWindStrength=i.strength,e.uniforms.uWindDir=i.dir,e.uniforms.uFold=i.fold,e.uniforms.uRimColor={value:f},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${vv}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        objectNormal = vec3(0.0, 0.0, 1.0);`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
        vCardUv = uv;
        #ifdef USE_INSTANCING
          if (aFlip < 0.0) vCardUv.x = 1.0 - vCardUv.x;
          if (abs(aFlip) > 1.5) vCardUv.y = 1.0 - vCardUv.y;
          vCardUv = (vCardUv + vec2(aVar, 0.0)) / vec2(${p}, 1.0);
        #endif`).replace(`#include <project_vertex>`,`vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          vec3 rel = mvPosition.xyz - aCenter;
          float foldK = smoothstep(0.0, 1.0, uFold);
          rel.xz *= mix(1.0, 0.54, foldK);
          rel.y *= mix(1.0, 0.84, foldK);
          rel.y -= foldK * 0.16;
          float sw1 = sin(uWindTime * 1.9 + aPhase);
          float sw2 = sin(uWindTime * 3.3 + aPhase * 1.6 + aCenter.x * 0.35);
          float swayAng = sw1 * (0.012 + 0.022 * uWindEnergy) + sw2 * (0.006 + 0.02 * uWindGust);
          float cs = cos(swayAng);
          float sn = sin(swayAng);
          rel.xz = mat2(cs, -sn, sn, cs) * rel.xz;
          float windBend = 0.3 + uWindEnergy * 0.9 + uWindGust * 1.15;
          rel.x += sin(uWindTime * 1.25 + aPhase * 0.7 + aCenter.z * 0.2) * 0.032 * windBend;
          rel.z += cos(uWindTime * 1.08 + aPhase * 0.9 + aCenter.x * 0.2) * 0.026 * windBend;
          vec3 cardN = normalize(instanceMatrix[2].xyz);
          float flutAmp = abs(aFlip) > 1.5 ? 1.5 : 1.0;
          float flut = (sin(uWindTime * 6.1 + aPhase * 1.7 + uv.x * 5.0 + uv.y * 4.0) * 0.022
            + sin(uWindTime * 9.0 + aPhase + uv.y * 6.0) * 0.012) * flutAmp;
          rel += cardN * flut * (0.3 + uWindGust * 1.2 + uWindEnergy * 0.8) * (1.0 - foldK * 0.55);
          mvPosition.xyz = aCenter + rel;
        #endif
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uColorTex;
        uniform sampler2D uAlphaTex;
        uniform float uTexSize;
        uniform float uFold;
        uniform vec3 uRimColor;
        varying vec2 vCardUv;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 cardCol = texture2D(uColorTex, vCardUv).rgb;
        float cardAlpha = texture2D(uAlphaTex, vCardUv).g;
        diffuseColor.rgb *= cardCol;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(${d.map(e=>e.toFixed(3)).join(`, `)}), uFold * 0.55);
        // As the card footprint grows, raise the mask before alpha-testing so
        // sparse leaf cards dissolve into airy clumps instead of opaque quads.
        vec2 cardTexel = fwidth(vCardUv * vec2(${p}, 1.0)) * uTexSize;
        float cardLod = max(cardTexel.x, cardTexel.y);
        float cardPow = mix(1.0, ${s.toFixed(2)}, smoothstep(0.12, 1.05, cardLod));
        diffuseColor.a = pow(max(cardAlpha, 1e-4), cardPow);`).replace(`#include <alphamap_fragment>`,``).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        vec3 fGeoNormal = normal;
        {
          vec3 upV = normalize(mat3(viewMatrix) * vec3(0.0, 1.0, 0.0));
          normal = normalize(mix(normal, upV, ${u.toFixed(2)}));
        }`).replace(`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;`,`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
        {
          vec3 vdir = normalize(vViewPosition);
          float lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
          float litK = smoothstep(0.05, 0.46, lum);
          float fres = pow(1.0 - clamp(dot(fGeoNormal, vdir), 0.0, 1.0), ${l.toFixed(2)});
          outgoingLight += uRimColor * fres * (0.18 + 0.82 * litK) * ${c.toFixed(3)};
          // Keep shaded foliage juicy teal instead of muddy grey-green.
          outgoingLight = mix(outgoingLight * vec3(0.74, 0.97, 1.08), outgoingLight, litK);
        }`)},e.customProgramCacheKey=()=>m,e}function bv(e,t={},n=null){m0(e,{rimColor:X.leafRim,...t});let r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.onBeforeCompile=(e,t)=>{r(e,t),e.fragmentShader=e.fragmentShader.replace(/(varying\s+vec3\s+vViewPosition\s*;\s*)+(uniform\s+vec3\s+uRimColor)/,`$2`),n&&n(e,t)},e.customProgramCacheKey=()=>i+`|tree`,e.needsUpdate=!0,e}var xv=new B(0,1,0),Sv=new B(1,0,0),Cv={deep:Y(X.barkDeep),dark:Y(X.barkDark),shadow:Y(X.barkShadow),base:Y(X.barkBase),mid:Y(X.barkMid),light:Y(X.barkLight),sun:Y(X.barkSun),moss:Y(X.barkMoss),mossLight:Y(X.barkMossLight),lichen:Y(X.barkLichen),indigo:Y(`#3d3f6b`),teal:Y(`#2b565c`),podDark:Y(`#3a2c40`),podMid:Y(X.podBrown),podLight:Y(X.podAmber)},wv={deep:Y(X.leafDeep),shade:Y(X.leafShade),dark:Y(X.leafDark),mid:Y(X.leafMid),bright:Y(X.leafBright),sun:Y(X.leafSun),gold:Y(X.leafGold),lime:Y(X.leafLime)},Tv=[`#fff1e0`,`#ffd9e2`,`#ffc0d2`,`#ffe9c9`,`#f7a8c2`,`#f184ac`].map(Y),Ev=[`#5a5a3c`,`#4e5a3a`,`#6a5f42`,`#465238`],ey=[`#4c9a50`,`#5fae54`,`#79c25f`,`#92d06c`,`#3d8850`,`#a4d878`],ty=[`#4c9a50`,`#66b257`,`#82c662`,`#3f8a4d`,`#a0d574`],ny=Ev.map(Y),ry=ey.map(Y),iy=ty.map(Y);[`#2b5c35`,`#356a3b`,`#42783f`,`#568c48`,`#6b9d53`,`#84b260`].map(Y),[`#285732`,`#326438`,`#3f733c`,`#528646`,`#679650`,`#7eab5c`].map(Y),[`#2e6037`,`#386d3b`,`#487b41`,`#5b8f4a`,`#71a055`,`#8ab563`].map(Y);function ay(e,t,n,r){let i=Math.sin(e*12.9898+t*78.233+n*37.719+r*4.133)*43758.5453;return i-Math.floor(i)}function oy(e,t,n=1){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function sy(e,t,n=1){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=oy(r,i,n),u=oy(r+1,i,n),d=oy(r,i+1,n),f=oy(r+1,i+1,n);return K(K(l,u,s),K(d,f,s),c)}function cy(e,t,n,r){let i=r<=0?0:r>=1?1:r;return e.r=t.r+(n.r-t.r)*i,e.g=t.g+(n.g-t.g)*i,e.b=t.b+(n.b-t.b)*i,e}function ly(){return{pos:[],col:[],uv:[],idx:[]}}function uy(e,t,n,r,i,a,o,s=1){if(n===`pod`)return cy(e,Cv.podDark,Cv.podMid,.3+.35*a+Math.max(0,r)*.3),cy(e,e,Cv.podLight,G(Math.max(0,r)*.32+i*.16,0,.5)),cy(e,e,Cv.deep,q(.05,.8,-r)*.55),e.multiplyScalar(s),e;if(n===`dead`)return cy(e,Cv.base,Cv.lichen,.42+.3*a),r!==0&&cy(e,e,Cv.dark,q(.05,.8,-r)*.62),cy(e,e,Cv.sun,q(.1,.9,r)*.34+G(i,0,1)*.14),cy(e,e,Cv.indigo,q(.05,.8,-r)*.2),e.multiplyScalar(s),e;if(cy(e,Cv.shadow,Cv.base,.34+.32*a),cy(e,e,Cv.mid,G(.25+.35*o,0,.62)),n===`twig`||n===`spur`)return cy(e,e,Cv.mid,.24),cy(e,e,Cv.light,G(.12+i*.3+.12*o,0,.42)),r!==0&&cy(e,e,Cv.dark,q(.05,.8,-r)*.5),e.multiplyScalar(s),e;if(r!==0){let t=q(.05,.86,r),n=q(0,.82,-r);cy(e,e,Cv.light,t*.52),cy(e,e,Cv.sun,t*t*.32),cy(e,e,Cv.dark,n*.8),cy(e,e,Cv.indigo,n*n*.85+n*.24),cy(e,e,Cv.teal,n*.1)}i>.08?cy(e,e,Cv.light,G(i*.3,0,.34)):i<-.25&&cy(e,e,Cv.teal,G((-i-.25)*.4,0,.24));let c=q(.46,.68,a+i*.22-.04);if(c>.01&&(cy(t,Cv.moss,Cv.mossLight,G(o*1.2-.15+Math.max(0,r)*.25,0,1)),cy(e,e,t,c*.82)),o>.6){let t=q(.64,.74,o+.05*(r||0))*(.4+.6*G(i+.5,0,1));cy(e,e,Cv.lichen,t*.62)}return e.multiplyScalar(s),e}function dy(e,t,n){let{r0:r,r1:i,segs:a,radial:o}=n,s=n.rng||Math.random,c=n.kind||`limb`,l=n.phase??s()*Math.PI*2,u=n.ridgeCount??0,d=n.ridgeDepth??0,f=n.ridgeTwist??1.1,p=n.taper??.85,m=n.gnarl??.04,h=n.knots||null,g=n.moss??(c===`limb`?1:c===`twig`||c===`spur`?.25:0),_=n.lichen??(c===`limb`?1:.3),v=n.uvRepeat??(c===`limb`?2:1),y=n.seed??l*7.13%97,b=t.getLength(),x=t.computeFrenetFrames(a,!1),S=e.pos.length/3,C=new B,w=new H,T=new H,E=new H;for(let s=0;s<=a;s++){let S=s/a;t.getPointAt(S,C);let D=x.normals[s],O=x.binormals[s],k=K(r,i,S**+p);n.bulge&&(k*=1+n.bulge*(1-q(0,.16,S)));let A=1+m*(Math.sin(S*9.3+l*2.1)*.62+Math.sin(S*17.1+l)*.38);for(let t=0;t<o;t++){let r=t/o*Math.PI*2,i=k*A;if(h)for(let e=0;e<h.length;e++){let t=h[e],n=(S-t.t)/t.w;if(n>-2.3&&n<2.3){let e=r-t.a;e=Math.atan2(Math.sin(e),Math.cos(e));let a=e/.62;a>-2.3&&a<2.3&&(i+=k*t.size*Math.exp(-n*n)*Math.exp(-a*a))}}let a=Math.cos(r),s=Math.sin(r),p=u>0?Math.sin(r*u+S*f+l)*.78+Math.sin(r*(u*2+1)-S*f*1.6+l*2.3)*.22:0,m=i*(1+d*p),x=D.x*a+O.x*s,j=D.y*a+O.y*s,ee=D.z*a+O.z*s;e.pos.push(C.x+x*m,C.y+j*m,C.z+ee*m),e.uv.push(t/o*v+y*.37,S*b*.22+y*.11);let M=sy(x*1.45+y,S*b*.82+ee*1.45,y+3);uy(w,T,c,p,j,M,sy(x*2.9+1.7,S*b*1.65+ee*2.9+y,y+11),1),g<1?(cy(E,Cv.shadow,Cv.mid,.3+.3*M+Math.max(0,p)*.25),cy(w,E,w,.35+.65*g+.3*G(j,0,1)*(1-g))):_<1&&cy(w,w,Cv.shadow,(1-_)*.12);let N=n.shade??1;N!==1&&w.multiplyScalar(N),e.col.push(w.r,w.g,w.b)}}for(let t=0;t<a;t++)for(let n=0;n<o;n++){let r=(n+1)%o,i=S+t*o+n,a=S+t*o+r,s=S+(t+1)*o+n,c=S+(t+1)*o+r;e.idx.push(i,a,s,a,c,s)}let D=t.getPointAt(1),O=t.getTangentAt(1).normalize(),k=e.pos.length/3,A=Math.max(.035,i*1.05);e.pos.push(D.x+O.x*A,D.y+O.y*A,D.z+O.z*A),e.uv.push(.5,(b+i)*.22+y*.11),w.multiplyScalar(.86),e.col.push(w.r,w.g,w.b);let j=S+a*o;for(let t=0;t<o;t++){let n=(t+1)%o;e.idx.push(j+t,j+n,k)}}function fy(e){let t=new yo;return t.setAttribute(`position`,new U(e.pos,3)),t.setAttribute(`color`,new U(e.col,3)),t.setAttribute(`uv`,new U(e.uv,2)),t.setIndex(e.idx),t.computeVertexNormals(),t.computeBoundingSphere(),t}var py=[-.82,-.46,-.04,.42,.92,1.46,2,2.54,3.04,3.5,3.92,4.28,4.58,4.86],my=[2.86,2.5,2.12,1.82,1.58,1.42,1.31,1.26,1.27,1.33,1.42,1.36,1.06,.6],hy=[-.82,-.3,.36,1.06,1.86,2.66,3.42,4.08,4.62,4.86],gy=[2.86,2.28,1.74,1.48,1.31,1.26,1.31,1.41,1.05,.6],_y=[{a:-.12,s:.76,w:.23},{a:.44,s:.3,w:.16},{a:.74,s:.52,w:.2},{a:1.44,s:.34,w:.17},{a:2.02,s:.58,w:.21},{a:2.72,s:.8,w:.24},{a:3.42,s:.32,w:.17},{a:3.68,s:.5,w:.2},{a:4.3,s:.36,w:.17},{a:4.88,s:.62,w:.22},{a:5.5,s:.42,w:.19}];function vy(e,t){return t.cx=Math.sin(e*.5+.35)*.24+e*.042,t.cz=Math.cos(e*.42+.2)*.19-.06,t}function yy(e,t=!1){let n=t?hy:py,r=t?gy:my;if(e<=n[0])return r[0];for(let t=0;t<n.length-1;t++)if(e<=n[t+1]){let i=(e-n[t])/(n[t+1]-n[t]),a=i*i*(3-2*i);return K(r[t],r[t+1],a)}return r[r.length-1]}function by(e,t,n){let r=yy(e);vy(e,n);let i=n.cx,a=n.cz,o=(1-q(-.12,2.2,e))**1.42,s=e*.34,c=0;for(let e=0;e<_y.length;e++){let n=_y[e],r=t-n.a-s*.34,i=Math.atan2(Math.sin(r),Math.cos(r))/n.w;i>-2.8&&i<2.8&&(c+=n.s*Math.exp(-i*i)*(1+.18*Math.tanh(i)))}let l=Math.sin(t*6+e*1.08+.55),u=Math.sin(t*4-e*.62+1.7),d=Math.sin(t*10+e*1.72+.2),f=l*.52+u*.3+d*.18,p=r*(1+(.44*c+.035*f)*o+.06*f*(.7+.3*(1-o))+.055*c*(1-o));return n.x=i+Math.cos(t)*p,n.z=a+Math.sin(t)*p,n.r=p,n.flute=f,n.lobe=c,n.rootK=o,n.br=r,n}function xy(){return{positions:[],colors:[],sways:[],phases:[]}}function Sy(e){let t=new yo;return t.setAttribute(`position`,new U(e.positions,3)),t.setAttribute(`color`,new U(e.colors,3)),t.setAttribute(`aSway`,new U(e.sways,1)),t.setAttribute(`aPhase`,new U(e.phases,1)),t.computeVertexNormals(),t}function Cy(e,t,n,r,i,a,o,s){e.positions.push(t,n,r),e.colors.push(i.r*a,i.g*a,i.b*a),e.sways.push(o),e.phases.push(s)}function wy(e,t,n,r,i,a,o,s,c,l,u){let d=n.clone().normalize(),f=new B().crossVectors(d,Math.abs(d.y)>.92?Sv:xv).normalize();f.applyAxisAngle(d,J(u,-.7,.7)).normalize();let p=t.clone().addScaledVector(d,r*.55).addScaledVector(xv,.014),m=t.clone().addScaledVector(d,r).addScaledVector(xv,.02),h=p.clone().addScaledVector(f,i),g=p.clone().addScaledVector(f,-i),_=(o+s)*.5,v=[[t,o],[h,_],[m,s],[t,o],[m,s],[g,_]];for(let[t,n]of v)Cy(e,t.x,t.y,t.z,a,n,c,l)}function Ty(e,t,n,r,i,a,o,s=ny){let c=[],l=t.length;for(let e=0;e<l;e++){let a=e/(l-1),u=t[e],d=K(n,r,a**.85)*J(i,.9,1.12),f=C1(i,s),p=.86+a*.16,m=o*a**1.15,h=[];for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.4;h.push({x:u.x+Math.cos(t)*d,y:u.y+Math.sin(t)*.4*d,z:u.z+Math.sin(t)*d,color:f,shade:p,sway:m})}c.push(h)}let u=(t,n,r)=>{Cy(e,t.x,t.y,t.z,t.color,t.shade,t.sway,a),Cy(e,n.x,n.y,n.z,n.color,n.shade,n.sway,a),Cy(e,r.x,r.y,r.z,r.color,r.shade,r.sway,a)};for(let e=0;e<l-1;e++)for(let t=0;t<4;t++){let n=(t+1)%4,r=c[e][t],i=c[e][n],a=c[e+1][t],o=c[e+1][n];u(r,a,i),u(i,a,o)}let d=t[l-1],f=c[l-1];for(let t=0;t<4;t++){let n=f[t],r=f[(t+1)%4];Cy(e,n.x,n.y,n.z,n.color,n.shade,n.sway,a),Cy(e,d.x,d.y,d.z,n.color,n.shade,n.sway,a),Cy(e,r.x,r.y,r.z,r.color,r.shade,r.sway,a)}}function Ey(e,t,n,r,i,a){let o=J(r,0,Math.PI*2);for(let s=0;s<11;s++){let c=o+s/11*Math.PI*2+J(r,-.24,.24),l=s%2==0,u=l?J(r,.86,1.24):J(r,.32,.68),d=(l?J(r,.44,.62):J(r,.5,.7))*n;wy(e,t,new B(Math.sin(c)*Math.sin(u),Math.cos(u),Math.cos(c)*Math.sin(u)),d,d*J(r,.11,.15),C1(r,iy),.62,1.08,i,a,r)}}function e2(e,t,n,r,i){let a=J(n,-.14,.14),o=J(n,-.14,.14),s=J(n,.82,1.04)*r,c=J(n,.16,.3)*(n()<.5?-1:1);dy(e,new nu([t.clone(),t.clone().add(new B(a*.35,-s*.3,o*.35)),t.clone().add(new B(a+c*.55,-s*.64,o+c*.25)),t.clone().add(new B(a+c,-s,o+c*.5))],!1,`centripetal`),{rng:n,phase:i,segs:7,radial:4,r0:.085*r,r1:.062*r,kind:`pod`,taper:1,gnarl:.26,uvRepeat:1,seed:i,shade:1})}var t2=[{id:`heroRight`,az:-.1,len:11.8,lift:1.02,droop:.62,bend:.44,r0:.96,attachY:3.1,forkTs:[.3,.46,.61,.75,.88],hero:!0,side:1},{id:`front`,az:.74,len:9.4,lift:.86,droop:.4,bend:-.52,r0:.8,attachY:2.88,forkTs:[.34,.54,.72,.88],hero:!1,side:-1},{id:`bayShort`,az:1.82,len:7.1,lift:1.36,droop:.16,bend:.36,r0:.68,attachY:3.2,forkTs:[.42,.66,.86],hero:!1,side:1,deadSpur:!0},{id:`heroLeft`,az:2.66,len:12.4,lift:.92,droop:.72,bend:-.4,r0:.98,attachY:2.98,forkTs:[.28,.45,.6,.74,.87],hero:!0,side:-1},{id:`backLeft`,az:3.66,len:9.3,lift:1.16,droop:.34,bend:.32,r0:.78,attachY:3.32,forkTs:[.36,.56,.74,.89],hero:!1,side:1},{id:`backRight`,az:4.86,len:10.1,lift:1.32,droop:.42,bend:-.34,r0:.84,attachY:3.22,forkTs:[.32,.5,.67,.83,.93],hero:!1,side:-1}],n2=[{az:.38,len:6.2,rise:5.95,droop:.14,bend:.3,r0:.64,forkTs:[.36,.56,.74,.89]},{az:2.4,len:5.7,rise:5.45,droop:.12,bend:-.32,r0:.6,forkTs:[.4,.62,.8,.92]},{az:4.55,len:5.9,rise:5.7,droop:.14,bend:.26,r0:.62,forkTs:[.38,.6,.78,.9]}],r2={2:{minLen:1.6,lenMin:.5,lenMax:.8,extraMin:.35,extraMax:.8,termMin:1.5,termMax:2.4,fwd:.62,sideMin:.5,sideMax:.95,riseMin:.12,riseMax:.3,droopMin:.02,droopMax:.085,rMixMin:.5,rMixMax:.62,rTipMin:.26,rTipMax:.38,minR0:.07,minR1:.04,segs:7,segsLow:4,radial:7,radialLow:5,ridgeCount:3,ridgeDepth:.05,tg:[.56,.86],tgLow:[.62],termChance:.35,termChanceLow:.18},3:{minLen:1,lenMin:.5,lenMax:.78,extraMin:.28,extraMax:.56,termMin:.95,termMax:1.55,fwd:.62,sideMin:.46,sideMax:.86,riseMin:.1,riseMax:.3,droopMin:.015,droopMax:.07,rMixMin:.5,rMixMax:.62,rTipMin:.3,rTipMax:.42,minR0:.05,minR1:.03,segs:4,segsLow:3,radial:5,radialLow:4,ridgeCount:2,ridgeDepth:.045,tg:[.6],tgLow:[.66],termChance:.38,termChanceLow:.2},4:{minLen:.7,lenMin:.48,lenMax:.74,extraMin:.22,extraMax:.5,termMin:.65,termMax:1.1,fwd:.62,sideMin:.4,sideMax:.82,riseMin:.08,riseMax:.24,droopMin:.01,droopMax:.055,rMixMin:.5,rMixMax:.64,rTipMin:.32,rTipMax:.44,minR0:.034,minR1:.02,segs:3,segsLow:2,radial:4,radialLow:3,ridgeCount:1,ridgeDepth:.05,tg:[.58],tgLow:[.64],termChance:.35,termChanceLow:.18},5:{minLen:.46,lenMin:.48,lenMax:.72,extraMin:.2,extraMax:.5,termMin:.45,termMax:.85,fwd:.68,sideMin:.34,sideMax:.78,riseMin:.055,riseMax:.19,droopMin:.008,droopMax:.045,rMixMin:.54,rMixMax:.68,rTipMin:.34,rTipMax:.5,minR0:.018,minR1:.009,segs:2,segsLow:1,radial:3,radialLow:3,ridgeCount:0,ridgeDepth:0,tg:[.58],tgLow:[.64],termChance:.36,termChanceLow:.18}};function i2(e,t){return K(e.r0,e.r1,t**.85)}function a2(e,t,n,r,i,a){let o={curve:t,level:n,r0:r,r1:i,length:t.getLength(),tip:t.getPointAt(1),endDir:t.getTangentAt(1).normalize(),startDir:t.getTangentAt(0).normalize(),phase:a.phase??0};return dy(e.barkAcc,t,{...a,r0:r,r1:i,kind:a.kind||(n>=4?`twig`:`limb`)}),e.branches.push(o),o}function o2(e,t,n,r,i,a,o,s={}){let c=r2[i],l=t.curve.getPointAt(n),u=t.curve.getTangentAt(n).normalize(),d=new B().crossVectors(u,xv);d.lengthSq()<.02&&d.copy(e.perp),d.normalize();let f=Math.max(.3,(1-n)*t.length),p=!!s.terminal,m=(p?J(a,c.termMin,c.termMax):Math.max(c.minLen,f*J(a,c.lenMin,c.lenMax)+J(a,c.extraMin,c.extraMax)))*(s.lenScale??1),h=new B(u.x,0,u.z);h.lengthSq()<.01&&h.copy(e.dir),h.normalize();let g=r*J(a,c.sideMin,c.sideMax)*(p?.34:1)*(s.sideScale??1),_=h.multiplyScalar(p?.92:c.fwd).addScaledVector(d,g).normalize(),v=m*(s.rise??J(a,c.riseMin,c.riseMax)),y=m*J(a,c.droopMin,c.droopMax)*(p?.6:1),b=r*J(a,-.3,.36)*(p?.4:1),x=i2(t,n),S=Math.max(c.minR0,Math.min(x*J(a,c.rMixMin,c.rMixMax),x*.72)*(p?.92:1)),C=Math.max(c.minR1,c.minR0*.55,S*J(a,c.rTipMin,c.rTipMax)),w=new nu([l.clone().addScaledVector(u,-(S*1.25+.05)),l.clone().addScaledVector(u,m*.17+S*.6).addScaledVector(_,m*.09).addScaledVector(xv,v*.15+m*.015).addScaledVector(d,b*m*.02),l.clone().addScaledVector(_,m*.4).addScaledVector(u,m*.1).addScaledVector(xv,v*.5+m*.02).addScaledVector(d,b*m*.055),l.clone().addScaledVector(_,m*.72).addScaledVector(xv,v*.9).addScaledVector(d,b*m*.085),l.clone().addScaledVector(_,m).addScaledVector(xv,v*.86-y).addScaledVector(d,b*m*.07)],!1,`centripetal`),T={rng:a,phase:a()*Math.PI*2,segs:o?c.segsLow:c.segs,radial:o?c.radialLow:c.radial,ridgeCount:c.ridgeCount,ridgeDepth:c.ridgeDepth,ridgeTwist:1.2,gnarl:i>=4?.035:.05,bulge:i<=2?.1:0,kind:i>=4?`twig`:`limb`,taper:.86,shade:1,moss:i<=3?1:.3,lichen:i<=3?1:.4,seed:a()*80%80};if(i===2&&!o){let e=1+Math.floor(a()*2),t=[];for(let n=0;n<e;n++)t.push({t:J(a,.3,.72),a:J(a,0,Math.PI*2),size:J(a,.18,.3),w:J(a,.04,.07)});T.knots=t}return a2(e,w,i,S,C,T)}function s2(e,t,n,r,i){if(n>5)return;let a=r2[n],o=i&&n>=4?a.tgLow:a.tg;for(let a=0;a<o.length;a++)s2(e,o2(e,t,G(o[a]+J(r,-.035,.035),.24,.93),(a+n+(e.seedFlip||0))%2==0?1:-1,n,r,i),n+1,r,i);let s=i?a.termChanceLow:a.termChance;r()<s&&s2(e,o2(e,t,.965,r()<.5?1:-1,n,r,i,{terminal:!0}),n+1,r,i)}var c2=class{constructor(e,t,n){this.scene=e,this.quality=t,this.rng=n||S1(202601),this.low=!!t.low,this.group=new pi,e.add(this.group),this.perches=[],this.limbs=[],this.clusters=[],this.branches=[],this.fold=0,this.lobeFactor=this.low?1.02:.98,this._q1=new hn,this._q2=new hn,this._axis=new B,this._v=new B,this.sage=Y(`#8f9f86`),this.uniforms={time:{value:0},gust:{value:0},energy:{value:0},strength:{value:0},fold:{value:0},dir:{value:new B(1,0,0)}},this._barkTex=cv(17),this.barkMat=bv(new gu({vertexColors:!0,map:this._barkTex,gradientMap:l0,color:0xffffff}),{key:`tree-bark`,rimStrength:.46,rimPower:3.1,shadowTint:[.78,.92,1.2],highlightTint:[1.1,1.02,.9],lift:.5}),this.coreMat=function(e,t){let{wind:n,rim:r={},key:i=`core`}=t;bv(e,{key:i,...r},e=>{e.uniforms.uWindTime=n.time,e.uniforms.uWindGust=n.gust,e.uniforms.uWindEnergy=n.energy,e.uniforms.uFold=n.fold,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec3 aCenter;
        attribute float aPhase;
        uniform float uWindTime;
        uniform float uWindGust;
        uniform float uWindEnergy;
        uniform float uFold;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 rel = transformed - aCenter;
          float fk = smoothstep(0.0, 1.0, uFold);
          rel.xz *= mix(1.0, 0.36, fk);
          rel.y *= mix(1.0, 0.74, fk);
          float sw = sin(uWindTime * 1.9 + aPhase) * (0.016 + 0.03 * uWindEnergy)
            + sin(uWindTime * 3.3 + aPhase * 1.6 + aCenter.x * 0.35) * (0.008 + 0.028 * uWindGust);
          float cs = cos(sw);
          float sn = sin(sw);
          rel.xz = mat2(cs, -sn, sn, cs) * rel.xz;
          float windBend = 0.3 + uWindEnergy * 0.9 + uWindGust * 1.15;
          rel.x += sin(uWindTime * 1.25 + aPhase * 0.7 + aCenter.z * 0.2) * 0.026 * windBend;
          rel.z += cos(uWindTime * 1.08 + aPhase * 0.9 + aCenter.x * 0.2) * 0.022 * windBend;
          transformed = aCenter + rel;
        }`)});let a=e.customProgramCacheKey();return e.customProgramCacheKey=()=>a+`|tree-core-fold`,e}(new gu({vertexColors:!0,gradientMap:u0,color:0xffffff}),{key:`tree-core`,wind:this.uniforms,rim:{rimStrength:.16,rimPower:3.4,shadowTint:[.76,.94,1.2],highlightTint:[1.06,1.03,.92],lift:.4}}),this.lobeMat=this.coreMat,this._leafAtlas=hv(5,512),this._bloomAtlas=_v(13,256),this.fuzzMat=new gu({color:0xffffff,vertexColors:!0,alphaTest:.5,side:2,gradientMap:u0,alphaMap:this._leafAtlas.alpha}),yv(this.fuzzMat,{colorTex:this._leafAtlas.map,alphaTex:this._leafAtlas.alpha,atlasCols:2,wind:this.uniforms,key:`tree-leaf`,alphaPow:2.1,rimStrength:.24,rimPower:3.1,upMix:.48}),this.bloomMat=new gu({color:0xffffff,vertexColors:!0,alphaTest:.42,side:2,gradientMap:u0,alphaMap:this._bloomAtlas.alpha}),yv(this.bloomMat,{colorTex:this._bloomAtlas.map,alphaTex:this._bloomAtlas.alpha,atlasCols:2,wind:this.uniforms,key:`tree-bloom`,alphaPow:1.7,rimStrength:.3,rimPower:2.6,upMix:.72,foldTint:[.78,.86,.95]}),this._fuzzDepthMat=new vu({depthPacking:I,alphaMap:this._leafAtlas.alpha,alphaTest:.5}),this.podMat=this.barkMat,this.vineMat=new gu({vertexColors:!0,gradientMap:u0,color:0xffffff,side:2}),this._patchVineMaterial(this.vineMat),this._cardGeo=function(){let e=new yo;return e.setAttribute(`position`,new no(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setAttribute(`color`,new no(new Float32Array([1,1,1,1,1,1,1,1,1,1,1,1]),3)),e.setAttribute(`uv`,new no(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setAttribute(`normal`,new no(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),e.setIndex([0,1,2,0,2,3]),e}(),this._rosetteRng=S1(6833),this._buildTrunk(),this._buildTrunkEpiphytes(),this._buildLimbs(),this._buildCrown(),this._groups=[...this.limbs,this.crown]}_patchVineMaterial(e){e.onBeforeCompile=e=>{e.uniforms.uWindTime=this.uniforms.time,e.uniforms.uWindGust=this.uniforms.gust,e.uniforms.uWindEnergy=this.uniforms.energy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute float aSway;
          attribute float aPhase;
          uniform float uWindTime;
          uniform float uWindGust;
          uniform float uWindEnergy;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          float vsw = aSway * aSway;
          float vs1 = sin(uWindTime * 1.85 + aPhase);
          float vs2 = sin(uWindTime * 3.1 + aPhase * 1.7);
          float vamp = 0.35 + uWindEnergy * 0.9 + uWindGust * 1.2;
          transformed.x += vsw * (0.09 * vs1 + 0.045 * vs2) * vamp;
          transformed.z += vsw * (0.07 * cos(uWindTime * 1.5 + aPhase * 1.3) + 0.035 * vs2) * vamp;`)},e.customProgramCacheKey=()=>`raintree-epiphytes-v4`}_buildTrunk(){let e=ly();{S1(1907);let t=this.low,n=t?20:32,r=t?hy:py,i=e.pos.length/3,a=new H,o=new H,s={};for(let t=0;t<r.length;t++){let i=r[t];for(let t=0;t<n;t++){let r=t/n*Math.PI*2;by(i,r,s),e.pos.push(s.x,i,s.z),e.uv.push(t/n*4+.21,i*.2+t/n*.05);let c=Math.cos(r),l=Math.sin(r),u=sy(c*1.35+4.1,i*.62+l*.8,5),d=sy(c*2.6+1.7,i*1.35+l*2.2,9),f=sy(c*5.2+8.3,i*2.4+l*3.1,13),{flute:p,lobe:m,rootK:h}=s;cy(a,Cv.shadow,Cv.base,.3+.32*u+i*.028),cy(a,a,Cv.mid,G((.3+.36*d)*.72,0,.62));let g=q(.06,.86,p),_=q(.02,.82,-p);cy(a,a,Cv.light,G(m*.44*(.45+.55*h)+g*.3,0,.82)),cy(a,a,Cv.sun,G(g*g*.3+m*g*.24,0,.62)),cy(a,a,Cv.dark,_*.82),cy(a,a,Cv.indigo,_*_*.9+_*.24),p>-.34&&p<.1&&cy(a,a,Cv.teal,(.1-Math.abs(p+.12))*1.6*f);let v=(1-q(-.3,1.2,i))*.52;cy(a,a,Cv.deep,v*(.45+.55*_));let y=.52+.48*Math.cos(r-2.15),b=q(-.2,.3,i)*(1-q(1.55,3.5,i)),x=q(.37,.6,d+(m-.22)*.28+g*.1)*(.3+.7*y)*b;x>.01&&(cy(o,Cv.moss,Cv.mossLight,G(g*.72+f*.52-.14,0,1)),cy(a,a,o,G(x*.9,0,.92)));let S=.5+.5*Math.cos(r-.95),C=q(.65,.75,f+.06*g)*(.3+.7*S)*q(.9,1.9,i)*(1-q(3.9,4.8,i));C>.01&&cy(a,a,Cv.lichen,G(C*.7,0,.72)),e.col.push(a.r,a.g,a.b)}}for(let t=0;t<r.length-1;t++)for(let r=0;r<n;r++){let a=(r+1)%n,o=i+t*n+r,s=i+t*n+a,c=i+(t+1)*n+r,l=i+(t+1)*n+a;e.idx.push(o,c,s,s,c,l)}let c=r.length-1,l=r[c];vy(l,s);let u=e.pos.length/3;e.pos.push(s.cx,l+.24,s.cz),e.uv.push(.5,l*.2+.1),e.col.push(Cv.dark.r*.85,Cv.dark.g*.85,Cv.dark.b*.85);let d=i+c*n;for(let t=0;t<n;t++){let r=(t+1)%n;e.idx.push(d+t,u,d+r)}}let t=new hc(fy(e),this.barkMat);t.castShadow=!0,t.receiveShadow=!1,this.group.add(t),this.trunkMesh=t}_buildTrunkEpiphytes(){let e=S1(5119),t=xy(),n={},r=new H,i=this.low?1:2;for(let a=0;a<i;a++){let i=.9+a*2.6+J(e,-.3,.3),o=J(e,3,3.7),s=(a%2==0?1:-1)*J(e,.5,.8),c=[],l=J(e,0,Math.PI*2);for(let e=0;e<=14;e++){let t=K(.15,o,e/14);by(t,i+s*t+Math.sin(t*1.5+a*2)*.1,n);let r=1+.07/Math.max(.45,n.r);c.push(new B(n.cx+(n.x-n.cx)*r,t,n.cz+(n.z-n.cz)*r))}Ty(t,c,J(e,.042,.058),.018,e,l,.04,ny);let u=this.low?6:10;for(let n=0;n<u;n++){let i=.14+n/(u-1)*.82,o=Math.min(13,Math.floor(i*14)),s=G(i*14-o,0,1),d=c[o].clone().lerp(c[o+1],s),f=n*2.399963+a*1.7+J(e,-.4,.4),p=new B(Math.cos(f),J(e,-.4,.3),Math.sin(f)).normalize(),m=J(e,.22,.36);cy(r,C1(e,ry),wv.sun,J(e,0,.25)),wy(t,d,p,m,m*J(e,.2,.27),r.clone(),.74,1.1,.03+.04*i,l,e)}}let a=this.low?2:4;for(let r=0;r<a;r++){let i=2+r*1.65+J(e,-.35,.35),a=J(e,2.3,3.5);by(a,i,n);let o=1+.09/Math.max(.45,n.r);Ey(t,new B(n.cx+(n.x-n.cx)*o,a+.04,n.cz+(n.z-n.cz)*o),J(e,.78,1.06),this._rosetteRng,.05,J(e,0,Math.PI*2))}let o=new hc(Sy(t),this.vineMat);o.castShadow=!1,this.group.add(o)}_makeLimb(e,t,n=!1){let r=S1(4e3+t*7919),i=new B(Math.cos(e.az),0,Math.sin(e.az)),a=new B(-Math.sin(e.az),0,Math.cos(e.az)),o=new pi;return n?o.position.set(0,3.58,0):o.position.copy(i).multiplyScalar(.44).setY(e.attachY+J(r,-.08,.08)),this.group.add(o),{id:n?`crown`:e.id,index:t,spec:e,pivot:o,dir:i,perp:a,rng:r,seedFlip:r()<.5?1:-1,barkAcc:ly(),branches:[],clusters:[],perches:[],phase:J(r,0,Math.PI*2),delay:J(r,0,.42),flex:n?.56:e.hero?1.08:J(r,.86,1),isCrown:n,length:e.len}}_growLimbSkeleton(e){let{rng:t,spec:n}=e,r=this.low,i=function(e,t,n){let{dir:r,perp:i}=e,a=t.len*J(n,.97,1.04),o=t.bend,s=e.seedFlip||1,c=[.03,.11,.23,.37,.52,.67,.81,.92,1],l=[.02,.085,.19,.33,.49,.65,.8,.915,1],u=[.3,.74,1.24,1.78,2.26,2.6,2.72,2.62,2.78],d=[.1,.34,.58,.8,.95,1,.95,.86,.88],f=[0,0,0,.04,.14,.32,.6,.88,.74],p=[-.05,-.01,.09,.25,.47,.73,.96,1.14,1.24],m=[new B(-.64,-.66,0)];for(let e=0;e<c.length;e++){let h=c[e];c.length-1;let g=e>0&&e<c.length-1,_=Math.sin(h*Math.PI*1.18+.18)*(.34+.34*h)+Math.sin(h*Math.PI*2.35+.7)*.13,v=o*p[e]+s*_+(g?s*J(n,-.07,.07):0),y=g?Math.sin(h*Math.PI*2.2+.9)*.11:0,b=u[e]+t.lift*d[e]-t.droop*f[e]+y,x=a*l[e];m.push(new B(r.x*x+i.x*v,b,r.z*x+i.z*v))}return new nu(m,!1,`centripetal`)}(e,n,t),a=[],o=r?2:3;for(let e=0;e<o;e++)a.push({t:J(t,.2,.8),a:J(t,0,Math.PI*2),size:J(t,.2,.34),w:J(t,.026,.05)});let s=a2(e,i,0,n.r0,.12,{rng:t,phase:t()*Math.PI*2,segs:r?9:16,radial:r?7:12,ridgeCount:4,ridgeDepth:.052,ridgeTwist:1.3,gnarl:.05,bulge:.08,kind:`limb`,taper:.8,shade:1,uvRepeat:3,seed:3+e.index*1.7,knots:a});e.primary=s;let c=n.forkTs;for(let n=0;n<c.length;n++)s2(e,o2(e,s,G(c[n]+J(t,-.025,.025),.24,.94),(n+(e.seedFlip>0?0:1))%2==0?1:-1,2,t,r),3,t,r);if(n.deadSpur){let n=s.curve.getPointAt(.52),i=s.curve.getTangentAt(.52).normalize(),a=new B().crossVectors(i,xv).normalize().multiplyScalar(-1);a2(e,new nu([n.clone().addScaledVector(i,-.26),n.clone().addScaledVector(a,.24).addScaledVector(xv,.52).addScaledVector(i,.1),n.clone().addScaledVector(a,.56).addScaledVector(xv,1).addScaledVector(i,.02),n.clone().addScaledVector(a,.92).addScaledVector(xv,1.28).addScaledVector(i,-.16),n.clone().addScaledVector(a,1.12).addScaledVector(xv,1.36).addScaledVector(i,-.4)],!1,`centripetal`),1,.25,.085,{rng:t,phase:t()*Math.PI*2,segs:r?4:7,radial:r?4:6,ridgeCount:2,ridgeDepth:.06,ridgeTwist:1.4,gnarl:.08,kind:`dead`,taper:.92,shade:1,seed:41,knots:[{t:.36,a:1.1,size:.32,w:.07}]})}let l=s.curve.getPointAt(1);for(let n of[{startT:.91,along:1.95,side:.3,drop:.62},{startT:.84,along:1.3,side:-.62,drop:.92}]){let r=s.curve.getPointAt(n.startT),i=l.clone().addScaledVector(e.dir,n.along*J(t,.92,1.08)).addScaledVector(e.perp,n.side).addScaledVector(xv,-n.drop*J(t,.94,1.06));a2(e,new nu([r,r.clone().lerp(i,.54).addScaledVector(xv,.14),i],!1,`centripetal`),1,.072,.028,{rng:t,phase:t()*Math.PI*2,segs:3,radial:3,ridgeCount:0,ridgeDepth:0,gnarl:.035,kind:`spur`,shade:1.02,moss:.15,lichen:.3});let a=new fi;a.position.copy(i).addScaledVector(xv,.055),e.pivot.add(a),e.perches.push(a),this.perches.push(a)}}_growCrownSkeleton(e){let{rng:t}=e,n=this.low;for(let r=0;r<n2.length;r++){let i=n2[r],a=new B(Math.cos(i.az),0,Math.sin(i.az)),o=new B(-Math.sin(i.az),0,Math.cos(i.az)),s=i.len*J(t,.96,1.05)*.64,c=i.rise*J(t,.96,1.05),l=new nu([a.clone().multiplyScalar(-.1).setY(-1.3),a.clone().multiplyScalar(s*.06).addScaledVector(xv,c*.1).addScaledVector(o,i.bend*.04).setY(c*.1-.15),a.clone().multiplyScalar(s*.24).addScaledVector(xv,c*.36).addScaledVector(o,i.bend*.32),a.clone().multiplyScalar(s*.5).addScaledVector(xv,c*.66).addScaledVector(o,i.bend*.68),a.clone().multiplyScalar(s*.76).addScaledVector(xv,c*.9).addScaledVector(o,i.bend*.94),a.clone().multiplyScalar(s).addScaledVector(xv,c-i.droop).addScaledVector(o,i.bend)],!1,`centripetal`),u=[],d=n?1:2;for(let e=0;e<d;e++)u.push({t:J(t,.25,.72),a:J(t,0,Math.PI*2),size:J(t,.18,.3),w:J(t,.03,.055)});let f=a2(e,l,0,i.r0,.11,{rng:t,phase:t()*Math.PI*2,segs:n?6:12,radial:n?6:10,ridgeCount:3,ridgeDepth:.05,ridgeTwist:1.25,gnarl:.048,bulge:.08,kind:`limb`,taper:.82,shade:1,uvRepeat:2,seed:23+r*2.3,knots:u}),p=i.forkTs;for(let i=0;i<p.length;i++)s2(e,o2(e,f,G(p[i]+J(t,-.025,.025),.26,.93),(i+r)%2==0?1:-1,2,t,n,{rise:J(t,.1,.25)}),3,t,n)}}_selectClusters(e,t,n){let r=e.rng,i=this.low,a=[];for(let t of e.branches){if(t.level<2)continue;let n=t.tip,i=n.x+e.pivot.position.x,o=n.z+e.pivot.position.z,s=Math.hypot(i,o);if(!e.isCrown&&s<3.6||e.isCrown&&s<1.3)continue;let c=s+(t.level===2?.45:0)+r()*1+Math.max(0,n.y)*.12;a.push({b:t,p:n,score:c,rXZ:s})}a.sort((e,t)=>t.score-e.score);let o=[],s=(n,a)=>{if(o.length>=t)return!1;let s=n.p,c=new B(n.b.endDir.x,0,n.b.endDir.z);if(c.lengthSq()<.04){let t=new B(s.x+e.pivot.position.x,0,s.z+e.pivot.position.z);t.lengthSq()<.01&&t.copy(e.dir),c.copy(t)}c.normalize();let l=new B(-c.z,0,c.x),u=s.clone().addScaledVector(c,J(r,.14,.46)).addScaledVector(xv,J(r,.26,.56)).addScaledVector(l,J(r,-.3,.3));for(let e of o)if(e.center.distanceToSquared(u)<a*a)return!1;let d=K(1.72,2.34,G((Math.hypot(u.x+e.pivot.position.x,u.z+e.pivot.position.z)-4)/9,0,1))*J(r,.9,1.1);i&&(d*=1.16),e.isCrown&&(d*=.95),d*=this.lobeFactor;let f=Math.atan2(c.x,c.z);return o.push({center:u,radius:d,rx:d*J(r,1,1.13),ry:d*J(r,.62,.76),rz:d*J(r,1.02,1.18),yaw:f,endDir:c.clone(),phase:r()*Math.PI*2,anchor:s.clone(),anchorBranch:n.b,level:n.b.level}),!0};for(let e of a){if(o.length>=t)break;s(e,n)}if(o.length<t)for(let e of a){if(o.length>=t)break;s(e,n*.78)}if(e.isCrown){let t=e.branches.find(e=>e.level===0)||e.branches[0],n=t?t.curve.getPointAt(.6):new B(0,4,0),r=i?2.7:2.55;o.push({center:new B(.12,3.95,.06),radius:r,rx:r*1.08,ry:r*.74,rz:r*1.14,yaw:.4,endDir:new B(.2,.2,.9).normalize(),phase:1.3,anchor:n,anchorBranch:t,level:1})}e.clusters=o;for(let e of o)this.clusters.push(e)}_addFeederTwigs(e){let t=e.rng;for(let n of e.clusters){let r=Math.cos(n.yaw),i=Math.sin(n.yaw),a=-J(t,.3,.6)*n.rx,o=J(t,.3,.74)*n.rz,s=J(t,.16,.46)*n.ry,c=n.center.clone().add(new B(a*r+o*i,s,-a*i+o*r)),l=n.anchor.clone();if(l.distanceTo(c)<.3)continue;let u=l.clone().lerp(c,.5).addScaledVector(xv,J(t,.08,.2)),d=new nu([l.clone().addScaledVector(n.endDir,-.08),u,c],!1,`centripetal`),f=G(i2(n.anchorBranch,1)*.95,.02,.04);dy(e.barkAcc,d,{r0:f,r1:.008,segs:this.low?1:2,radial:3,kind:`twig`,phase:t()*Math.PI*2,gnarl:.03,rng:t,moss:.2,lichen:.25,shade:1})}}_buildBranchMesh(e){let t=new hc(fy(e.barkAcc),this.barkMat);t.castShadow=!1,t.receiveShadow=!1,e.pivot.add(t),e.barkMesh=t}_buildFoliage(e){let t=e.rng,n=this.low,r=n?7:9,i=n?2:3,a=n?1:2,o=n?1:2,s=n?r:Math.ceil(r*.66),c=r-s,l=[],u=[],d=[],f=[],p=[],m=[],h=new hn,g=new hn,_=new B,v=new B,y=new B,b=new H,x=new B(0,0,1),S=Math.PI*(3-Math.sqrt(5));for(let C of e.clusters){let e=Math.cos(C.yaw),w=Math.sin(C.yaw),T=(t,n,r,i)=>i.set(C.center.x+t*e+r*w,C.center.y+n,C.center.z-t*w+r*e),E=(t,n,r,i)=>i.set(t*e+r*w,n,-t*w+r*e),D=(e,n,r,i,a,o,s,c,S,w,T,E,D)=>{_.set(e,n,r),v.set(i,a,o).normalize(),v.x+=J(t,-.26,.26),v.y+=J(t,-.18,.24),v.z+=J(t,-.26,.26),v.normalize(),h.setFromUnitVectors(x,v),g.setFromAxisAngle(x,J(t,0,Math.PI*2)),h.multiply(g),y.set(s,c,1),l.push(new ur().compose(_.clone(),h.clone(),y.clone()));let O=J(t,.9,1.1);b.setRGB(S*O,w*O,T*O),u.push(b.clone()),d.push(C.center.x,C.center.y,C.center.z),f.push(C.phase+J(t,-.2,.2)+E);let k=t();p.push(k<.34?-1:k<.58?-3:1),m.push(D)},O=C.phase*1.7+.9,k=n?[{dx:0,dy:.04*C.ry,dz:0,sx:.86,sy:.86,sz:.86,n:r}]:[{dx:0,dy:.05*C.ry,dz:0,sx:.82,sy:.84,sz:.82,n:s},{dx:Math.cos(O)*.44*C.rx,dy:-.14*C.ry,dz:Math.sin(O)*.44*C.rz,sx:.6,sy:.58,sz:.6,n:c}];for(let e=0;e<k.length;e++){let n=k[e],r=C.rx*n.sx,i=C.ry*n.sy,a=C.rz*n.sz;for(let o=0;o<n.n;o++){let s=e===0?.95-(o+.5)/n.n*1.46:.82-(o+.5)/n.n*1.28,c=Math.sqrt(Math.max(.03,1-s*s)),l=o*S+C.phase+e*2.1+J(t,-.2,.2),u=Math.cos(l)*c,d=G(s+J(t,-.07,.07),-1,1),f=Math.sin(l)*c,p=J(t,.86,1.04),m=n.dx+u*r*p+J(t,-.04,.04)*C.rx,h=n.dy+d*i*p+J(t,-.035,.035)*C.ry;T(m,h,n.dz+f*a*p+J(t,-.04,.04)*C.rz,_),E(u/r,d/i+.2,f/a,v);let g=J(t,.9,1.2),y=r*2.2*g,b=i*2.34*g,x=G(h/C.ry+.25,0,1),w=t(),O,k,A;h>.08*C.ry?w<.16?(O=1.06,k=1,A=.72):w<.34?(O=.92,k=1.04,A=.8):(O=.92+x*.07,k=.98,A=.82+(1-x)*.06):h>-.42*C.ry?(O=.74,k=.88,A=.9):(O=.52,k=.74,A=.86),D(_.x,_.y,_.z,v.x,v.y,v.z,y,b,O,k,A,e===0?0:.9,t()<.42?0:1)}}for(let e=0;e<i;e++){let n=-.22-(e+.5)/i*.62,r=Math.sqrt(Math.max(.03,1-n*n)),a=e*S+C.phase+1.7+J(t,-.25,.25),o=Math.cos(a)*r,s=Math.sin(a)*r,c=J(t,.62,.8);T(o*C.rx*c,n*C.ry*c,s*C.rz*c,_),E(o/C.rx,n/C.ry-.15,s/C.rz,v);let l=J(t,.9,1.12);D(_.x,_.y,_.z,v.x,v.y,v.z,C.rx*1.78*l,C.ry*1.98*l,.4,.6,.7,1.1,0)}for(let e=0;e<a;e++){let n=C.phase+e*2.7+J(t,-.4,.4),r=J(t,.3,.56),i=-J(t,.8,1)*C.ry;T(Math.cos(n)*r*C.rx,i,Math.sin(n)*r*C.rz,_),E(Math.cos(n)*.72,-.68,Math.sin(n)*.72,v);let a=J(t,.58,.78),o=t()<.5;D(_.x,_.y,_.z,v.x,v.y,v.z,C.rx*1.5*a,C.ry*1.8*a,o?.86:.6,o?.94:.78,o?.78:.86,.5,1)}for(let e=0;e<o;e++){let n=C.phase+1.3+e*2.3+J(t,-.4,.4),r=J(t,.25,.6),i=J(t,.8,.98)*C.ry;T(Math.cos(n)*r*C.rx,i,Math.sin(n)*r*C.rz,_),E(Math.cos(n)*.52,.86,Math.sin(n)*.52,v);let a=J(t,.56,.78),o=e===0&&t()<.5;D(_.x,_.y,_.z,v.x,v.y,v.z,C.rx*1.56*a,C.ry*1.76*a,o?1.08:1,o?1.02:1.04,o?.72:.8,-.4,0)}}let C=l.length,w=this._cardGeo.clone();w.setAttribute(`aCenter`,new vc(new Float32Array(d),3)),w.setAttribute(`aPhase`,new vc(new Float32Array(f),1)),w.setAttribute(`aFlip`,new vc(new Float32Array(p),1)),w.setAttribute(`aVar`,new vc(new Float32Array(m),1));let T=new Ec(w,this.fuzzMat,C);for(let e=0;e<C;e++)T.setMatrixAt(e,l[e]),T.setColorAt(e,u[e]);T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),T.frustumCulled=!1,T.castShadow=!!this.quality.fuzzShadows,T.castShadow&&(T.customDepthMaterial=this._fuzzDepthMat),T.receiveShadow=!1,e.pivot.add(T),e.fuzzCards=T,e.fuzzRosette=T,e.fuzzCardTris=C*2}_buildPadCores(e){if(this.low)return;let t=e.rng,n=[],r=[],i=[],a=[],o=[],s=(1+Math.sqrt(5))/2,c=[[-1,s,0],[1,s,0],[-1,-s,0],[1,-s,0],[0,-1,s],[0,1,s],[0,-1,-s],[0,1,-s],[s,0,-1],[s,0,1],[-s,0,-1],[-s,0,1]].map(e=>new B(e[0],e[1],e[2]).normalize()),l=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],u=new H;for(let s of e.clusters){let e=Math.cos(s.yaw),d=Math.sin(s.yaw),f=s.phase*1.7+.9,p=[{dx:0,dy:-.1*s.ry,dz:0,sx:.34,sy:.36,sz:.34},{dx:Math.cos(f)*.3*s.rx,dy:-.22*s.ry,dz:Math.sin(f)*.3*s.rz,sx:.2,sy:.2,sz:.2}];for(let f=0;f<p.length;f++){let m=p[f],h=s.center.x+m.dx*e+m.dz*d,g=s.center.y+m.dy,_=s.center.z-m.dx*d+m.dz*e,v=s.rx*m.sx,y=s.ry*m.sy,b=s.rz*m.sz,x=n.length/3,S=J(t,.88,1.08);for(let e=0;e<c.length;e++){let o=c[e],l=ay(Math.round(o.x*97),Math.round(o.y*89)+f*7,Math.round(o.z*83),41+Math.round(s.phase*13)),d=c[(e+5)%12],p=ay(Math.round(d.x*61),Math.round(d.y*53),Math.round(d.z*47),7+Math.round(s.phase*17)),m=(1+(l-.5)*.3+(p-.5)*.18)*S,x=o.y<0?o.y*.8:o.y*1.05,C=h+o.x*v*m,w=g+x*y*m,T=_+o.z*b*m;n.push(C,w,T),i.push(s.center.x,s.center.y,s.center.z),a.push(s.phase+f*.7);let E=G(.38+x*.42+(l-.5)*.3,0,1);cy(u,wv.deep,wv.shade,E*.85),cy(u,u,wv.dark,E*E*.26);let D=J(t,.62,.78);r.push(u.r*D,u.g*D,u.b*D)}for(let e of l)o.push(x+e[0],x+e[1],x+e[2])}}if(!n.length)return;let d=new yo;d.setAttribute(`position`,new U(n,3)),d.setAttribute(`color`,new U(r,3)),d.setAttribute(`aCenter`,new U(i,3)),d.setAttribute(`aPhase`,new U(a,1)),d.setIndex(o),d.computeVertexNormals();let f=new hc(d,this.coreMat);f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,e.pivot.add(f),e.coreMesh=f}_addPods(e){if(e.isCrown||!e.clusters.length||this.low&&!e.spec.hero)return;let t=e.rng,n=e.clusters.slice().sort((e,t)=>e.center.y-t.center.y)[0],r=J(t,0,Math.PI*2),i=J(t,.85,1.12);for(let a=0;a<2;a++){let o=r+a*.5+J(t,-.15,.15),s=Math.cos(n.yaw),c=Math.sin(n.yaw),l=J(t,.46,.64),u=Math.cos(o)*n.rx*l,d=Math.sin(o)*n.rz*l,f=new B(n.center.x+u*s+d*c,n.center.y-n.ry*J(t,.8,.92),n.center.z-u*c+d*s);e2(e.barkAcc,f,t,i*(a===0?1:.88),J(t,0,6.28))}}_decorateLimb(e){let t=S1(e.id===`crown`?9203:8100+e.id.length*131+Math.round(function(e){let t=0;for(let n=0;n<e.length;n++)t=(t*31+e.charCodeAt(n))%997;return t%1e3/1e3}(e.id)*100)),n=this.low,r=e.clusters;if(!r.length)return;let i=r.slice().sort((e,t)=>t.center.y+t.center.x*.2-(e.center.y+e.center.x*.2)).slice(0,n?2:3),a=[],o=[],s=[],c=[],l=[],u=[],d=new hn,f=new B,p=new B,m=new B(0,0,1);for(let e of i){let r=n?2:4,i=t()*Math.PI*2;for(let h=0;h<r;h++){let r=i+h*1.9+J(t,-.3,.3),g=J(t,.34,.94),_=Math.sqrt(Math.max(0,1-g*g)),v=Math.cos(r)*_,y=Math.sin(r)*_,b=Math.cos(e.yaw),x=Math.sin(e.yaw),S=J(t,1,1.14);f.set(e.center.x+(v*e.rx*S*b+y*e.rz*S*x),e.center.y+g*e.ry*S,e.center.z+(-v*e.rx*S*x+y*e.rz*S*b));let C=f.clone().sub(e.center).normalize();C.y+=.3,C.normalize(),d.setFromUnitVectors(m,C);let w=new hn().setFromAxisAngle(m,J(t,0,Math.PI*2));d.multiply(w);let T=n?J(t,.72,1):J(t,.66,1.04);p.set(T,T,T),a.push(new ur().compose(f.clone(),d.clone(),p.clone())),o.push(C1(t,Tv).clone().lerp(new H(1,1,1),.22)),s.push(e.center.x,e.center.y,e.center.z),c.push(e.phase+J(t,-.3,.3)+.2),l.push(t()<.5?-1:1),u.push(t()<.5?0:1)}}if(a.length){let t=this._cardGeo.clone();t.setAttribute(`aCenter`,new vc(new Float32Array(s),3)),t.setAttribute(`aPhase`,new vc(new Float32Array(c),1)),t.setAttribute(`aFlip`,new vc(new Float32Array(l),1)),t.setAttribute(`aVar`,new vc(new Float32Array(u),1));let n=new Ec(t,this.bloomMat,a.length);for(let e=0;e<a.length;e++)n.setMatrixAt(e,a[e]),n.setColorAt(e,o[e]);n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.castShadow=!1,n.frustumCulled=!1,e.pivot.add(n),e.bloomMesh=n}let h=xy(),g=e.isCrown||e.id===`heroLeft`||e.id===`heroRight`||e.id===`bayShort`||e.id===`backLeft`,_=e.branches.filter(e=>e.level===2||e.level===3);if(g){let r=n||e.isCrown?1:1+ +(t()<.55);for(let e=0;e<r&&_.length;e++){let e=_[Math.floor(t()*_.length)],n=J(t,.28,.55);Ey(h,e.curve.getPointAt(n).addScaledVector(xv,.16),J(t,.62,.92),this._rosetteRng,.08,J(t,0,Math.PI*2))}}if(!n&&(e.id===`heroLeft`||e.id===`heroRight`)&&r.length){let n=r[Math.floor(t()*r.length)],i=new B(n.center.x,0,n.center.z);i.lengthSq()<.01&&i.copy(e.dir),i.normalize(),function(e,t,n,r,i){let a=J(i,0,Math.PI*2),o=J(i,.14,.36)*r*.16,s=-n.z,c=n.x,l=J(i,0,6.28),u=[];for(let e=0;e<=6;e++){let i=e/6,a=Math.sin(i*Math.PI*1.1+l)*o*i;u.push(new B(t.x+s*a+n.x*.18*r*i*i,t.y-r*i+Math.sin(i*5+l)*.025,t.z+c*a+n.z*.18*r*i*i))}Ty(e,u,J(i,.032,.048),.01,i,a,1,ny);let d=5+Math.floor(i()*3);for(let t=0;t<d;t++){let n=.2+t/(d-1)*.72+J(i,-.03,.03),r=Math.min(5,Math.floor(n*6)),o=G(n*6-r,0,1),s=u[r].clone().lerp(u[r+1],o),c=t*2.399963+J(i,-.4,.4),l=new B(Math.cos(c),J(i,-.5,.2),Math.sin(c)).normalize(),f=J(i,.22,.34);wy(e,s,l,f,f*J(i,.2,.27),C1(i,ry),.7,1.04,n**1.15,a,i)}}(h,n.center.clone().addScaledVector(i,n.radius*.6).addScaledVector(xv,-n.ry*.72),i,J(t,1.2,1.85),t)}if(h.positions.length){let t=new hc(Sy(h),this.vineMat);t.castShadow=!1,e.pivot.add(t),e.epiMesh=t}}_finishLimb(e,t,n){this._selectClusters(e,t,n),this._addFeederTwigs(e),this._addPods(e),this._buildBranchMesh(e),this._buildFoliage(e),this._buildPadCores(e),this._decorateLimb(e);for(let t of e.branches)this.branches.push(t)}_buildLimbs(){let e=this.low,t=this.quality.limbClusters??(e?5:8);for(let n=0;n<t2.length;n++){let r=t2[n],i=this._makeLimb(r,n);this._growLimbSkeleton(i);let a=t+ +!!r.hero-+(r.len<7.6)-1;a=Math.max(2,a);let o=e?2.85:2.42;this._finishLimb(i,a,o),this.limbs.push(i)}}_buildCrown(){let e=this.low,t=this._makeLimb({az:0,len:6,lift:2.5,droop:0,bend:0,r0:.42,forkTs:[.4,.6,.8]},91,!0);this._growCrownSkeleton(t);let n=this.quality.crownClusters??(e?6:9),r=e?2.5:2.15;this._finishLimb(t,n-1,r),this.crown=t}update(e,t,n){let r=(n%24+24)%24,i=q(17.45,18.8,r),a=q(5.5,6.75,r),o=r<12?1-a:i;this.fold=o;let s=this.uniforms;s.time.value=t.time,s.gust.value=t.gust,s.energy.value=t.energy,s.strength.value=t.strength,s.fold.value=o,s.dir.value.copy(t.dir3),this.lobeMat.color.setRGB(1,1,1).lerp(this.sage,o*.6),this.fuzzMat.color.setRGB(1,1,1).lerp(this.sage,o*.68),this.bloomMat.color.setRGB(1,1,1).lerp(this.sage,o*.55);let c=this._axis.crossVectors(xv,t.dir3);c.lengthSq()<1e-5&&c.copy(Sv),c.normalize();let l=G(t.strength/.72,0,1.8);for(let e of this._groups){let n=t.time-e.delay,r=t.gustAt(n),i=t.swellAt(n),a=t.strength*(.3+.14*i+.72*r),o=e.flex*(.006*l*Math.sin(n*.62+e.phase)+.003*l*Math.sin(n*1.17+e.phase*1.7)+.068*r*l+.027*a),s=e.flex*(.007*l*Math.sin(n*.83+e.phase*2.1)+.013*r*l*Math.sin(n*1.9+e.phase*3));this._q1.setFromAxisAngle(c,o),this._q2.setFromAxisAngle(t.dir3,s),e.pivot.quaternion.copy(this._q1).multiply(this._q2)}return o}},l2=Math.PI*2,Z=e=>Y(e);function u2(e,t){return e.replace(`#include <fog_fragment>`,`#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor * ${t} );
#endif`)}function d2(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x55fdc781);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/0xffffffff}function f2(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=d2(r,i,n),u=d2(r+1,i,n),d=d2(r,i+1,n),f=d2(r+1,i+1,n);return K(K(l,u,s),K(d,f,s),c)}function p2(e,t,n=3,r=0,i=.5,a=2.03){let o=1,s=1,c=0,l=0;for(let u=0;u<n;u++){let n=(e*.84-t*.54)*s+u*17.3,d=(e*.54+t*.84)*s-u*9.1;c+=o*f2(n,d,r+u*131),l+=o,o*=i,s*=a}return c/l}var m2=(e,t)=>p2(e*.037+3.1,t*.037-1.7,3,17),h2=(e,t)=>p2(e*.12-5.2,t*.12+2.4,2,43),g2=(e,t)=>p2(e*.06+9.7,t*.06+4.3,2,71),_2=(e,t)=>p2(e*.085-4.2,t*.085+8.6,2,97),v2=(e,t)=>p2(e*.17+1.3,t*.17-6.1,2,211),y2=(e,t)=>p2(e*.075-2.6,t*.075+7.9,2,87);function b2(e,t){let n=1/0;for(let r=0;r<T1.length;r++){let i=T1[r],a=e-i.x,o=t-i.z,s=i.radius*2;if(a>s||a<-s||o>s||o<-s)continue;let c=Math.hypot(a,o);if(c>s)continue;let l=c/E1(i,Math.atan2(o,a));l<n&&(n=l)}return n}var x2=[[27.5,21.8],[19.5,18.8],[12,18.9],[4.5,17.6],[-3.5,14.2],[-8.4,8.8],[-7.2,3.6],[-3,.6]],S2=[];for(let e=0;e<x2.length-1;e++){let t=x2[e][0],n=x2[e][1],r=x2[e+1][0]-t,i=x2[e+1][1]-n;S2.push({ax:t,az:n,dx:r,dz:i,inv:1/(r*r+i*i)})}function C2(e,t){let n=1/0;for(let r=0;r<S2.length;r++){let i=S2[r],a=((e-i.ax)*i.dx+(t-i.az)*i.dz)*i.inv;a=a<0?0:a>1?1:a;let o=i.ax+i.dx*a-e,s=i.az+i.dz*a-t,c=o*o+s*s;c<n&&(n=c)}return Math.sqrt(n)}var w2={cool:Z(X.meadowCool),deep:Z(X.grassDeep),base:Z(X.grassBase),mid:Z(X.grassMid),sun:Z(`#dbe274`),clover:Z(X.clover),teal:Z(`#1c6a5c`),moss:Z(X.rockMoss),mossLight:Z(X.rockMossLight),soil:Z(X.soil),soilLight:Z(X.soilLight),path:Z(X.path),sand:Z(X.sand),sandWet:Z(X.sandWet),far:Z(`#4f9a72`)},T2=new H;function E2(e,t,n,r){let i=Math.hypot(e,t),a=m2(e,t),o=h2(e,t),s=g2(e,t),c=_2(e,t);r.copy(w2.cool).lerp(w2.base,q(.3,.56,a)),r.lerp(w2.mid,q(.52,.8,a)*.8),r.lerp(w2.clover,q(.52,.78,o)*.5);let l=q(.48,.8,s)*(1-.4*q(.55,.82,c));r.lerp(w2.sun,l*.72),r.lerp(w2.deep,q(.52,.82,c)*.44);let u=(f2(e*.43,t*.43,131)-.5)*.14+(f2(e*.16,t*.16,149)-.5)*.12+J(n,-.02,.02);r.multiplyScalar(1+u);let d=(1-q(4.2,15.5,i+(f2(e*.33+1.7,t*.33-2.2,191)-.5)*3.2))*.3;if(r.lerp(w2.teal,d*.6),r.multiplyScalar(1-d*.5),i<7){let n=(f2(e*.55+3.1,t*.55-1.4,177)-.5)*2.2,a=1-q(1.6,5.8,i+n),o=f2(e*.85,t*.85,173);T2.copy(w2.soil).lerp(w2.soilLight,G(o*1.15-.05+(1-q(1.5,3.8,i))*.25)),T2.lerp(w2.moss,q(.62,.85,f2(e*.6+5.1,t*.6-2.3,187))*.32),r.lerp(T2,a*.9);let s=q(4.3,5.5,i+n)*(1-q(5.5,7,i+n));r.lerp(w2.mossLight,s*.2)}let f=C2(e,t);if(f<1.9){let n=(f2(e*.72+1.9,t*.72-4.4,157)-.5)*.62,i=1-q(.22,.74,f+n);if(i>.001){let n=f2(e*.55-3.2,t*.55+6.6,159);T2.copy(w2.path).lerp(w2.sand,.25+n*.5).lerp(w2.soilLight,q(.35,.75,f2(e*1.4,t*1.4,161))*.24).lerp(w2.mid,q(.45,.7,f2(e*.9+4.4,t*.9-1.2,165))*.32);let a=q(.52,.78,f2(e*1.7,t*1.7,167))*.7;r.lerp(T2,i*.68*(1-a)),r.lerp(w2.mossLight,i*a*.34)}let a=q(.55,.85,f+n*.5)*(1-q(.85,1.5,f));r.lerp(w2.mossLight,a*.16)}let p=b2(e,t);if(p<2){let n=p+(f2(e*.72+2.3,t*.72-5.1,163)-.5)*.16;if(n<1.07)r.copy(w2.sandWet).lerp(w2.soil,.22+.3*f2(e*.9,t*.9,181)),r.multiplyScalar(.9+.16*f2(e*1.5,t*1.5,183));else{let i=1-q(1.07,1.32,n);r.lerp(w2.sand,i*.85);let a=q(1.1,1.24,n)*(1-q(1.3,1.95,n));r.lerp(w2.moss,a*.58),r.lerp(w2.mossLight,a*.4*q(.42,.7,f2(e*1.25,t*1.25,199)))}}return r.lerp(w2.far,q(44,132,i)*.6),r}function e4(e,t){let n=Math.hypot(e,t);return n>56||n<6.6||b2(e,t)<1.45||C2(e,t)<.8?0:G(q(.5,.76,Math.max(h2(e,t),g2(e,t)*.9,m2(e,t)*.7))*(1-q(34,56,n))+(f2(e*.21,t*.21,211)-.5)*.4)}var t4=`
  vec2 gp = vGPos;
  float g1 = fbm(gp * 0.065 + vec2(3.1, 7.7));
  float g2 = fbm(gp * 0.21 + vec2(-1.3, 4.2) + g1 * 2.2);
  float g3 = vnoise(gp * 1.35 + vec2(g2 * 3.0, 1.7));
  float g4 = vnoise(gp * 3.4 + vec2(7.1, -2.4));
  float sunSweep = smoothstep(0.46, 0.74, g1 * 0.65 + g2 * 0.35);
  float coolSweep = smoothstep(0.5, 0.78, 1.0 - (g1 * 0.55 + g2 * 0.45));
  diffuseColor.rgb *= 0.85 + 0.2 * g3 + 0.1 * g4;
  diffuseColor.rgb *= 0.92 + 0.16 * g2;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.26, 1.16, 0.7) + vec3(0.014, 0.02, 0.0), sunSweep * 0.46);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.7, 0.96, 1.02), coolSweep * 0.42);
  float streak = vnoise(vec2(dot(gp, vec2(0.72, 0.69)) * 0.5, dot(gp, vec2(-0.69, 0.72)) * 5.5 + g2 * 4.0));
  diffuseColor.rgb *= 0.9 + 0.2 * streak;
  // mossy / turf mottling so bare ground patches stay painterly up close
  float dab = smoothstep(0.58, 0.82, vnoise(gp * 0.95 + vec2(g2 * 5.0, 3.3)));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 0.95, 0.86), dab * 0.5);
  // tiny flower flecks near the camera, fading with distance to avoid shimmer
  vec2 sc = gp * 1.75;
  vec2 si = floor(sc);
  vec2 sf = fract(sc) - 0.5;
  float sr = hash21(si + 9.7);
  vec2 so = (vec2(hash21(si + 2.3), hash21(si + 6.1)) - 0.5) * 0.5;
  float sdist = length(sf - so);
  float dotM = smoothstep(0.13, 0.045, sdist) * step(0.84, sr);
  float dotFade = 1.0 - smoothstep(0.035, 0.085, fwidth(sc.x));
  vec3 dotCol = mix(vec3(0.9, 0.9, 0.72), vec3(0.95, 0.7, 0.12), step(0.92, sr));
  diffuseColor.rgb = mix(diffuseColor.rgb, dotCol, dotM * dotFade * vSpeck * 0.85);
`;function n4(e=.86){let t=new _u({vertexColors:!0});return t.onBeforeCompile=t=>{t.uniforms.uFogScale={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aSpeckle;
varying vec2 vGPos;
varying float vSpeck;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 gWorld = modelMatrix * vec4(transformed, 1.0);
vGPos = gWorld.xz;
vSpeck = aSpeckle;`);let n=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uFogScale;
${h0}
varying vec2 vGPos;
varying float vSpeck;`).replace(`#include <color_fragment>`,`#include <color_fragment>
${t4}`);n=u2(n,`uFogScale`),t.fragmentShader=n},t.customProgramCacheKey=()=>`meadow-ground-v2-`+e.toFixed(2),t}function r4(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new ml(i);return a.colorSpace=r?pt:``,a.wrapS=a.wrapT=Cs,a.minFilter=c,a.magFilter=o,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function i4(e,t,n,r,i,a,o){e.beginPath(),e.ellipse(t,n,r,i,a,0,l2),e.fillStyle=o,e.fill()}function a4(e,t){return t[Math.floor(e()*t.length)%t.length]}var o4={back:[`#0f5653`,`#1b7c66`,`#32985a`,`#62b957`],deep:[`#0c4c4d`,`#17695c`,`#2a8857`,`#54aa58`],mid:[`#13625a`,`#258c5a`,`#48ad52`,`#8fd25c`],front:[`#176c5e`,`#31a055`,`#6cc450`,`#c4e464`],gold:[`#1b705c`,`#3fa152`,`#88c850`,`#e4dc6c`],mint:[`#1a7564`,`#42aa5c`,`#82ce56`,`#d3ec80`],clover:[`#14625a`,`#2a9058`,`#5cbc54`,`#a9dd68`]};function s4(e,t,n,r,i){let a=r*.03,o=n.bx,s=G(n.tx,a,r-a),c=G(n.ty,a,i-a),l=i-o*.371%1*.055*i,u,d;n.peak===void 0?(u=o+.16*(s-o),d=c+.55*(l-c)):(u=o+.42*(s-o),d=2*n.peak*i-.5*(l+c));let f=[],p=[];for(let e=0;e<=10;e++){let t=e/10,r=1-t,i=r*r*o+2*r*t*u+t*t*s,a=r*r*l+2*r*t*d+t*t*c,m=2*r*(u-o)+2*t*(s-u),h=2*r*(d-l)+2*t*(c-d),g=Math.hypot(m,h)||1,_=-h/g,v=m/g,y=Math.sin(Math.PI*Math.min(1,t**.72*1.04)),b=n.ribbon?.34:.4,x=n.w*(b+(1-b)*y)*(1-t**2.6*.95);e===10&&(x=Math.max(.35,n.w*.05)),f.push([i+_*x,a+v*x]),p.push([i-_*x,a-v*x])}e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let t=1;t<=10;t++)e.lineTo(f[t][0],f[t][1]);for(let t=10;t>=0;t--)e.lineTo(p[t][0],p[t][1]);if(e.closePath(),t===`alpha`){let t=e.createLinearGradient(o,l,s,c);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.11,`rgba(255,255,255,0.72)`),t.addColorStop(.26,`rgba(255,255,255,1)`),e.fillStyle=t,e.fill();return}let m=n.pal,h=e.createLinearGradient(o,l,s,c);if(h.addColorStop(0,m[0]),h.addColorStop(.34,m[1]),h.addColorStop(.68,m[2]),h.addColorStop(1,m[3]),e.fillStyle=h,e.fill(),n.shine){e.beginPath(),e.moveTo(f[1][0],f[1][1]);for(let t=2;t<=10;t++)e.lineTo(f[t][0],f[t][1]);e.strokeStyle=`rgba(255,250,200,0.3)`,e.lineWidth=Math.max(1,n.w*.24),e.lineCap=`round`,e.stroke()}if(n.ribbon){e.beginPath(),e.moveTo((f[1][0]+p[1][0])*.5,(f[1][1]+p[1][1])*.5);for(let t=2;t<=8;t++)e.lineTo((f[t][0]+p[t][0])*.5,(f[t][1]+p[t][1])*.5);e.strokeStyle=`rgba(8,52,50,0.22)`,e.lineWidth=Math.max(1,n.w*.16),e.stroke()}}function c4(e,t,n,r,i){for(let a of n)if(a.type===`blade`)s4(e,t,a,r,i);else if(a.type===`clover`){if(e.beginPath(),e.moveTo(a.sx,i),e.quadraticCurveTo(a.sx+(a.cx-a.sx)*.2,(i+a.cy)*.5,a.cx,a.cy),t===`alpha`){let t=e.createLinearGradient(a.sx,i,a.cx,a.cy);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.16,`rgba(255,255,255,0.85)`),t.addColorStop(.3,`rgba(255,255,255,1)`),e.strokeStyle=t}else e.strokeStyle=`#2f7f56`;e.lineWidth=r/256*3.2,e.lineCap=`round`,e.stroke();for(let n=0;n<3;n++){let r=a.rot+n/3*l2;e.save(),e.translate(a.cx,a.cy),e.rotate(r);let i=a.r;if(e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(i*.05,-i*.9,i*1.05,-i*.95,i*1.02,-i*.18),e.quadraticCurveTo(i*.98,0,i*.8,0),e.quadraticCurveTo(i*.98,0,i*1.02,i*.18),e.bezierCurveTo(i*1.05,i*.95,i*.05,i*.9,0,0),e.closePath(),t===`alpha`)e.fillStyle=`#ffffff`,e.fill();else{let t=e.createRadialGradient(i*.15,0,0,i*.45,0,i*1.08);t.addColorStop(0,a.set[0]),t.addColorStop(.55,a.set[1]),t.addColorStop(1,a.set[2]),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(i*.14,i*.3),e.lineTo(i*.44,0),e.lineTo(i*.14,-i*.3),e.strokeStyle=`rgba(232,247,178,0.55)`,e.lineWidth=Math.max(1.2,i*.11),e.stroke()}e.restore()}}else if(a.type===`pom`){if(e.beginPath(),e.moveTo(a.bx,i),e.quadraticCurveTo(a.bx,(i+a.fy)*.5,a.fx,a.fy),t===`alpha`){let t=e.createLinearGradient(a.bx,i,a.fx,a.fy);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.16,`rgba(255,255,255,0.85)`),t.addColorStop(.3,`rgba(255,255,255,1)`),e.strokeStyle=t}else e.strokeStyle=`#4a9660`;e.lineWidth=r/256*2.6,e.lineCap=`round`,e.stroke();let n=a.pale?[`#fff4ea`,`#f6dfe0`,`#ffe9d8`,`#ffffff`]:[`#ffd3df`,`#f7b6cb`,`#ffe7ef`,`#f19ab8`],o=a.r;for(let r=0;r<3;r++){let i=o*(.92-r*.28),s=15-r*4;for(let o=0;o<s;o++){let s=o*2.399+r*.7,c=a.fx+Math.cos(s)*i*.62,l=a.fy+Math.sin(s)*i*.56;t===`alpha`?i4(e,c,l,i*.42,i*.38,s,`#ffffff`):(i4(e,c,l,i*.44,i*.4,s,n[(o+r)%n.length]),i4(e,c-i*.1,l-i*.12,i*.2,i*.16,s,`rgba(255,255,255,0.4)`))}}}else if(a.type===`stalk`){let n=a.bx+.16*(a.tx-a.bx),o=a.ty+.56*(i-a.ty);if(e.beginPath(),e.moveTo(a.bx,i),e.quadraticCurveTo(n,o,a.tx,a.ty),t===`alpha`)e.strokeStyle=`#ffffff`;else{let t=e.createLinearGradient(a.bx,i,a.tx,a.ty);t.addColorStop(0,`#2a7a58`),t.addColorStop(.6,`#7fae5c`),t.addColorStop(1,`#d8c984`),e.strokeStyle=t}e.lineWidth=a.w,e.lineCap=`round`,e.stroke();for(let s=0;s<13;s++){let c=.64+s/12*.35,l=1-c,u=l*l*a.bx+2*l*c*n+c*c*a.tx,d=l*l*i+2*l*c*o+c*c*a.ty,f=2*l*(n-a.bx)+2*c*(a.tx-n),p=2*l*(o-i)+2*c*(a.ty-o),m=Math.atan2(p,f),h=s%2==0?1:-1,g=(9+6*c)*(r/512)*1.9,_=m+h*.62,v=u+Math.cos(_)*g*.5,y=d+Math.sin(_)*g*.5;t===`alpha`?(i4(e,v,y,g*.62,g*.25,_,`#ffffff`),e.beginPath(),e.moveTo(u,d),e.lineTo(u+Math.cos(_)*g*1.35,d+Math.sin(_)*g*1.35),e.strokeStyle=`#ffffff`,e.lineWidth=1.8):(i4(e,v,y,g*.6,g*.25,_,s%3==0?`#efe0a0`:s%3==1?a.col:`#e3cf7d`),i4(e,v-g*.12,y-g*.1,g*.26,g*.1,_,`rgba(255,252,232,0.5)`),e.beginPath(),e.moveTo(u,d),e.lineTo(u+Math.cos(_)*g*1.35,d+Math.sin(_)*g*1.35),e.strokeStyle=`rgba(240,228,178,0.8)`,e.lineWidth=1.7),e.stroke()}let s=Math.atan2(a.ty-o,a.tx-n);for(let n=-1;n<=1;n++){let i=s+n*.26,o=r/512*26*1.25;e.beginPath(),e.moveTo(a.tx,a.ty),e.quadraticCurveTo(a.tx+Math.cos(i)*o*.6,a.ty+Math.sin(i)*o*.6-6,a.tx+Math.cos(i)*o,a.ty+Math.sin(i)*o+8),e.strokeStyle=t===`alpha`?`#ffffff`:`#e9d88f`,e.lineWidth=r/512*5.5*1.5,e.lineCap=`round`,e.stroke()}}}function l4(e,t){let n=e===`tall`?512:256,r=n,i=n,a=function(e,t,n,r){let i=[],a=n/256,o=(e,r,i)=>e+(e<n*.5?-1:1)*n*J(t,r,i);if(e===`turf`){for(let e=0;e<17;e++){let e=n*J(t,.15,.85);i.push({type:`blade`,bx:e,tx:o(e,.06,.38),ty:r*J(t,.16,.52),w:J(t,4.6,7.6)*a,pal:a4(t,[o4.back,o4.back,o4.deep,o4.mid]),ribbon:!1})}for(let e=0;e<21;e++){let e=n*J(t,.17,.83);i.push({type:`blade`,bx:e,tx:o(e,.05,.36),ty:r*J(t,.11,.62),w:J(t,3.8,6.6)*a,pal:a4(t,[o4.front,o4.front,o4.mid,o4.mint,o4.gold]),ribbon:t()<.28,shine:t()<.45})}for(let e=0;e<11;e++){let e=n*J(t,.13,.87);i.push({type:`blade`,bx:e,tx:e+J(t,-.24,.24)*n,ty:r*J(t,.5,.8),w:J(t,3.2,5.2)*a,pal:a4(t,[o4.mid,o4.front,o4.gold]),ribbon:!1})}}else if(e===`tall`){for(let e=0;e<2;e++){let e=n*J(t,.36,.64),o=G(e+(t()<.5?-1:1)*n*J(t,.06,.2),n*.12,n*.88),s=r*J(t,.16,.26);i.push({type:`stalk`,bx:e,tx:o,ty:s,w:J(t,3.2,4.2)*a,col:a4(t,[`#cdb964`,`#bfae58`,`#d8c678`])})}for(let e=0;e<16;e++){let e=n*J(t,.14,.86);i.push({type:`blade`,bx:e,tx:o(e,.05,.3),ty:r*J(t,.14,.56),w:J(t,4.4,6.8)*a,pal:a4(t,[o4.back,o4.back,o4.deep,o4.mid]),ribbon:!1})}for(let e=0;e<20;e++){let e=n*J(t,.15,.85);i.push({type:`blade`,bx:e,tx:o(e,.05,.32),ty:r*J(t,.1,.5),w:J(t,3.6,6)*a,pal:a4(t,[o4.front,o4.front,o4.mid,o4.mint,o4.gold]),ribbon:t()<.24,shine:t()<.4})}for(let e=0;e<10;e++){let e=n*J(t,.16,.84);i.push({type:`blade`,bx:e,tx:e+J(t,-.22,.22)*n,ty:r*J(t,.55,.82),w:J(t,3.2,4.8)*a,pal:a4(t,[o4.mid,o4.front]),ribbon:!1})}}else if(e===`clover`){for(let e=0;e<10;e++){let e=n*J(t,.15,.85);i.push({type:`blade`,bx:e,tx:o(e,.06,.3),ty:r*J(t,.22,.6),w:J(t,3.6,5.6)*a,pal:a4(t,[o4.back,o4.mid,o4.deep]),ribbon:!1})}for(let e=0;e<14;e++){let e=n*J(t,.24,.76),o=n*J(t,.13,.87),s=r*J(t,.4,.82),c=J(t,14,21)*a,l=t()*l2,u=t()<.45?[`#17685a`,`#3a9a54`,`#9fda64`]:[`#1b6e5c`,`#44a855`,`#b6e070`];i.push({type:`clover`,sx:e,cx:o,cy:s,r:c,rot:l,set:u,order:s})}for(let e=0;e<4;e++){let e=n*J(t,.26,.74),o=G(e+J(t,-.16,.16)*n,n*.12,n*.88),s=r*J(t,.14,.34);i.push({type:`pom`,bx:e,fx:o,fy:s,r:J(t,13,18)*a,pale:t()<.3})}}else{for(let e=0;e<11;e++){let e=n*J(t,.43,.57),o=t()<.5?-1:1,s=J(t,.1,.26);i.push({type:`blade`,bx:e,tx:e+o*n*J(t,.24,.45),peak:s,ty:r*G(s+J(t,.14,.3),.2,.62),w:J(t,4.2,6.8)*a,pal:a4(t,[o4.back,o4.deep,o4.mid]),ribbon:!0})}for(let e=0;e<16;e++){let e=n*J(t,.41,.59),o=t()<.5?-1:1,s=J(t,.05,.2);i.push({type:`blade`,bx:e,tx:e+o*n*J(t,.2,.46),peak:s,ty:r*G(s+J(t,.12,.32),.14,.6),w:J(t,4,7.6)*a,pal:a4(t,[o4.front,o4.front,o4.mint,o4.gold,o4.mid]),ribbon:!0,shine:t()<.75})}for(let e=0;e<5;e++){let e=n*J(t,.44,.56);i.push({type:`blade`,bx:e,tx:e+J(t,-.09,.09)*n,peak:.035,ty:r*J(t,.08,.15),w:J(t,4.4,6.4)*a,pal:a4(t,[o4.front,o4.gold]),ribbon:!0,shine:!0})}for(let e=0;e<7;e++){let e=n*J(t,.36,.64);i.push({type:`blade`,bx:e,tx:e+J(t,-.2,.2)*n,ty:r*J(t,.52,.8),w:J(t,3.2,5)*a,pal:a4(t,[o4.mid,o4.front]),ribbon:!1})}}return i}(e,S1(t),r,i),o=e===`clover`?a.filter(e=>e.type===`clover`).sort((e,t)=>t.order-e.order):[],s=e===`clover`?a.filter(e=>e.type!==`clover`):a,c=(t,n)=>{t.fillStyle=n===`alpha`?`#000000`:`#2a7f5c`,t.fillRect(0,0,r,i),e===`clover`?(c4(t,n,s,r,i),c4(t,n,o,r,i)):c4(t,n,a,r,i),n===`alpha`&&function(e,t,n){e.globalCompositeOperation=`destination-in`;let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(0,0,0,1)`),r.addColorStop(.9,`rgba(0,0,0,1)`),r.addColorStop(.965,`rgba(0,0,0,0.55)`),r.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=e.createLinearGradient(0,0,t,0);i.addColorStop(0,`rgba(0,0,0,0)`),i.addColorStop(.035,`rgba(0,0,0,1)`),i.addColorStop(.965,`rgba(0,0,0,1)`),i.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=i,e.fillRect(0,0,t,n),e.globalCompositeOperation=`source-over`}(t,r,i)};return{map:r4(r,i,e=>c(e,`color`),!0),alpha:r4(r,i,e=>c(e,`alpha`),!1)}}var u4=[[`#13605a`,`#1f7c5c`,`#3aa45c`,`#7ccd66`],[`#16685a`,`#2a9058`,`#57b853`,`#a4df6a`],[`#1d705c`,`#3ba252`,`#7dcd52`,`#cdee7e`],[`#277b58`,`#4fb050`,`#93d758`,`#e8f19c`]];function d4(e,t,n){e.save(),e.translate(n.x,n.y),e.rotate(n.rot);let r=n.len,i=n.wid;if(e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(r*.16,-i*.78,r*.72,-i*.66,r,0),e.bezierCurveTo(r*.72,i*.66,r*.16,i*.78,0,0),e.closePath(),t===`alpha`)e.fillStyle=`#ffffff`,e.fill();else{let t=n.set,a=e.createLinearGradient(0,0,r,0);a.addColorStop(0,t[0]),a.addColorStop(.45,t[1]),a.addColorStop(.82,t[2]),a.addColorStop(1,t[3]),e.fillStyle=a,e.fill(),e.beginPath(),e.moveTo(r*.08,-i*.08),e.bezierCurveTo(r*.25,-i*.52,r*.68,-i*.44,r*.9,-i*.04),e.bezierCurveTo(r*.6,-i*.2,r*.3,-i*.22,r*.08,-i*.08),e.closePath(),e.fillStyle=`rgba(250,255,205,0.3)`,e.fill(),e.beginPath(),e.moveTo(r*.06,0),e.lineTo(r*.86,0),e.strokeStyle=`rgba(228,246,170,0.42)`,e.lineWidth=Math.max(1.2,i*.075),e.lineCap=`round`,e.stroke()}e.restore()}function f4(e,t,n,r,i,a){if(a===`berries`){let a=[[-.32,.1],[.1,-.26],[.36,.16],[-.06,.34],[0,.02]];for(let o=0;o<a.length;o++){let s=n+a[o][0]*i,c=r+a[o][1]*i;t===`alpha`?i4(e,s,c,i*.2,i*.2,0,`#ffffff`):(i4(e,s,c,i*.2,i*.2,0,o%2?`#ff8d7d`:`#ff6f78`),i4(e,s-i*.06,c-i*.07,i*.075,i*.065,0,`rgba(255,240,225,0.75)`))}}else for(let a of[[-.3,.06,.36],[.24,-.16,.42],[.05,.3,.32]]){let o=n+a[0]*i,s=r+a[1]*i,c=a[2]*i;for(let n=0;n<5;n++){let r=n/5*l2-Math.PI/2+a[0],i=o+Math.cos(r)*c*.56,l=s+Math.sin(r)*c*.56;t===`alpha`?i4(e,i,l,c*.5,c*.4,r,`#ffffff`):(i4(e,i,l,c*.52,c*.42,r,n%2?`#ffd9e2`:`#fff1cf`),i4(e,i-c*.08,l-c*.08,c*.22,c*.18,r,`rgba(255,255,255,0.6)`))}i4(e,o,s,c*.26,c*.26,0,t===`alpha`?`#ffffff`:`#ffc74a`),t!==`alpha`&&i4(e,o-c*.05,s-c*.05,c*.1,c*.1,0,`#fff0a8`)}}function p4(e,t,n,r,i,a,o,s,c,l,u){if(e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(i,a,o,s),t===`alpha`)e.strokeStyle=`#ffffff`;else if(u){let t=e.createLinearGradient(n,r,o,s);t.addColorStop(0,l),t.addColorStop(1,u),e.strokeStyle=t}else e.strokeStyle=l;e.lineWidth=c,e.lineCap=`round`,e.stroke()}function m4(e,t,n,r,i,a,o,s,c){if(e.save(),e.translate(n,r),e.rotate(o),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(i*.25,-a,i*.75,-a*.8,i,0),e.bezierCurveTo(i*.75,a*.8,i*.25,a,0,0),e.closePath(),t===`alpha`)e.fillStyle=`#ffffff`,e.fill();else{let t=e.createLinearGradient(0,0,i,0);t.addColorStop(0,s),t.addColorStop(1,c),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(i*.08,0),e.lineTo(i*.84,0),e.strokeStyle=`rgba(230,250,180,0.4)`,e.lineWidth=Math.max(1,a*.12),e.stroke()}e.restore()}function h4(e,t,n,r,i,a,o,s,c,l,u=11){for(let c=0;c<u;c++){let l=a+c/u*l2,d=n+Math.cos(l)*i*.55,f=r+Math.sin(l)*i*.55;if(e.save(),e.translate(d,f),e.rotate(l),e.beginPath(),e.moveTo(-i*.42,0),e.bezierCurveTo(-i*.2,-i*.34,i*.34,-i*.3,i*.48,0),e.bezierCurveTo(i*.34,i*.3,-i*.2,i*.34,-i*.42,0),e.closePath(),t===`alpha`)e.fillStyle=`#ffffff`,e.fill();else{let t=e.createLinearGradient(-i*.4,0,i*.48,0);t.addColorStop(0,s),t.addColorStop(.5,o),t.addColorStop(1,`#ffffff`),e.fillStyle=t,e.fill()}e.restore()}t!==`alpha`&&i4(e,n,r,i*.36,i*.36,0,c),i4(e,n,r,t===`alpha`?i*.3:i*.24,t===`alpha`?i*.3:i*.24,0,t===`alpha`?`#ffffff`:l)}function g4(e,t,n,r,i,a,o,s,c,l=0){for(let s=0;s<a;s++){let c=l+s/a*l2,u=n+Math.cos(c)*i*.54,d=r+Math.sin(c)*i*.54;t===`alpha`?i4(e,u,d,i*.5,i*.44,c,`#ffffff`):(i4(e,u,d,i*.5,i*.44,c,o[s%o.length]),i4(e,u-Math.cos(c)*i*.08,d-Math.sin(c)*i*.08,i*.24,i*.2,c,`rgba(255,255,255,0.35)`))}i4(e,n,r,i*.26,i*.26,0,t===`alpha`?`#ffffff`:s),t!==`alpha`&&i4(e,n-i*.06,r-i*.06,i*.11,i*.11,0,c)}function _4(e,t,n,r){let i=S1(9001+n*71),a=r*.035,o=r/256,s=e=>a+e,c=r-1,l=n=>{for(let a=0;a<9;a++){let s=r*J(i,.22,.78);v4(e,t,s,s+(s<r*.5?-1:1)*r*J(i,.06,.26),r*J(i,.42,.72),r,J(i,4.4,7.2)*o,n[a%n.length])}};if(n===0){l([[`#186c5e`,`#2f9458`,`#69bf58`,`#bfe474`],[`#1c705c`,`#3aa054`,`#7ccb54`,`#d3ec84`]]);let n=[];for(let e=0;e<4;e++){let e=r*J(i,.28,.72),t=G(e+J(i,-.22,.22)*r,a+56*o,r-a-56*o),l=s(r*J(i,.17,.42)),u=e+(t-e)*.25,d=(c+l)*.5+r*.04;n.push({bx:e,hx:t,hy:l,cx:u,cy:d,r:r*J(i,.105,.135),rot:i()*l2})}for(let n=0;n<12;n++){let n=r*J(i,.28,.72),a=i()<.5?-1:1;m4(e,t,n,r*J(i,.76,.94),r*J(i,.16,.26),11*o,(a<0?Math.PI:0)+a*J(i,.35,.95),`#237a58`,`#8fd65e`)}for(let r of n)p4(e,t,r.bx,c,r.cx,r.cy,r.hx,r.hy,5*o,`#2a8054`,`#6cbd58`);for(let r of n)h4(e,t,r.hx,r.hy,r.r,r.rot,`#fffdf2`,`#f5e9c6`,`#ffc63a`,`#ffe88a`,11)}else if(n===1){l([[`#186c5e`,`#319659`,`#6dc257`,`#c6e778`],[`#1a6f5c`,`#3a9f53`,`#7fcd55`,`#d8ee86`]]);let n=[];for(let e=0;e<5;e++){let e=r*J(i,.24,.76),t=G(e+J(i,-.22,.22)*r,a+46*o,r-a-46*o),l=s(r*J(i,.2,.52));n.push({bx:e,hx:t,hy:l,cx:e+(t-e)*.22,cy:(c+l)*.5+r*.03,r:r*J(i,.085,.115),rot:i()*l2})}for(let n=0;n<13;n++){let n=r*J(i,.24,.76),a=i()<.5?-1:1;m4(e,t,n,r*J(i,.74,.94),r*J(i,.15,.24),13*o,(a<0?Math.PI:0)+a*J(i,.3,.9),`#1f7656`,`#7ecf5a`)}for(let r of n)p4(e,t,r.bx,c,r.cx,r.cy,r.hx,r.hy,4.6*o,`#2b8354`,`#79c45a`);for(let r of n)g4(e,t,r.hx,r.hy,r.r,5,[`#ffe25c`,`#ffd447`,`#ffec7a`],`#c9871c`,`#ffe98c`,r.rot)}else if(n===2){for(let n=0;n<11;n++){let n=r*J(i,.24,.76),a=i()<.5?-1:1;m4(e,t,n,r*J(i,.72,.94),r*J(i,.26,.44),7.5*o,-Math.PI/2+a*J(i,.18,.62),`#3f8f70`,`#9cc79a`)}let n=[];for(let e=0;e<9;e++){let e=r*J(i,.22,.78),t=G(e+J(i,-.18,.18)*r,a+34*o,r-a-34*o),l=s(r*J(i,.07,.2)),u=e+(t-e)*.25,d=l+(c-l)*.55;n.push({bx:e,tx:t,topY:l,cx:u,cy:d,r:r*J(i,.062,.078),hue:Math.floor(i()*3)})}for(let r of n)p4(e,t,r.bx,c,r.cx,r.cy,r.tx,r.topY,3.8*o,`#3f8f6a`,`#86b488`);for(let i of n){let n=[[`#c9b6ff`,`#a990f6`,`#8a70e2`,`#e0d2ff`],[`#b8a2fb`,`#9a80ee`,`#7a61d6`,`#d6c6ff`],[`#d2c2ff`,`#b49cf8`,`#9278e8`,`#e8ddff`]][i.hue];for(let a=0;a<13;a++){let o=.42+a/12*.58,s=1-o,l=s*s*i.bx+2*s*o*i.cx+o*o*i.tx,u=s*s*c+2*s*o*i.cy+o*o*i.topY,d=i.r*(1.12-Math.abs(o-.7)*.55),f=a%2==0?1:-1,p=l+f*d*.42,m=u+r*.012;t===`alpha`?i4(e,p,m,d*.56,d*.44,f*.55,`#ffffff`):(i4(e,p,m,d*.56,d*.44,f*.55,n[(a+i.hue)%n.length]),i4(e,p-d*.1,m-d*.14,d*.24,d*.18,f*.55,`rgba(255,255,255,0.35)`))}}}else if(n===3){l([[`#17685a`,`#319457`,`#66bd58`,`#bfe474`],[`#1c705c`,`#3a9c54`,`#74c656`,`#cfe986`]]);let n=[];for(let e=0;e<12;e++){let e=r*J(i,.28,.72),t=r*J(i,.16,.84),a=s(r*J(i,.44,.82));n.push({sx:e,cx:t,cy:a,r:r*J(i,.05,.075),rot:i()*l2,set:a4(i,[[`#15665a`,`#379a54`,`#96d762`],[`#1a6d5c`,`#42a653`,`#aadf6c`]])})}n.sort((e,t)=>t.cy-e.cy);for(let r of n){p4(e,t,r.sx,c,r.sx+(r.cx-r.sx)*.2,(c+r.cy)*.5,r.cx,r.cy,3.2*o,`#2a7d56`,`#5fae5a`);for(let n=0;n<3;n++){let i=r.rot+n/3*l2;e.save(),e.translate(r.cx,r.cy),e.rotate(i);let a=r.r;if(e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(a*.05,-a*.92,a*1.06,-a*.96,a*1.02,-a*.18),e.quadraticCurveTo(a*.98,0,a*.8,0),e.quadraticCurveTo(a*.98,0,a*1.02,a*.18),e.bezierCurveTo(a*1.06,a*.96,a*.05,a*.92,0,0),e.closePath(),t===`alpha`)e.fillStyle=`#ffffff`,e.fill();else{let t=e.createRadialGradient(a*.14,0,0,a*.45,0,a*1.1);t.addColorStop(0,r.set[0]),t.addColorStop(.55,r.set[1]),t.addColorStop(1,r.set[2]),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(a*.14,a*.3),e.lineTo(a*.44,0),e.lineTo(a*.14,-a*.3),e.strokeStyle=`rgba(232,247,178,0.55)`,e.lineWidth=Math.max(1.2,a*.11),e.stroke()}e.restore()}}for(let n=0;n<4;n++){let n=r*J(i,.28,.72),l=G(n+J(i,-.18,.18)*r,a+46*o,r-a-46*o),u=s(r*J(i,.17,.4)),d=r*J(i,.068,.086);p4(e,t,n,c,n,(c+u)*.5,l,u,3.6*o,`#2f8156`,`#6db65c`);let f=[`#ffd0e0`,`#ffa6c3`,`#f788b4`,`#ffe6ee`];for(let n=0;n<3;n++){let r=d*(.95-n*.28),i=16-n*4;for(let a=0;a<i;a++){let i=a*2.399+n*.7,o=l+Math.cos(i)*r*.64,s=u+Math.sin(i)*r*.58;t===`alpha`?i4(e,o,s,r*.42,r*.38,i,`#ffffff`):(i4(e,o,s,r*.44,r*.4,i,f[(a+n)%f.length]),i4(e,o-r*.1,s-r*.12,r*.2,r*.16,i,`rgba(255,255,255,0.4)`))}}}}else if(n===4){for(let n=0;n<9;n++){let n=r*J(i,.26,.74),a=i()<.5?-1:1;m4(e,t,n,r*J(i,.74,.94),r*J(i,.26,.42),8.5*o,-Math.PI/2+a*J(i,.12,.52),`#257a5c`,`#7fc862`)}let n=[];for(let e=0;e<5;e++){let t=r*J(i,.26,.74),c=e%2==0?1:-1,l=G(t+c*r*J(i,.08,.26),a+70*o,r-a-70*o),u=s(r*J(i,.08,.2)),d=t+c*r*J(i,.01,.07),f=u+r*J(i,.12,.2);n.push({bx:t,hx:l,hy:u,cx:d,cy:f,dir:c,n:5})}for(let r of n)p4(e,t,r.bx,c,r.cx,r.cy,r.hx,r.hy,4*o,`#2a8056`,`#6cbb5e`);for(let a of n){let n=[`#a8dcff`,`#6fc2f8`,`#4aa6ee`,`#c9ebff`];for(let s=0;s<a.n;s++){let l=.56+s/(a.n-1)*.44,u=1-l,d=u*u*a.bx+2*u*l*a.cx+l*l*a.hx,f=u*u*c+2*u*l*a.cy+l*l*a.hy,p=(s%2==0?1:-1)*a.dir,m=d+p*r*.036,h=f+r*.05;p4(e,t,d,f,(d+m)*.5,f+r*.012,m,h-r*.02,2.4*o,`#3f8f5c`);let g=r*J(i,.04,.052);if(e.save(),e.translate(m,h),e.rotate(p*.35+J(i,-.2,.2)),e.beginPath(),e.moveTo(-g*.42,-g*.5),e.quadraticCurveTo(-g*.9,g*.2,-g*.62,g*.72),e.quadraticCurveTo(-g*.2,g*.55,0,g*.44),e.quadraticCurveTo(g*.2,g*.55,g*.62,g*.72),e.quadraticCurveTo(g*.9,g*.2,g*.42,-g*.5),e.quadraticCurveTo(0,-g*.78,-g*.42,-g*.5),e.closePath(),t===`alpha`)e.fillStyle=`#ffffff`,e.fill();else{let t=e.createLinearGradient(0,-g*.6,0,g*.8);t.addColorStop(0,n[1]),t.addColorStop(.55,n[0]),t.addColorStop(1,n[3]),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(0,-g*.5),e.lineTo(0,g*.42),e.strokeStyle=`rgba(40,110,205,0.5)`,e.lineWidth=Math.max(1.2,g*.1),e.stroke()}e.restore()}}}else{l([[`#1a6e5c`,`#339858`,`#6dc057`,`#c2e576`]]);for(let n=0;n<11;n++){let n=r*J(i,.26,.74),a=i()<.5?-1:1;m4(e,t,n,r*J(i,.72,.94),r*J(i,.16,.26),10.5*o,-Math.PI/2+a*J(i,.2,.75),`#227858`,`#86d060`)}let n=[];for(let e=0;e<5;e++){let e=r*J(i,.26,.74),t=G(e+J(i,-.24,.24)*r,a+56*o,r-a-56*o),l=s(r*J(i,.16,.46));n.push({bx:e,hx:t,hy:l,cx:e+(t-e)*.22,cy:(c+l)*.5+r*.03,r:r*J(i,.095,.12),rot:i()*l2})}for(let n=0;n<2;n++){let n=r*J(i,.3,.7),l=G(n+J(i,-.2,.2)*r,a+40*o,r-a-40*o),u=s(r*J(i,.24,.42));p4(e,t,n,c,n+(l-n)*.2,(c+u)*.5,l,u,4*o,`#2b8254`,`#74c15a`),t===`alpha`?i4(e,l,u,13*o,17*o,.25,`#ffffff`):(i4(e,l,u,13*o,17*o,.25,`#ff9cc4`),i4(e,l-3*o,u-5*o,6*o,8*o,.25,`rgba(255,235,240,0.7)`))}for(let r of n)p4(e,t,r.bx,c,r.cx,r.cy,r.hx,r.hy,4.6*o,`#2a8054`,`#6fbd58`);for(let r of n){let n=r.r,i=[`#ffa8cc`,`#ff7fb4`,`#f36aa3`,`#ffc4dc`];for(let a=0;a<5;a++){let o=r.rot+a/5*l2,s=r.hx+Math.cos(o)*n*.56,c=r.hy+Math.sin(o)*n*.56;if(e.save(),e.translate(s,c),e.rotate(o),e.beginPath(),e.moveTo(-n*.36,0),e.bezierCurveTo(-n*.12,-n*.42,n*.36,-n*.42,n*.52,-n*.14),e.lineTo(n*.38,0),e.lineTo(n*.52,n*.14),e.bezierCurveTo(n*.36,n*.42,-n*.12,n*.42,-n*.36,0),e.closePath(),t===`alpha`)e.fillStyle=`#ffffff`,e.fill();else{let t=e.createLinearGradient(-n*.36,0,n*.52,0);t.addColorStop(0,i[2]),t.addColorStop(.5,i[a%2?1:0]),t.addColorStop(1,i[3]),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(-n*.1,0),e.lineTo(n*.3,0),e.strokeStyle=`rgba(255,240,246,0.55)`,e.lineWidth=Math.max(1,n*.07),e.stroke()}e.restore()}t===`alpha`?i4(e,r.hx,r.hy,n*.22,n*.22,0,`#ffffff`):(i4(e,r.hx,r.hy,n*.22,n*.22,0,`#ffe9a6`),i4(e,r.hx-n*.05,r.hy-n*.05,n*.1,n*.1,0,`#fffbe8`))}}e.globalCompositeOperation=`destination-in`;let u=e.createLinearGradient(0,r*.86,0,r);u.addColorStop(0,`rgba(0,0,0,1)`),u.addColorStop(1,`rgba(0,0,0,0.3)`),e.fillStyle=u,e.fillRect(0,0,r,r),e.globalCompositeOperation=`source-over`}function v4(e,t,n,r,i,a,o,s){s4(e,t,{bx:n,tx:r,ty:i,w:o,pal:s,ribbon:!1,peak:void 0},a,a)}var y4=`
  uniform sampler2D uColorTex;
  uniform sampler2D uAlphaTex;
  uniform vec2 uTexSize;
  uniform float uWindTime;
  uniform float uWindGust;
  uniform float uWindEnergy;
  uniform float uWindStrength;
  uniform vec3 uWindDir;
  uniform vec3 uBaseMul;
  uniform vec3 uTipMul;
  varying vec2 vCardUv;
  varying vec2 vAtlasUv;
  varying float vWave;
`,b4=`
  vec3 cardCol = texture2D( uColorTex, vAtlasUv ).rgb;
  float cardAlpha = texture2D( uAlphaTex, vAtlasUv ).g;
  vec3 cardTint = mix( uBaseMul, uTipMul, vCardUv.y );
  cardTint *= 1.0 + vWave * uWaveBoost * smoothstep( 0.3, 0.95, vCardUv.y );
  diffuseColor.rgb *= cardCol * cardTint;
  // Distance-aware alpha power: close up the mask stays untouched for full
  // blades; as the card shrinks on screen and mipmaps average sparse texels
  // together, the mask is raised to a higher power so far clumps dissolve
  // instead of solidifying into opaque card-shaped rectangles.
  float cardLod = log2( max( fwidth( vAtlasUv.x ), fwidth( vAtlasUv.y ) ) * uTexSize.x + 1e-4 );
  float cardPow = mix( 1.0, 2.2, smoothstep( 0.2, 1.25, cardLod ) );
  diffuseColor.a = pow( max( cardAlpha, 1e-4 ), cardPow );
`;function x4(e,t){let{colorTex:n,alphaTex:r,wind:i,sway:a=1,baseMul:o=[.9,.95,.9],tipMul:s=[1.07,1.05,.94],waveBoost:c=.1,atlas:l=null,key:u=`grass`}=t,d=l?`#define MEADOW_ATLAS
#define ATLAS_COLS ${l[0].toFixed(1)}
#define ATLAS_ROWS ${l[1].toFixed(1)}
`:``;return e.onBeforeCompile=e=>{e.uniforms.uColorTex={value:n},e.uniforms.uAlphaTex={value:r},e.uniforms.uTexSize={value:new z(n.image.width,n.image.height)},e.uniforms.uWindTime=i.time,e.uniforms.uWindGust=i.gust,e.uniforms.uWindEnergy=i.energy,e.uniforms.uWindStrength=i.strength,e.uniforms.uWindDir=i.dir,e.uniforms.uSway={value:a},e.uniforms.uBaseMul={value:new B(...o)},e.uniforms.uTipMul={value:new B(...s)},e.uniforms.uWaveBoost={value:c},e.vertexShader=d+e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform float uSway;
        #ifdef MEADOW_ATLAS
          attribute vec2 aCell;
        #endif
        ${y4}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        objectNormal = vec3(0.0, 1.0, 0.0);`).replace(`#include <project_vertex>`,`vec4 bbBase = modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
        float bbSx = length( instanceMatrix[0].xyz );
        float bbSy = length( instanceMatrix[1].xyz );
        vec3 bbRight = normalize( vec3( viewMatrix[0][0], 0.0, viewMatrix[2][0] ) + vec3( 1e-4, 0.0, 0.0 ) );
        float bbSeed = fract( sin( dot( bbBase.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
        float bbU = mix( uv.x, 1.0 - uv.x, step( 0.5, bbSeed ) );
        float bbV = uv.y;
        vec3 bbWp = bbBase.xyz + bbRight * ( ( uv.x - 0.5 ) * bbSx ) + vec3( 0.0, 1.0, 0.0 ) * ( bbV * bbSy );
        vec2 wDir = normalize( uWindDir.xz + vec2( 1e-5, 0.0 ) );
        float power = clamp( uWindStrength / 0.72, 0.0, 1.8 );
        float front = dot( bbBase.xz, wDir ) * 0.34 - uWindTime * 2.1
          + 0.75 * sin( bbBase.x * 0.1 + bbBase.z * 0.085 + uWindTime * 0.26 );
        float wave = smoothstep( -0.2, 0.85, sin( front ) );
        float bendW = bbV * bbV;
        float gust = wave * ( 0.32 + 0.68 * uWindGust ) * power;
        float idle = 0.035 + 0.13 * uWindEnergy + 0.06 * power;
        float bend = bendW * ( ( gust * 0.52 + idle * 0.5 ) * uSway
          + uSway * 0.075 * power * sin( uWindTime * 1.3 + bbSeed * 6.283 + bbBase.x * 0.08 ) );
        float flutter = bendW * 0.05 * sin( uWindTime * 5.0 + bbSeed * 21.0 + bbV * 9.0 )
          * ( 0.3 + 0.4 * uWindEnergy + power * 0.55 ) * uSway;
        bbWp.xz += wDir * bend * bbSy + vec2( -wDir.y, wDir.x ) * flutter * bbSy;
        bbWp.y -= bendW * ( gust * gust * 0.13 + idle * 0.04 ) * bbSy * uSway;
        vCardUv = vec2( bbU, bbV );
        vWave = wave * ( 0.35 + 0.65 * uWindGust );
        #ifdef MEADOW_ATLAS
          vAtlasUv = ( vec2( bbU, bbV ) + aCell ) / vec2( ATLAS_COLS, ATLAS_ROWS );
        #else
          vAtlasUv = vCardUv;
        #endif
        vec4 mvPosition = viewMatrix * vec4( bbWp, 1.0 );
        gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uColorTex;
        uniform sampler2D uAlphaTex;
        uniform vec2 uTexSize;
        uniform vec3 uBaseMul;
        uniform vec3 uTipMul;
        uniform float uWaveBoost;
        varying vec2 vCardUv;
        varying vec2 vAtlasUv;
        varying float vWave;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        ${b4}`).replace(`#include <alphamap_fragment>`,``).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        normal = normalize( mat3( viewMatrix ) * vec3( 0.0, 1.0, 0.0 ) );`)},e.customProgramCacheKey=()=>`meadow-billboard-`+u,e}var S4=`
  uniform vec3 uMdwRimColor;
  uniform vec3 uMdwShadowTint;
  uniform vec3 uMdwHighlightTint;
  uniform float uMdwRimStrength;
  uniform float uMdwRimPower;
  uniform float uMdwLift;
`,C4=`
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
  {
    float directLum = dot( reflectedLight.directDiffuse, vec3( 0.299, 0.587, 0.114 ) );
    float ndl = 0.0;
    #if NUM_DIR_LIGHTS > 0
      ndl = dot( normal, directionalLights[ 0 ].direction );
    #endif
    float lit = smoothstep( -0.06, 0.3, ndl ) * smoothstep( 0.003, 0.05, directLum );
    vec3 tinted = mix( outgoingLight * uMdwShadowTint, outgoingLight * uMdwHighlightTint, lit );
    outgoingLight = mix( tinted, outgoingLight, 0.18 ) + uMdwLift * diffuseColor.rgb * 0.045;
    vec3 viewDir = normalize( vViewPosition );
    float fres = pow( 1.0 - clamp( dot( normal, viewDir ), 0.0, 1.0 ), uMdwRimPower );
    float rimMask = mix( 0.18, 1.0, lit );
    outgoingLight += uMdwRimColor * fres * rimMask * uMdwRimStrength;
  }
`;function w4(e,t={}){let{gradient:n=`soft`,...r}=e,i=new gu({gradientMap:n===`crisp`?l0:u0,...r}),{rimColor:a=o0.rimWarm,rimStrength:o=.4,rimPower:s=3.2,shadowTint:c=[.8,.94,1.16],highlightTint:l=[1.07,1.02,.93],lift:u=.5,fogScale:d=1,key:f=`toon`}=t;return i.onBeforeCompile=e=>{e.uniforms.uMdwRimColor={value:new H(X[a]??a)},e.uniforms.uMdwShadowTint={value:new B(...c)},e.uniforms.uMdwHighlightTint={value:new B(...l)},e.uniforms.uMdwRimStrength={value:o},e.uniforms.uMdwRimPower={value:s},e.uniforms.uMdwLift={value:u};let t=e.fragmentShader.replace(`#include <common>`,`#include <common>
${S4}`).replace(`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;`,C4);d!==1&&(e.uniforms.uMdwFogScale={value:d},t=t.replace(`#include <common>`,`#include <common>
uniform float uMdwFogScale;`),t=u2(t,`uMdwFogScale`)),e.fragmentShader=t},i.customProgramCacheKey=()=>`meadow-toon-rim:${f}:${o}:${s}:${u}:${d}:${c.join(`,`)}:${l.join(`,`)}`,i}var T4=[{az:.1,R:108,a:44,b:28,h:16.5,seed:11},{az:.52,R:111,a:40,b:27,h:12.5,seed:12},{az:.95,R:105,a:42,b:29,h:17,seed:13},{az:1.38,R:109,a:39,b:27,h:12,seed:14},{az:1.8,R:104,a:40,b:28,h:15,seed:15},{az:2.22,R:110,a:42,b:28,h:16,seed:16},{az:2.64,R:106,a:39,b:27,h:12,seed:17},{az:3.06,R:107,a:42,b:29,h:15.5,seed:18},{az:3.48,R:111,a:40,b:27,h:13,seed:19},{az:3.9,R:106,a:42,b:28,h:16.5,seed:20},{az:4.32,R:108,a:40,b:27,h:12.5,seed:21},{az:4.74,R:104,a:42,b:29,h:16,seed:22},{az:5.16,R:110,a:40,b:27,h:12,seed:23},{az:5.58,R:106,a:41,b:28,h:15,seed:24},{az:5.98,R:111,a:42,b:28,h:13.5,seed:25}];for(let e of T4){e.a+=8,e.b+=3.5;let t=Math.cos(e.az),n=Math.sin(e.az);e.cx=t*e.R,e.cz=n*e.R,e.tx=-n,e.tz=t,e.ex=t,e.ez=n,e.base=e0(e.cx,e.cz)-1.6}function E4(e,t,n){let r=t-e.cx,i=n-e.cz,a=(r*e.tx+i*e.tz)/e.a,o=(r*e.ex+i*e.ez)/e.b,s=Math.hypot(a,o);if(s>=1.36)return 0;let c=Math.atan2(o,a),l=s/(1+.1*Math.sin(c*2+e.seed*1.3)+.07*Math.sin(c*3+e.seed*2.1)+.04*Math.sin(c*5+e.seed*.7));if(l>=1)return 0;let u=(1-l*l)**1.36,d=a-.3*Math.cos(e.seed*1.9),f=o-.3*Math.sin(e.seed*1.9),p=Math.hypot(d,f)/.56;return p<1&&(u=Math.max(u,.6*(1-p*p)**1.3*(1-.2*Math.min(1,l)))),e.h*u}var e3={low:Z(`#2f8f6c`),cool:Z(`#409e5c`),base:Z(`#58ae4a`),mid:Z(`#7cc44c`),bright:Z(`#a6d85a`),sun:Z(`#dbe879`),warm:Z(`#ecd76a`),teal:Z(`#2b8f7c`)};function t3(e,t,n,r,i){let a=f2(t*.05+e.seed*3.1,n*.05-e.seed*1.7,311),o=f2(t*.14-e.seed,n*.14+e.seed*2.3,331),s=G(r+(a-.5)*.34+(o-.5)*.14,0,1);return i.copy(e3.low).lerp(e3.cool,q(0,.16,s)),i.lerp(e3.base,q(.1,.36,s)),i.lerp(e3.mid,q(.32,.58,s)),i.lerp(e3.bright,q(.54,.78,s)),i.lerp(e3.sun,q(.74,.95,s)*.7),i.lerp(e3.warm,q(.55,.85,o)*q(.35,.7,s)*.42),i.lerp(e3.teal,q(.58,.86,1-o)*(1-q(.3,.7,s))*.45),i.multiplyScalar(.93+.14*a),i}function n3(e,t,n,r,i){let a=[t[0],t[1],t[2]],o=[n.r,n.g,n.b];for(let e=0;e<r.length;e++)for(let t=0;t<i;t++){let n=r[e][t];a.push(n[0],n[1],n[2]);let i=n[3];o.push(i.r,i.g,i.b)}let s=[];for(let e=0;e<i;e++)s.push(0,1+(e+1)%i,1+e);for(let e=0;e<r.length-1;e++)for(let t=0;t<i;t++){let n=1+e*i+t,r=1+e*i+(t+1)%i,a=1+(e+1)*i+t,o=1+(e+1)*i+(t+1)%i;s.push(a,n,o,o,n,r)}let c=new yo;c.setAttribute(`position`,new U(a,3)),c.setAttribute(`color`,new U(o,3)),c.setIndex(s),c.computeVertexNormals();let l=c.getAttribute(`position`),u=c.getAttribute(`normal`),d=c.getAttribute(`color`);for(let t=0;t<s.length;t++){let n=s[t];e.pos.push(l.getX(n),l.getY(n),l.getZ(n)),e.nrm.push(u.getX(n),u.getY(n),u.getZ(n)),e.col.push(d.getX(n),d.getY(n),d.getZ(n))}c.dispose()}function r3(){return{pos:[],col:[],nrm:[]}}function i3(e){let t=new yo;return t.setAttribute(`position`,new U(e.pos,3)),t.setAttribute(`color`,new U(e.col,3)),t.setAttribute(`normal`,new U(e.nrm,3)),t.computeBoundingSphere(),t.userData.tris=e.pos.length/9,t}var a3={peakBase:Z(`#3a6d97`),near:Z(`#4c83a8`),mid:Z(`#6599b8`),far:Z(`#86b1c7`),mist:Z(`#b0d0dc`),ridgeLow:Z(`#2f7482`),ridgeMid:Z(`#4a958a`),ridgeHigh:Z(`#80bd90`),ridgeSun:Z(`#b6d69a`)};new H;var o3=[{az:.28,R:150,a:66,b:44,h:27,seed:41},{az:.86,R:146,a:62,b:42,h:31,seed:42},{az:1.42,R:152,a:68,b:44,h:25,seed:43},{az:1.98,R:148,a:62,b:42,h:30,seed:44},{az:2.54,R:153,a:68,b:45,h:26,seed:45},{az:3.1,R:147,a:64,b:42,h:32,seed:46},{az:3.66,R:152,a:68,b:44,h:27,seed:47},{az:4.22,R:149,a:64,b:42,h:31,seed:48},{az:4.78,R:154,a:68,b:45,h:25,seed:49},{az:5.34,R:147,a:62,b:42,h:30,seed:50},{az:5.9,R:151,a:66,b:44,h:27,seed:51}],s3=[{az:.42,R:284,a:62,b:54,h:46,type:`plateau`,seed:61},{az:.82,R:260,a:68,b:58,h:62,type:`peak`,seed:62},{az:1.22,R:278,a:72,b:60,h:52,type:`twin`,seed:63},{az:1.62,R:262,a:64,b:54,h:58,type:`peak`,seed:64},{az:2.02,R:290,a:64,b:56,h:46,type:`plateau`,seed:65},{az:2.44,R:260,a:70,b:58,h:72,type:`peak`,seed:66},{az:2.86,R:276,a:72,b:60,h:54,type:`twin`,seed:67},{az:3.22,R:266,a:62,b:54,h:62,type:`peak`,seed:68},{az:3.62,R:268,a:64,b:56,h:68,type:`peak`,seed:69},{az:3.96,R:286,a:58,b:54,h:50,type:`plateau`,seed:70},{az:4.28,R:258,a:70,b:58,h:82,type:`peak`,seed:71},{az:4.64,R:276,a:72,b:60,h:54,type:`twin`,seed:72},{az:4.98,R:262,a:62,b:54,h:60,type:`peak`,seed:73},{az:5.36,R:288,a:62,b:56,h:46,type:`plateau`,seed:74},{az:5.72,R:258,a:66,b:56,h:64,type:`peak`,seed:75},{az:6.08,R:272,a:72,b:60,h:56,type:`twin`,seed:76}];function c3(e,t,n,r,i){let a=f2(t*.03+e.seed*1.9,n*.03-e.seed,411),o=G(r+(a-.5)*.22,0,1);return i.copy(a3.ridgeLow).lerp(a3.ridgeMid,q(0,.4,o)),i.lerp(a3.ridgeHigh,q(.36,.76,o)),i.lerp(a3.ridgeSun,q(.7,1,o)*.7),i.lerp(a3.near,.16),i.multiplyScalar(.9+.2*a),i}var l3={peak:[[.82,.2],[.62,.42],[.43,.62],[.24,.82]],plateau:[[.93,.28],[.87,.54],[.82,.72],[.74,.94]]};function u3(e,t,n,r,i){let a=f2(t*.022+r*2.3,n*.022-r*1.3,431),o=f2(t*.06-r,n*.06+r*2.7,433),s=G(e+(a-.5)*.2+(o-.5)*.08,0,1);return i.copy(a3.peakBase).lerp(a3.near,q(.04,.34,s)),i.lerp(a3.mid,q(.3,.62,s)),i.lerp(a3.far,q(.58,.86,s)),i.lerp(a3.mist,q(.84,1,s)*(.24+.26*q(.5,.85,o))),i.multiplyScalar(.88+.22*a),i}function d3(e,t,n,r,i,a,o,s,c,l){let u=Math.cos(t.az),d=Math.sin(t.az),f=u*t.R+n,p=d*t.R+r,m=-d,h=u,g=u,_=d,v=t.a*i,y=t.b*i,b=t.h*a*.84,x=(e,n,r)=>{let i=[];for(let a=0;a<o;a++){let c=a/o*l2,u=e*(1+l*(.5*Math.sin(c*3+t.seed+r*.8)+.28*Math.sin(c*5+t.seed*1.7)+.32*Math.sin(c*2-t.seed*.6))),d=f+(m*Math.cos(c)*v+g*Math.sin(c)*y)*u,x=p+(h*Math.cos(c)*v+_*Math.sin(c)*y)*u,S=G(n+.04*Math.sin(c*4+t.seed),0,1),C=s+b*S;i.push([d,C,x,u3(S,d,x,t.seed+r,new H)])}return i},S=u3(1,f,p,t.seed+7,new H);n3(e,[f,s+b,p],S,c.map((e,t)=>x(e[0],e[1],t+1)),o)}var f3=`
  vec2 hq = vHPos.xz;
  float hn = fbm(hq * 0.03 + vec2(4.1, 1.3));
  float hm = fbm(hq * 0.085 + vec2(-2.2, 5.5) + hn * 2.0);
  float hband = smoothstep(0.38, 0.62, sin(vHPos.y * 0.62 + hn * 5.5 + hm * 2.0) * 0.5 + 0.5);
  diffuseColor.rgb *= 0.9 + 0.22 * hm;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.22, 1.14, 0.74), smoothstep(0.5, 0.78, hn) * 0.4);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.78, 0.98, 1.0), smoothstep(0.52, 0.82, 1.0 - hm) * 0.32);
  diffuseColor.rgb *= 0.92 + 0.14 * hband;
`,p3=`
  float mn = fbm(vHPos.xz * 0.016 + vec2(1.7, 8.1));
  float mb = smoothstep(0.36, 0.64, sin(vHPos.y * 0.16 + mn * 5.0 + vHPos.x * 0.012) * 0.5 + 0.5);
  diffuseColor.rgb *= 0.86 + 0.26 * mn;
  diffuseColor.rgb *= 0.93 + 0.12 * mb;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 0.98, 1.1), smoothstep(0.45, 0.8, 1.0 - mn) * 0.42);
`;function m3(e=.84){let t=new _u({vertexColors:!0});return t.onBeforeCompile=t=>{t.uniforms.uFogScale={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vHPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`);let n=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uFogScale;
${h0}
varying vec3 vHPos;`).replace(`#include <color_fragment>`,`#include <color_fragment>
${f3}`);n=u2(n,`uFogScale`),t.fragmentShader=n},t.customProgramCacheKey=()=>`meadow-hills-v3-`+e.toFixed(2),t}function h3(e=.6){let t=new _u({vertexColors:!0});return t.onBeforeCompile=t=>{t.uniforms.uFogScale={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vHPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`);let n=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uFogScale;
${h0}
varying vec3 vHPos;`).replace(`#include <color_fragment>`,`#include <color_fragment>
${p3}`);n=u2(n,`uFogScale`),t.fragmentShader=n},t.customProgramCacheKey=()=>`meadow-mountains-v2-`+e.toFixed(2),t}var g3=[[.12,96,2,8,10,13],[.46,92,2,8,10.5,14],[.82,86,2,7,9,12],[1.16,58,2,4.5,3.6,5],[1.56,96,2,8,10.5,13.5],[1.92,90,2,7,9.5,12.5],[2.3,96,2,8,10,13],[2.7,88,2,8,9,12],[3.08,94,2,7,10,13],[3.42,80,2,7,7.8,10.8],[3.66,96,3,9,10.5,14],[3.98,83,3,8,8.6,11.6],[4.3,98,3,9,11,14],[4.62,86,2,8,9,12],[4.92,100,3,9,11,14],[5.22,85,2,8,9,12],[5.54,98,2,8,10.5,13.5],[5.88,88,2,7,9.5,12.5],[6.18,76,2,6,7.4,10.4]],_3=[Z(X.leafDeep),Z(X.leafShade),Z(X.leafDark),Z(X.leafMid),Z(X.leafBright),Z(X.leafSun)],v3=Z(X.barkBase),y3=Z(X.barkSun),b3=[0,0,0];function x3(e,t,n,r,i){let a=G(.5+.5*(t+(f2(e*1.9+r*3.1,n*1.9-r*1.7,511)-.5)*.55),0,1)*5,o=Math.min(4,Math.floor(a)),s=a-o,c=_3[o],l=_3[o+1],u=(.95+.1*d2(Math.round(e*97),Math.round(n*97+t*31),77+r))*i;return b3[0]=K(c.r,l.r,s)*u,b3[1]=K(c.g,l.g,s)*u,b3[2]=K(c.b,l.b,s)*u,b3}function S3(e,t){let{cx:n,cy:r,cz:i,rx:a,ry:o,rz:s,seg:c,lats:l,rotY:u=0,tilt:d=0,colorAt:f}=t,p=Math.cos(u),m=Math.sin(u),h=Math.cos(d),g=Math.sin(d),_=(e,t)=>{let c=Math.cos(e),l=c*Math.cos(t),u=Math.sin(e),d=c*Math.sin(t),f=l*a,_=u*o,v=d*s,y=_*h-v*g,b=_*g+v*h,x=f*p-b*m,S=f*m+b*p;return{x:n+x,y:r+y,z:i+S,ux:l,uy:u,uz:d,lon:t}},v=(t,n,r)=>{for(let i of[t,n,r]){let t=f(i.ux,i.uy,i.uz),n=i.ux/a,r=i.uy/o,c=i.uz/s,l=Math.hypot(n,r,c)||1;n/=l,r/=l,c/=l;let u=r*h-c*g,d=r*g+c*h;e.pos.push(i.x,i.y,i.z),e.col.push(t[0],t[1],t[2]),e.nrm.push(n*p-d*m,u,n*m+d*p)}},y=_(Math.PI/2,0),b=_(-Math.PI/2,0),x=[];for(let e=0;e<l.length;e++){let t=[];for(let n=0;n<c;n++)t.push(_(l[e],n/c*l2));x.push(t)}let S=x.length-1;for(let e=0;e<c;e++)v(y,x[S][(e+1)%c],x[S][e]);for(let e=S;e>0;e--){let t=x[e-1],n=x[e];for(let e=0;e<c;e++){let r=(e+1)%c;v(t[e],n[e],t[r]),v(t[r],n[e],n[r])}}for(let e=0;e<c;e++)v(b,x[0][e],x[0][(e+1)%c])}function C3(e,t,n,r,i,a,o,s,c,l,u,d){let f=i-t,p=a-n,m=o-r,h=Math.hypot(f,p,m)||1,g=[f/h,p/h,m/h],_=Math.abs(g[1])>.9?[1,0,0]:[0,1,0],v=g[1]*_[2]-g[2]*_[1],y=g[2]*_[0]-g[0]*_[2],b=g[0]*_[1]-g[1]*_[0],x=Math.hypot(v,y,b)||1;v/=x,y/=x,b/=x;let S=g[1]*b-g[2]*y,C=g[2]*v-g[0]*b,w=g[0]*y-g[1]*v,T=(e,t,n,r)=>{let i=[];for(let a=0;a<l;a++){let o=a/l*l2,s=Math.cos(o),c=Math.sin(o);i.push({x:e+(v*s+S*c)*r,y:t+(y*s+C*c)*r,z:n+(b*s+w*c)*r,nx:v*s+S*c,ny:y*s+C*c,nz:b*s+w*c})}return i},E=T(t,n,r,s),D=T(i,a,o,c),O=(t,n)=>{e.pos.push(t.x,t.y,t.z),e.col.push(n.r,n.g,n.b),e.nrm.push(t.nx,t.ny,t.nz)};for(let e=0;e<l;e++){let t=(e+1)%l;O(E[e],u),O(E[t],u),O(D[e],d),O(E[t],u),O(D[t],d),O(D[e],d)}}function w3(e,t,n,r,i,a){let o=Math.max(e0(t,n),function(e,t){let n=-1/0;for(let r=0;r<T4.length;r++){let i=T4[r],a=e-i.cx,o=t-i.cz;if(a*a+o*o>4900)continue;let s=E4(i,e,t);if(s>0){let e=i.base+s;e>n&&(n=e)}}return n}(t,n)-.25),s=r*J(i,.35,.42),c=J(i,-.07,.07)*r,l=J(i,-.07,.07)*r,u=o+r-s*.55,d=.03*r+.1,f=.016*r+.05;C3(e,t,o-.7,n,t+c,u,n+l,d,f,a?3:4,v3,y3);let p=t+c,m=n+l,h=a?6:7,g=[-.62,.05],_=i()*10;S3(e,{cx:p,cy:o+r-s*.72,cz:m,rx:s,ry:s*J(i,.78,.9),rz:s,seg:h,lats:g,rotY:i()*l2,colorAt:(e,t,n)=>x3(e,t,n,_,1.04)});let v=a?1:2,y=i()*l2;for(let t=0;t<v;t++){let n=y+t/v*l2+J(i,-.4,.4),a=s*J(i,.56,.7),c=s*J(i,.58,.76);S3(e,{cx:p+Math.cos(n)*c,cy:o+r-s*J(i,.98,1.12),cz:m+Math.sin(n)*c,rx:a*J(i,.95,1.1),ry:a*J(i,.8,.9),rz:a*J(i,.95,1.1),seg:h,lats:g,rotY:i()*l2,colorAt:(e,n,r)=>x3(e,n,r,_+1.7+t,.86)})}}var T3=[Z(X.leafDeep),Z(X.leafShade),Z(X.leafDark),Z(X.leafMid),Z(X.leafBright),Z(X.leafLime)].map(e=>[e.r,e.g,e.b]);function E3(e,t,n,r,i){let a=G(.5+.5*(t+(f2(e*2.1+r*1.7,n*2.1-r*2.3,421)-.5)*.65),0,1)**1.45*(T3.length-1),o=Math.min(T3.length-2,Math.floor(a)),s=a-o,c=T3[o],l=T3[o+1],u=i*.8*(.94+.12*d2(Math.round(e*89),Math.round(n*89+t*41),91+r));return[K(c[0],l[0],s)*u,K(c[1],l[1],s)*u,K(c[2],l[2],s)*u]}function e6(e,t,n){let r=r3(),i=t*1.02,a=e*3.7+1.1,o=[[0,.9,0,.78,.84,1],[-.66,.7,.14,.64,.85,.88],[.68,.72,-.1,.66,.85,.94],[.14,.58,.56,.58,.84,.88],[-.2,1.28,.08,.48,.8,1.08]];n||o.push([-.2,.64,-.54,.6,.84,.82]);for(let t=0;t<o.length;t++){let n=o[t],s=n[5];S3(r,{cx:n[0]*i,cy:n[1]*i,cz:n[2]*i,rx:n[3]*i,ry:n[3]*n[4]*i,rz:n[3]*i*.96,seg:8,lats:[-.82,-.18,.5],rotY:(e*1.3+t*.9)%l2,tilt:.12*Math.sin(t*1.9+e),colorAt:(e,n,r)=>E3(e,n,r,a+t*.6,s)})}let s=Z(X.barkShadow),c=Z(X.barkBase);for(let n=0;n<3;n++){let i=e*1.1+n*2.1,a=Math.cos(i)*.16*t,o=Math.sin(i)*.16*t,l=Math.cos(i)*.52*t,u=Math.sin(i)*.52*t;C3(r,a,-.1,o,l,.82*t,u,.085*t,.04*t,3,s,c)}return i3(r)}var t6=null;function n6(){if(t6)return t6;let e=S1(771),t=[],n=(e,t,n)=>{for(let r of[[13.4,2.4,1.18],[-5.4,-16.8,1.3],[-19,11.4,1.02],[-11.6,15.8,.86],[17.6,-7.2,.98],[17.4,11.2,.9]])if(Math.hypot(e-r[0],t-r[1])<1.55*r[2]+n+.4)return!1;return!0},r=(n,r,i,a,o)=>({x:n,z:r,s:i,big:a,sx:i*J(e,1,1.28),sy:i*(o??J(e,.54,.72)),sz:i*J(e,.94,1.22),rot:e()*l2,seed:t.length*17+3});for(let i=0;i<T1.length;i++){let a=T1[i],o=!1;for(let i=0;i<8&&!o;i++){let i=e()*l2,s=E1(a,i)+.75+.25,c=a.x+Math.cos(i)*s,l=a.z+Math.sin(i)*s;C2(c,l)<1.9||!n(c,l,.9)||(t.push(r(c,l,J(e,.62,.82),!0,J(e,.62,.76))),o=!0)}for(let n=0;n<2;n++)for(let n=0;n<6;n++){let n=e()*l2,i=E1(a,n)+J(e,.1,.42),o=a.x+Math.cos(n)*i,s=a.z+Math.sin(n)*i;if(!(C2(o,s)<1.4)){t.push(r(o,s,J(e,.24,.42),!1));break}}}for(let e of[[15.2,12.7,.68],[2.2,11.4,.56],[-7.2,-2.6,.64],[6.4,-11.2,.6],[-4.2,17.5,.62]])b2(e[0],e[1])<1.35||C2(e[0],e[1])<1.9||t.push(r(e[0],e[1],e[2],!0,.72));let i=0,a=0;for(;a<13&&i++<300;){let i=e()*l2,o=J(e,5.2,27),s=Math.cos(i)*o,c=Math.sin(i)*o;if(b2(s,c)<1.16)continue;let l=J(e,.2,.42);if(C2(s,c)<.95+l||!n(s,c,l*.9))continue;let u=!1;for(let e of t)if(Math.hypot(s-e.x,c-e.z)<(e.big?1.5:.9)+l){u=!0;break}u||(t.push(r(s,c,l,!1)),a++)}return t6=t,t}var r6={shadow:Z(`#49627c`),base:Z(X.rockBase),mid:Z(X.rockMid),light:Z(X.rockLight),warm:Z(X.rockWarm),moss:Z(`#488a48`),mossLight:Z(`#79b855`),mossDeep:Z(`#2c6a44`),lichen:Z(X.barkLichen)},i6=new H,a6=new B(0,1,0),o6=Math.PI*2,s6=[{x:Math.cos(1.18)*18.5,z:Math.sin(1.18)*18.5,rx:2.5,rz:1.35,rot:.55},{x:Math.cos(.66)*16.8,z:Math.sin(.66)*16.8,rx:1.9,rz:1.15,rot:2.3},{x:Math.cos(1.62)*14.6,z:Math.sin(1.62)*14.6,rx:1.8,rz:1.05,rot:1.15},{x:Math.cos(1.44)*21,z:Math.sin(1.44)*21,rx:2,rz:1.25,rot:2.75},{x:Math.cos(.34)*17.5,z:Math.sin(.34)*17.5,rx:2.2,rz:1.25,rot:.9},{x:Math.cos(2.08)*19.5,z:Math.sin(2.08)*19.5,rx:2.1,rz:1.3,rot:1.8}],c6=[{x:13.4,z:2.4,s:1.18},{x:-5.4,z:-16.8,s:1.3},{x:-19,z:11.4,s:1.02},{x:-11.6,z:15.8,s:.86},{x:17.6,z:-7.2,s:.98},{x:17.4,z:11.2,s:.9}],l6=[{name:`turf`,seed:71,sway:.92},{name:`tall`,seed:73,sway:1.18},{name:`clover`,seed:79,sway:.7},{name:`tussock`,seed:83,sway:.98}],u6=[[[1.45,2.05],[.64,.96]],[[1.15,1.62],[.95,1.4]],[[1.2,1.72],[.5,.78]],[[1.5,2.12],[.74,1.06]]],d6=[{name:`oxeye`,cell:0,share:.22,w:[.62,.92],h:[.54,.84]},{name:`buttercup`,cell:1,share:.2,w:[.58,.86],h:[.5,.78]},{name:`lavender`,cell:2,share:.18,w:[.6,.86],h:[.74,1.06]},{name:`clover`,cell:3,share:.16,w:[.6,.9],h:[.46,.68]},{name:`bluebell`,cell:4,share:.13,w:[.58,.86],h:[.6,.9]},{name:`pink`,cell:5,share:.11,w:[.58,.86],h:[.56,.84]}],f6=class{constructor(e,t,n){this.scene=e,this.quality=t||{},this.rng=n||S1(4401),this.low=!!this.quality.low,this.uniforms={time:{value:0},gust:{value:0},energy:{value:0},strength:{value:0},dir:{value:new B(1,0,0)},fold:{value:0}},this.bushes=[],this.bushCenters=[],this._flowerMeshes=[],this._axis=new B,this._qBend=new hn,this._qSide=new hn,this.group=new pi,this.group.name=`meadow`,e.add(this.group),this.grass=new pi,this.grass.name=`meadow-grass`,this.group.add(this.grass),this._billboardGeo=function(){let e=new yo;return e.setAttribute(`position`,new no(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),e.setAttribute(`uv`,new no(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setAttribute(`normal`,new no(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),e.setIndex([0,1,2,0,2,3]),e}(),this._cardGeo=function(){let e=new yo;return e.setAttribute(`position`,new no(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setAttribute(`uv`,new no(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setAttribute(`normal`,new no(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),e.setIndex([0,1,2,0,2,3]),e}(),this.stats={grassClumps:0,grassTris:0,grassDraws:0,flowerClumps:0,flowerTris:0,flowerDraws:0,bushCount:0,bushTris:0,bushDraws:0,groundTris:0,hillTris:0,hillDraws:0,mountainTris:0,mountainDraws:0,groveTris:0,groveDraws:0,rockTris:0,rockDraws:0},this._buildGround(),this._buildBackdrop(),this._buildRocks(),this._buildBushes(),this._buildGrass(),this._buildFlowers()}_buildGround(){let e=function(e){let t=e?[1.8,4.4,7.6,11.6,16.5,22.5,30,40,54,76,112,176,290,450,640]:[1.4,3,4.9,7,9.4,12,14.8,17.8,21,24.6,28.6,33.2,38.6,45,52.6,61.5,72.5,86,104,130,170,250,640],n=e?40:60,r=S1(551),i=[0,e0(0,0),0],a=[],o=[],s=E2(0,0,r,new H);a.push(s.r,s.g,s.b),o.push(0);for(let e=0;e<t.length;e++)for(let s=0;s<n;s++){let c=(s+(e>=1?J(r,-.16,.16):0))/n*l2,l=t[e];e>=1&&(l*=1+J(r,-.03,.03)*(e>2?1:.35));let u=Math.cos(c)*l,d=Math.sin(c)*l;i.push(u,e0(u,d),d);let f=E2(u,d,r,new H);a.push(f.r,f.g,f.b),o.push(e4(u,d))}let c=[],l=e=>1+e*n;for(let e=0;e<n;e++){let t=(e+1)%n;c.push(0,l(0)+t,l(0)+e)}for(let e=0;e<t.length-1;e++){let t=l(e),r=l(e+1);for(let e=0;e<n;e++){let i=(e+1)%n,a=t+e,o=t+i,s=r+e,l=r+i;c.push(a,o,s,o,l,s)}}let u=new yo;return u.setAttribute(`position`,new U(i,3)),u.setAttribute(`color`,new U(a,3)),u.setAttribute(`aSpeckle`,new U(o,1)),u.setIndex(c),u.computeVertexNormals(),u.computeBoundingSphere(),u.userData.tris=c.length/3,u}(this.low),t=new hc(e,n4());t.name=`meadow-ground`,t.receiveShadow=!0,t.castShadow=!1,this.group.add(t),this.ground=t,this.stats.groundTris=e.userData.tris}_buildBackdrop(){let e=this.low,t=function(e){let t=r3(),n=e?9:14,r=e?[.58,1.34]:[.4,.74,1.36];for(let e of T4){let i=t3(e,e.cx,e.cz,E4(e,e.cx,e.cz)/e.h+.12,new H),a=[e.cx,e.base+E4(e,e.cx,e.cz),e.cz],o=[];for(let t of r){let i=[];for(let a=0;a<n;a++){let o=a/n*l2,s=e.cx+(e.tx*Math.cos(o)*e.a+e.ex*Math.sin(o)*e.b)*t,c=e.cz+(e.tz*Math.cos(o)*e.a+e.ez*Math.sin(o)*e.b)*t,l=E4(e,s,c),u=e.base+l-(t===r[r.length-1]?4.5:0),d=t3(e,s,c,l/e.h,new H);i.push([s,u,c,d])}o.push(i)}n3(t,a,i,o,n)}return i3(t)}(e),n=new hc(t,m3());n.name=`meadow-hills`,n.castShadow=!1,n.receiveShadow=!1,this.group.add(n),this.hills=n,this.stats.hillTris=t.userData.tris||0,this.stats.hillDraws=1;let r=function(e){let t=r3();for(let n of o3){let r=Math.cos(n.az),i=Math.sin(n.az),a=r*n.R,o=i*n.R,s=-i,c=e?7:11,l=e?[.62]:[.45,.8],u=c3(n,a,o,1,new H),d=[a,-6+n.h,o],f=[];for(let e of l){let t=[];for(let l=0;l<c;l++){let u=l/c*l2,d=e*(1+.14*Math.sin(u*3+n.seed)+.08*Math.sin(u*5+n.seed*1.4))-(e>.7?.14:0),f=n.a*1.16,p=n.b*1.12,m=a+(s*Math.cos(u)*f+r*Math.sin(u)*p)*d,h=o+(r*Math.cos(u)*f+i*Math.sin(u)*p)*d,g=Math.max(0,1-d*d)**1.25,_=-6+n.h*g;t.push([m,_,h,c3(n,m,h,g,new H)])}f.push(t)}n3(t,d,u,f,c)}let n=e?s3.filter((e,t)=>t%2==0||s3[t].type===`peak`):s3;for(let r of n)if(r.type===`twin`){let n=Math.cos(r.az),i=Math.sin(r.az);d3(t,r,-i*r.a*.36,n*r.a*.36,.62,.72,e?7:9,-8,l3.peak,.24),d3(t,r,i*r.a*.4,-n*r.a*.4,.56,1,e?7:9,-8,l3.peak,.24)}else{let n=r.type===`plateau`?l3.plateau:l3.peak,i=e?n.filter((e,t)=>t%2==(r.type===`plateau`?0:1)):n;d3(t,r,0,0,1,1,e?8:14,-8,i,r.type===`plateau`?.12:.2)}return i3(t)}(e),i=new hc(r,h3());i.name=`meadow-mountains`,i.castShadow=!1,i.receiveShadow=!1,this.group.add(i),this.mountains=i,this.stats.mountainTris=r.userData.tris||0,this.stats.mountainDraws=1;let a=function(e){let t=r3(),n=S1(5783);for(let r=0;r<g3.length;r++){let i=g3[r],a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=Math.cos(a)*o,f=Math.sin(a)*o;for(let r=0;r<s;r++){let i=n()*l2,a=s===1?0:Math.sqrt(n())*c,o=d+Math.cos(i)*a+J(n,-.8,.8),p=f+Math.sin(i)*a+J(n,-.8,.8),m=J(n,l,u)*(r===0?1:J(n,.84,.98)),h=Math.hypot(o,p);if(!(h<52)){if(h>104){let e=J(n,96,103)/h;o*=e,p*=e}b2(o,p)<1.7||e&&r>=1||w3(t,o,p,m,n,e)}}}return i3(t)}(e),o=new hc(a,w4({vertexColors:!0,gradient:`soft`},{rimColor:`leafSun`,rimStrength:.14,rimPower:3,shadowTint:[.66,.88,1.2],highlightTint:[1.08,1.03,.92],lift:.7,fogScale:.86,key:`meadow-grove`}));o.name=`meadow-groves`,o.castShadow=!1,o.receiveShadow=!1,this.group.add(o),this.groves=o,this.stats.groveTris=a.userData.tris||0,this.stats.groveDraws=1}_buildRocks(){let e=function(e){let t=r3(),n=n6(),r={},i=e=>{if(!r[e]){let t=new ru(1,e);t.index&&(t=t.toNonIndexed()),r[e]=t}return r[e]},a=0;for(let r of n){if(!r.big){if(e&&a%2==1){a++;continue}a++}let n=i(+!!r.big).getAttribute(`position`),o=e0(r.x,r.z);r.big?r.sy*.3:r.sy*.12;let s=r.big?.34:.3,c=Math.cos(r.rot),l=Math.sin(r.rot),u=[];for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),d=1+(d2(Math.round(t*311+i*97),Math.round(a*311-i*53),r.seed)-.5)*s,f=t*r.sx*d,p=i*r.sy*d,m=a*r.sz*d,h=-r.sy*.52;p<h&&(p=h+(p-h)*.12);let g=Math.hypot(f,m);if(g>r.s*.98){let e=r.s*.98/g;f*=e,m*=e}p+=r.big?r.sy*.28:r.sy*.1,u.push([r.x+f*c-m*l,o+p,r.z+f*l+m*c,p/r.sy])}for(let e=0;e<n.count;e+=3){let n=u[e],i=u[e+1],a=u[e+2],o=i[0]-n[0],s=i[1]-n[1],c=i[2]-n[2],l=a[0]-n[0],d=a[1]-n[1],f=a[2]-n[2],p=s*f-c*d,m=c*l-o*f,h=o*d-s*l,g=Math.hypot(p,m,h)||1;p/=g,m/=g,h/=g;let _=e/3,v=d2(_,r.seed,733),y=d2(_+31,r.seed,739);(n[3]+i[3]+a[3])/3;let b=m*.5+.5;i6.copy(r6.base).lerp(r6.mid,q(.24,.7,b)*.85),i6.lerp(r6.shadow,q(.46,.1,b)*.52),i6.lerp(r6.light,q(.58,.86,b)*.62),m>.42&&i6.lerp(r6.warm,q(.46,.84,m)*.62),y>.7&&i6.lerp(r6.lichen,.2+.22*(y-.7)/.3);let x=.9+.22*v;i6.multiplyScalar(x);let S=q(.5,.86,m+(v-.5)*.36)*(r.big?.93:.84);if(S>.01){let e=q(.66,.97,m+(y-.5)*.25),t=.9+.2*y,n=K(K(r6.mossDeep.r,r6.moss.r,q(0,.55,e)),r6.mossLight.r,q(.55,1,e))*t,r=K(K(r6.mossDeep.g,r6.moss.g,q(0,.55,e)),r6.mossLight.g,q(.55,1,e))*t,i=K(K(r6.mossDeep.b,r6.moss.b,q(0,.55,e)),r6.mossLight.b,q(.55,1,e))*t;i6.r=K(i6.r,n,S),i6.g=K(i6.g,r,S),i6.b=K(i6.b,i,S)}let C=[n,i,a];for(let e=0;e<3;e++){let n=C[e],r=.93+.1*q(-.4,.8,n[3]);t.pos.push(n[0],n[1],n[2]),t.col.push(i6.r*r,i6.g*r,i6.b*r),t.nrm.push(p,m,h)}let w=q(.68,.92,m+(v-.5)*.26);if(w>.3){let e=(.03+.035*w)*r.s,o=1.02+.035*w,s=(n[0]+i[0]+a[0])/3,c=(n[1]+i[1]+a[1])/3,l=(n[2]+i[2]+a[2])/3;for(let n=0;n<3;n++){let r=C[n],i=s+(r[0]-s)*o+p*e,a=c+(r[1]-c)*o+m*e+(r[1]-c)*.2,u=l+(r[2]-l)*o+h*e,d=q(-.25,.75,r[3]+(y-.5)*.35),f=.94+.12*y,g=K(K(r6.mossDeep.r,r6.moss.r,.3+.7*d),r6.mossLight.r,d**1.6*.55)*f,_=K(K(r6.mossDeep.g,r6.moss.g,.3+.7*d),r6.mossLight.g,d**1.6*.55)*f,v=K(K(r6.mossDeep.b,r6.moss.b,.3+.7*d),r6.mossLight.b,d**1.6*.55)*f;t.pos.push(i,a,u),t.col.push(g,_,v),t.nrm.push(p,m,h)}}}}for(let e of Object.keys(r))r[e].dispose();return i3(t)}(this.low),t=new hc(e,w4({vertexColors:!0,gradient:`crisp`},{rimColor:`bloomCream`,rimStrength:.16,rimPower:3.4,shadowTint:[.66,.84,1.1],highlightTint:[1.02,1.03,.95],lift:.35,key:`meadow-rock`}));t.name=`meadow-rocks`,t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!0,this.group.add(t),this.rocks=t,this.stats.rockTris=e.userData.tris||0,this.stats.rockDraws=1}_buildBushes(){let e=this.low,t=this.quality,n=S1(3311),r=G(Math.floor(t.bushCount??(e?5:6)),1,c6.length),i=function(){let e=(e,t)=>{let n=[],r=271.36,i=e===0?7:6;for(let a=0;a<i;a++){let o=a/i*l2+J(t,-.35,.35)+e*.4,s=512*J(t,.22,.32)*(e===1?.94:1),c=e===0?4:3;for(let e=0;e<c;e++){let i=.3+e/Math.max(1,c-1)*.72,a=G(256+Math.cos(o)*s*i+J(t,-14,14),95.6,416.4),l=G(r+Math.sin(o)*s*i*.82+J(t,-14,14),85.6,426.4),u=J(t,.2,.28)*512*(1.12-i*.28),d=Math.atan2(l-r,a-256)+J(t,-.75,.75),f=Math.hypot(a-256,l-r)/163.84,p=G(Math.floor(G(.15+f*.62+(.35-l/512)*.5+J(t,-.18,.18),0,.999)*u4.length),0,u4.length-1),m=t()<.08;n.push({x:a,y:l,rot:d,len:u,wid:u*J(t,.46,.6),set:m?[`#4f8f3c`,`#c7c051`,`#e8db77`,`#fbf0a8`]:u4[p],depth:f,gold:m})}}let a=e===0?7:5;for(let e=0;e<a;e++){let i=t()*l2,a=J(t,.02,.14)*512,o=256+Math.cos(i)*a,s=r+Math.sin(i)*a,c=J(t,.17,.23)*512;n.push({x:o,y:s,rot:i+J(t,-.5,.5),len:c,wid:c*J(t,.46,.58),set:u4[1+e%2],depth:.25,gold:!1})}return n.sort((e,t)=>t.depth-e.depth),n},t=[{x:138.24,y:168.96,s:102.4,kind:`flowers`},{x:358.4,y:153.6,s:102.4,kind:`flowers`},{x:256,y:102.4,s:71.68,kind:`berries`}],n=(n,r)=>{n.fillStyle=r===`alpha`?`#000000`:`#2a7f5c`,n.fillRect(0,0,1024,512);for(let i=0;i<2;i++){n.save(),n.translate(i*512,0),n.beginPath(),n.rect(0,0,512,512),n.clip();let a=S1(1777+i*31),o=e(i,a);for(let e of o)d4(n,r,e);if(i===1)for(let e=0;e<t.length;e++){let i=t[e];f4(n,r,i.x,i.y,i.s,i.kind)}n.restore()}};return{map:r4(1024,512,e=>n(e,`color`),!0),alpha:r4(1024,512,e=>n(e,`alpha`),!1),cellTexels:512}}();this._bushBodyMat=w4({vertexColors:!0,gradient:`crisp`},{rimColor:`leafRim`,rimStrength:.3,rimPower:2.8,shadowTint:[.68,.92,1.12],highlightTint:[1.1,1.06,.86],lift:.6,key:`meadow-bush`}),this._bushCardMat=new _u({alphaTest:.3,side:2}),function(e,t){let{colorTex:n,alphaTex:r,wind:i,cellTexels:a=512,lodPow:o=1.85,key:s=`shrub`}=t,c=n.image.width;return e.onBeforeCompile=e=>{e.uniforms.uColorTex={value:n},e.uniforms.uAlphaTex={value:r},e.uniforms.uTexSize={value:new z(c,n.image.height)},e.uniforms.uCellTexels={value:a},e.uniforms.uWindTime=i.time,e.uniforms.uWindGust=i.gust,e.uniforms.uWindEnergy=i.energy,e.uniforms.uLodPow={value:o},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec3 aCenter;
        attribute float aPhase;
        attribute float aFlip;
        attribute float aVariant;
        uniform float uWindTime;
        uniform float uWindGust;
        uniform float uWindEnergy;
        varying vec2 vCardUv;
        varying vec2 vAtlasUv;
        varying float vAtlasW;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        objectNormal = vec3( 0.0, 1.0, 0.0 );`).replace(`#include <project_vertex>`,`vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          vec3 rel = mvPosition.xyz - aCenter;
          float swayAng = sin( uWindTime * 1.9 + aPhase ) * ( 0.012 + 0.024 * uWindEnergy )
            + sin( uWindTime * 3.1 + aPhase * 1.6 + aCenter.x * 0.35 ) * ( 0.008 + 0.022 * uWindGust );
          float cs = cos( swayAng );
          float sn = sin( swayAng );
          rel.xz = mat2( cs, -sn, sn, cs ) * rel.xz;
          rel.x += sin( uWindTime * 1.25 + aPhase * 0.7 + aCenter.z * 0.2 ) * ( 0.01 + 0.03 * uWindGust + 0.014 * uWindEnergy );
          rel.z += cos( uWindTime * 1.1 + aPhase * 0.9 + aCenter.x * 0.2 ) * ( 0.01 + 0.026 * uWindGust );
          float flut = sin( uWindTime * 6.1 + aPhase * 1.7 + uv.x * 5.0 + uv.y * 4.0 ) * 0.02
            + sin( uWindTime * 9.0 + aPhase + uv.y * 6.0 ) * 0.01;
          rel += normal * flut * ( 0.3 + uWindGust * 1.2 + uWindEnergy * 0.8 );
          mvPosition.xyz = aCenter + rel;
        #endif
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        vec2 fUv = uv;
        fUv.x = mix( fUv.x, 1.0 - fUv.x, step( aFlip, 0.0 ) );
        vCardUv = fUv;
        vAtlasUv = vec2( ( fUv.x + aVariant ) * 0.5, fUv.y );
        vAtlasW = ${c.toFixed(1)};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uColorTex;
        uniform sampler2D uAlphaTex;
        uniform float uLodPow;
        varying vec2 vCardUv;
        varying vec2 vAtlasUv;
        varying float vAtlasW;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 cardCol = texture2D( uColorTex, vAtlasUv ).rgb;
        float cardAlpha = texture2D( uAlphaTex, vAtlasUv ).g;
        diffuseColor.rgb *= cardCol;
        float cardLod = log2( max( fwidth( vAtlasUv.x ), fwidth( vAtlasUv.y ) ) * vAtlasW + 1e-4 );
        diffuseColor.a = pow( max( cardAlpha, 1e-4 ), mix( 1.0, uLodPow, smoothstep( 0.5, 2.3, cardLod ) ) );`).replace(`#include <alphamap_fragment>`,``).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        normal = normalize( mat3( viewMatrix ) * vec3( 0.0, 1.0, 0.0 ) );`)},e.customProgramCacheKey=()=>`meadow-shrub-`+s,e}(this._bushCardMat,{colorTex:i.map,alphaTex:i.alpha,wind:this.uniforms,cellTexels:i.cellTexels,lodPow:1.85,key:`bush-leaf`});let a=0,o=0,s=e?9:18,c=new B(0,0,1),l=Math.PI*(3-Math.sqrt(5)),u=new hn,d=new hn,f=new B,p=new B,m=new B;for(let t=0;t<r;t++){let r=c6[t],i=r.s,h=e0(r.x,r.z),g=new pi;g.position.set(r.x,h,r.z),g.name=`bush-${t}`;let _=e6(t,i,e),v=new hc(_,this._bushBodyMat);v.name=`bush-${t}-body`,v.castShadow=!0,v.receiveShadow=!0,g.add(v),a+=_.userData.tris,o++;let y=i*1.02,b=1.46*y,x=1.06*y,S=.92*y,C=[],w=[],T=[],E=[],D=[],O=[];for(let e=0;e<s;e++){let r=1.08-(e+.5)/s*2.02,i=Math.sqrt(Math.max(.03,1-r*.95*(r*.95))),a=e*l+J(n,-.25,.25),o=Math.cos(a)*i,h=Math.sin(a)*i,g=e>=s-2,_=g?.62:J(n,.94,1.08);f.set(o*b*_,S+r*x*_+.08*y,h*b*_),p.set(o*1.15,r*.9+.32,h*1.15).normalize(),p.x+=J(n,-.2,.2),p.y+=J(n,-.1,.22),p.z+=J(n,-.2,.2),p.normalize(),u.setFromUnitVectors(c,p),d.setFromAxisAngle(c,J(n,0,o6)),u.multiply(d);let v=(g?.95:J(n,1.08,1.42))*y;m.set(v*J(n,.95,1.12),v*J(n,.9,1.06),1),C.push(new ur().compose(f.clone(),u.clone(),m.clone()));let k=q(-.3,.55,r),A=J(n,.88,1.05),j=new H(K(.7,1.08,k)*A,K(.9,1.05,k)*A,K(.9,.84,k)*A),ee=e%5==4||e===1&&t%2==0;ee&&j.multiplyScalar(1.07),w.push(j),T.push(0,S,0),E.push(J(n,0,o6)),D.push(n()<.5?-1:1),O.push(+!!ee)}let k=this._cardGeo.clone();k.setAttribute(`aCenter`,new vc(new Float32Array(T),3)),k.setAttribute(`aPhase`,new vc(new Float32Array(E),1)),k.setAttribute(`aFlip`,new vc(new Float32Array(D),1)),k.setAttribute(`aVariant`,new vc(new Float32Array(O),1));let A=new Ec(k,this._bushCardMat,s);for(let e=0;e<s;e++)A.setMatrixAt(e,C[e]),A.setColorAt(e,w[e]);A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.computeBoundingSphere(),A.frustumCulled=!0,A.castShadow=!1,A.receiveShadow=!1,A.name=`bush-${t}-cards`,g.add(A),a+=s*2,o++,this.group.add(g),this.bushCenters.push({x:r.x,z:r.z,y:h,scale:i,radius:1.58*i}),this.bushes.push({group:g,phase:J(n,0,o6),delay:J(n,0,.3),flex:J(n,.7,1),radius:1.5*i})}this.stats.bushCount=r,this.stats.bushTris=a,this.stats.bushDraws=o}_buildGrass(){let e=this.quality,t=this.low,n=S1(t?7719:4421),r=Math.max(160,Math.floor(e.grassCount??(t?1500:3600))),i={};for(let e of l6){let t=l4(e.name,e.seed),n=new _u({alphaTest:.34,side:2,color:0xffffff});x4(n,{colorTex:t.map,alphaTex:t.alpha,wind:this.uniforms,sway:e.sway,baseMul:[.9,.95,.9],tipMul:[1.04,1.03,.92],waveBoost:.12,key:`grass`}),i[e.name]=n}let a=t?[[3.05,11,.12],[11,23,.3],[23,36,.36],[36,54,.16],[54,76,.06]]:[[3.05,11,.105],[11,23,.285],[23,36,.365],[36,52,.165],[52,72,.08]],o=new Map,s=this.bushCenters,c=n6().filter(e=>e.big),l=(e,t)=>{for(let n of s){let r=e-n.x,i=t-n.z,a=(n.radius??1.4*n.scale)*.6;if(r*r+i*i<a*a)return!0}for(let n of c){let r=e-n.x,i=t-n.z,a=n.s*.85;if(r*r+i*i<a*a)return!0}return!1},u=(e,t,r,i,a)=>{let s=Math.hypot(e,t);if(s<3.05)return!1;let c=b2(e,t);if(c<1.1||l(e,t))return!1;let u=s<34?0:1,d=`${r}|${u}|${((e,t,n)=>Math.floor((Math.atan2(t,e)+o6)%o6/o6*n)%n)(e,t,u===0?4:3)}`,f=o.get(d);f||(f=[],o.set(d,f));let p=a*J(n,u===0?1:1.14,u===0?1.3:1.46);c<1.55&&(p*=K(.62,1,q(1.1,1.55,c)));let m=u6[r],h=J(n,m[0][0],m[0][1])*p,g=J(n,m[1][0],m[1][1])*p,_=e0(e,t)-.05,v=J(n,.9,1.08);return f.push({x:e,y:_,z:t,w:h,h:g,r:i.r*v,g:i.g*v,b:i.b*v}),!0};for(let[e,t,i]of a){let a=Math.max(1,Math.round(r*i)),o=0,s=0,c=a*50+300;for(;o<a&&s++<c;){let r=Math.sqrt(K(e*e,t*t,n())),i=n()*o6,s=Math.cos(i)*r,c=Math.sin(i)*r;if(r<3.05)continue;let l=b2(s,c);if(l<1.12)continue;let d=m2(s,c),f=v2(s,c),p=y2(s,c),m=h2(s,c),h=l<1.65?1-q(1.12,1.65,l):0,g=G(.52+.7*q(.34,.68,f)+.25*q(.52,.8,d)+.3*h,.06,1);if(n()>g)continue;let _=.06+.09*(1-d)+.11*q(.55,.82,p)+.04*q(.55,.8,f),v=.16+.24*q(.54,.8,m)+.08*q(.58,.85,d)+.15*h,y=.15+.1*q(.45,.8,p)+.08*q(.55,.8,1-d)+.05*q(.5,.8,f),b=Math.max(.28,1-_-v-y),x=n()*(b+_+v+y),S;S=x<b?0:(x-=b)<_?1:(x-=_)<v?2:3;let C=q(.42,.82,g2(s,c)),w=q(.5,.82,_2(s,c)),T=q(.5,.8,m),E=f2(s*.31+5.3,c*.31-2.1,301),D=1+.08*C-.14*w+.02*T,O=1+.04*C+.06*T,k=1-.12*C+.05*w+.01*T;S===1?(D*=1.05,k*=.92):S===2?(D*=.95,O*=1.04,k*=1.02):S===3&&(D*=1.03,k*=.95);let A=(1-q(4,14.5,r))*.5;D-=.14*A,O-=.03*A;let j=J(n,.86,1.06)*(.9+.2*E),ee=new H(D*j,O*j,k*j);if(u(s,c,S,ee,1)&&++o<a&&n()<.68){let e=n()<.5?2:1;for(let t=0;t<e&&o<a;t++){let e=n()*o6,t=J(n,.3,.86)*(S===2?.7:1),r=s+Math.cos(e)*t,i=c+Math.sin(e)*t,a=J(n,.9,1.06);u(r,i,S,ee.clone().multiplyScalar(a),.9)&&o++}}}}let d=new fi,f=new H,p=0,m=0,h=0;for(let[e,t]of o){let[n,r]=e.split(`|`),a=l6[Number(n)].name,o=new Ec(this._billboardGeo,i[a],t.length);for(let e=0;e<t.length;e++){let n=t[e];d.position.set(n.x,n.y,n.z),d.rotation.set(0,0,0),d.scale.set(n.w,n.h,1),d.updateMatrix(),o.setMatrixAt(e,d.matrix),f.setRGB(n.r,n.g,n.b),o.setColorAt(e,f)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingBox(),o.computeBoundingSphere(),o.frustumCulled=!0,o.castShadow=!1,o.receiveShadow=!1,o.name=`grass-${a}-${e.replace(/\|/g,`-`)}`,this.grass.add(o);let s=t.length*2;p+=s,m+=t.length,h++}this.stats.grassClumps=m,this.stats.grassTris=p,this.stats.grassDraws=h}_buildFlowers(){let e=this.quality,t=this.low,n=S1(6421),r=Math.max(24,Math.floor(e.flowerClumps??(t?85:210))),i=t?2:5,a=function(){let e=(e,t)=>{e.fillStyle=t===`alpha`?`#000000`:`#2a7f5c`,e.fillRect(0,0,1152,768);for(let n=0;n<6;n++){let r=n%3*384,i=Math.floor(n/3)*384;e.save(),e.translate(r,i),e.beginPath(),e.rect(0,0,384,384),e.clip(),_4(e,t,n,384),e.restore()}},t=[];for(let e=0;e<6;e++)t.push([e%3,1-Math.floor(e/3)]);return{map:r4(1152,768,t=>e(t,`color`),!0),alpha:r4(1152,768,t=>e(t,`alpha`),!1),cols:3,rows:2,cells:t}}(),o=new _u({alphaTest:.34,side:2,color:0xffffff});x4(o,{colorTex:a.map,alphaTex:a.alpha,wind:this.uniforms,sway:.62,baseMul:[.88,.92,.9],tipMul:[1.05,1.03,.97],waveBoost:.1,atlas:[a.cols,a.rows],key:`flower`});let s=n6().filter(e=>e.big),c=(e,t,r,i)=>{for(let a=0;a<50;a++){let a=n()*o6,o=J(n,9,32),s=Math.cos(a)*o,c=Math.sin(a)*o;if(b2(s,c)<1.6)continue;let l=!0;for(let e of this.bushCenters)if(Math.hypot(s-e.x,c-e.z)<(e.radius??1.4*e.scale)+1.1){l=!1;break}if(l)return{x:s,z:c,rx:J(n,e,t),rz:J(n,r,i),rot:n()*o6}}let a=n()*o6,o=J(n,18,28);return{x:Math.cos(a)*o,z:Math.sin(a)*o,rx:2,rz:1.2,rot:n()*o6}},l=[];for(let e=0;e<d6.length;e++){let t=d6[e],o=Math.max(3,Math.round(r*t.share)),u=a.cells[t.cell],d=[s6[e%s6.length]];for(;d.length<i;)d.push(c(1.8,3.3,1.1,1.9));let f=[],p=Math.round(o*.12),m=0,h=(e,r,i)=>{if(f.length>=o||Math.hypot(e,r)<4.2||b2(e,r)<1.26)return!1;for(let t of this.bushCenters)if(Math.hypot(e-t.x,r-t.z)<.86*(t.radius??1.4*t.scale))return!1;for(let t of s)if(Math.hypot(e-t.x,r-t.z)<t.s*.85+.15)return!1;let a=J(n,.9,1.08);return f.push({x:e,y:e0(e,r)-.02,z:r,w:J(n,t.w[0],t.w[1])*i,h:J(n,t.h[0],t.h[1])*i*J(n,.92,1.1),r:a*J(n,.98,1.05),g:a,b:a*J(n,.94,1.02)}),!0};for(;f.length<o&&m++<o*70;){let e,t;if(f.length<o-p){let r=d[Math.floor(n()*d.length)%d.length],i=n()*o6,a=n()**.7,o=Math.cos(i)*a*r.rx,s=Math.sin(i)*a*r.rz,c=Math.cos(r.rot),l=Math.sin(r.rot);e=r.x+o*c-s*l,t=r.z+o*l+s*c}else{let r=n()*o6,i=J(n,6.5,34);e=Math.cos(r)*i,t=Math.sin(r)*i}let r=J(n,.8,1.1);if(h(e,t,r)&&n()<.32&&f.length<o){let i=n()*o6,a=J(n,.2,.44);h(e+Math.cos(i)*a,t+Math.sin(i)*a,r*J(n,.85,1.05))}}for(let e of f)e.cell=u,l.push(e)}if(!l.length)return;let u=this._billboardGeo.clone(),d=new Float32Array(l.length*2);for(let e=0;e<l.length;e++)d[e*2]=l[e].cell[0],d[e*2+1]=l[e].cell[1];u.setAttribute(`aCell`,new vc(d,2));let f=new Ec(u,o,l.length),p=new fi,m=new H;for(let e=0;e<l.length;e++){let t=l[e];p.position.set(t.x,t.y,t.z),p.rotation.set(0,0,0),p.scale.set(t.w,t.h,1),p.updateMatrix(),f.setMatrixAt(e,p.matrix),m.setRGB(t.r,t.g,t.b),f.setColorAt(e,m)}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.computeBoundingSphere(),f.frustumCulled=!0,f.castShadow=!1,f.receiveShadow=!1,f.name=`meadow-flowers`,this.group.add(f),this._flowerMeshes.push(f),this.stats.flowerClumps=l.length,this.stats.flowerTris=l.length*2,this.stats.flowerDraws=1}update(e,t){let n=this.uniforms;if(n.time.value=t.time,n.gust.value=t.gust,n.energy.value=t.energy,n.strength.value=t.strength,n.dir.value.copy(t.dir3),!this.bushes.length)return;let r=this._axis.crossVectors(a6,t.dir3);r.lengthSq()<1e-5&&r.copy(a6),r.normalize();let i=G(t.strength/.72,0,1.8);for(let e of this.bushes){let n=t.time-e.delay,a=t.gustAt(n),o=t.swellAt(n),s=e.flex*(.012*i*Math.sin(n*.7+e.phase)+.075*a*i+.03*t.strength*(.3+.14*o+.72*a)),c=e.flex*(.01*i*Math.sin(n*.9+e.phase*2.1)+.016*a*i*Math.sin(n*1.9+e.phase*3));this._qBend.setFromAxisAngle(r,s),this._qSide.setFromAxisAngle(t.dir3,c),e.group.quaternion.copy(this._qBend).multiply(this._qSide)}}},p6=.07;function m6(e){return new H(X[e]??e)}function Q(e,t,n){return m6(e).lerp(m6(t),n)}var h6={bed:Q(`soil`,`grassDeep`,.55).multiplyScalar(.5),sandWet:Q(`sandWet`,`soil`,.35).multiplyScalar(.84),sand:Q(`sand`,`sandWet`,.35),wet:Q(`barkDark`,`soil`,.35).multiplyScalar(.72),wetDark:Q(`barkDark`,`grassDeep`,.25).multiplyScalar(.8),moss:Q(`rockMoss`,`grassBase`,.35).multiplyScalar(.9),mossLight:Q(`rockMossLight`,`grassBright`,.3),mossShade:Q(`grassShadow`,`rockMoss`,.35).multiplyScalar(.9),mossDeep:Q(`grassDeep`,`grassShadow`,.3).multiplyScalar(.9),grass:Q(`grassBase`,`rockMoss`,.35),grassLight:m6(`grassBright`),soil:Q(`soil`,`grassShadow`,.35).multiplyScalar(.86),soilLight:Q(`soilLight`,`soil`,.35).multiplyScalar(.84),rock:Q(`rockBase`,`rockMid`,.35),rockMid:m6(`rockMid`),rockLight:Q(`rockLight`,`rockMid`,.3),rockWarm:Q(`rockWarm`,`rockMid`,.35),rockShadow:m6(`rockShadow`)},g6=[Q(`grassShadow`,`grassBase`,.4),Q(`grassDeep`,`grassBase`,.55),m6(`grassBase`),Q(`grassBase`,`grassMid`,.6),Q(`grassShadow`,`meadowCool`,.35),Q(`leafShade`,`grassBase`,.5)],_6=[m6(`grassBright`),m6(`leafSun`),m6(`grassSun`),Q(`grassMid`,`leafLime`,.55),m6(`grassMid`),m6(`leafSun`)],v6=[m6(`podBrown`),m6(`podAmber`),Q(`podBrown`,`barkDark`,.45),Q(`podBrown`,`podAmber`,.55)],y6=[Q(`grassBase`,`grassMid`,.45),m6(`grassBase`),Q(`grassBase`,`grassShadow`,.3),Q(`grassMid`,`grassBase`,.4)],b6=[m6(`grassSun`),m6(`leafLime`),m6(`grassBright`),m6(`leafSun`)],x6=Q(`leafDeep`,`leafShade`,.45),S6=Q(`leafBright`,`leafSun`,.35),C6=[Q(`leafMid`,`leafDark`,.35),Q(`grassBase`,`leafMid`,.4),Q(`rockMoss`,`leafMid`,.5),Q(`leafMid`,`leafBright`,.35),Q(`leafDark`,`rockMoss`,.45),Q(`rockMoss`,`grassMid`,.4),Q(`grassBase`,`leafBright`,.25)],w6=[m6(`bloomCream`),Q(`bloomCream`,`bloomPink`,.4),Q(`daisyWhite`,`bloomPink`,.32)],T6=[Q(`bloomPink`,`bloomMagenta`,.4),m6(`bloomPink`),Q(`bloomPink`,`daisyWhite`,.28)],E6=[m6(`daisyWhite`),Q(`daisyWhite`,`waterFoam`,.5),m6(`bloomCream`),Q(`daisyWhite`,`bloomPink`,.16)],eb=m6(`bloomCream`),tb=[m6(`daisyYellow`),m6(`butterYellow`),Q(`daisyYellow`,`podAmber`,.45)],nb=[m6(`rockLight`),Q(`rockLight`,`rockWarm`,.45),Q(`rockLight`,`rockMid`,.3),Q(`rockLight`,`rockMossLight`,.15)],rb=[m6(`rockMid`),Q(`rockBase`,`rockMid`,.5),Q(`rockBase`,`rockShadow`,.2),Q(`rockMid`,`rockBase`,.4)],ib=[m6(`rockShadow`),Q(`rockShadow`,`rockBase`,.3),Q(`rockShadow`,`rockBase`,.12)],ab=[m6(`rockMoss`),Q(`rockMoss`,`grassBase`,.35),Q(`rockMoss`,`barkMoss`,.45),Q(`rockMossLight`,`rockMoss`,.4)],ob=[Q(`sand`,`rockWarm`,.3),m6(`rockLight`),m6(`rockMid`),Q(`sand`,`sandWet`,.4),m6(`sandWet`),Q(`rockBase`,`rockShadow`,.3),Q(`rockWarm`,`rockMid`,.4)],sb=[Q(`barkBase`,`barkShadow`,.55),Q(`barkShadow`,`barkDark`,.45),Q(`barkBase`,`barkDark`,.4),Q(`barkMid`,`barkShadow`,.5)],cb=Q(`barkDark`,`soil`,.22).multiplyScalar(.8),lb=[m6(`barkLight`),m6(`barkSun`),m6(`podAmber`),m6(`barkMid`)],ub=[Q(`rockMoss`,`barkMoss`,.35),Q(`rockMoss`,`grassBase`,.3),Q(`rockMossLight`,`rockMoss`,.5),Q(`barkMoss`,`grassShadow`,.35)],db=[m6(`grassBright`),Q(`grassBright`,`leafLime`,.5),m6(`leafLime`),Q(`grassMid`,`grassBright`,.5),m6(`rockMossLight`)],fb=Q(`waterFoam`,`waterCaustic`,.45),pb=Y(`#cfe6ff`),mb=new H,hb=new H;function $(e,t,n,r,i,a,o=0,s=0){e.pos.push(t,n,r),e.col.push(i.r*a,i.g*a,i.b*a),e.sway&&(e.sway.push(o),e.phase.push(s))}function gb(e,t,n,r,i,a=1,o=a,s=a,c=0,l=c,u=c,d=0){$(e,t[0],t[1],t[2],i,a,c,d),$(e,n[0],n[1],n[2],i,o,l,d),$(e,r[0],r[1],r[2],i,s,u,d)}function _b(e,{sway:t=!1}={}){let n=new yo;return n.setAttribute(`position`,new U(e.pos,3)),n.setAttribute(`color`,new U(e.col,3)),t&&(n.setAttribute(`aSway`,new U(e.sway,1)),n.setAttribute(`aPhase`,new U(e.phase,1))),n.computeVertexNormals(),n.computeBoundingSphere(),n}function vb(e,t,n){for(let r=0;r<e;r++){let i=r/e*Math.PI*2,a=(r+1)/e*Math.PI*2,o=(e,t)=>{let r=Math.sin(e);n(r*Math.cos(t),Math.cos(e),r*Math.sin(t))},s=Math.PI/t;o(0,i),o(s,a),o(s,i);for(let e=1;e<t-1;e++){let n=e/t*Math.PI,r=(e+1)/t*Math.PI;o(n,i),o(r,a),o(r,i),o(n,i),o(n,a),o(r,a)}let c=Math.PI-Math.PI/t;o(c,i),o(c,a),o(Math.PI,i)}}var yb=`
  uniform vec3 uRimColor;
  uniform vec3 uShadowTint;
  uniform vec3 uHighlightTint;
  uniform float uRimStrength;
  uniform float uRimPower;
  uniform float uToonLift;
`;function bb(e,t={}){let{rimColor:n=`leafRim`,rimStrength:r=.3,rimPower:i=3,shadowTint:a=[.8,.94,1.14],highlightTint:o=[1.08,1.02,.93],lift:s=.6,key:c=`default`}=t,l=`pond-toon:${c}:${r}:${i}:${s}`;return e.onBeforeCompile=e=>{e.uniforms.uRimColor={value:m6(n)},e.uniforms.uShadowTint={value:new B(...a)},e.uniforms.uHighlightTint={value:new B(...o)},e.uniforms.uRimStrength={value:r},e.uniforms.uRimPower={value:i},e.uniforms.uToonLift={value:s},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${yb}`).replace(`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;`,`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
        {
          float directLum = dot( reflectedLight.directDiffuse, vec3( 0.299, 0.587, 0.114 ) );
          float ndl = 0.0;
          #if NUM_DIR_LIGHTS > 0
            ndl = dot( normal, directionalLights[ 0 ].direction );
          #endif
          float lit = smoothstep( -0.06, 0.3, ndl ) * smoothstep( 0.003, 0.05, directLum );
          vec3 tinted = mix( outgoingLight * uShadowTint, outgoingLight * uHighlightTint, lit );
          outgoingLight = mix( tinted, outgoingLight, 0.18 ) + uToonLift * diffuseColor.rgb * 0.045;
          vec3 viewDir = normalize( vViewPosition );
          float fres = pow( 1.0 - clamp( dot( normal, viewDir ), 0.0, 1.0 ), uRimPower );
          float rimMask = mix( 0.18, 1.0, lit );
          outgoingLight += uRimColor * fres * rimMask * uRimStrength;
        }`)},e.customProgramCacheKey=()=>l,e.needsUpdate=!0,e}function xb(e={},t={}){let{gradient:n=`soft`,...r}=e;return bb(new gu({gradientMap:n===`crisp`?l0:u0,...r}),{key:t.key??r.name??`mat`,...t})}var Sb=`
  attribute float aShore;
  uniform float uTime;
  uniform float uWaveAmp;
  uniform float uEnergy;
  uniform float uGust;
  varying float vShore;
  varying vec3 vWorld;
  varying vec2 vXZ;
  void main() {
    vShore = aShore;
    vXZ = position.xz;
    // Soft breathing swell; fades to zero well before the waterline so banks never gap.
    float fall = 1.0 - smoothstep(0.2, 0.84, aShore);
    float w = sin(position.x * 1.35 + uTime * 0.9) * cos(position.z * 1.15 - uTime * 0.7)
            + 0.5 * sin((position.x + position.z) * 2.1 + uTime * 1.3);
    float disp = w * uWaveAmp * (0.0055 + 0.0035 * uEnergy + 0.003 * uGust) * fall;
    vec3 p = vec3(position.x, position.y + disp, position.z);
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Cb=`
  uniform float uTime;
  uniform vec3 uAbyss;
  uniform vec3 uDeep;
  uniform vec3 uMid;
  uniform vec3 uShallow;
  uniform vec3 uMarg;
  uniform vec3 uFoam;
  uniform vec3 uCaustic;
  uniform vec3 uShore;
  uniform vec3 uSky;
  uniform vec3 uZenith;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uFogColor;
  uniform float uSpec;
  uniform float uNight;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uEnergy;
  uniform float uGust;
  varying float vShore;
  varying vec3 vWorld;
  varying vec2 vXZ;

  ${h0}

  // Crossing swell trains; returns the surface gradient (five cos terms).
  vec2 swellGrad(vec2 p, float t) {
    float sp = 0.8 + 0.45 * uEnergy;
    float t1 = t * sp;
    float ca = cos(dot(p, vec2(1.7, 0.8)) + t1 * 0.95);
    float cb = cos(dot(p, vec2(-1.1, 2.3)) - t1 * 1.15);
    float cc = cos(dot(p, vec2(3.3, 3.7)) + t1 * 1.75);
    float cd = cos(dot(p, vec2(4.9, -3.4)) - t1 * 2.15);
    float ce = cos(dot(p, vec2(-6.6, 5.2)) + t1 * 2.6);
    return vec2(
      1.7 * ca - 0.79 * cb + 1.52 * cc + 1.08 * cd - 0.92 * ce,
      0.8 * ca + 1.66 * cb + 1.70 * cc - 0.75 * cd + 0.73 * ce
    );
  }

  void main() {
    vec2 p = vXZ;
    float t = uTime;
    float s = vShore;
    float wind = 0.82 + 0.42 * uEnergy + 0.3 * uGust;

    // Surface normal: crossing swell + fine wind chop.
    vec2 g = swellGrad(p, t) * (0.027 * wind);
    float rc = cos(p.x * 9.7 + p.y * 4.1 + t * 2.4);
    float rd = cos(p.y * 11.3 - p.x * 5.3 - t * 2.9);
    g += vec2(9.7 * rc - 5.3 * rd, 4.1 * rc + 11.3 * rd) * (0.0015 * wind);
    vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

    vec3 V = normalize(cameraPosition - vWorld);
    float NoV = clamp(dot(N, V), 0.0, 1.0);

    // Local pond coordinates: shoreline fraction s (0 centre .. ~1.05 waterline).
    float ang = atan(p.y, p.x);
    float nSlow = vnoise(p * 0.9 + vec2(3.1, 7.7));
    float wob = 0.04 * sin(ang * 3.0 + 0.8) + 0.026 * sin(ang * 5.0 - 1.7 + t * 0.06) + 0.06 * (nSlow - 0.5);
    float d = s + wob;
    float dE = 1.05 - s;

    // Painterly depth bands: abyss -> cobalt -> azure -> turquoise -> crystal shallows.
    float b1 = smoothstep(0.9, 0.955, d);
    float b2 = smoothstep(0.745, 0.8, d);
    float b3 = smoothstep(0.575, 0.63, d);
    float b4 = smoothstep(0.345, 0.4, d);
    vec3 col = mix(uAbyss, uDeep, b4);
    col = mix(col, uMid, b3);
    col = mix(col, uShallow, b2);
    col = mix(col, uMarg, b1);
    float edgeSheet = smoothstep(0.992, 1.045, d);
    col = mix(col, uShore, edgeSheet * 0.75);

    // Painted contour strokes drifting along the band edges.
    float wob2 = 0.01 * sin(ang * 7.0 + t * 0.35) + 0.014 * (vnoise(p * 1.7 + vec2(-t * 0.08, 4.2)) - 0.5);
    float cLine = smoothstep(0.011, 0.0, abs(d - 0.928 - wob2));
    cLine += smoothstep(0.009, 0.0, abs(d - 0.773 - wob2 * 1.4));
    cLine += smoothstep(0.008, 0.0, abs(d - 0.603 - wob2 * 1.8));
    cLine += smoothstep(0.007, 0.0, abs(d - 0.372 - wob2 * 2.2)) * 0.7;
    float cBreak = smoothstep(0.34, 0.68, vnoise(p * 3.4 + vec2(t * 0.12, -t * 0.06)));
    col = mix(col, mix(uCaustic, uFoam, 0.55), clamp(cLine, 0.0, 1.0) * (0.1 + 0.32 * cBreak));

    // Moving caustic arcs through the crystal mid-water.
    float ca = sin(p.x * 3.4 + 1.5 * sin(p.y * 2.6 + t * 0.5) + t * 0.3);
    float cb = sin(p.y * 3.9 + 1.4 * sin(p.x * 2.4 - t * 0.36) - t * 0.24);
    float caus = pow(clamp(abs(ca * cb), 0.0, 1.0), 4.5);
    float causMask = smoothstep(0.46, 0.66, d) * (1.0 - smoothstep(0.9, 0.96, d));
    col += uCaustic * caus * causMask * 0.13 * mix(0.7, 1.0, NoV);

    // Shoreline foam: lapping main ring, broken outer curl and two lazy inner arcs.
    float lap = 0.012 * sin(ang * 8.0 - t * 1.05) + 0.007 * sin(ang * 15.0 + t * 1.6);
    float fD = dE - lap;
    float fn = vnoise(p * 5.2 + vec2(t * 0.22, -t * 0.16));
    float thick = 0.056 + 0.016 * sin(ang * 5.0 + 1.3 + t * 0.42) + 0.028 * (fn - 0.5);
    float foam = smoothstep(-0.008, 0.008, fD) * (1.0 - smoothstep(thick * 0.5, thick, fD));
    foam = smoothstep(0.2, 0.66, foam + 0.32 * (1.0 - smoothstep(0.0, 0.034, fD)));
    float lace = smoothstep(0.22, 0.6, vnoise(p * 9.0 + vec2(-t * 0.3, t * 0.2)));
    foam *= 0.74 + 0.26 * lace;
    float ringOff = 0.098 + 0.02 * sin(ang * 6.0 - t * 0.8) + 0.014 * (vnoise(p * 2.3 + vec2(t * 0.1, 1.7)) - 0.5);
    float ringBreak = smoothstep(0.38, 0.64, vnoise(p * 4.1 + vec2(-t * 0.18, t * 0.1)));
    float ring2 = (1.0 - smoothstep(0.0, 0.014, abs(fD - ringOff))) * ringBreak;
    float arcA = (1.0 - smoothstep(0.0, 0.01, abs(fD - 0.19 - 0.022 * sin(ang * 4.0 + t * 0.5) - 0.02 * (fn - 0.5)))) * smoothstep(0.48, 0.72, vnoise(p * 3.1 + vec2(t * 0.14, 2.6)));
    float arcB = (1.0 - smoothstep(0.0, 0.009, abs(fD - 0.33 - 0.028 * sin(ang * 3.0 - t * 0.4)))) * smoothstep(0.55, 0.78, vnoise(p * 2.6 + vec2(-t * 0.1, 5.3))) * 0.75;
    foam = clamp(foam + ring2 * 0.85 + arcA * 0.55 + arcB * 0.42, 0.0, 1.0);
    col += uCaustic * (1.0 - smoothstep(0.0, 0.13, fD)) * 0.045 * (1.0 - foam);
    col = mix(col, uFoam, foam * mix(0.94, 0.74, uNight));

    // Crisp sky gradient reflection.
    vec3 R = reflect(-V, N);
    R.y = max(R.y, 0.0);
    vec3 skyRefl = mix(uSky, uZenith, smoothstep(0.02, 0.5, R.y));
    float fres = pow(1.0 - NoV, 4.0);
    float refl = clamp(0.03 + fres * (0.64 - 0.12 * uNight), 0.0, 0.66);
    col = mix(col, skyRefl, refl);

    // Warm sun / cool moon glitter path with sparse twinkles on the tight lobe.
    vec3 L = normalize(uSunDir);
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float upMask = smoothstep(-0.12, 0.25, L.y);
    float glow = pow(ndh, 30.0) * 0.24 + pow(ndh, 140.0) * 0.85;
    // organic soft twinkles: noise-warped sine glints, only inside the tight glitter path
    float tw = max(sin(p.x * 29.0 + p.y * 7.0 + t * 3.4 + nSlow * 6.0) * sin(p.y * 37.0 - p.x * 6.0 - t * 2.9 + wob * 16.0), 0.0);
    float glintPatch = smoothstep(0.38, 0.72, vnoise(p * 3.6 + vec2(t * 0.22, -t * 0.16)));
    float sparkle = pow(tw, 12.0) * smoothstep(0.93, 0.992, ndh) * glintPatch;
    col += uSunColor * ((glow + sparkle * 0.7) * upMask) * uSpec;

    float fog = smoothstep(uFogNear, uFogFar, distance(cameraPosition, vWorld));
    col = mix(col, uFogColor, fog);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,wb=[[.86,-.105,0],[.945,-.04,0],[.995,.018,1],[1.03,.05,2],[1.062,.096,3],[1.11,.124,4],[1.21,.102,5],[1.33,.048,6],[1.47,-.04,7]],Tb=[0,2,4,5,6,8];function Eb(e){let t=wb.map(e=>[e[0],e[1]]);if(e<=t[0][0])return t[0][1];for(let n=0;n<t.length-1;n++){let[r,i]=t[n],[a,o]=t[n+1];if(e<=a)return K(i,o,(e-r)/(a-r))}return t[t.length-1][1]}function e8(e,t,n,r,i,a,o=.5){let s=i*J(a,.95,1.22),c=i*J(a,.66,.88),l=i*J(a,.9,1.18),u=a()*Math.PI*2,d=Math.cos(u),f=Math.sin(u),p=a()*Math.PI*2,m=J(a,-.13,.13),h=J(a,-.13,.13),g=C1(a,rb),_=C1(a,nb),v=C1(a,ib),y=a()<o,b=C1(a,ab),x=C1(a,ab),S=J(a,.2,.38),C=[[-.56,.86],[.02,1],[.56,.68]],w=[];for(let e=0;e<C.length;e++){let[i,o]=C[e],u=[];for(let g=0;g<6;g++){let _=p+g/6*Math.PI*2+J(a,-.13,.13)+e*.1,v=o*(1+J(a,-.15,.15)),y=Math.cos(_)*v*s,b=Math.sin(_)*v*l,x=(i+J(a,-.07,.07))*c,S=y+x*m,C=b+x*h;u.push([t+S*d-C*f,n+x,r+S*f+C*d])}w.push(u)}let T=J(a,-.16,.16)*s,E=J(a,-.16,.16)*l,D=[t+T*d-E*f,n+c*J(a,.95,1.08),r+T*f+E*d],O=(t,r,i,a=!1)=>{let o=r[0]-t[0],s=r[1]-t[1],l=r[2]-t[2],u=i[0]-t[0],d=i[1]-t[1],f=i[2]-t[2],p=s*f-l*d,m=l*u-o*f,h=o*d-s*u,C=Math.hypot(p,m,h)||1;p/=C,m/=C,h/=C;let w=(t[1]+r[1]+i[1])/3-n,T=G(w/c*.5+.5,0,1),E=mb,D=1;y&&m>S||a?(E.copy(T>.72?x:b),D=.88+.16*T):m>.56?(E.copy(_),D=.92+.08*T):m>.08?(E.copy(g).lerp(_,.32*T),D=.84+.08*T):m>-.42?(E.copy(g).lerp(v,.55),D=.78+.08*T):(E.copy(v),D=.7),n+w<.10500000000000001&&(E.lerp(v,.35),D*=.86);let O=e=>.92+.1*G((e[1]-n)/c*.5+.5,0,1);gb(e,t,r,i,E,D*O(t),D*O(r),D*O(i))},[k,A,j]=w;for(let e=0;e<6;e++){let t=(e+1)%6;O(k[e],A[e],k[t]),O(k[t],A[e],A[t]),O(A[e],j[e],A[t]),O(A[t],j[e],j[t]),O(D,j[t],j[e],y)}}function t8(e,t,n,r,i,a,o=!1){let s=i*J(a,.9,1.35),c=i*J(a,.55,.8),l=i*J(a,.85,1.2),u=a()*Math.PI*2,d=Math.cos(u),f=Math.sin(u),p=C1(a,ob),m=hb.copy(p).lerp(m6(`rockLight`),.45).clone(),h=mb.copy(p).lerp(m6(`rockShadow`),.5).clone(),g=[];for(let e=0;e<5;e++){let i=u+e/5*Math.PI*2+J(a,-.16,.16),o=1+J(a,-.16,.16),p=Math.cos(i)*s*o,m=Math.sin(i)*l*o;g.push([t+p*d-m*f,n+J(a,-.08,.08)*c,r+p*f+m*d])}let _=[t+J(a,-.25,.25)*s,n+c,r+J(a,-.25,.25)*l],v=[t,n-c*.7,r],y=C1(a,ab),b=o?y:m;for(let t=0;t<5;t++){let n=(t+1)%5,r=g[t],i=g[n];gb(e,_,i,r,b,1.08,.96,.9),gb(e,v,r,i,h,.82,.92,.88)}}function n8(e,t,n,r,i,a){let o=a()*Math.PI*2,s=J(a,.24,.48),c=o+s*.5,l=Math.PI*2-s,u=C1(a,C6),d=C1(a,C6),f=u.clone().lerp(d,.35).lerp(S6,.34),p=u.clone().lerp(x6,.34),m=u.clone().lerp(x6,.55).multiplyScalar(.8),h=J(a,-1,1)*.004,g=[],_=f.clone().multiplyScalar(J(a,.92,1.06));for(let e=0;e<=12;e++){let s=c+e/12*l,u=r*(1+.055*Math.sin(s*3+o)+J(a,-.028,.028)),d=e%2==0,m=i+.002+(d?.0065:.003)+Math.sin(s*2+o)*.002+Math.cos(s-c)*h*.5;g.push({x:t+Math.cos(s)*u,y:m,z:n+Math.sin(s)*u,col:(d?f:p).clone().multiplyScalar(J(a,.93,1.07))})}let v=i+.004;for(let r=0;r<12;r++){let i=g[r],a=g[r+1];$(e,t,v,n,m,.9),$(e,a.x,a.y,a.z,a.col,1.02),$(e,i.x,i.y,i.z,i.col,1)}let y=g[0],b=g[1];$(e,y.x,y.y,y.z,_,.94),$(e,b.x,b.y,b.z,p,.9),$(e,t+Math.cos(c-.12)*r*.3,i+.022,n+Math.sin(c-.12)*r*.3,_,1.1)}function r8(e,t,n,r,i,a=1,o=0){let s=i()*Math.PI*2,c=o>.5?T6:w6,l=(i,a,o,s,c,l,u)=>{let d=Math.cos(i),f=Math.sin(i),p=-f*o*c,m=d*o*c,h=t+d*a,g=n+f*a,_=r+.004,v=_+s*.52,y=t+d*(a+o*.46),b=n+f*(a+o*.46),x=t+d*(a+o),S=n+f*(a+o),C=_+s,w=l.clone().lerp(u,.55);$(e,h,_,g,l,.88),$(e,y-p,v,b-m,w,.98),$(e,x,C,S,u,1.08),$(e,h,_,g,l,.92),$(e,x,C,S,u,1.08),$(e,y+p,v,b+m,w,1)};for(let e=0;e<6;e++)l(s+e/6*Math.PI*2+J(i,-.07,.07),.03*a,J(i,.155,.2)*a,J(i,.062,.09)*a,J(i,.36,.44),C1(i,c).clone(),C1(i,E6).clone());for(let e=0;e<5;e++)l(s+(e+.5)/5*Math.PI*2+J(i,-.08,.08),.02*a,J(i,.115,.146)*a,J(i,.1,.136)*a,J(i,.36,.44),C1(i,c).clone().lerp(eb,.4),C1(i,E6).clone());for(let e=0;e<4;e++)l(s+.3+e/4*Math.PI*2+J(i,-.1,.1),.012*a,J(i,.072,.096)*a,J(i,.13,.16)*a,J(i,.42,.52),Q(`bloomCream`,`daisyYellow`,.45),C1(i,E6).clone().lerp(m6(`daisyYellow`),.28));let u=C1(i,tb),d=C1(i,tb),f=.036*a,p=r+.05*a,m=r+.096*a,h=r+.03*a,g=f*1.15;for(let r=0;r<6;r++){let i=s+r/6*Math.PI*2,a=s+(r+1)/6*Math.PI*2,o=[t+Math.cos(i)*f,p,n+Math.sin(i)*f],c=[t+Math.cos(a)*f,p,n+Math.sin(a)*f],l=[t+Math.cos(i)*g,h,n+Math.sin(i)*g],_=[t+Math.cos(a)*g,h,n+Math.sin(a)*g];gb(e,[t,m,n],c,o,u,1.14,1.04,.94),gb(e,l,_,c,d,.86,.9,1),gb(e,l,c,o,d,.86,1,1.04)}}function i8(e,t,n,r,i=3){for(let a=0;a<i;a++){let i=C1(r,db),a=t+J(r,-.1,.1),o=n+J(r,-.1,.1),s=r()*Math.PI*2,c=J(r,.016,.034),l=.079+r()*.004,u=J(r,.95,1.12);gb(e,[a+Math.cos(s)*c,l,o+Math.sin(s)*c],[a+Math.cos(s+2.2)*c,l,o+Math.sin(s+2.2)*c],[a+Math.cos(s+4.1)*c*.9,l,o+Math.sin(s+4.1)*c*.9],i,u*.94,u,u*1.06)}}function a8(e,t,n,r,i=0){let a=r()*Math.PI*2,o=J(r,.06,.1),s=o*.38,c=.0805+r()*.003,l=Math.cos(a),u=Math.sin(a),d=-u*s,f=l*s,p=C1(r,r()<.45||i>.5?T6:w6),m=C1(r,E6);$(e,t-l*o*.5,c,n-u*o*.5,p,.95),$(e,t+d,c+.004,n+f,m,1.02),$(e,t+l*o*.5,c,n+u*o*.5,m,1.05),$(e,t-l*o*.5,c,n-u*o*.5,p,.95),$(e,t+l*o*.5,c,n+u*o*.5,m,1.05),$(e,t-d,c+.004,n-f,m,1)}function o8(e,t,n,r,i,a=1,o=!1){let s=o?3:4,c=i()*Math.PI*2,l=C1(i,y6),u=C1(i,b6);for(let o=0;o<s;o++){let d=c+o/s*Math.PI*2+J(i,-.5,.5),f=Math.cos(d),p=Math.sin(d),m=J(i,.14,.28)*a,h=J(i,.017,.027)*a,g=J(i,.05,.16)*a,_=-p*h,v=f*h,y=t+Math.cos(c+o*1.9)*.02*a,b=r+Math.sin(c+o*1.9)*.02*a,x=y+f*g*.35,S=b+p*g*.35,C=n+m*.62,w=y+f*g,T=b+p*g,E=n+m;$(e,y-_,n,b-v,l,.56),$(e,y+_,n,b+v,l,.66),$(e,x+_*.7,C,S+v*.7,l,.96),$(e,y-_,n,b-v,l,.56),$(e,x+_*.7,C,S+v*.7,l,.96),$(e,x-_*.7,C,S-v*.7,l,.9),$(e,x-_*.7,C,S-v*.7,l,.94),$(e,x+_*.7,C,S+v*.7,l,1),$(e,w,E,T,u,1.12)}}function s8(e,t,n,r,i,a,o,s,c,l){let u=i-t,d=a-n,f=o-r,p=Math.hypot(u,d,f)||1,m=u/p,h=-(f/p),g=m,_=Math.hypot(h,g)||1;h=h/_*s,g=g/_*s;let v=C1(e.rng,[v6[0],v6[2]]).clone(),y=C1(e.rng,[v6[1],v6[3]]).clone(),b=e.rng,x=[];for(let e=0;e<4;e++){let t=c+e/4*Math.PI*2,n=1+J(b,-.1,.1);x.push([Math.cos(t)*h*n,Math.sin(t)*s*.82*n,Math.cos(t)*g*n])}let S=.94+b()*.12,C=[t,n,r],w=[i,a,o],T=[K(t,i,.5),K(n,a,.5),K(r,o,.5)],E=l+.04;for(let t=0;t<4;t++){let n=x[t],r=x[(t+1)%4],i=[T[0]+n[0],T[1]+n[1],T[2]+n[2]],a=[T[0]+r[0],T[1]+r[1],T[2]+r[2]];gb(e,i,C,a,v,S*.92,S*1.06,S,E,E,E,c),gb(e,i,a,w,y,S*.92,S*1.04,S*1.14,E,E,E,c)}}function c8(e,t,n,r,i){let a=r()*Math.PI*2,o=i?3+Math.floor(r()*2):5+Math.floor(r()*2),s=r()<.78?i?1:1+Math.floor(r()*2):0,c=J(r,.09,.22),l=Math.atan2(n,t);for(let u=0;u<o;u++){let o=r()*Math.PI*2,d=Math.sqrt(r())*c,f=t+Math.cos(o)*d,p=n+Math.sin(o)*d,m=u<s,h=m?J(r,.9,1.16):J(r,i?.4:.46,i?.78:.92),g=l+J(r,-.9,.9)+(u%2==0?.16:-.16),_=J(r,.1,.32)*h,v=J(r,.02,.032)*(.8+h*.32),y=Math.cos(g),b=Math.sin(g),x=-b*v,S=y*v,C=.018+J(r,-.004,.006),w=[f,C,p],T=[f+y*_*.28,C+h*.58,p+b*_*.28],E=[f+y*_,C+h,p+b*_],D=C1(r,g6),O=C1(r,_6),k=[w[0]-x*.82,w[1],w[2]-S*.82],A=[w[0]+x*.82,w[1],w[2]+S*.82],j=[T[0]-x,T[1],T[2]-S],ee=[T[0]+x,T[1],T[2]+S];if($(e,k[0],k[1],k[2],D,.56,.04,a),$(e,A[0],A[1],A[2],D,.64,.04,a),$(e,j[0],j[1],j[2],D,.94,.5,a),$(e,A[0],A[1],A[2],D,.64,.04,a),$(e,ee[0],ee[1],ee[2],D,1,.5,a),$(e,j[0],j[1],j[2],D,.94,.5,a),$(e,j[0],j[1],j[2],O,.9,.5,a),$(e,ee[0],ee[1],ee[2],O,.94,.5,a),$(e,E[0],E[1],E[2],O,1.14,1,a),m){let t=2*T[0]-.5*(w[0]+E[0]),n=2*T[1]-.5*(w[1]+E[1]),i=2*T[2]-.5*(w[2]+E[2]),o=e=>{let r=1-e;return[r*r*w[0]+2*r*e*t+e*e*E[0],r*r*w[1]+2*r*e*n+e*e*E[1],r*r*w[2]+2*r*e*i+e*e*E[2]]},s=o(.72),c=o(.9);s8(e,s[0],s[1],s[2],c[0],c[1],c[2],J(r,.036,.048),a,.9)}}let u=i?1:2;for(let i=0;i<u;i++){let i=r()*Math.PI*2,o=Math.cos(i),s=Math.sin(i),l=-s,u=t+Math.cos(i+1.3)*c*.5,d=n+Math.sin(i+1.3)*c*.5,f=J(r,.34,.56),p=J(r,.028,.044),m=C1(r,g6),h=C1(r,_6),g=u+o*f*.4,_=d+s*f*.4,v=.02+f*.62,y=u+o*f*.86,b=d+s*f*.86,x=.02+f*.92;$(e,u,.02,d,m,.56,.02,a),$(e,g+l*p,v,_+o*p,m,.94,.5,a),$(e,g-l*p,v,_-o*p,m,1,.5,a),$(e,g-l*p,v,_-o*p,m,.98,.6,a),$(e,g+l*p,v,_+o*p,m,.92,.6,a),$(e,y,x,b,h,1.1,1,a)}}var l8={MAIN:0,DARK:1,LIGHT:2,BELLY:3,EYE_A:4,EYE_B:5,PUPIL:6,GLINT:7},u8=[[`#7fca48`,`#246f49`,`#b6e26c`,`#fff0bf`,`#ffd44f`,`#e09a2a`,`#141a12`,`#fffdf0`],[`#62bd54`,`#1c6850`,`#9fdc7c`,`#fff2c8`,`#ffcf47`,`#d98f24`,`#111a14`,`#fffdf0`],[`#9bce4e`,`#356f38`,`#cfe97f`,`#fff0b8`,`#ffd857`,`#e3a02e`,`#151a11`,`#fffdf0`],[`#4fb77f`,`#19625c`,`#90ddb0`,`#fdf3ca`,`#ffd24a`,`#dc9426`,`#101a16`,`#f6fdf2`],[`#b4cb58`,`#467638`,`#dfe98a`,`#fff1c0`,`#ffd34d`,`#dd982a`,`#151a11`,`#fffdf0`]].map(e=>e.map(e=>{let t=Y(e);return[t.r,t.g,t.b]})),d8=[.066,.05,.06],f8=[0,.104,.19];function p8(e,t,n){return Y(X[e]??e).lerp(Y(X[t]??t),n)}var m8={abyss:Y(X.waterAbyss),deep:p8(`waterAbyss`,`waterDeep`,.7),mid:p8(`waterDeep`,`waterMid`,.3),shallow:p8(`waterMid`,`waterDeep`,.16),marg:p8(`waterShallow`,`waterMid`,.45),foam:Y(X.waterFoam),caustic:Y(X.waterCaustic),shore:p8(`waterShallow`,`sand`,.3)},h8={abyss:Y(`#04122e`),deep:Y(`#071d46`),mid:Y(`#0b2f66`),shallow:Y(`#104681`),marg:Y(`#1a6494`),foam:Y(`#c4daf2`),caustic:Y(`#9fd0f0`),shore:Y(`#22566f`)};function g8(e,t,n,r=.88){return Math.hypot(t,n)<=E1(e,Math.atan2(n,t))*r}function _8(e,t,n,r=.2){if(!e)return!1;let i=t-e.x,a=n-e.z,o=i*e.tx+a*e.tz,s=Math.abs(-i*e.tz+a*e.tx);return Math.abs(o)<e.len*.5+r&&s<e.rad+r}var v8=class{constructor(e,t,n,r){this.scene=e,this.quality=t,this.rng=n||S1(515),this.onFrogCall=r||(()=>{}),this.time=0,this.rippleColor=fb.clone(),this._frogCooldown=0,this.frogs=[],this.uniforms={time:{value:0},energy:{value:0},gust:{value:0}},this.waterUniforms={uTime:{value:0},uWaveAmp:{value:1},uAbyss:{value:new H},uDeep:{value:new H},uMid:{value:new H},uShallow:{value:new H},uMarg:{value:new H},uFoam:{value:new H},uCaustic:{value:new H},uShore:{value:new H},uSky:{value:new H},uZenith:{value:new H},uSunDir:{value:new B(.3,.8,.4)},uSunColor:{value:new H},uFogColor:{value:new H},uSpec:{value:.9},uNight:{value:0},uFogNear:{value:27},uFogFar:{value:112},uEnergy:this.uniforms.energy,uGust:this.uniforms.gust},this.waterMat=new mu({uniforms:this.waterUniforms,vertexShader:Sb,fragmentShader:Cb,side:2}),this.shoreMat=function(e,t){let n=xb({vertexColors:!0,side:2},{key:`pond-shore`,rimColor:`leafRim`,rimStrength:.24,rimPower:3.2,shadowTint:[.78,.95,1.18],highlightTint:[1.08,1.02,.92],lift:.6}),r=n.onBeforeCompile;return n.onBeforeCompile=(t,n)=>{r(t,n),t.uniforms.uTime=e.time,t.uniforms.uEnergy=e.energy,t.uniforms.uGust=e.gust,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aSway;
        attribute float aPhase;
        uniform float uTime;
        uniform float uEnergy;
        uniform float uGust;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float sw = aSway * aSway;
        float swayAmp = 0.05 + uEnergy * 0.045 + uGust * 0.07;
        transformed.x += sw * swayAmp * sin(uTime * 1.5 + aPhase);
        transformed.z += sw * swayAmp * 0.7 * cos(uTime * 1.2 + aPhase * 1.4);`)},n.customProgramCacheKey=()=>`botw-pond-shore-${t&&t.low?`low`:`hi`}`,n}(this.uniforms,t),this.groundMat=this.shoreMat,this.bankMat=this.shoreMat,this.decorMat=this.shoreMat,this.reedMat=this.shoreMat,this.frogMat=xb({vertexColors:!0,gradient:`crisp`},{key:`pond-frog`,rimColor:`leafRim`,rimStrength:.4,rimPower:2.4,shadowTint:[.76,.92,1.12],highlightTint:[1.1,1.04,.9],lift:.75}),this._buildFrogParts(),this.rippleRing=function(){let e=[[.62,.69],[.85,.92],[.965,1]],t=[],n=[],r=[],i=0;for(let[a,o]of e){let e=o-a>.06?1:.65;for(let r=0;r<16;r++){let i=r/16*Math.PI*2,s=Math.cos(i),c=Math.sin(i);t.push(s*a,c*a,0,s*o,c*o,0),n.push(0,0,e,0,0,e)}for(let e=0;e<16;e++){let t=i+e*2,n=i+(e+1)%16*2;r.push(t,n,t+1,n,n+1,t+1)}i+=32}let a=new yo;return a.setAttribute(`position`,new U(t,3)),a.setAttribute(`normal`,new U(n,3)),a.setIndex(r),a.boundingSphere=new co(new B(0,0,0),1.05),a}(),this.rippleMat=new ws({color:0xffffff,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}),this.ponds=[];for(let e=0;e<T1.length;e++)this._buildPond(T1[e],e);this._placeFrogs()}_buildPond(e,t){let n=!!this.quality.low,r=S1(e.seed*97+5),i=new pi;i.position.set(e.x,e.level,e.z),this.scene.add(i);let a=new hc(function(e,t){let n=t?24:32,r=t?[.32,.62,.87,1,1.09]:[.2,.42,.62,.79,.91,1,1.09],i=[0,0,0],a=[0],o=[];for(let t=0;t<r.length;t++){let o=r[t];for(let t=0;t<n;t++){let r=t/n*Math.PI*2,s=E1(e,r)*o;i.push(Math.cos(r)*s,0,Math.sin(r)*s),a.push(o)}}for(let e=0;e<n;e++)o.push(0,1+(e+1)%n,1+e);for(let e=0;e<r.length-1;e++){let t=1+e*n,r=1+(e+1)*n;for(let e=0;e<n;e++){let i=(e+1)%n,a=t+e,s=t+i,c=r+e,l=r+i;o.push(a,s,c,s,l,c)}}let s=new yo;return s.setAttribute(`position`,new U(i,3)),s.setAttribute(`aShore`,new U(a,1)),s.setIndex(o),s.computeBoundingSphere(),s}(e,n),this.waterMat);a.position.y=p6,a.renderOrder=1,i.add(a);let o=function(e,t,n){let r=n?22:38,i=(n?Tb:wb.map((e,t)=>t)).map(e=>wb[e]),a=e.seed*1.37,o=[],s=[],c=[],l=i.length;for(let n=0;n<l;n++){let[c,l,u]=i[n];for(let i=0;i<r;i++){let d=i/r*Math.PI*2,f=.022*Math.sin(d*5+a)+.015*Math.sin(d*9+a*2.1)+.009*Math.sin(d*12+a*.6),p=.018*Math.sin(d*7-a*1.1)+.011*Math.sin(d*11+a*.4),m=J(t,-1,1),h=J(t,-1,1),g=E1(e,d)*c,_=l;u===0?(g+=f*.25,n===0&&(g-=.02)):u===1?(g+=f*.45+m*.016,_+=h*.008):u===2?(g+=f*.55+m*.014,_+=Math.sin(d*6+a)*.005+h*.004):u===3?(g+=f*.62+m*.014,_+=Math.sin(d*8+a)*.006+h*.006):u===4?(g+=f*.76+m*.038,_+=Math.sin(d*7+a*1.7)*.016+h*.02):u===5?(g+=f*.9+m*.04,_+=Math.sin(d*8-a)*.016+h*.016):u===6?(g+=p+m*.04,_+=Math.sin(d*9+a*.7)*.01+h*.01):(g+=p*1.3,_+=h*.006),o.push(Math.cos(d)*g,_,Math.sin(d)*g);let v=Math.sin(d*3+a*1.3),y=Math.sin(d*6-a*.8+1.4),b=Math.sin(d*9+a*.5+.4),x=v*.62+y*.38,S=Math.sin(d*4-a*.6+2.1)*.6+Math.sin(d*7+a*.9)*.4,C,w=.92+t()*.12;u===0?(C=mb.copy(h6.bed).clone(),w*=.82):u===1?(C=S>.2?mb.copy(h6.sandWet).lerp(h6.sand,.35).clone():mb.copy(h6.sandWet).lerp(h6.mossDeep,.45).clone(),w*=.82):u===2?(C=b>.6?mb.copy(h6.rock).lerp(h6.rockShadow,.45).clone():mb.copy(h6.wet).lerp(h6.wetDark,.4).clone(),w*=.8):u===3?(C=x>.32?mb.copy(h6.mossShade).lerp(h6.moss,.4).clone():S>.42?mb.copy(h6.rock).lerp(h6.rockShadow,.35).clone():mb.copy(h6.wet).lerp(h6.wetDark,.3).clone(),w*=.86+.07*m):u===4?(C=x>-.2?mb.copy(x>.45?h6.mossLight:h6.moss).lerp(h6.mossShade,b>.15?.32:.08).clone():S>.35?mb.copy(h6.sand).lerp(h6.mossShade,.25).clone():mb.copy(h6.rockMid).lerp(h6.rock,.5).clone(),w=.93+t()*.12):u===5?(C=x>-.25?mb.copy(x>.4?h6.moss:h6.mossShade).lerp(h6.grass,.35).clone():S>.3?mb.copy(h6.soilLight).lerp(h6.sandWet,.4).clone():mb.copy(h6.soil).lerp(h6.mossDeep,.35).clone(),w=.88+t()*.12):u===6?(C=x>-.25?mb.copy(h6.mossShade).lerp(h6.mossDeep,.35).clone():mb.copy(h6.soil).lerp(h6.soilLight,.35).clone(),w*=.9):(C=mb.copy(h6.soil).lerp(h6.mossDeep,.65).multiplyScalar(.72).clone(),w*=.86),s.push(C.r*w,C.g*w,C.b*w)}}for(let e=0;e<l-1;e++){let t=e*r,n=(e+1)*r;for(let e=0;e<r;e++){let i=(e+1)%r;c.push(t+e,t+i,n+e,t+i,n+i,n+e)}}let u=new yo;return u.setAttribute(`position`,new U(o,3)),u.setAttribute(`color`,new U(s,3)),u.setIndex(c),u.computeVertexNormals(),u.computeBoundingSphere(),u}(e,r,n),s={pos:[],col:[]},c=[],l=[],u=n?2:3,d=0,f=0;for(;d<u&&f++<90;){let t=r()*Math.PI*2,i=E1(e,t),a=Math.max(.4,J(r,.46,.64)*(n?.94:1)),o=Math.min(i*J(r,.24,.62),i*.8-a);if(o<i*.05)continue;let u=Math.cos(t)*o,f=Math.sin(t)*o;if(c.some(e=>Math.hypot(e.x-u,e.z-f)<e.r+a+.1))continue;let p=.091+J(r,0,.003);n8(s,u,f,a,p,r),c.push({x:u,z:f,r:a,y:p,main:!0});let m=n?1:1+Math.floor(r()*2),h=0,g=0;for(;h<m&&g++<16;){let t=r()*Math.PI*2,n=a*J(r,.42,.68),i=a+n+J(r,-.02,.06),o=u+Math.cos(t)*i,l=f+Math.sin(t)*i;if(!g8(e,o,l,.86)||c.some(e=>Math.hypot(e.x-o,e.z-l)<(e.r+n)*.72))continue;let d=.09+J(r,0,.003);n8(s,o,l,n,d,r),c.push({x:o,z:l,r:n,y:d,main:!1}),h++}l.push({x:u,z:f,r:a}),d++}if(!n)for(let t=0;t<3;t++){let t=r()*Math.PI*2,n=E1(e,t)*J(r,.3,.72),i=Math.cos(t)*n,a=Math.sin(t)*n,o=J(r,.14,.24);if(c.some(e=>Math.hypot(e.x-i,e.z-a)<e.r+o+.08))continue;let l=.09+J(r,0,.003);n8(s,i,a,o,l,r),c.push({x:i,z:a,r:o,y:l,main:!1})}let p=Math.min(n?2:3,l.length);for(let e=0;e<p;e++){let n=l[e],i=r()*Math.PI*2,a=Math.cos(i)*n.r*.1,o=Math.sin(i)*n.r*.1,c=+((t+e)%2==1||r()<.22),u=G(n.r*2+.16,.98,1.42);r8(s,n.x+a,n.z+o,.094,r,u,c)}for(let t of l){for(let i=0;i<(n?2:3);i++){let n=r()*Math.PI*2,i=t.r+J(r,.14,.34),a=t.x+Math.cos(n)*i,o=t.z+Math.sin(n)*i;g8(e,a,o,.88)&&(c.some(e=>Math.hypot(e.x-a,e.z-o)<e.r*.95)||(r()<.62?i8(s,a,o,r,3+Math.floor(r()*2)):a8(s,a,o,r)))}if(r()<.8){let n=r()*Math.PI*2,i=t.r*J(r,1.08,1.24),a=t.x+Math.cos(n)*i,o=t.z+Math.sin(n)*i;g8(e,a,o,.88)&&!c.some(e=>Math.hypot(e.x-a,e.z-o)<+e.r)&&a8(s,a,o,r)}}let m=n?2:5;for(let t=0;t<m;t++){let t=r()*Math.PI*2,n=E1(e,t)*J(r,.62,.86),i=Math.cos(t)*n,a=Math.sin(t)*n;c.some(e=>Math.hypot(e.x-i,e.z-a)<e.r+.06)||(r()<.55?i8(s,i,a,r,3+Math.floor(r()*2)):a8(s,i,a,r))}let h=null;if(t===1||t===2){let t=e.seed*1.93%(Math.PI*2),n=E1(e,t)*J(r,.955,.985),i=Math.cos(t)*n,a=Math.sin(t)*n,o=t+Math.PI*.5+J(r,-.3,.3),c=J(r,1.25,1.62),l=J(r,.1,.124);(function(e,t,n,r,i,a,o,s){let c=Math.cos(r),l=Math.sin(r),u=-l,d=o()*Math.PI*2,f=J(o,-.12,.12),p=C1(o,sb),m=C1(o,sb).clone().lerp(m6(`barkLight`),.45),h=C1(o,ub),g=[];for(let e=0;e<=4;e++){let r=e/4-.5,p=f*(1-4*r*r),m=t+c*r*i+u*p,h=n+l*r*i+c*p,_=.078+s*r+J(o,-.004,.004),v=Math.abs(r)>.45?.8:e===2?1.04:1,y=[];for(let e=0;e<8;e++){let t=d+e/8*Math.PI*2+J(o,-.07,.07),n=1+J(o,-.13,.13)+(e%2==0?.06:-.05),i=Math.cos(t),s=Math.sin(t);y.push({x:m+u*i*a*v*n,y:_+s*a*.86*n*v,z:h+c*i*a*v*n,up:s,u:r})}g.push({ring:y,ax:m,ay:_,az:h})}let _=(e,t)=>{let n=t;if(e.up>.12){let t=.1+.24*(.5+.5*Math.sin(e.u*13+1.2))+.06*Math.cos(e.u*21),r=G((e.up-t)/.26,0,1);r>.01?(hb.copy(p).lerp(h,r*.95),n*=.88+.18*r):(hb.copy(p).lerp(m,.4),n*=.98)}else if(e.up>-.28){let t=(e.up+.28)/.44;hb.copy(p).lerp(m,.2+.55*t),n*=.84+.16*t}else hb.copy(p).lerp(cb,.72),n*=.72;let r=1-q(.085,.125,e.y);return hb.lerp(cb,r*.55),n*=1-.16*r},v=(t,n)=>{let r=_(t,n);$(e,t.x,t.y,t.z,hb,r)};for(let e=0;e<4;e++){let t=g[e],n=g[e+1];for(let e=0;e<8;e++){let r=(e+1)%8,i=J(o,.92,1.06);v(t.ring[e],i),v(n.ring[e],i*.97),v(n.ring[r],i),v(t.ring[e],i),v(n.ring[r],i),v(t.ring[r],i*.96)}}for(let t of[g[0],g[4]]){let n=C1(o,lb),r=C1(o,lb).clone().lerp(m6(`barkSun`),.4),i=[];for(let e=0;e<8;e++){let n=t.ring[e];i.push([t.ax+(n.x-t.ax)*.8,t.ay+(n.y-t.ay)*.8,t.az+(n.z-t.az)*.8])}for(let a=0;a<8;a++){let o=(a+1)%8,s=t.ring[a],c=t.ring[o],l=i[a],u=i[o];$(e,s.x,s.y,s.z,p,.8),$(e,l[0],l[1],l[2],n,.94),$(e,u[0],u[1],u[2],n,1),$(e,s.x,s.y,s.z,p,.8),$(e,u[0],u[1],u[2],n,1),$(e,c.x,c.y,c.z,p,.86),$(e,t.ax,t.ay,t.az,r,1.1),$(e,u[0],u[1],u[2],n,.95),$(e,l[0],l[1],l[2],n,1)}}})(s,i,a,o,c,l,r,J(r,-.028,.028)),h={x:i,z:a,tx:Math.cos(o),tz:Math.sin(o),len:c,rad:l}}let g=n?4:7,_=r()*Math.PI*2;for(let t=0;t<g;t++){let n=t>0&&r()<.5?_+J(r,-.32,.32):r()*Math.PI*2;_=n;let i=E1(e,n),a=J(r,.985,1.08),o=i*a,c=Math.cos(n)*o,l=Math.sin(n)*o;if(_8(h,c,l,.18))continue;let u=J(r,.115,.235)*(a>1.045?1:.88);e8(s,c,a<1.04?J(r,.046,.062):J(r,.09,.108),l,u,r,.55)}let v=n?1:2,y=r()*Math.PI*2;for(let t=0;t<v;t++){let i=y+t/v*Math.PI*2+J(r,-.4,.4),a=E1(e,i)*J(r,1.09,1.16),o=Math.cos(i)*a,c=Math.sin(i)*a,l=J(r,.34,.44)*(n?.94:1)*(t===0?1:.84);if(e8(s,o,.085,c,l,r,.96),!n){let t=i+(r()<.5?-1:1)*J(r,.72,1.08),n=E1(e,t)*J(r,1.1,1.17);e8(s,Math.cos(t)*n,.075,Math.sin(t)*n,l*J(r,.5,.68),r,.9)}}let b=n?1:3;for(let t=0;t<b;t++){let t=r()*Math.PI*2,i=E1(e,t)*J(r,1.085,1.15),a=Math.cos(t)*i,o=Math.sin(t)*i,c=J(r,.15,.24)*(n?.9:1);e8(s,a,.082+c*.1,o,c,r,.82)}let x=n?5:12;for(let t=0;t<x;t++){let t=r()*Math.PI*2,n=J(r,1,1.11),i=E1(e,t),a=Math.cos(t)*i*n,o=Math.sin(t)*i*n;_8(h,a,o,.08)||t8(s,a,Eb(n)+.006,o,J(r,.036,.074),r,r()<.28)}let S=n?8:15;for(let t=0;t<S;t++){let t=r()*Math.PI*2,i=J(r,1.06,1.27),a=E1(e,t),o=Math.cos(t)*a*i,c=Math.sin(t)*a*i;_8(h,o,c,.08)||o8(s,o,Eb(i)-.006,c,r,J(r,1,1.5),n)}let C=_b(s),w={pos:[],col:[],sway:[],phase:[]};w.rng=r;let T=G(Math.round(e.radius*(n?1.3:2)),n?3:5,n?5:7),E=r()*Math.PI*2;for(let t=0;t<T;t++){let i=E+t/T*Math.PI*2+J(r,-.32,.32),a=E1(e,i),o=a*J(r,.925,.995),s=Math.cos(i)*o,c=Math.sin(i)*o;h&&Math.hypot(s-h.x,c-h.z)<h.len*.42+.32&&(i+=.5,a=E1(e,i),o=a*J(r,.93,1),s=Math.cos(i)*o,c=Math.sin(i)*o),c8(w,s,c,r,n)}let D=new hc(function(e){let t=0,n=[];for(let r of e){let e=r.index?r.toNonIndexed():r;n.push({src:r,n:e}),t+=e.getAttribute(`position`).count}let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),s=new Float32Array(t),c=0;for(let{src:e,n:t}of n){let n=t.getAttribute(`position`),l=t.getAttribute(`normal`),u=t.getAttribute(`color`);r.set(n.array,c*3),l&&i.set(l.array,c*3),a.set(u.array,c*3);let d=t.getAttribute(`aSway`),f=t.getAttribute(`aPhase`);d&&o.set(d.array,c),f&&s.set(f.array,c),c+=n.count,t!==e&&t.dispose(),e.dispose()}let l=new yo;return l.setAttribute(`position`,new no(r,3)),l.setAttribute(`normal`,new no(i,3)),l.setAttribute(`color`,new no(a,3)),l.setAttribute(`aSway`,new no(o,1)),l.setAttribute(`aPhase`,new no(s,1)),l.computeBoundingSphere(),l}([o,C,_b(w,{sway:!0})]),this.shoreMat);D.receiveShadow=!0,D.castShadow=!n,i.add(D);let O=[],k=n?2:3,A=this.rippleRing.getAttribute(`position`),j=this.rippleRing.getAttribute(`normal`),ee=this.rippleRing.getIndex();for(let e=0;e<k;e++){let e=new yo;e.setAttribute(`position`,A),e.setAttribute(`normal`,j),e.setIndex(ee);let t=new no(new Float32Array(A.count*4),4);t.setUsage(yt),e.setAttribute(`color`,t),e.boundingSphere=new co(new B(0,0,0),1.05);let n=new hc(e,this.rippleMat);n.rotation.x=-Math.PI/2,n.position.y=p6+.016,n.visible=!1,n.renderOrder=2,i.add(n),O.push({mesh:n,geo:e,colorAttr:t,mat:this.rippleMat,active:!1,age:0,dur:2,maxRadius:1,strength:.5})}this.ponds.push({spec:e,group:i,water:a,shore:D,bank:D,decor:D,reeds:D,pads:c,ripples:O,nextPlop:J(r,1.5,5)})}_buildFrogParts(){this.frogTemplate=function(){let e=l8,t=[],n=[],r=[],i=[],a=[],o=[],s=(e,s,c,l,u,d,f)=>{let p=f.seg||8,m=f.lat||5,h=f.yaw||0,g=f.top,_=f.mid??f.top,v=f.bottom??_,y=f.shadeTop??1.05,b=f.shadeBottom??.84,x=Math.cos(h),S=Math.sin(h);vb(p,m,(f,p,m)=>{let h=f*l,C=p*u,w=m*d;t.push(e+h*x+w*S,s+C,c-h*S+w*x);let T=f/l,E=p/u,D=m/d,O=Math.hypot(T,E,D)||1;T/=O,E/=O,D/=O,n.push(T*x+D*S,E,-T*S+D*x);let k=q(.12,.78,p),A=q(.12,.78,-p),j=_,ee=_,M=0;k>=A&&k>0?(j=_,ee=g,M=k):A>0&&(j=_,ee=v,M=A),r.push(j),i.push(ee),a.push(M),o.push(K(b,y,(p+1)*.5))})};s(0,.128,-.022,.166,.118,.2,{seg:6,lat:4,top:e.DARK,mid:e.MAIN,bottom:e.MAIN,shadeTop:1.08,shadeBottom:.8}),s(0,.098,.05,.126,.076,.14,{seg:4,lat:3,top:e.LIGHT,mid:e.BELLY,bottom:e.BELLY,shadeTop:1.03,shadeBottom:.88});for(let t of[-1,1])s(t*.142,.088,-.088,.078,.076,.13,{seg:4,lat:3,yaw:-t*.42,top:e.DARK,mid:e.MAIN,bottom:e.DARK,shadeTop:1,shadeBottom:.8}),s(t*.17,.04,.006,.042,.022,.088,{seg:4,lat:2,yaw:t*.22,top:e.MAIN,mid:e.DARK,bottom:e.DARK,shadeTop:.98,shadeBottom:.84}),s(t*.1,.078,.132,.04,.068,.052,{seg:4,lat:2,yaw:-t*.25,top:e.DARK,mid:e.MAIN,bottom:e.DARK,shadeTop:.98,shadeBottom:.84}),s(t*.113,.034,.164,.05,.022,.058,{seg:4,lat:2,yaw:t*.35,top:e.LIGHT,mid:e.MAIN,bottom:e.DARK,shadeTop:1.02,shadeBottom:.86});s(0,.176,.128,.132,.088,.115,{seg:5,lat:4,top:e.DARK,mid:e.MAIN,bottom:e.BELLY,shadeTop:1.06,shadeBottom:.92});for(let t of[-1,1])s(t*.082,.236,.138,.058,.05,.058,{seg:4,lat:2,top:e.DARK,mid:e.MAIN,bottom:e.MAIN,shadeTop:1.04,shadeBottom:.84}),s(t*.09,.252,.166,.046,.048,.042,{seg:4,lat:2,top:e.EYE_A,mid:e.EYE_A,bottom:e.EYE_B,shadeTop:1.08,shadeBottom:.86}),s(t*.094,.258,.195,.027,.021,.021,{seg:3,lat:2,top:e.PUPIL,mid:e.PUPIL,bottom:e.PUPIL,shadeTop:1,shadeBottom:1}),s(t*.102,.268,.211,.0088,.0088,.007,{seg:2,lat:2,top:e.GLINT,mid:e.GLINT,bottom:e.GLINT,shadeTop:1,shadeBottom:1});let c=new ua;for(let e=0;e<t.length;e+=3)c.expandByPoint(new B(t[e],t[e+1],t[e+2]));let l=new co;return c.getBoundingSphere(l),{count:t.length/3,positionAttr:new U(t,3),normalAttr:new U(n,3),toneA:Uint8Array.from(r),toneB:Uint8Array.from(i),mix:Float32Array.from(a),shade:Float32Array.from(o),boundingBox:c,boundingSphere:l}}(),this.frogGeo={body:this.frogTemplate,throat:function(){let e=[],t=[],n=[],r=Y(`#fff3b8`),i=Y(`#ffe49a`),a=Y(`#f2cc80`);vb(5,3,(o,s,c)=>{e.push(o,s,c),t.push(o,s,c);let l=q(.05,.8,s),u=q(.05,.8,-s),d=mb.copy(i).lerp(r,l).lerp(a,u).multiplyScalar(K(.88,1.06,(s+1)*.5));n.push(d.r,d.g,d.b)});let o=new yo;return o.setAttribute(`position`,new U(e,3)),o.setAttribute(`normal`,new U(t,3)),o.setAttribute(`color`,new U(n,3)),o.boundingSphere=new co(new B(0,0,0),1.05),o}()}}_makeFrogGeometry(e){let t=this.frogTemplate,n=u8[e%u8.length],r=new Float32Array(t.count*3),{toneA:i,toneB:a,mix:o,shade:s}=t;for(let e=0;e<t.count;e++){let t=n[i[e]],c=n[a[e]],l=o[e],u=s[e],d=e*3;r[d]=(t[0]+(c[0]-t[0])*l)*u,r[d+1]=(t[1]+(c[1]-t[1])*l)*u,r[d+2]=(t[2]+(c[2]-t[2])*l)*u}let c=new yo;return c.setAttribute(`position`,t.positionAttr),c.setAttribute(`normal`,t.normalAttr),c.setAttribute(`color`,new no(r,3)),c.boundingBox=t.boundingBox,c.boundingSphere=t.boundingSphere,c}_makeFrog(e,t){let n=new pi,r=new hc(this._makeFrogGeometry(t),this.frogMat);r.castShadow=!0,n.add(r);let i=new hc(this.frogGeo.throat,this.frogMat);return i.position.set(f8[0],f8[1],f8[2]),i.scale.set(d8[0],d8[1],d8[2]),n.add(i),{group:n,body:r,throat:i,paletteIndex:t}}_placeFrogs(){let e=this.rng,t=this.quality.low?3:4,n=this.ponds,r=n.map(e=>e.pads.map((e,t)=>({p:e,idx:t})).filter(e=>e.p.r>=.36)),i=new Set,a=[0,1,2,1],o=Math.floor(e()*u8.length);for(let s=0;s<t;s++){let t=a[s%a.length]%n.length,c=r[t]?r[t].filter(e=>!i.has(t+`:`+e.idx)):[];if(!c.length)for(let e=0;e<n.length;e++){let a=(t+e+1)%n.length,o=r[a].filter(e=>!i.has(a+`:`+e.idx));if(o.length){t=a,c=o;break}}if(!c.length)break;let l=C1(e,c);i.add(t+`:`+l.idx);let u=l.p,d=this._makeFrog(e,(s+o)%u8.length),f=J(e,.98,1.26);d.group.scale.setScalar(f),d.group.position.set(u.x,.092,u.z);let p=e()*Math.PI*2;d.group.rotation.y=p,n[t].group.add(d.group);let m=r[t].filter(e=>e.idx!==l.idx);this.frogs.push({...d,pondIndex:t,padIndex:l.idx,scale:f,yaw:p,nextCall:J(e,.8,4.5),calling:!1,callT:0,callDur:.8,callKind:`ribbit`,hopT:0,hopDur:0,hopFrom:null,hopTo:null,hopPad:l.idx,hopYaw:0,nextHop:J(e,5,12),phase:e()*6.28,padOptions:m})}}_setRipple(e,t,n){let r=e.colorAttr.array;for(let e=0;e<r.length;e+=4)r[e]=t.r,r[e+1]=t.g,r[e+2]=t.b,r[e+3]=n;e.colorAttr.needsUpdate=!0}_triggerRipple(e,t,n,r=.6,i=1.1){let a=this.ponds[e];if(!a)return;let o=a.ripples.find(e=>!e.active);o||=a.ripples.reduce((e,t)=>e.age/e.dur>t.age/t.dur?e:t),o.active=!0,o.age=0,o.dur=J(this.rng,1.5,2.2),o.strength=G(r,.15,1),o.maxRadius=i*(.75+r*.5),o.mesh.position.set(t,p6+.016,n),o.mesh.visible=!0,o.mesh.scale.setScalar(.25),this._setRipple(o,this.rippleColor,0)}_startCall(e){let t=this.ponds[e.pondIndex],n=this.rng()<.55?`ribbit`:`croak`;e.calling=!0,e.callKind=n,e.callDur=n===`croak`?1.05:.72,e.callT=e.callDur;let r=t.spec.x+e.group.position.x,i=t.spec.z+e.group.position.z,a=this.listenerYaw||1.2,o=Math.sin(a),s=-Math.cos(a),c=G((r*o+i*s)/20,-.8,.8),l=n===`croak`?.95:.8;this.onFrogCall(c,l,n),this._triggerRipple(e.pondIndex,e.group.position.x,e.group.position.z,.62,1),this._frogCooldown=J(this.rng,.45,1.4)}_updateFrogs(e,t,n){this.listenerYaw=n;let r=this.rng,i=t.t,a=Math.exp(-(((i-19)/1.6)**2)),o=Math.exp(-(((i-5.8)/1.2)**2)),s=t.day*(1-t.night),c=G(.18+t.night*.82+a*.45+o*.4-s*.16,.06,1);this._frogCooldown-=e;for(let t of this.frogs){let n=this.ponds[t.pondIndex];if(t.hopT>0){t.hopT-=e;let n=G(1-t.hopT/t.hopDur,0,1),i=n*n*(3-2*n),a=K(t.hopFrom.x,t.hopTo.x,i),o=K(t.hopFrom.z,t.hopTo.z,i),s=.092+Math.sin(Math.PI*n)*.24;if(t.group.position.set(a,s,o),t.group.rotation.y=t.yaw+t.hopYaw,t.group.rotation.z=0,t.group.scale.set(t.scale*(1+.05*Math.sin(Math.PI*n)),t.scale*(1-.08*Math.sin(Math.PI*n)),t.scale*(1+.05*Math.sin(Math.PI*n))),t.hopT<=0){let e=t.hopTo.x,n=t.hopTo.z;t.group.position.set(e,.092,n),t.group.scale.setScalar(t.scale),t.padIndex=t.hopPad,t.yaw=r()*Math.PI*2,t.group.rotation.y=t.yaw,t.hopFrom=null,t.hopTo=null,r()<.4&&this._triggerRipple(t.pondIndex,e,n,.4,.8)}}else if(t.group.position.y=.092+.004*Math.sin(this.time*2+t.phase),t.group.rotation.z=.025*Math.sin(this.time*1.4+t.phase),t.nextHop-=e,t.nextHop<=0&&(t.nextHop=J(r,6,15),t.padOptions.length>0&&r()<.7)){let e=C1(r,t.padOptions),i=n.pads[t.padIndex];t.hopFrom={x:i.x,z:i.z},t.hopTo={x:e.p.x,z:e.p.z},t.hopPad=e.idx,t.hopDur=J(r,.55,.78),t.hopT=t.hopDur,t.hopYaw=Math.atan2(e.p.x-i.x,e.p.z-i.z)-t.yaw,t.hopYaw=Math.atan2(Math.sin(t.hopYaw),Math.cos(t.hopYaw))}if(t.calling){t.callT-=e;let n=G(1-t.callT/t.callDur,0,1),i=t.callKind===`ribbit`?Math.abs(Math.sin(n*Math.PI*3)):Math.abs(Math.sin(n*Math.PI*2)),a=Math.sin(n*Math.PI);t.throat.scale.set(d8[0]*(1+.58*a),d8[1]*(1+1.4*i*a),d8[2]*(1+.7*a)),t.group.rotation.x=-.12*a,t.callT<=0&&(t.calling=!1,t.throat.scale.set(d8[0],d8[1],d8[2]),t.group.rotation.x=0,t.nextCall=J(r,2.2,7.5)/Math.max(.25,c))}else t.nextCall-=e,t.nextCall<=0&&(this._frogCooldown<=0&&r()<.35+c*.65?this._startCall(t):t.nextCall=J(r,.8,2.2))}}update(e,t,n,r,i=1.2){this.time+=e;let a=n.night,o=n.day;this.uniforms.time.value=this.time,this.uniforms.energy.value=r?r.energy:0,this.uniforms.gust.value=r?r.gust:0;let s=this.waterUniforms,c=K(.9,1,o);s.uTime.value=this.time,s.uAbyss.value.copy(m8.abyss).lerp(h8.abyss,a).multiplyScalar(K(.88,1,o)),s.uDeep.value.copy(m8.deep).lerp(h8.deep,a).multiplyScalar(c),s.uMid.value.copy(m8.mid).lerp(h8.mid,a).multiplyScalar(c),s.uShallow.value.copy(m8.shallow).lerp(h8.shallow,a).multiplyScalar(c),s.uMarg.value.copy(m8.marg).lerp(h8.marg,a).multiplyScalar(c),s.uFoam.value.copy(m8.foam).lerp(h8.foam,a).multiplyScalar(K(1,.92,a)),s.uCaustic.value.copy(m8.caustic).lerp(h8.caustic,a).multiplyScalar(K(1,.85,a)),s.uShore.value.copy(m8.shore).lerp(h8.shore,a).multiplyScalar(c),s.uSky.value.copy(n.horizon).lerp(n.zenith,.45).multiplyScalar(.88),s.uZenith.value.copy(n.zenith).multiplyScalar(.95);let l=G(o*(1-a*.3),0,1);s.uSunDir.value.copy(n.sunDir).lerp(n.moonDir,q(.25,.9,a)).normalize(),s.uSunColor.value.copy(n.sunColor).multiplyScalar(1.1*l),s.uSunColor.value.r+=.34*a,s.uSunColor.value.g+=.46*a,s.uSunColor.value.b+=.82*a,s.uSpec.value=K(.95,.5,a),s.uNight.value=a;let u=this.scene.fog;u&&(s.uFogColor.value.copy(u.color),s.uFogNear.value=u.near,s.uFogFar.value=u.far),this.rippleColor.copy(fb).lerp(pb,a).multiplyScalar(K(.95,.72,a));for(let t=0;t<this.ponds.length;t++){let n=this.ponds[t];for(let t of n.ripples){if(!t.active)continue;t.age+=e;let n=t.age/t.dur;if(n>=1){t.active=!1,t.mesh.visible=!1;continue}let r=1-(1-n)**2.2;t.mesh.scale.setScalar(.22+r*t.maxRadius),this._setRipple(t,this.rippleColor,t.strength*.6*(1-n)**1.5)}if(n.nextPlop-=e,n.nextPlop<=0){n.nextPlop=J(this.rng,2.4,6.8)*(this.quality.low?1.5:1);let e=this.rng()*Math.PI*2,r=E1(n.spec,e)*J(this.rng,.15,.68);this._triggerRipple(t,Math.cos(e)*r,Math.sin(e)*r,J(this.rng,.22,.42),.9)}}this._updateFrogs(e,n,i)}},y8=c0([.04,.42,.72],[.34,.62,.88,1],.06),b8=new B(0,1,0),x8=[{key:`tanager`,body:`#3b86e0`,back:`#2c6bcb`,belly:`#ffe3a6`,head:`#3a84dc`,crown:`#72bdff`,cheek:`#fff0d2`,wing:`#2358b8`,wingBar:`#f4f8ff`,wingTip:`#163a86`,tail:`#2c62c4`,tailTip:`#1c418f`,beak:`#3a2c2a`,crest:`#67b2ff`,crestLen:.085,crestTilt:.8},{key:`saffron`,body:`#ffc62e`,back:`#f0a01c`,belly:`#fff0a2`,head:`#ffbe2b`,crown:`#ff8a1c`,cheek:`#ffe07a`,wing:`#4a3824`,wingBar:`#fff5d6`,wingTip:`#2b2016`,tail:`#e0951b`,tailTip:`#a86a12`,beak:`#3a2b20`,crest:`#ff8f1f`,crestLen:.075,crestTilt:.85},{key:`vermilion`,body:`#f2422e`,back:`#d62d20`,belly:`#ff6f45`,head:`#ee3c2a`,crown:`#ff5c3b`,mask:`#251a1e`,cheek:null,wing:`#3d2529`,wingBar:`#ffe7c2`,wingTip:`#22141a`,tail:`#cf2a20`,tailTip:`#8f1b16`,beak:`#ffb13a`,crest:`#ff4d33`,crestLen:.15,crestTilt:.95},{key:`kingbird`,body:`#1fa79c`,back:`#148478`,belly:`#fff0a6`,head:`#1b9c94`,crown:`#54dcc8`,cheek:`#fff5cf`,wing:`#116273`,wingBar:`#e8fff4`,wingTip:`#0a3d4f`,tail:`#12697a`,tailTip:`#0b4354`,beak:`#2c2a30`,crest:`#3fcbb8`,crestLen:.07,crestTilt:.8},{key:`tanager`,body:`#2fb6d6`,back:`#1f93ba`,belly:`#ffe9bd`,head:`#2baed0`,crown:`#86e6f4`,cheek:`#fff3da`,wing:`#1a6ea6`,wingBar:`#f4fbff`,wingTip:`#0f4573`,tail:`#1c75ae`,tailTip:`#124f7c`,beak:`#332c33`,crest:`#6bd8ec`,crestLen:.07,crestTilt:.8},{key:`saffron`,body:`#fff2cf`,back:`#efd9a4`,belly:`#fffbe9`,head:`#fff4d4`,crown:`#ffd24a`,cheek:`#ffffff`,wing:`#a58a54`,wingBar:`#fffbe6`,wingTip:`#6d5a36`,tail:`#e6cf98`,tailTip:`#b39a62`,beak:`#ffab3d`,crest:`#ffd45a`,crestLen:.08,crestTilt:.8}],S8=[{start:6.15,end:8.6},{start:9.35,end:11.8},{start:12.55,end:15},{start:15.75,end:17.9}],C8=new ru(1,1),w8=new ru(1,1),T8=new n(1,1,4,1,!0),E8=new n(1,1,5,1,!0),ex=new n(1,1,4,1,!0),tx=new iu(1,0);function nx(e,t=null){let n=[],r=[],i=new B,a=new B,o=t?t.x:0,s=t?t.y:0,c=t?t.z:0,l=new ur,u=new B,d=new hn,f=new br,p=new B;for(let t of e){let e=t.geo.index?t.geo.toNonIndexed():t.geo,m=e.getAttribute(`position`);f.set(t.rot?t.rot[0]:0,t.rot?t.rot[1]:0,t.rot?t.rot[2]:0),l.compose(u.set(t.pos[0],t.pos[1],t.pos[2]),d.setFromEuler(f),p.set(t.scale[0],t.scale[1],t.scale[2]));for(let e=0;e<m.count;e++){a.fromBufferAttribute(m,e),i.copy(a).applyMatrix4(l),n.push(i.x-o,i.y-s,i.z-c);let u=t.colorFn?t.colorFn(a,i):t.color;r.push(u.r,u.g,u.b)}e!==t.geo&&e.dispose()}let m=new yo;return m.setAttribute(`position`,new U(n,3)),m.setAttribute(`color`,new U(r,3)),m.computeVertexNormals(),m}var rx=class{constructor(e,t,n,r,i,a){this.scene=e,this.tree=t,this.wind=n,this.quality=r,this.rng=i||S1(8123),this.onCall=a||(()=>{}),this.clock=0,this.activeSession=-1,this.listenerYaw=.4,this.activity=0,this._geoCache=new Map,this._vcolMat=new gu({vertexColors:!0,gradientMap:y8,color:0xffffff}),this._wingMat=new gu({vertexColors:!0,gradientMap:y8,color:0xffffff,side:2}),this._occ=new Map,this._tmpA=new B,this._tmpB=new B,this._tmpC=new B,this._tmpD=new B,this._tmpE=new B,this._tmpF=new B,this._axisZ=new B(0,0,1),this.birds=[],this.perches=t.perches;let o=r.birds;for(let e=0;e<o;e++){let t=x8[e%x8.length],n={...this._build(t,e),index:e,species:t.key,speciesIndex:e%x8.length,state:`hidden`,mode:``,waitTimer:0,delay:0,targetPerch:null,occupiedPerch:null,from:new B,p1:new B,p2:new B,p3:new B,flightT:0,flightDur:1,bank:0,action:`idle`,actionT:0,actionDur:.01,nextThinkAt:0,nextCallAt:0,relocateAt:0,lookYaw:0,lookYawTarget:0,faceYaw:0,wingPhase:J(this.rng,0,6.28),wingRate:J(this.rng,5.2,6.4),phase:J(this.rng,0,6.28)};this.birds.push(n)}}_geos(e,t){if(this._geoCache.has(t))return this._geoCache.get(t);let n=e=>Y(e),r=n(e.body),i=n(e.back),a=n(e.belly),o=n(e.tail),s=n(e.tailTip),c=n(e.head),l=n(e.crown),u=e.cheek?n(e.cheek):null,d=e.mask?n(e.mask):null,f=new H,p=n(`#ffffff`),m=nx([{geo:C8,pos:[0,.2,0],scale:[.11,.1,.202],colorFn:e=>{let t=q(.15,-.65,e.z)*q(-.25,.55,e.y),n=G(q(0,.6,e.z)*q(.32,-.42,e.y)*1.28);return f.copy(r).lerp(i,t*.85).lerp(a,n),f}},{geo:T8,pos:[0,.205,-.3],rot:[-Math.PI/2-.12,0,0],scale:[.075,.22,.03],colorFn:e=>f.copy(o).lerp(s,q(-.35,.5,e.y)*.9)}]),h=new B(0,.302,.155),g=[{geo:w8,pos:[0,.302,.155],scale:[.095,.09,.093],colorFn:e=>{if(f.copy(c).lerp(l,q(.12,.82,e.y)*.95),u){let t=q(.22,.78,e.z)*q(.1,-.48,e.y);f.lerp(u,t*.9)}if(d){let t=q(.08,.42,e.z)*(1-q(.28,.62,e.y))*(1-q(.5,.85,-e.z));f.lerp(d,t)}return f}},{geo:E8,pos:[0,.294,.262],rot:[Math.PI/2,0,0],scale:[.031,.115,.031],color:n(e.beak)},{geo:tx,pos:[.061,.325,.214],scale:[.021,.026,.024],color:n(`#0a0d13`)},{geo:tx,pos:[-.061,.325,.214],scale:[.021,.026,.024],color:n(`#0a0d13`)},{geo:tx,pos:[.0655,.3325,.236],scale:[.0054,.006,.005],color:p},{geo:tx,pos:[-.0655,.3325,.236],scale:[.0054,.006,.005],color:p}];e.crest&&g.push({geo:ex,pos:[0,.39+e.crestLen*.18,.112],rot:[-e.crestTilt,0,0],scale:[.034,e.crestLen,.052],color:n(e.crest)});let _={body:m,head:nx(g,h),wing:function(e){let t=Y(e.back),n=Y(e.wing),r=Y(e.wingBar),i=Y(e.wingTip),a=[],o=[],s=(e,t,n,r,i,s)=>{a.push(e[0],e[1],e[2],n[0],n[1],n[2],i[0],i[1],i[2]);for(let e of[t,r,s])o.push(e.r,e.g,e.b)},c=[0,0,.09],l=[.25,.022,.105],u=[.5,-.035,-.055],d=[.24,.004,-.16];s(c,t,l,n,d,n),s(c,t,d,n,[0,0,-.08],t),s(l,n,u,i,d,i);let f=[[.225,0,.097],[.292,0,.078],[.288,0,-.14],[.222,0,-.152]];for(let e of[.012,-.012]){let t=[f[0][0],f[0][1]+e,f[0][2]],n=[f[1][0],f[1][1]+e,f[1][2]],i=[f[2][0],f[2][1]+e,f[2][2]],a=[f[3][0],f[3][1]+e,f[3][2]];s(t,r,n,r,i,r),s(t,r,i,r,a,r)}let p=new yo;return p.setAttribute(`position`,new U(a,3)),p.setAttribute(`color`,new U(o,3)),p.computeVertexNormals(),p}(e)};return this._geoCache.set(t,_),_}_build(e,t){let n=S1(900+t*37),r=new pi;r.visible=!1;let i=new pi;r.add(i);let a=this._geos(e,t),o=new hc(a.body,this._vcolMat);i.add(o);let s=new hc(a.head,this._vcolMat);s.position.set(0,.302,.155),i.add(s);let c=new hc(a.wing,this._wingMat),l=new hc(a.wing,this._wingMat);c.scale.x=-1,c.position.set(-.074,.238,.016),l.position.set(.074,.238,.016),c.castShadow=!0,l.castShadow=!0,i.add(c,l),o.castShadow=!0,s.castShadow=!0;let u=J(n,1.36,1.56);return r.scale.setScalar(u),this.scene.add(r),{root:r,rig:i,body:o,head:s,left:c,right:l,scale:u}}_call(e){let t=e.root.position,n=Math.sin(this.listenerYaw),r=-Math.cos(this.listenerYaw),i=G((t.x*n+t.z*r)/17,-.75,.75);this.onCall(e.species,i,1-G(e.root.position.distanceTo(new B(0,7,0))/70,0,.5))}_freeOccupancy(){this._occ.clear()}_hide(e){e.occupiedPerch&&this._occ.get(e.occupiedPerch)===e&&this._occ.delete(e.occupiedPerch),e.targetPerch&&this._occ.get(e.targetPerch)===e&&this._occ.delete(e.targetPerch),e.root.visible=!1,e.state=`hidden`,e.mode=``,e.occupiedPerch=null,e.targetPerch=null,e.action=`idle`}reset(){for(let e of this.birds)this._hide(e);this.activeSession=-1,this.activity=0}_perchPos(e,t){return e.getWorldPosition(t)}_choosePerch(e){let t=this.rng,n=this.perches.filter(e=>!this._occ.has(e));if(!n.length)return null;let r=C1(t,n);return this._occ.set(r,e),r}_startSession(e){let t=this.rng;this._occ.clear();for(let e of this.birds)e.root.visible=!1;let n=function(e,t){let n=t.slice();for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}return n}(t,this.perches),r=e===3?2:0;for(let e=0;e<this.birds.length;e++){let i=this.birds[e];if(this._hide(i),e>=this.birds.length-r){i.state=`roosting`;continue}let a=n[e%n.length];this._occ.set(a,i),i.targetPerch=a,i.occupiedPerch=null,i.state=`waiting-arrive`,i.mode=`arrive`;let o=e%3;i.waitTimer=(e<3?.25:1.7)+o*.42+J(t,0,.6),i.faceYaw=J(t,-.65,.65)}this.activeSession=e}_endSession(){for(let e of this.birds)e.state!==`hidden`&&e.state!==`roosting`&&(e.state===`waiting-arrive`?this._hide(e):e.state===`flying`?e.mode!==`depart`&&this._beginDeparture(e,.05):(e.state=`waiting-depart`,e.waitTimer=.15+e.index%3*.22+J(this.rng,0,.25)));this.activeSession=-1}_beginArrival(e){let t=this.rng,n=e.targetPerch,r=this._perchPos(n,this._tmpA).clone(),i=J(t,0,Math.PI*2),a=J(t,24,31),o=new B(r.x+Math.cos(i)*a,r.y+J(t,6,11),r.z+Math.sin(i)*a);e.from.copy(o),e.p3.copy(r),e.flightT=0,e.flightDur=J(t,3.2,4.3),e.mode=`arrive`,e.state=`flying`,e.bank=J(t,.22,.42)*(t()<.5?-1:1),e.root.visible=!0,e.root.scale.setScalar(e.scale)}_beginDeparture(e,t=0){let n=this.rng;e.occupiedPerch&&=(this._occ.get(e.occupiedPerch)===e&&this._occ.delete(e.occupiedPerch),null),e.targetPerch&&=(this._occ.get(e.targetPerch)===e&&this._occ.delete(e.targetPerch),null);let r=e.root.position.clone(),i=this.wind.angle+J(n,-.65,.65),a=J(n,25,34),o=new B(r.x+Math.cos(i)*a+this.wind.dir3.x*6,r.y+J(n,6.5,11),r.z+Math.sin(i)*a+this.wind.dir3.z*6);e.from.copy(r),e.p3.copy(o),e.flightT=-t,e.flightDur=J(n,2.7,3.7),e.mode=`depart`,e.state=`flying`,e.bank=J(n,.25,.5)*(n()<.5?-1:1),e.root.visible=!0}_beginRelocate(e){let t=this.rng,n=e.occupiedPerch;n&&this._occ.get(n)===e&&this._occ.delete(n),e.occupiedPerch=null;let r=this._choosePerch(e);r?(e.targetPerch=r,e.from.copy(this._perchPos(n,this._tmpA)),e.flightT=0,e.flightDur=J(t,1.35,2.05),e.mode=`relocate`,e.state=`flying`,e.bank=J(t,.25,.45)*(t()<.5?-1:1),e.action=`idle`):(e.occupiedPerch=n,this._occ.set(n,e),e.relocateAt=this.clock+3)}_finishFlight(e){if(e.mode===`depart`){e.root.visible=!1,e.state=`hidden`,e.mode=``;return}e.from=e.from,e.occupiedPerch=e.targetPerch,e.occupiedPerch.getWorldPosition(e.root.position);let t=this._tmpB.set(e.root.position.x,0,e.root.position.z);t.lengthSq()<.01&&t.set(1,0,0),t.normalize().applyAxisAngle(b8,e.faceYaw),e.root.lookAt(e.root.position.x+t.x,e.root.position.y,e.root.position.z+t.z),e.root.rotateZ(0),e.state=`perched`,e.mode=``,e.action=`idle`,e.actionT=0,e.nextThinkAt=this.clock+J(this.rng,.9,2.2),e.nextCallAt=this.clock+J(this.rng,.45,1.8),e.relocateAt=this.clock+J(this.rng,5.5,11),e.lookYaw=0,e.lookYawTarget=0,this.rng()<.65&&this._call(e)}_updateFlight(e,t){if(e.flightT+=t,e.flightT<0){e.root.visible=!1;return}let n=G(e.flightT/e.flightDur,0,1),r=n*n*(3-2*n),i=this._tmpA;e.targetPerch?this._perchPos(e.targetPerch,i):i.copy(e.p3);let a=e.from,o,s,c;if(e.mode===`arrive`){c=3.2,o=this._tmpC.copy(a).lerp(i,.3),o.y+=c;let t=this._tmpD.set(-(i.z-a.z),0,i.x-a.x).normalize().multiplyScalar(e.bank*5.5);o.add(t),s=this._tmpE.copy(a).lerp(i,.72),s.y+=c*.55,this._tmpF.copy(t).multiplyScalar(-.35),s.add(this._tmpF)}else if(e.mode===`relocate`)o=this._tmpC.copy(a).lerp(i,.42),o.y+=1.55,s=this._tmpE.copy(a).lerp(i,.76),s.y+=1.35,this._tmpF.set(-(i.z-a.z),0,i.x-a.x).normalize().multiplyScalar(e.bank*1.2),o.add(this._tmpF);else{o=this._tmpC.copy(a).lerp(i,.32),o.y+=3.8;let t=this._tmpD.set(-(i.z-a.z),0,i.x-a.x).normalize().multiplyScalar(e.bank*4);o.add(t),s=this._tmpE.copy(a).lerp(i,.72),s.y+=2.2}{let t=o,n=s,c=e.root.position,l=1-r,u=l*l*l,d=3*l*l*r,f=3*l*r*r,p=r*r*r;c.set(a.x*u+t.x*d+n.x*f+i.x*p,a.y*u+t.y*d+n.y*f+i.y*p,a.z*u+t.z*d+n.z*f+i.z*p)}let l=function(e,t,n,r,i,a){let o=1-i,s=3*o*o,c=6*o*i,l=3*i*i;return a.set((t.x-e.x)*s+(n.x-t.x)*c+(r.x-n.x)*l,(t.y-e.y)*s+(n.y-t.y)*c+(r.y-n.y)*l,(t.z-e.z)*s+(n.z-t.z)*c+(r.z-n.z)*l),a}(a,o,s,i,r,this._tmpD);if(l.lengthSq()>1e-6){e.root.lookAt(e.root.position.x+l.x,e.root.position.y+l.y,e.root.position.z+l.z);let t=Math.sin(Math.PI*r)*e.bank;e.root.rotateZ(t)}if(e.mode===`depart`&&n>.62){let t=1-q(.62,.94,n);e.root.scale.setScalar(e.scale*Math.max(.001,t))}else e.root.scale.setScalar(e.scale);let u=e.rig;u.position.set(0,0,0),u.rotation.set(0,0,0),e.wingPhase+=t*Math.PI*2*e.wingRate;let d=.55+.45*Math.sin(this.clock*1.6+e.phase),f=.12+(e.mode===`depart`?.95:G(d,.3,1)*.95)*Math.sin(e.wingPhase);e.right.rotation.set(0,0,f),e.left.rotation.set(0,0,-f),n>=1&&this._finishFlight(e)}_updatePerched(e,t){let n=this.rng,r=e.occupiedPerch;r&&this._perchPos(r,e.root.position);let i=e.rig,a=e.head;i.position.set(0,0,0),i.rotation.set(0,0,0),a.rotation.set(0,0,0);let o=0,s=.012*Math.sin(this.clock*2.8+e.phase);e.actionT+=t;let c=G(e.actionT/e.actionDur,0,1);if(e.action===`peck`?(o=.55*Math.sin(Math.PI*c),i.position.z=.035*Math.sin(Math.PI*c),a.rotation.x=.35*Math.sin(Math.PI*c)):e.action===`hop`?(s+=.1*Math.abs(Math.sin(Math.PI*c)),o=-.14*Math.sin(Math.PI*c)):e.action===`preen`?(o=.2*Math.sin(Math.PI*c),a.rotation.y=.95*Math.sin(Math.PI*c),a.rotation.x=.3*Math.sin(Math.PI*c)):e.action===`call`&&(o=-.12*Math.sin(Math.PI*c),s+=.025*Math.abs(Math.sin(Math.PI*c*2)),a.rotation.x=-.2*Math.sin(Math.PI*c)),e.action!==`idle`&&e.actionT>=e.actionDur&&(e.action=`idle`,e.actionT=0),e.lookYaw=K(e.lookYaw,e.lookYawTarget,1-Math.exp(-6*t)),e.action===`idle`&&(a.rotation.y=e.lookYaw),i.position.y=s,i.rotation.x=o+.03*Math.sin(this.clock*1.1+e.phase),e.left.rotation.set(-.1,-1.4,.1),e.right.rotation.set(-.1,1.4,-.1),e.state===`waiting-depart`)e.waitTimer-=t,e.waitTimer<=0&&this._beginDeparture(e,0);else{if(this.clock>=e.nextCallAt&&(e.nextCallAt=this.clock+J(n,2.8,6.5),e.action===`idle`&&(e.action=`call`,e.actionT=0,e.actionDur=.42,this._call(e))),e.action===`idle`&&this.clock>=e.nextThinkAt){e.lookYawTarget=J(n,-.9,.9);let t=n(),r;t<.27?(e.action=`peck`,r=J(n,.55,1)):t<.44?(e.action=`hop`,r=J(n,.34,.5)):t<.56?(e.action=`preen`,r=J(n,.8,1.3)):r=.4,e.action!==`idle`&&(e.actionT=0,e.actionDur=r),e.nextThinkAt=this.clock+r+J(n,1.3,3.6)}e.state===`perched`&&this.clock>=e.relocateAt&&this.activeSession!==-1&&(e.relocateAt=this.clock+J(n,5.5,10.5),!this.birds.some(t=>t!==e&&t.state===`flying`&&t.mode===`relocate`)&&this.perches.length>this.birds.length+1&&n()<.75&&this._beginRelocate(e))}}update(e,t){this.clock+=e;let n=(t%24+24)%24,r=-1;for(let e=0;e<S8.length;e++)if(n>=S8[e].start&&n<S8[e].end){r=e;break}r!==this.activeSession&&(this.activeSession!==-1&&this._endSession(),r!==-1&&this._startSession(r),this.activeSession=r);let i=0;for(let t of this.birds)t.state===`hidden`||t.state===`roosting`?t.root.visible=!1:(i++,t.state===`waiting-arrive`?(t.root.visible=!1,t.waitTimer-=e,t.waitTimer<=0&&this._beginArrival(t)):t.state===`flying`?this._updateFlight(t,e):(t.state===`perched`||t.state===`waiting-depart`)&&this._updatePerched(t,e));this.activity=i}},ix=Math.PI*2,ax=class{constructor(e,t,n){this.scene=e;let r=t.fireflies,i=new Float32Array(r*3),a=new Float32Array(r),o=new Float32Array(r),s=new Float32Array(r),c=new Float32Array(r*3),l=Y(`#ffc866`),u=Y(X.firefly),d=Y(X.fireflyGold);for(let e=0;e<r;e++){let t=3.5+Math.sqrt(n())*16,r=n()*ix,f=Math.cos(r)*t,p=Math.sin(r)*t;i[e*3]=f,i[e*3+1]=e0(f,p)+J(n,.85,3.5),i[e*3+2]=p,a[e]=J(n,0,ix),o[e]=J(n,.32,.8);let m=n();s[e]=J(n,1.35,2.35)*(m<.34?1.12:1);let h=m<.32?l:m<.64?u:d;c[e*3]=h.r,c[e*3+1]=h.g,c[e*3+2]=h.b}let f=new yo;f.setAttribute(`position`,new no(i,3)),f.setAttribute(`aPhase`,new no(a,1)),f.setAttribute(`aSpeed`,new no(o,1)),f.setAttribute(`aSize`,new no(s,1)),f.setAttribute(`aColor`,new no(c,3)),this.uniforms={uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,t.pixelRatioCap)},uWindDir:{value:new B(1,0,0)}};let p=new mu({uniforms:this.uniforms,vertexShader:`
        attribute float aPhase;
        attribute float aSpeed;
        attribute float aSize;
        attribute vec3 aColor;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec3 uWindDir;
        varying vec3 vColor;
        varying float vBlink;
        void main() {
          float t = uTime * aSpeed;
          vec3 p = position;
          p.x += sin(t * 0.7 + aPhase) * 0.85 + sin(t * 1.9 + aPhase * 1.7) * 0.22 + uWindDir.x * sin(t * 0.23 + aPhase) * 0.55;
          p.z += cos(t * 0.61 + aPhase * 1.3) * 0.85 + cos(t * 1.7 + aPhase * 2.3) * 0.22 + uWindDir.z * sin(t * 0.23 + aPhase) * 0.55;
          p.y += sin(t * 1.1 + aPhase * 2.0) * 0.28 + sin(uTime * 0.4 + aPhase) * 0.2;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = min(aSize * uPixelRatio * (390.0 / max(1.0, -mv.z)), 64.0 * uPixelRatio);
          vColor = aColor;
          float pulse = 0.5 + 0.5 * sin(uTime * aSpeed * 2.7 + aPhase * 3.7);
          vBlink = 0.16 + pow(pulse, 2.6) * 1.12;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vBlink;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          float core = smoothstep(0.36, 0.0, d);
          float halo = pow(1.0 - d, 1.9);
          float a = (core * 0.92 + halo * 0.5) * vBlink * uOpacity;
          vec3 col = mix(vColor, vec3(1.0, 0.97, 0.84), core * 0.5) * 1.3;
          gl_FragColor = vec4(col * a, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1});this.points=new dl(f,p),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=5,e.add(this.points)}update(e,t,n){let r=q(.1,.72,n.night);this.points.visible=r>.015,this.uniforms.uOpacity.value=r,this.uniforms.uTime.value=e,this.uniforms.uWindDir.value.copy(t.dir3)}},ox=class{constructor(e,t,n,r){this.scene=e;let i=t&&t.length?t:[],a=n.low?14:40,o=new Float32Array(a*3),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a*3),d=Y(`#cdffe0`),f=Y(`#fff8d8`),p=Y(X.firefly);for(let e=0;e<a;e++){let t=i.length?i[e%i.length]:null,n=r()*ix,a=J(r,.25,1.55)*(t?t.scale:1.4),m=t?t.x:Math.cos(n)*9,h=t?t.z:Math.sin(n)*9,g=m+Math.cos(n)*a,_=h+Math.sin(n)*a;o[e*3]=g,o[e*3+1]=(t&&typeof t.y==`number`?t.y:e0(g,_))+J(r,.3,1.95),o[e*3+2]=_,s[e]=J(r,0,ix),c[e]=J(r,.35,.85),l[e]=J(r,.75,1.55);let v=r(),y=v<.42?d:v<.82?f:p;u[e*3]=y.r,u[e*3+1]=y.g,u[e*3+2]=y.b}let m=new yo;m.setAttribute(`position`,new no(o,3)),m.setAttribute(`aPhase`,new no(s,1)),m.setAttribute(`aSpeed`,new no(c,1)),m.setAttribute(`aSize`,new no(l,1)),m.setAttribute(`aColor`,new no(u,3)),this.uniforms={uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,n.pixelRatioCap)},uWind:{value:new B(1,0,0)}};let h=new mu({uniforms:this.uniforms,vertexShader:`
        attribute float aPhase;
        attribute float aSpeed;
        attribute float aSize;
        attribute vec3 aColor;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec3 uWind;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float t = uTime * aSpeed;
          vec3 p = position;
          p.x += sin(t * 0.9 + aPhase) * 0.2 + cos(t * 0.5 + aPhase * 2.1) * 0.1 + uWind.x * (0.3 + 0.16 * sin(t + aPhase));
          p.z += cos(t * 0.8 + aPhase * 1.4) * 0.2 + sin(t * 0.47 + aPhase * 1.7) * 0.1 + uWind.z * (0.3 + 0.16 * sin(t + aPhase));
          p.y += sin(t * 1.35 + aPhase * 1.8) * 0.17 + sin(uTime * 0.3 + aPhase) * 0.08;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = min(aSize * uPixelRatio * (170.0 / max(1.0, -mv.z)), 30.0 * uPixelRatio);
          vColor = aColor;
          float tw = 0.5 + 0.5 * sin(uTime * aSpeed * 2.2 + aPhase * 4.0);
          vTwinkle = 0.3 + pow(tw, 2.0) * 0.7;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          float core = smoothstep(0.3, 0.0, d);
          float halo = pow(1.0 - d, 2.6);
          float a = (core * 0.62 + halo * 0.36) * vTwinkle * uOpacity;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vColor * a, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1});this.points=new dl(m,h),this.points.frustumCulled=!1,this.points.renderOrder=4,e.add(this.points)}update(e,t,n){let r=G((.3+.7*n.day)*(1-.15*n.night),0,1)*.9;this.uniforms.uOpacity.value=r,this.uniforms.uTime.value=e,this.uniforms.uWind.value.copy(t.dir3).multiplyScalar(G(t.energy,0,1.4)*.6)}},sx=[[`#4db8ff`,`#1a52d6`],[`#ffe055`,`#ff9a1c`],[`#f6efdb`,`#e4b468`],[`#ff9d45`,`#cf3d20`],[`#7df3df`,`#1a9fc9`]],cx=class{constructor(e,t,n,r){this.scene=e,this.list=[],this.dummy=new fi;let i=n.butterflies,a=new ws({color:Y(`#2c2530`)}),o=new iu(1,0),s=sx.map(e=>function(e,t){let n=Y(e),r=Y(t),i=[{p:[[.02,0,.05],[.37,.03,.215],[.46,.02,.045],[.09,0,-.02]],tips:[.05,.9,.78,.22],lift:1},{p:[[.04,0,-.035],[.35,.025,-.185],[.23,.015,-.31],[.05,0,-.125]],tips:[.08,.82,1,.25],lift:.97}],a=[],o=[],s=(e,t,i,s)=>{let c=e[i];a.push(c[0],c[1],c[2]);let l=t[i];o.push(K(n.r,r.r,l)*s,K(n.g,r.g,l)*s,K(n.b,r.b,l)*s)};for(let e of i)s(e.p,e.tips,0,e.lift),s(e.p,e.tips,1,e.lift),s(e.p,e.tips,2,e.lift),s(e.p,e.tips,0,e.lift),s(e.p,e.tips,2,e.lift),s(e.p,e.tips,3,e.lift);let c=new yo;return c.setAttribute(`position`,new U(a,3)),c.setAttribute(`color`,new U(o,3)),c.computeVertexNormals(),c}(e[0],e[1])),c=sx.map(()=>new ws({vertexColors:!0,side:2})),l=t.bushCenters;for(let t=0;t<i;t++){let n=t%sx.length,u=s[n],d=c[n],f=new pi,p=new hc(o,a);p.scale.set(.038,.038,.17),f.add(p);let m=new hc(u,d),h=new hc(u,d);m.scale.x=-1,m.position.x=-.012,h.position.x=.012,f.add(m,h);let g=t===i-1&&i>=4,_=g?{x:0,y:0,z:0,scale:1}:l[t%l.length],v=g?1.78:J(r,1.55,1.95);f.scale.setScalar(v),f.visible=!1,e.add(f),this.list.push({root:f,left:m,right:h,anchor:_,crownOrbit:g,rx:g?J(r,7.2,9.3):J(r,1.45,3.05)*_.scale,rz:g?J(r,6.2,8.8):J(r,1.45,2.95)*_.scale,ay:g?J(r,.7,1.5):J(r,.5,1.05),baseH:g?J(r,7.8,9.4):J(r,1.2,1.55)*_.scale+.35,w1:J(r,.34,.55),w2:J(r,.6,1),w3:J(r,.37,.58),w4:J(r,.62,1.05),w5:J(r,1.4,2.1),p1:J(r,0,6.28),p2:J(r,0,6.28),p3:J(r,0,6.28),p4:J(r,0,6.28),p5:J(r,0,6.28),flapPhase:J(r,0,6.28),flapSpeed:J(r,14,19),flapMod:J(r,.25,.45),flapModPhase:J(r,0,6.28),pos:new B,prev:new B,init:!1})}}_pos(e,t,n){let r=e.anchor,i=r.y||e0(e.anchor.x,e.anchor.z),a=n.dir3.x*n.energy*.55*Math.sin(t*.55+e.p4),o=n.dir3.z*n.energy*.55*Math.sin(t*.55+e.p4),s=r.x+e.rx*Math.sin(e.w1*t+e.p1)+.35*Math.sin(e.w5*t+e.p4)+a,c=r.z+e.rz*Math.sin(e.w3*t+e.p3)+.35*Math.cos(e.w5*t+e.p4*1.3)+o,l=i+e.baseH+e.ay*Math.sin(e.w4*t+e.p5)+.25*Math.abs(Math.sin(e.w1*t+e.p1))+.12*Math.sin(e.w2*t+e.p2)+.08*Math.sin(t*2.7+e.p5*1.7);return this.dummy.position.set(s,l,c)}update(e,t,n,r){let i=r.day>.12&&r.night<.55;for(let e of this.list){if(e.root.visible=i,!i){e.init=!1;continue}let r=this._pos(e,t,n);e.init||=(e.prev.copy(r),!0);let a=r.x-e.prev.x,o=r.z-e.prev.z;if(e.root.position.copy(r),Math.abs(a)+Math.abs(o)>1e-5){e.prev.copy(r);let n=Math.atan2(a,o);e.root.rotation.set(.1*Math.sin(t*1.9+e.p2),n,.1*Math.sin(t*2+e.p2))}let s=.22+.82*(1-e.flapMod+e.flapMod*(.5+.5*Math.sin(t*.45+e.flapModPhase)))*Math.sin(t*e.flapSpeed+e.flapPhase);e.right.rotation.z=s,e.left.rotation.z=-s}}},lx=class{constructor(e,t,n){this.scene=e,this.rng=n,this.count=t.leaves;let r=[],i=[],a=(e,t,n,a,o,s)=>{r.push(e,t,n),i.push(a,o,s)};a(0,0,.54,1.16,1.12,.8),a(.2,.075,-.04,.98,.96,.68),a(0,.015,-.46,.82,.84,.6),a(0,0,.54,1.16,1.12,.8),a(0,.015,-.46,.82,.84,.6),a(-.2,.075,-.04,.98,.96,.68);let o=new yo;o.setAttribute(`position`,new U(r,3)),o.setAttribute(`color`,new U(i,3)),o.computeVertexNormals();let s=new _u({vertexColors:!0,side:2,emissive:Y(`#232b10`),emissiveIntensity:.55});this.mesh=new Ec(o,s,this.count),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1;let c=[`#d9ee68`,`#f6df6a`,`#b9e264`,`#ffe98f`,`#e8c25c`,`#c9ef73`,`#f2d771`,`#a9dc5e`].map(Y);this.leaves=[],this.dummy=new fi;for(let e=0;e<this.count;e++){let t={pos:new B,vel:new B,axis:new B(1,0,0),angle:0,spin:J(n,1.5,4.5),size:J(n,.44,.76),age:0,life:0,seed:J(n,0,6.28),active:!1,delay:J(n,0,4)};this.leaves.push(t),this.mesh.setColorAt(e,C1(n,c).clone().multiplyScalar(J(n,.9,1.1)))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),e.add(this.mesh)}_spawn(e,t){let n=this.rng;if(e.active=!0,e.age=0,e.life=J(n,6,11),e.spin=J(n,1.8,5),e.axis.set(J(n,-1,1),J(n,-1,1),J(n,-1,1)).normalize(),e.angle=J(n,0,6.28),n()<.72){let t=J(n,1.5,9.5),r=n()*Math.PI*2;e.pos.set(Math.cos(r)*t,J(n,6.4,11.4),Math.sin(r)*t)}else{let t=J(n,6,22),r=n()*Math.PI*2,i=Math.cos(r)*t,a=Math.sin(r)*t;e.pos.set(i,e0(i,a)+J(n,.6,1.7),a)}e.vel.set(0,-J(n,.25,.55),0)}update(e,t,n,r){let i=this.rng,a=1.1+n.energy*7.2+n.gust*2.2,o=n.dir3.x,s=n.dir3.z,c=.5+.5*r.day;for(let t=0;t<this.count;t++){let r=this.leaves[t];if(!r.active)r.delay-=e,r.delay<=0&&this._spawn(r,n);else{r.age+=e;let t=Math.sin(r.age*2.6+r.seed)*1.6+Math.cos(r.age*1.4+r.seed*2.1)*1,c=o*a+-s*t,l=s*a+o*t,u=-.38+.55*Math.sin(r.age*2+r.seed)*.4+n.gust*.25*Math.sin(r.age*3.1+r.seed);r.vel.x+=(c-r.vel.x)*Math.min(1,e*1.8),r.vel.z+=(l-r.vel.z)*Math.min(1,e*1.8),r.vel.y=K(r.vel.y,u,Math.min(1,e*1.5)),r.pos.addScaledVector(r.vel,e),r.angle+=r.spin*e*(.6+a*.12);let d=e0(r.pos.x,r.pos.z)+.06;(r.pos.y<d||r.age>r.life||r.pos.x*r.pos.x+r.pos.z*r.pos.z>1500)&&(r.active=!1,r.delay=J(i,.4,3.2)/(.5+n.energy+n.gust))}let l=r.active?r.size*c*(.82+n.energy*.4):0;this.dummy.position.copy(r.pos),this.dummy.quaternion.setFromAxisAngle(r.axis,r.angle),this.dummy.rotateZ(Math.sin(r.age*4+r.seed)*.5),this.dummy.scale.setScalar(l),this.dummy.updateMatrix(),this.mesh.setMatrixAt(t,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}},ux=class{constructor(e,t,n){this.scene=e,this.rng=n,this.count=t.pollen,this.positions=new Float32Array(this.count*3);let r=new Float32Array(this.count),i=new Float32Array(this.count);for(let e=0;e<this.count;e++){let t=J(n,-19,19),a=J(n,-19,19);this.positions[e*3]=t,this.positions[e*3+1]=e0(t,a)+J(n,.8,10.5),this.positions[e*3+2]=a,r[e]=J(n,.85,2.05),i[e]=J(n,0,6.28)}let a=new yo;this.posAttr=new no(this.positions,3),this.posAttr.setUsage(yt),a.setAttribute(`position`,this.posAttr),a.setAttribute(`aSize`,new no(r,1)),a.setAttribute(`aPhase`,new no(i,1)),this.uniforms={uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,t.pixelRatioCap)},uTime:{value:0},uColor:{value:Y(`#ffdc8a`)}};let o=new mu({uniforms:this.uniforms,vertexShader:`
        attribute float aSize;
        attribute float aPhase;
        uniform float uPixelRatio;
        uniform float uTime;
        varying float vTw;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = min(aSize * uPixelRatio * (120.0 / max(1.0, -mv.z)), 30.0 * uPixelRatio);
          vTw = 0.5 + 0.5 * sin(uTime * 1.4 + aPhase * 3.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vTw;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          float core = smoothstep(0.36, 0.0, d);
          float glow = pow(1.0 - d, 2.0);
          float a = (core * 0.94 + glow * 0.44) * uOpacity * vTw;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uColor * 1.2, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1});this.points=new dl(a,o),this.points.frustumCulled=!1,this.points.renderOrder=4,e.add(this.points)}update(e,t,n,r){let i=G(r.day*(.42+.62*n.energy),0,1);this.points.visible=i>.01,this.uniforms.uOpacity.value=i,this.uniforms.uTime.value=t;let a=.35+2.1*n.energy+.9*n.gust,o=n.dir3.x*a*e,s=n.dir3.z*a*e;for(let n=0;n<this.count;n++){let r=this.positions[n*3]+o+Math.sin(t*.7+n*1.73)*e*.25,i=this.positions[n*3+2]+s+Math.cos(t*.6+n*2.31)*e*.25,a=this.positions[n*3+1]+Math.sin(t*.9+n*.71)*e*.18;r>19?r-=38:r<-19&&(r+=38),i>19?i-=38:i<-19&&(i+=38),a>11.2?a=.9:a<.7&&(a=10.5),this.positions[n*3]=r,this.positions[n*3+1]=a,this.positions[n*3+2]=i}this.posAttr.needsUpdate=!0}},dx=class{constructor(e,t,n,r){let i=r||S1(7711);this.fireflies=new ax(e,t,i),this.butterflies=new cx(e,n,t,i),this.leaves=new lx(e,t,i),this.pollen=new ux(e,t,i),this.spores=new ox(e,n&&n.bushCenters?n.bushCenters:[],t,i)}update(e,t,n,r){this.fireflies.update(t,n,r),this.butterflies.update(e,t,n,r),this.leaves.update(e,t,n,r),this.pollen.update(e,t,n,r),this.spores.update(t,n,r)}},fx=`modulepreload`,px={},mx={},hx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},gx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return hx(px,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?mx[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:fx,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete mx[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(mx[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},_x=[`wind`,`birds`,`night`,`crickets`];function vx(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n.buffer}function yx(e,t,n){let r=Math.floor(e.sampleRate*t),i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0),o=0,s=0,c=0,l=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;n===`brown`?(l=(l+.02*t)/1.02,a[e]=l*3.2):n===`pink`?(o=.99765*o+t*.099046,s=.963*s+t*.2965164,c=.57*c+t*1.0526913,a[e]=(o+s+c+t*.1848)*.22):a[e]=t}return i}var bx=class{constructor(e,t,n,r,{cross:i=2.4,segment:a=26}={}){this.ctx=e,this.buffer=n,this.rng=r,this.cross=Math.min(i,n.duration*.3),this.segment=Math.min(a,n.duration),this.gain=e.createGain(),this.gain.gain.value=0,this.gain.connect(t),this.current=null,this.nextSpawnAt=0,this.started=!1}start(e=0){this.started||(this.started=!0,this.nextSpawnAt=this.ctx.currentTime+e,this._spawn(this.nextSpawnAt,0))}_spawn(e,t){let n=this.ctx,r=Math.max(e,n.currentTime);if(this.current){let e=this.current;e.g.gain.cancelScheduledValues(r),e.g.gain.setValueAtTime(1,r),e.g.gain.linearRampToValueAtTime(0,r+this.cross);try{e.src.stop(r+this.cross+.05)}catch{}}let i=Math.max(0,this.buffer.duration-this.segment),a=this.rng()*i,o=n.createBufferSource();o.buffer=this.buffer;let s=n.createGain();s.gain.setValueAtTime(0,r),t>0?s.gain.linearRampToValueAtTime(1,r+t):s.gain.linearRampToValueAtTime(1,r+.04),o.connect(s),s.connect(this.gain),o.start(r,a,this.segment+.1),this.current={src:o,g:s},this.nextSpawnAt=r+this.segment-this.cross}update(){if(!this.started)return;let e=this.ctx.currentTime;e>=this.nextSpawnAt&&this._spawn(e,this.cross)}setGain(e,t=.4){this.gain.gain.setTargetAtTime(Math.max(0,e),this.ctx.currentTime,t)}},xx=class{constructor(){this.ctx=null,this.master=null,this.started=!1,this.volume=.75,this.muted=!1,this.loops={},this.rng=S1(424242),this.time=0,this._nextAmbientCall=1.2,this._nextOwl=4,this._onVisibility=()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.started&&this.ctx.resume().catch(()=>{}))},document.addEventListener(`visibilitychange`,this._onVisibility)}async start(){if(this.started)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)throw Error(`Web Audio not supported`);this.ctx=new e({latencyHint:`playback`});let t=this.ctx;this.master=t.createGain(),this.master.gain.value=0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=22,n.ratio.value=3.2,n.attack.value=.012,n.release.value=.3,this.master.connect(n),n.connect(t.destination),this.synthBus=t.createGain(),this.synthBus.gain.value=.9,this.synthBus.connect(this.master),this._buildNoise(),this.started=!0,this._applyMaster(.5);try{await t.resume()}catch{}this._loadLoops()}_buildNoise(){let e=this.ctx,t=yx(e,7,`brown`),n=yx(e,5,`pink`),r=yx(e,4,`white`);this.noise={};let i=(t,n,r,i,a)=>{let o=e.createBufferSource();o.buffer=t,o.loop=!0;let s=e.createBiquadFilter();s.type=n,s.frequency.value=r,s.Q.value=i;let c=e.createGain();return c.gain.value=0,o.connect(s),s.connect(c),c.connect(this.master),o.start(),{src:o,flt:s,g:c}};this.noise.windLow=i(t,`lowpass`,340,.7,0),this.noise.windMid=i(n,`bandpass`,760,.55,0),this.noise.leaves=i(r,`bandpass`,3600,.6,0),this.noise.leaves2=i(n,`highpass`,2600,.4,0)}async _loadLoops(){try{let{AUDIO:e}=await gx(async()=>{let{AUDIO:e}=await import(`./audio-data-DnHBXqcF.js`);return{AUDIO:e}},[],import.meta.url);await Promise.all(_x.map(async t=>{try{let n=await this.ctx.decodeAudioData(vx(e[t])),r=t===`crickets`?{cross:1.1,segment:10}:{cross:2.4,segment:26},i=new bx(this.ctx,this.master,n,S1(1e3+t.length*37),r);this.loops[t]=i,i.start(.2+this.rng()*.3)}catch{}}))}catch{}}_applyMaster(e=.12){this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume*.92,this.ctx.currentTime,e)}setVolume(e){this.volume=G(e,0,1),this._applyMaster()}setMuted(e){this.muted=!!e,this.ctx&&!this.muted&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this._applyMaster()}_chirp({f0:e,f1:t,dur:n,type:r=`sine`,gain:i=.05,pan:a=0,delay:o=0,attack:s=.008,hold:c=0}){let l=this.ctx,u=l.currentTime+o,d=l.createOscillator();d.type=r,d.frequency.setValueAtTime(e,u),d.frequency.exponentialRampToValueAtTime(Math.max(30,t),u+n);let f=l.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),u+s),c>0&&f.gain.setValueAtTime(Math.max(2e-4,i),u+Math.min(n-.01,s+c)),f.gain.exponentialRampToValueAtTime(1e-4,u+n);let p=l.createStereoPanner();p.pan.value=G(a,-.9,.9),d.connect(f),f.connect(p),p.connect(this.synthBus),d.start(u),d.stop(u+n+.06)}birdCall(e,t=0,n=1){if(!this.started||!this.ctx||this.ctx.state!==`running`||this.muted)return;let r=this.rng,i=G(n,.25,1);if(e===`tanager`){let e=1+Math.floor(r()*2),n=3050+r()*550;for(let a=0;a<e;a++)this._chirp({f0:n,f1:n*(.68+r()*.12),dur:.11+r()*.04,type:`triangle`,gain:.034*i,pan:t,delay:a*.16,attack:.012})}else if(e===`saffron`){let e=4+Math.floor(r()*3),n=2600+r()*500;for(let a=0;a<e;a++)n=G(n+(r()*2-.7)*420,2300,4300),this._chirp({f0:n,f1:n*(.86+r()*.18),dur:.06+r()*.035,type:`sine`,gain:.044*i,pan:t,delay:a*.088,attack:.008})}else if(e===`vermilion`){let e=4900+r()*500;for(let n=0;n<2;n++)this._chirp({f0:e,f1:e*.72,dur:.14,type:`sine`,gain:.03*i,pan:t,delay:n*.2,attack:.012})}else if(e===`kingbird`){let e=10+Math.floor(r()*5),n=3300+r()*350;for(let r=0;r<e;r++){let a=.7+.3*Math.sin(r/e*Math.PI);this._chirp({f0:n,f1:n*1.16,dur:.026,type:`triangle`,gain:.027*a*i,pan:t,delay:r*.034,attack:.005})}}}owl(e=0){this.started&&this.ctx&&this.ctx.state===`running`&&(this._chirp({f0:332,f1:316,dur:.42,type:`sine`,gain:.052,pan:e,delay:0,attack:.085,hold:.14}),this._chirp({f0:318,f1:296,dur:.58,type:`sine`,gain:.0468,pan:e,delay:.62,attack:.11,hold:.16}))}frogCall(e=0,t=1,n=`ribbit`){if(!this.started||!this.ctx||this.ctx.state!==`running`||this.muted)return;let r=this.ctx,i=this.rng,a=G(t,.25,1),o=n===`croak`,s=o?2:3+Math.floor(i()*3),c=o?.42:.15+i()*.04,l=o?92+i()*22:168+i()*42,u=r.currentTime+.01,d=r.createBiquadFilter();d.type=`bandpass`,d.frequency.value=o?310:540+i()*140,d.Q.value=o?2.4:2.9;let f=r.createGain();f.gain.value=o?.5:.4;let p=r.createStereoPanner();p.pan.value=G(e,-.9,.9),d.connect(f),f.connect(p),p.connect(this.synthBus);for(let e=0;e<s;e++){let t=u+e*c,n=o?.3:.105+i()*.025,s=l*(o?.94:1+e%2*.1),f=r.createOscillator();f.type=`sawtooth`,f.frequency.setValueAtTime(s,t),f.frequency.exponentialRampToValueAtTime(s*(o?1.18:1.42),t+n*.4),f.frequency.exponentialRampToValueAtTime(s*(o?.88:.96),t+n);let p=r.createOscillator();p.type=`triangle`,p.frequency.setValueAtTime(s*.5,t),p.frequency.exponentialRampToValueAtTime(s*.62,t+n);let m=r.createGain(),h=(o?.08:.058)*a;m.gain.setValueAtTime(1e-4,t),m.gain.exponentialRampToValueAtTime(h,t+.018),m.gain.setValueAtTime(h*.84,t+n*.55),m.gain.exponentialRampToValueAtTime(1e-4,t+n);let g=r.createOscillator();g.frequency.value=o?21:36+i()*8;let _=r.createGain();_.gain.value=h*.24,g.connect(_),_.connect(m.gain),f.connect(m),p.connect(m),m.connect(d),f.start(t),f.stop(t+n+.03),p.start(t),p.stop(t+n+.03),g.start(t),g.stop(t+n+.03)}window.setTimeout(()=>{try{f.disconnect(),d.disconnect(),p.disconnect()}catch{}},Math.ceil((c*s+1)*1e3))}update(e,t,n,r){if(!this.started||!this.ctx)return;let i=this.ctx;if(i.state!==`running`)return;this.time+=r;let a=i.currentTime,o=e.t,s=G(t.energy,0,1.5),c=G(t.gust,0,1.1),l=G(t.strength/.72,0,1.8),u=this.noise;u.windLow.g.gain.setTargetAtTime((.1+.5*s+.12*c)*K(1,.8,e.night),a,.35),u.windLow.flt.frequency.setTargetAtTime(240+380*s+160*c,a,.5),u.windMid.g.gain.setTargetAtTime((.03+.17*s+.1*c)*K(1,.65,e.night),a,.3),u.windMid.flt.frequency.setTargetAtTime(620+420*s,a,.6);let d=.72+.28*Math.sin(this.time*8.2+Math.sin(this.time*1.7)*2);u.leaves.g.gain.setTargetAtTime((.08*s*.5+c*l*.42)*d,a,.08),u.leaves.flt.frequency.setTargetAtTime(3300+1300*s,a,.4),u.leaves2.g.gain.setTargetAtTime((.05*s+c*l*.16)*d,a,.09);let f=G(n/6,0,1),p=Math.max(Math.exp(-(((o-6.6)/1.5)**2)),Math.exp(-(((o-17.4)/1.3)**2))),m=this.loops;if(m.wind&&(m.wind.setGain((.12+.42*s+.16*c)*K(1,.85,e.night)),m.wind.update()),m.birds){let t=e.day*(.08+.34*f+.1*p)*(1-.3*e.night);m.birds.setGain(t),m.birds.update()}if(m.night&&(m.night.setGain(q(.05,.65,e.night)*.46),m.night.update()),m.crickets){let t=q(17.4,18.8,o)*(1-q(21.5,23.5,o)),n=q(.1,.7,e.night),r=q(4.6,5.4,o)*(1-q(6,6.9,o))*.5;m.crickets.setGain(G(n*.27+t*.16+r*.2,0,.5)),m.crickets.update()}if(this._nextAmbientCall-=r,this._nextAmbientCall<=0){if(e.day>.45&&n===0){let e=[`tanager`,`saffron`,`kingbird`,`vermilion`][Math.floor(this.rng()*4)];this.birdCall(e,this.rng()*1.6-.8,.45+this.rng()*.25),this._nextAmbientCall=2.2+this.rng()*4.5}else this._nextAmbientCall=1.2}this._nextOwl-=r,this._nextOwl<=0&&(e.night>.55?(this.owl(this.rng()*.9-.45),this._nextOwl=16+this.rng()*16):this._nextOwl=2.5)}dispose(){document.removeEventListener(`visibilitychange`,this._onVisibility),this.ctx&&this.ctx.close().catch(()=>{})}},Sx=class{constructor(e,t,n){this.camera=e,this.dom=t,this.config=n,this.yaw=1.2,this.targetYaw=1.2,this.velocity=0,this.dragging=!1,this.pointerId=null,this.lastX=0,this.lastTime=0,this.radius=n.baseDistance,this.camY=n.targetY+.9,this.target=new B(0,n.targetY,0),this.onInteract=null,this._bound={down:e=>this._down(e),move:e=>this._move(e),up:e=>this._up(e),key:e=>this._key(e)},t.addEventListener(`pointerdown`,this._bound.down),t.addEventListener(`pointermove`,this._bound.move),t.addEventListener(`pointerup`,this._bound.up),t.addEventListener(`pointercancel`,this._bound.up),window.addEventListener(`keydown`,this._bound.key)}_down(e){if(e.pointerType!==`mouse`||e.button===0){this.dragging=!0,this.pointerId=e.pointerId,this.lastX=e.clientX,this.lastTime=performance.now(),this.velocity=0;try{this.dom.setPointerCapture(e.pointerId)}catch{}this.dom.classList.add(`dragging`),this.onInteract&&this.onInteract()}}_move(e){if(!this.dragging||e.pointerId!==this.pointerId)return;let t=performance.now(),n=e.clientX-this.lastX;this.lastX=e.clientX;let r=Math.max(.008,(t-this.lastTime)/1e3);this.lastTime=t;let i=n*.0052;this.targetYaw+=i,this.velocity=this.velocity*.55+i/r*.45}_up(e){(e.pointerId===void 0||e.pointerId===this.pointerId)&&this.dragging&&(this.dragging=!1,this.pointerId=null,this.dom.classList.remove(`dragging`),performance.now()-this.lastTime>90&&(this.velocity=0),this.velocity=G(this.velocity,-3.2,3.2))}_key(e){let t=document.activeElement;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&t.tagName!==`SELECT`)&&(e.key===`ArrowLeft`?(this.targetYaw-=.26,this.velocity=0,this.onInteract&&this.onInteract()):e.key===`ArrowRight`&&(this.targetYaw+=.26,this.velocity=0,this.onInteract&&this.onInteract()))}setViewport(e,t){let n=e/t,r=this.camera;r.aspect=n,r.fov=n<.8?52:this.config.fov,r.updateProjectionMatrix();let i=n<.8?this.config.portraitMaxDistance:this.config.maxDistance;this.radius=G(this.config.baseDistance*1.12/Math.max(.35,n),this.config.minDistance,i),this.camY=this.config.targetY+.9+(this.radius-this.config.baseDistance)*.11,this._viewportSet||(this._viewportSet=!0,n<.8&&(this.yaw=1,this.targetYaw=1)),this.update(0)}update(e){this.dragging||(this.targetYaw+=this.velocity*e,this.velocity*=Math.exp(-5*e),Math.abs(this.velocity)<8e-4&&(this.velocity=0)),this.yaw=((e,t,n,r)=>K(e,t,1-Math.exp(-11*r)))(this.yaw,this.targetYaw,11,e);let t=this.radius;this.camera.position.set(Math.cos(this.yaw)*t,this.camY,Math.sin(this.yaw)*t),this.camera.lookAt(this.target)}dispose(){this.dom.removeEventListener(`pointerdown`,this._bound.down),this.dom.removeEventListener(`pointermove`,this._bound.move),this.dom.removeEventListener(`pointerup`,this._bound.up),this.dom.removeEventListener(`pointercancel`,this._bound.up),window.removeEventListener(`keydown`,this._bound.key)}},Cx=e=>String(Math.floor(e)).padStart(2,`0`);function wx(e){return e<8?`Still air`:e<28?`Light air`:e<50?`Gentle breeze`:e<76?`Breeze & gusts`:`Strong gusts`}var Tx=class{constructor(e,{wind:t=55,volume:n=75}={}){this.handlers=e,this.scrubbing=!1,this.entered=!1,this._prev={};let r=e=>document.getElementById(e);this.overlay=r(`start-overlay`),this.startBtn=r(`start-btn`),this.startSpan=this.startBtn.querySelector(`span`),this.hud=r(`hud`),this.hudBody=r(`hud-body`),this.hudToggle=r(`hud-toggle`),this.playBtn=r(`play-btn`),this.timeValue=r(`time-value`),this.phaseLabel=r(`phase-label`),this.timeSlider=r(`time-slider`),this.speedGroup=r(`speed-group`),this.windSlider=r(`wind-slider`),this.windValue=r(`wind-value`),this.volumeSlider=r(`volume-slider`),this.soundBtn=r(`sound-btn`),this.soundState=r(`sound-state`),this.hint=r(`hint`),this.fallback=r(`fallback`),this.windSlider.value=String(t),this.windValue.textContent=wx(t),this.volumeSlider.value=String(n),this._bind(),requestAnimationFrame(()=>this.startBtn.focus({preventScroll:!0}))}_bind(){this.startBtn.addEventListener(`click`,()=>{this.entered||(this.entered=!0,this.startBtn.disabled=!0,this.handlers.onStart())}),this.playBtn.addEventListener(`click`,()=>this.handlers.onTogglePlay()),this.timeSlider.addEventListener(`input`,()=>{this.handlers.onTimeInput(parseFloat(this.timeSlider.value))}),this.timeSlider.addEventListener(`pointerdown`,()=>{this.scrubbing=!0}),window.addEventListener(`pointerup`,()=>{this.scrubbing=!1}),window.addEventListener(`pointercancel`,()=>{this.scrubbing=!1}),this.speedGroup.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-speed]`);t&&this.handlers.onSpeed(parseFloat(t.dataset.speed))}),this.windSlider.addEventListener(`input`,()=>{let e=parseFloat(this.windSlider.value);this.windValue.textContent=wx(e),this.handlers.onWind(e)}),this.volumeSlider.addEventListener(`input`,()=>{this.handlers.onVolume(parseFloat(this.volumeSlider.value)/100)}),this.soundBtn.addEventListener(`click`,()=>this.handlers.onToggleSound()),this.hudToggle.addEventListener(`click`,()=>{this.setCollapsed(!this.hud.classList.contains(`collapsed`))}),window.addEventListener(`keydown`,e=>{let t=document.activeElement,n=t?t.tagName:``,r=n===`INPUT`||n===`TEXTAREA`||n===`SELECT`;if(e.code===`Space`&&!r){if(this.entered){if(n===`BUTTON`)return;e.preventDefault(),this.handlers.onTogglePlay()}}else e.key===`m`||e.key===`M`?!r&&this.entered&&this.handlers.onToggleSound():(e.key===`h`||e.key===`H`)&&!r&&this.entered&&this.setCollapsed(!this.hud.classList.contains(`collapsed`))})}enter(){document.body.classList.remove(`not-started`),document.body.classList.add(`started`),window.innerHeight<500&&window.innerWidth>window.innerHeight&&this.setCollapsed(!0),this.overlay.classList.add(`is-hidden`),this.overlay.setAttribute(`aria-hidden`,`true`),setTimeout(()=>{this.overlay&&this.overlay.parentNode&&(this.overlay.style.display=`none`)},1e3)}setStartLabel(e){this.startSpan.textContent=e}setCollapsed(e){this.hud.classList.toggle(`collapsed`,e),this.hudBody.setAttribute(`aria-hidden`,e?`true`:`false`),this.hudToggle.setAttribute(`aria-expanded`,e?`false`:`true`),this.hudToggle.setAttribute(`aria-label`,e?`Expand controls`:`Collapse controls`),this.hudToggle.title=e?`Expand controls (H)`:`Collapse controls (H)`}hideHint(){this.hint&&this.hint.classList.add(`is-hidden`)}setPlaying(e){this._prev.playing!==e&&(this._prev.playing=e,this.playBtn.classList.toggle(`is-playing`,e),this.playBtn.setAttribute(`aria-label`,e?`Pause day cycle`:`Play day cycle`),this.playBtn.title=e?`Pause day cycle (Space)`:`Play day cycle (Space)`)}setMuted(e){this._prev.muted!==e&&(this._prev.muted=e,this.soundBtn.classList.toggle(`is-muted`,e),this.soundBtn.setAttribute(`aria-label`,e?`Unmute sound`:`Mute sound`),this.soundState.textContent=e?`Muted`:`Ambience on`)}setSpeed(e){if(this._prev.speed!==e){this._prev.speed=e;for(let t of this.speedGroup.querySelectorAll(`button[data-speed]`))t.classList.toggle(`active`,parseFloat(t.dataset.speed)===e)}}update(e){var t;!this.scrubbing&&Math.abs(parseFloat(this.timeSlider.value)-e.time)>.005&&(this.timeSlider.value=String(e.time));let n=function(e){let t=(e%24+24)%24,n=Math.floor(t),r=Math.floor((t-n)*60);return`${Cx(n)}:${Cx(r)}`}(e.time);this._prev.clock!==n&&(this._prev.clock=n,this.timeValue.textContent=n);let r=(t=e.time)<4.9?`Night`:t<5.55?`First light`:t<6.6?`Dawn`:t<9.4?`Morning`:t<15.3?`Midday`:t<17.35?`Afternoon`:t<18.45?`Golden hour`:t<19.6?`Dusk`:t<21.2?`Nightfall`:`Deep night`;this._prev.phase!==r&&(this._prev.phase=r,this.phaseLabel.textContent=r),this.setPlaying(e.playing),this.setMuted(e.muted),this.setSpeed(e.speed)}showFallback(e){this.fallback&&(this.fallback.hidden=!1,this.fallback.querySelector(`p`).textContent=e)}},Ex={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},e5=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},t5=new ef(-1,1,1,-1,0,1),n5=new class extends yo{constructor(){super(),this.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new U([0,2,0,0,2,0],2))}},r5=class{constructor(e){this._mesh=new hc(n5,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,t5)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},i5=class extends e5{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mu?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=du.clone(e.uniforms),this.material=new mu({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new r5(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},a5=class extends e5{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},o5=class extends e5{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},s5=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new sr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new i5(Ex),this.copyPass.material.blending=0,this.timer=new lf}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}a5!==void 0&&(r instanceof a5?n=!0:r instanceof o5&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},c5=class extends e5{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new H}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},l5={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},u5=class e extends e5{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new H(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sr(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new sr(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new sr(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=l5;this.highPassUniforms=du.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mu({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=du.clone(Ex.uniforms),this.blendMaterial=new mu({uniforms:this.copyUniforms,vertexShader:Ex.vertexShader,fragmentShader:Ex.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new H,this._oldClearAlpha=1,this._basic=new ws,this._fsQuad=new r5(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new mu({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new mu({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};u5.BlurDirectionX=new z(1,0),u5.BlurDirectionY=new z(0,1);var d5={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},f5=class extends e5{constructor(){super(),this.isOutputPass=!0,this.uniforms=du.clone(d5.uniforms),this.material=new hu({name:d5.name,uniforms:this.uniforms,vertexShader:d5.vertexShader,fragmentShader:d5.fragmentShader}),this._fsQuad=new r5(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function p5(e){let t=new H(e),n={r:0,g:0,b:0};return t.getRGB(n,pt),n}function m5(e,t){let{r:n,g:r,b:i}=p5(e),a=Math.max(.001,.2126*n+.7152*r+.0722*i);return new B(mn.lerp(1,n/a,t),mn.lerp(1,r/a,t),mn.lerp(1,i/a,t))}function h5(e){let{r:t,g:n,b:r}=p5(e),i=Math.max(.001,.2126*t+.7152*n+.0722*r);return new B(t/i,n/i,r/i)}var g5={name:`BotWGradeShader`,uniforms:{tDiffuse:{value:null},uAspect:{value:16/9},uSaturation:{value:o0.saturation*.95},uContrast:{value:o0.contrast*.96},uCurve:{value:.08},uPivot:{value:.46},uShadowTint:{value:m5(o0.shadowTint,.46)},uHighlightTint:{value:m5(o0.highlightTint,.42)},uLift:{value:.012},uLiftColor:{value:h5(o0.shadowTint)},uVignette:{value:o0.vignette*.9},uVignetteTint:{value:h5(`#274b7a`)},uExposure:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uAspect;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uCurve;
    uniform float uPivot;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    uniform float uLift;
    uniform vec3 uLiftColor;
    uniform float uVignette;
    uniform vec3 uVignetteTint;
    uniform float uExposure;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      // Input is already tone-mapped + sRGB encoded by OutputPass.
      vec3 c = clamp(texture2D(tDiffuse, vUv).rgb, 0.0, 4.0);

      // 1) gentle S-curve (painterly snap) + soft contrast around a warm pivot
      vec3 s = c * c * (3.0 - 2.0 * c);
      c = mix(c, s, uCurve);
      c = (c - uPivot) * uContrast + uPivot;

      // 2) saturation in luma space, then hue-preserving roll-off if a channel clips
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSaturation);
      float mx = max(c.r, max(c.g, c.b));
      if (mx > 1.0) c = mix(c / mx, c, 0.35);

      // 3) split-tone: teal shadows / warm highlights, plus a cool black lift
      float l2 = clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
      float shadowMask = 1.0 - smoothstep(0.02, 0.48, l2);
      float highMask = smoothstep(0.54, 1.0, l2);
      c *= mix(vec3(1.0), uShadowTint, shadowMask);
      c *= mix(vec3(1.0), uHighlightTint, highMask);
      c = c * (1.0 - uLift * shadowMask) + uLiftColor * uLift * shadowMask;

      // 4) soft vignette that cools toward indigo instead of muddy grey
      //    d: 0 at frame centre, 1 at the corners
      vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
      float d = length(q) / length(vec2(0.5 * uAspect, 0.5));
      float edge = smoothstep(0.46, 1.0, d);
      c *= mix(vec3(1.0), uVignetteTint, edge * 0.6);
      c *= 1.0 - uVignette * edge;

      // 5) grade-space exposure trim + static dither (kills sky banding)
      c *= uExposure;
      c += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `},_5=class{constructor(e,t,n,r={}){this.renderer=e,this.scene=t,this.camera=n,this.quality=r,this.low=!!r.low,this.enabled=!0,this.disposed=!1,this.frames=0;let i=e.getSize(new z);this._width=Math.max(1,Math.floor(i.x)),this._height=Math.max(1,Math.floor(i.y)),this._pixelRatio=e.getPixelRatio();let a=new sr(this._width,this._height,{type:g,format:w,minFilter:o,magFilter:o,depthBuffer:!0,stencilBuffer:!1,samples:this.low?0:4});if(a.texture.name=`PostFX.scene`,a.texture.generateMipmaps=!1,this.composer=new s5(e,a),this.composer.setPixelRatio(this._pixelRatio),this.composer.setSize(this._width,this._height),this.renderPass=new c5(t,n),this.composer.addPass(this.renderPass),this.low)this.bloomPass=null;else{let e=this._pixelRatio,t=Math.max(2,Math.round(this._width*e)),n=Math.max(2,Math.round(this._height*e));this.bloomPass=new u5(new z(t,n),o0.bloomStrength*.72,o0.bloomRadius*.66,o0.bloomThreshold*1.2),this.composer.addPass(this.bloomPass)}this.outputPass=new f5,this.composer.addPass(this.outputPass),this.gradePass=new i5(g5),this.gradePass.material.depthTest=!1,this.gradePass.material.depthWrite=!1,this.gradeUniforms=this.gradePass.uniforms,this.composer.addPass(this.gradePass),this._syncState()}_syncState(){let e=this.renderer.getPixelRatio();this._pixelRatio=e,this.gradeUniforms.uAspect.value=this._width/Math.max(1,this._height)}setSize(e,t){if(this.disposed)return;let n=Math.max(1,Math.floor(e||1)),r=Math.max(1,Math.floor(t||1));this._width=n,this._height=r;let i=this.renderer.getPixelRatio();i!==this._pixelRatio&&(this._pixelRatio=i,this.composer.setPixelRatio(i)),this.composer.setSize(n,r),this._syncState()}setExposure(e){this.renderer.toneMappingExposure=e}setGrade(e={}){let t=this.gradeUniforms;e.saturation!==void 0&&(t.uSaturation.value=e.saturation),e.contrast!==void 0&&(t.uContrast.value=e.contrast),e.vignette!==void 0&&(t.uVignette.value=e.vignette),e.exposure!==void 0&&(t.uExposure.value=e.exposure),e.bloomStrength!==void 0&&this.bloomPass&&(this.bloomPass.strength=e.bloomStrength),e.bloomRadius!==void 0&&this.bloomPass&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&this.bloomPass&&(this.bloomPass.threshold=e.bloomThreshold)}setBloom(e){this.bloomPass&&(this.bloomPass.enabled=!!e)}render(e=1/60){this.disposed||(this.enabled?(this.composer.render(e),this.frames++):this.renderer.render(this.scene,this.camera))}dispose(){this.disposed||(this.disposed=!0,this.renderPass&&this.renderPass.dispose(),this.bloomPass&&this.bloomPass.dispose(),this.outputPass&&this.outputPass.dispose(),this.gradePass&&this.gradePass.dispose(),this.composer.dispose())}};function v5(e){try{let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`);return String(n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER))}catch{return`unknown`}}function y5(e){return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(e)}{let e={time:y1.startTime,playing:!0,speed:1,wind:y1.defaultWind,volume:y1.defaultVolume,muted:!1},t=null,n=null,r=null;r=new Tx({onStart(){t&&(t.setVolume(e.volume),t.start().catch(t=>{console.warn(`Audio unavailable`,t),e.muted=!0,r&&r.setMuted(!0)})),r&&(r.enter(),r.setMuted(e.muted)),window.setTimeout(()=>{r&&r.hideHint()},11e3)},onTogglePlay(){e.playing=!e.playing},onTimeInput(t){e.time=(t%24+24)%24,n&&n.reset()},onSpeed(t){e.speed=t},onWind(t){e.wind=t,i.wind&&i.wind.setSlider(t)},onVolume(n){e.volume=n,t&&t.setVolume(n)},onToggleSound(){e.muted=!e.muted,t&&t.setMuted(e.muted),r&&r.setMuted(e.muted)}},{wind:e.wind,volume:Math.round(e.volume*100)});let i={};try{let a=b1(),o=document.getElementById(`scene`),s=new v1({canvas:o,antialias:!0,powerPreference:`high-performance`}),c=v5(s);y5(c)?(a=x1(a),console.warn(`[RainTree] WebGL is running on a software rasteriser (${c}). Falling back to a reduced tier — enable hardware acceleration and reload for the full scene.`)):console.info(`[RainTree] WebGL renderer: ${c}`),s.setPixelRatio(Math.min(window.devicePixelRatio||1,a.pixelRatioCap)),s.setSize(window.innerWidth,window.innerHeight),s.outputColorSpace=pt,s.toneMapping=4,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=1,s.info.autoReset=!1;let l=new Si;l.background=new H(`#0a1114`);let u=new Ed(y1.camera.fov,window.innerWidth/window.innerHeight,.1,950),d=new _5(s,l,u,a),f=new t0(e.wind);i.wind=f;let p=new iv(l,s,a),m=new c2(l,a,S1(101)),h=new f6(l,a,S1(202)),g=new a0(l,f,a);t=new xx;let _=new v8(l,a,S1(515),(e,n,r)=>{t&&t.frogCall(e,n,r)});n=new rx(l,m,f,a,S1(303),(e,n,r)=>{t&&t.birdCall(e,n,r)});let v=new dx(l,a,h,S1(404)),y=new Sx(u,o,y1.camera);y.onInteract=()=>r.hideHint();let b=()=>{let e=window.innerWidth,t=window.innerHeight;s.setPixelRatio(Math.min(window.devicePixelRatio||1,a.pixelRatioCap)),s.setSize(e,t),y.setViewport(e,t),d.setSize(e,t)};window.addEventListener(`resize`,b),b();let x=new lf;x.connect(document);let S=0;s.setAnimationLoop(i=>{x.update(i);let a=Math.min(x.getDelta(),.05);S+=a,e.playing&&(e.time=(e.time+a*(24/y1.cycleSeconds)*e.speed)%24),f.update(a),y.update(a);let o=p.update(e.time,u,S);m.update(a,f,e.time),h.update(a,f),_.update(a,S,o,f,y.yaw),g.setTint(o.streak),g.update(a),n.listenerYaw=y.yaw,n.update(a,e.time),v.update(a,S,f,o),t.update(o,f,n.activity,a),r.update({time:e.time,playing:e.playing,speed:e.speed,muted:e.muted}),s.info.reset(),d.render(a)}),Object.assign(i,{renderer:s,scene:l,camera:u,sky:p,tree:m,meadow:h,ponds:_,wind:f,birds:n,life:v,audio:t,controls:y,timer:x,quality:a,state:e,ui:r,post:d,gpuInfo:c}),window.__rainTree=i,window.addEventListener(`pagehide`,()=>{s.setAnimationLoop(null),x.disconnect(),y.dispose(),d.dispose(),window.removeEventListener(`resize`,b)})}catch(e){console.error(e),r.enter(),r.showFallback(`This scene needs WebGL and JavaScript enabled in a modern browser.`)}}
//# sourceMappingURL=index-DsgKdWFi.js.map