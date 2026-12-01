(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const No="180",Hi={ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oh=0,xl=1,lh=2,Zc=1,ch=2,mn=3,kn=0,Gt=1,vn=2,Jn=0,Vi=1,yl=2,Ml=3,bl=4,$c=5,Zn=100,hh=101,uh=102,dh=103,fh=104,ph=200,Oa=201,mh=202,gh=203,Ba=204,ka=205,_h=206,vh=207,xh=208,yh=209,Mh=210,bh=211,Sh=212,Eh=213,Th=214,za=0,Ha=1,Va=2,qi=3,Ga=4,Wa=5,Xa=6,qa=7,Jc=0,wh=1,Ah=2,Qn=0,Rh=1,Ch=2,Ph=3,Qc=4,Dh=5,Lh=6,Ih=7,Sl="attached",Uh="detached",e0=300,Yi=301,ji=302,Ar=303,Ya=304,Ur=306,ei=1e3,xn=1001,Rr=1002,Pt=1003,t0=1004,gs=1005,_t=1006,vr=1007,Ht=1008,Jt=1009,n0=1010,i0=1011,Es=1012,Fo=1013,zn=1014,Vt=1015,Kt=1016,Oo=1017,Bo=1018,Ts=1020,s0=35902,Nr=35899,r0=1021,Fr=1022,Zt=1023,ws=1026,As=1027,ko=1028,zo=1029,a0=1030,Ho=1031,Or=1033,xr=33776,yr=33777,Mr=33778,br=33779,ja=35840,Ka=35841,Za=35842,$a=35843,Ja=36196,Qa=37492,eo=37496,to=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,go=36492,_o=36494,vo=36495,xo=36283,yo=36284,Mo=36285,bo=36286,Rs=2300,Cs=2301,Xr=2302,El=2400,Tl=2401,wl=2402,Nh=2500,Fh=0,o0=1,So=2,Oh=3200,Bh=3201,l0=0,kh=1,Nn="",Tt="srgb",Dt="srgb-linear",Cr="linear",tt="srgb",Mi=7680,Al=519,zh=512,Hh=513,Vh=514,c0=515,Gh=516,Wh=517,Xh=518,qh=519,Eo=35044,Rl="300 es",yn=2e3,Pr=2001;class _i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cl=1234567;const xs=Math.PI/180,Ki=180/Math.PI;function un(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[s&255]+Rt[s>>8&255]+Rt[s>>16&255]+Rt[s>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function He(s,e,t){return Math.max(e,Math.min(t,s))}function Vo(s,e){return(s%e+e)%e}function Yh(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function jh(s,e,t){return s!==e?(t-s)/(e-s):0}function ys(s,e,t){return(1-t)*s+t*e}function Kh(s,e,t,n){return ys(s,e,1-Math.exp(-t*n))}function Zh(s,e=1){return e-Math.abs(Vo(s,e*2)-e)}function $h(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Jh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Qh(s,e){return s+Math.floor(Math.random()*(e-s+1))}function eu(s,e){return s+Math.random()*(e-s)}function tu(s){return s*(.5-Math.random())}function nu(s){s!==void 0&&(Cl=s);let e=Cl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function iu(s){return s*xs}function su(s){return s*Ki}function ru(s){return(s&s-1)===0&&s!==0}function au(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ou(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lu(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*d,o*l);break;case"YZY":s.set(c*d,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*d,o*u,o*l);break;case"XZX":s.set(o*u,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*u,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Je(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const xt={DEG2RAD:xs,RAD2DEG:Ki,generateUUID:un,clamp:He,euclideanModulo:Vo,mapLinear:Yh,inverseLerp:jh,lerp:ys,damp:Kh,pingpong:Zh,smoothstep:$h,smootherstep:Jh,randInt:Qh,randFloat:eu,randFloatSpread:tu,seededRandom:nu,degToRad:iu,radToDeg:su,isPowerOfTwo:ru,ceilPowerOfTwo:au,floorPowerOfTwo:ou,setQuaternionFromProperEuler:lu,normalize:Je,denormalize:cn};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-o;const p=c*d+l*f+u*g+h*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),A=Math.atan2(w,p*x);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const M=o*x;if(c=c*m+d*M,l=l*m+f*M,u=u*m+g*M,h=h*m+_*M,m===1-o){const w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qr.copy(this).projectOnVector(e),this.sub(qr)}reflect(e){return this.sub(qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new L,Pl=new Sn;class Be{constructor(e,t,n,i,r,a,o,c,l){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],y=i[4],M=i[7],w=i[2],A=i[5],C=i[8];return r[0]=a*_+o*x+c*w,r[3]=a*m+o*y+c*A,r[6]=a*p+o*M+c*C,r[1]=l*_+u*x+h*w,r[4]=l*m+u*y+h*A,r[7]=l*p+u*M+h*C,r[2]=d*_+f*x+g*w,r[5]=d*m+f*y+g*A,r[8]=d*p+f*M+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yr.makeScale(e,t)),this}rotate(e){return this.premultiply(Yr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new Be;function h0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cu(){const s=Ps("canvas");return s.style.display="block",s}const Dl={};function Ds(s){s in Dl||(Dl[s]=!0,console.warn(s))}function hu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ll=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){const s={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Dt]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:Ll,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Ll,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),s}const je=uu();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bi;class du{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=Ps("canvas")),bi.width=e.width,bi.height=e.height;const i=bi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ps("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fu=0;class Go{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(jr(i[a].image)):r.push(jr(i[a]))}else r=jr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function jr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pu=0;const Kr=new L;class wt extends _i{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=xn,i=xn,r=_t,a=Ht,o=Zt,c=Jt,l=wt.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=un(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kr).x}get height(){return this.source.getSize(Kr).y}get depth(){return this.source.getSize(Kr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==e0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=e0;wt.DEFAULT_ANISOTROPY=1;class Ke{constructor(e=0,t=0,n=0,i=1){Ke.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,M=(f+1)/2,w=(p+1)/2,A=(u+d)/4,C=(h+_)/4,D=(g+m)/4;return y>M&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=C/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=A/i,r=D/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=C/r,i=D/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mu extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new wt(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Go(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zt extends mu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class u0 extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class d0 extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Hs.subVectors(this.max,as),Si.subVectors(e.a,as),Ei.subVectors(e.b,as),Ti.subVectors(e.c,as),Vn.subVectors(Ei,Si),Gn.subVectors(Ti,Ei),ii.subVectors(Si,Ti);let t=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-ii.z,ii.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,ii.z,0,-ii.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-ii.y,ii.x,0];return!Zr(t,Si,Ei,Ti,Hs)||(t=[1,0,0,0,1,0,0,0,1],!Zr(t,Si,Ei,Ti,Hs))?!1:(Vs.crossVectors(Vn,Gn),t=[Vs.x,Vs.y,Vs.z],Zr(t,Si,Ei,Ti,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const An=[new L,new L,new L,new L,new L,new L,new L,new L],sn=new L,zs=new Hn,Si=new L,Ei=new L,Ti=new L,Vn=new L,Gn=new L,ii=new L,as=new L,Hs=new L,Vs=new L,si=new L;function Zr(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){si.fromArray(s,r);const o=i.x*Math.abs(si.x)+i.y*Math.abs(si.y)+i.z*Math.abs(si.z),c=e.dot(si),l=t.dot(si),u=n.dot(si);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const gu=new Hn,os=new L,$r=new L;class Tn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);const t=os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add($r)),this.expandByPoint(os.copy(e.center).sub($r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Rn=new L,Jr=new L,Gs=new L,Wn=new L,Qr=new L,Ws=new L,ea=new L;class ts{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Jr.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Jr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Gs),o=Wn.dot(this.direction),c=-Wn.dot(Gs),l=Wn.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Jr).addScaledVector(Gs,d),f}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);const n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,i,r){Qr.subVectors(t,e),Ws.subVectors(n,e),ea.crossVectors(Qr,Ws);let a=this.direction.dot(ea),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,e);const c=o*this.direction.dot(Ws.crossVectors(Wn,Ws));if(c<0)return null;const l=o*this.direction.dot(Qr.cross(Wn));if(l<0||c+l>a)return null;const u=-o*Wn.dot(ea);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(e,t,n,i,r,a,o,c,l,u,h,d,f,g,_,m){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,d,f,g,_,m)}set(e,t,n,i,r,a,o,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_u,e,vu)}lookAt(e,t,n){const i=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Xn.crossVectors(n,qt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Xn.crossVectors(n,qt)),Xn.normalize(),Xs.crossVectors(qt,Xn),i[0]=Xn.x,i[4]=Xs.x,i[8]=qt.x,i[1]=Xn.y,i[5]=Xs.y,i[9]=qt.y,i[2]=Xn.z,i[6]=Xs.z,i[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],y=n[7],M=n[11],w=n[15],A=i[0],C=i[4],D=i[8],S=i[12],b=i[1],R=i[5],U=i[9],O=i[13],V=i[2],H=i[6],B=i[10],q=i[14],z=i[3],$=i[7],te=i[11],de=i[15];return r[0]=a*A+o*b+c*V+l*z,r[4]=a*C+o*R+c*H+l*$,r[8]=a*D+o*U+c*B+l*te,r[12]=a*S+o*O+c*q+l*de,r[1]=u*A+h*b+d*V+f*z,r[5]=u*C+h*R+d*H+f*$,r[9]=u*D+h*U+d*B+f*te,r[13]=u*S+h*O+d*q+f*de,r[2]=g*A+_*b+m*V+p*z,r[6]=g*C+_*R+m*H+p*$,r[10]=g*D+_*U+m*B+p*te,r[14]=g*S+_*O+m*q+p*de,r[3]=x*A+y*b+M*V+w*z,r[7]=x*C+y*R+M*H+w*$,r[11]=x*D+y*U+M*B+w*te,r[15]=x*S+y*O+M*q+w*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*u-r*c*u)+m*(+t*l*h-t*o*f-r*a*h+n*a*f+r*o*u-n*l*u)+p*(-i*o*u-t*c*h+t*o*d+i*a*h-n*a*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=h*m*l-_*d*l+_*c*f-o*m*f-h*c*p+o*d*p,y=g*d*l-u*m*l-g*c*f+a*m*f+u*c*p-a*d*p,M=u*_*l-g*h*l+g*o*f-a*_*f-u*o*p+a*h*p,w=g*h*c-u*_*c-g*o*d+a*_*d+u*o*m-a*h*m,A=t*x+n*y+i*M+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=x*C,e[1]=(_*d*r-h*m*r-_*i*f+n*m*f+h*i*p-n*d*p)*C,e[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*C,e[3]=(h*c*r-o*d*r-h*i*l+n*d*l+o*i*f-n*c*f)*C,e[4]=y*C,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*C,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*C,e[7]=(a*d*r-u*c*r+u*i*l-t*d*l-a*i*f+t*c*f)*C,e[8]=M*C,e[9]=(g*h*r-u*_*r-g*n*f+t*_*f+u*n*p-t*h*p)*C,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*p+t*o*p)*C,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*f-t*o*f)*C,e[12]=w*C,e[13]=(u*_*i-g*h*i+g*n*d-t*_*d-u*n*m+t*h*m)*C,e[14]=(g*o*i-a*_*i-g*n*c+t*_*c+a*n*m-t*o*m)*C,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*d+t*o*d)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,x=c*l,y=c*u,M=c*h,w=n.x,A=n.y,C=n.z;return i[0]=(1-(_+p))*w,i[1]=(f+M)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(f-M)*A,i[5]=(1-(d+p))*A,i[6]=(m+x)*A,i[7]=0,i[8]=(g+y)*C,i[9]=(m-x)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=wi.set(i[0],i[1],i[2]).length();const a=wi.set(i[4],i[5],i[6]).length(),o=wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],rn.copy(this);const l=1/r,u=1/a,h=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,t.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=yn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===yn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Pr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=yn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===yn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Pr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const wi=new L,rn=new Ue,_u=new L(0,0,0),vu=new L(1,1,1),Xn=new L,Xs=new L,qt=new L,Ul=new Ue,Nl=new Sn;class En{constructor(e=0,t=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Wo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xu=0;const Fl=new L,Ai=new Sn,Cn=new Ue,qs=new L,ls=new L,yu=new L,Mu=new Sn,Ol=new L(1,0,0),Bl=new L(0,1,0),kl=new L(0,0,1),zl={type:"added"},bu={type:"removed"},Ri={type:"childadded",child:null},ta={type:"childremoved",child:null};class ht extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ht.DEFAULT_UP.clone();const e=new L,t=new En,n=new Sn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Be}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(Ol,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Fl.copy(e).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ol,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qs.copy(e):qs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ls,qs,this.up):Cn.lookAt(qs,ls,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bu),ta.child=e,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Mu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ht.DEFAULT_UP=new L(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new L,Pn=new L,na=new L,Dn=new L,Ci=new L,Pi=new L,Hl=new L,ia=new L,sa=new L,ra=new L,aa=new Ke,oa=new Ke,la=new Ke;class hn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){an.subVectors(i,t),Pn.subVectors(n,t),na.subVectors(e,t);const a=an.dot(an),o=an.dot(Pn),c=an.dot(na),l=Pn.dot(Pn),u=Pn.dot(na),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return aa.setScalar(0),oa.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),la.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(aa,r.x),a.addScaledVector(oa,r.y),a.addScaledVector(la,r.z),a}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),Pn.subVectors(e,t),an.cross(Pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),an.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Ci.subVectors(i,n),Pi.subVectors(r,n),ia.subVectors(e,n);const c=Ci.dot(ia),l=Pi.dot(ia);if(c<=0&&l<=0)return t.copy(n);sa.subVectors(e,i);const u=Ci.dot(sa),h=Pi.dot(sa);if(u>=0&&h<=u)return t.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ci,a);ra.subVectors(e,r);const f=Ci.dot(ra),g=Pi.dot(ra);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Pi,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Hl.subVectors(r,i),o=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(Hl,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function ca(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=Vo(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ca(a,r,e+1/3),this.g=ca(a,r,e),this.b=ca(a,r,e-1/3)}return je.colorSpaceToWorking(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=f0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return je.workingToColorSpace(Ct.copy(this),e),Math.round(He(Ct.r*255,0,255))*65536+Math.round(He(Ct.g*255,0,255))*256+Math.round(He(Ct.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ct.copy(this),t);const n=Ct.r,i=Ct.g,r=Ct.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Tt){je.workingToColorSpace(Ct.copy(this),e);const t=Ct.r,n=Ct.g,i=Ct.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Ys);const n=ys(qn.h,Ys.h,t),i=ys(qn.s,Ys.s,t),r=ys(qn.l,Ys.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new De;De.NAMES=f0;let Su=0;class bn extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=un(),this.name="",this.type="Material",this.blending=Vi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=ka,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mi extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fn=Eu();function Eu(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Tu(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=He(s,-65504,65504),Fn.floatView[0]=s;const e=Fn.uint32View[0],t=e>>23&511;return Fn.baseTable[t]+((e&8388607)>>Fn.shiftTable[t])}function wu(s){const e=s>>10;return Fn.uint32View[0]=Fn.mantissaTable[Fn.offsetTable[e]+(s&1023)]+Fn.exponentTable[e],Fn.floatView[0]}class js{static toHalfFloat(e){return Tu(e)}static fromHalfFloat(e){return wu(e)}}const gt=new L,Ks=new _e;let Au=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eo,this.updateRanges=[],this.gpuType=Vt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eo&&(e.usage=this.usage),e}}class p0 extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class m0 extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ru=0;const tn=new Ue,ha=new ht,Di=new L,Yt=new Hn,cs=new Hn,Et=new L;class Lt extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h0(e)?m0:p0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return ha.lookAt(e),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Yt.min,cs.min),Yt.expandByPoint(Et),Et.addVectors(Yt.max,cs.max),Yt.expandByPoint(Et)):(Yt.expandByPoint(cs.min),Yt.expandByPoint(cs.max))}Yt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Et.fromBufferAttribute(o,l),c&&(Di.fromBufferAttribute(e,l),Et.add(Di)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new L,c[D]=new L;const l=new L,u=new L,h=new L,d=new _e,f=new _e,g=new _e,_=new L,m=new L;function p(D,S,b){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[D].add(_),o[S].add(_),o[b].add(_),c[D].add(m),c[S].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,S=x.length;D<S;++D){const b=x[D],R=b.start,U=b.count;for(let O=R,V=R+U;O<V;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new L,M=new L,w=new L,A=new L;function C(D){w.fromBufferAttribute(i,D),A.copy(w);const S=o[D];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),M.crossVectors(A,S);const R=M.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,S=x.length;D<S;++D){const b=x[D],R=b.start,U=b.count;for(let O=R,V=R+U;O<V;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new At(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new Ue,ri=new ts,Zs=new Tn,Gl=new L,$s=new L,Js=new L,Qs=new L,ua=new L,er=new L,Wl=new L,tr=new L;class yt extends ht{constructor(e=new Lt,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(ua.fromBufferAttribute(h,e),a?er.addScaledVector(ua,u):er.addScaledVector(ua.sub(t),u))}t.add(er)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(Zs.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Zs,Gl)===null||ri.origin.distanceToSquared(Gl)>(e.far-e.near)**2))&&(Vl.copy(r).invert(),ri.copy(e.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,w=y;M<w;M+=3){const A=o.getX(M),C=o.getX(M+1),D=o.getX(M+2);i=nr(this,p,e,n,l,u,h,A,C,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);i=nr(this,a,e,n,l,u,h,x,y,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,w=y;M<w;M+=3){const A=M,C=M+1,D=M+2;i=nr(this,p,e,n,l,u,h,A,C,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,y=m+1,M=m+2;i=nr(this,a,e,n,l,u,h,x,y,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Cu(s,e,t,n,i,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===kn,o),c===null)return null;tr.copy(o),tr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(tr);return l<t.near||l>t.far?null:{distance:l,point:tr.clone(),object:s}}function nr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,$s),s.getVertexPosition(c,Js),s.getVertexPosition(l,Qs);const u=Cu(s,e,t,n,$s,Js,Qs,Wl);if(u){const h=new L;hn.getBarycoord(Wl,$s,Js,Qs,h),i&&(u.uv=hn.getInterpolatedAttribute(i,o,c,l,h,new _e)),r&&(u.uv1=hn.getInterpolatedAttribute(r,o,c,l,h,new _e)),a&&(u.normal=hn.getInterpolatedAttribute(a,o,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new L,materialIndex:0};hn.getNormal($s,Js,Qs,d.normal),u.face=d,u.barycoord=h}return u}class Us extends Lt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function g(_,m,p,x,y,M,w,A,C,D,S){const b=M/C,R=w/D,U=M/2,O=w/2,V=A/2,H=C+1,B=D+1;let q=0,z=0;const $=new L;for(let te=0;te<B;te++){const de=te*R-O;for(let me=0;me<H;me++){const Ae=me*b-U;$[_]=Ae*x,$[m]=de*y,$[p]=V,l.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=A>0?1:-1,u.push($.x,$.y,$.z),h.push(me/C),h.push(1-te/D),q+=1}}for(let te=0;te<D;te++)for(let de=0;de<C;de++){const me=d+de+H*te,Ae=d+de+H*(te+1),Xe=d+(de+1)+H*(te+1),Ve=d+(de+1)+H*te;c.push(me,Ae,Ve),c.push(Ae,Xe,Ve),z+=6}o.addGroup(f,z,S),f+=z,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nt(s){const e={};for(let t=0;t<s.length;t++){const n=Zi(s[t]);for(const i in n)e[i]=n[i]}return e}function Pu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function g0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Du={clone:Zi,merge:Nt};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ot extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Pu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Br extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new L,Xl=new _e,ql=new _e;class Ft extends Br{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,Xl,ql),t.subVectors(ql,Xl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Ii=1;class Ms extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ft(Li,Ii,e,t);i.layers=this.layers,this.add(i);const r=new Ft(Li,Ii,e,t);r.layers=this.layers,this.add(r);const a=new Ft(Li,Ii,e,t);a.layers=this.layers,this.add(a);const o=new Ft(Li,Ii,e,t);o.layers=this.layers,this.add(o);const c=new Ft(Li,Ii,e,t);c.layers=this.layers,this.add(c);const l=new Ft(Li,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class _0 extends wt{constructor(e=[],t=Yi,n,i,r,a,o,c,l,u){super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wi extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _0(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Us(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Jn});r.uniforms.tEquirect.value=t;const a=new yt(i,r),o=t.minFilter;return t.minFilter===Ht&&(t.minFilter=_t),new Ms(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class Mn extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Uu={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Xo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new Xo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kr extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Nu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eo,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ut=new L;class qo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Yl=new L,jl=new Ke,Kl=new Ke,Fu=new L,Zl=new Ue,ir=new L,fa=new Tn,$l=new Ue,pa=new ts;class Ou extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sl,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ir),this.boundingBox.expandByPoint(ir)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ir),this.boundingSphere.expandByPoint(ir)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1&&($l.copy(i).invert(),pa.copy(e.ray).applyMatrix4($l),!(this.boundingBox!==null&&pa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;jl.fromBufferAttribute(i.attributes.skinIndex,e),Kl.fromBufferAttribute(i.attributes.skinWeight,e),Yl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Kl.getComponent(r);if(a!==0){const o=jl.getComponent(r);Zl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Fu.copy(Yl).applyMatrix4(Zl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class v0 extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ns extends wt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Pt,u=Pt,h,d){super(null,a,o,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jl=new Ue,Bu=new Ue;class Yo{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Bu;Jl.multiplyMatrices(o,t[r]),Jl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Yo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ns(t,e,e,Zt,Vt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new v0),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class To extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ui=new Ue,Ql=new Ue,sr=[],ec=new Hn,ku=new Ue,hs=new yt,us=new Tn;class Sr extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ku)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),ec.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(ec)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),us.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),e.ray.intersectsSphere(us)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ui),Ql.multiplyMatrices(n,Ui),hs.matrixWorld=Ql,hs.raycast(e,sr);for(let a=0,o=sr.length;a<o;a++){const c=sr[a];c.instanceId=r,c.object=this,t.push(c)}sr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(i*this.count),i,this.count,ko,Vt));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ma=new L,zu=new L,Hu=new Be;class Un{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ma.subVectors(n,t).cross(zu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ma),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hu.getNormalMatrix(e),i=this.coplanarPoint(ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Tn,Vu=new _e(.5,.5),rr=new L;class jo{constructor(e=new Un,t=new Un,n=new Un,i=new Un,r=new Un,a=new Un){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],y=r[13],M=r[14],w=r[15];if(i[0].setComponents(l-a,f-u,p-g,w-x).normalize(),i[1].setComponents(l+a,f+u,p+g,w+x).normalize(),i[2].setComponents(l+o,f+h,p+_,w+y).normalize(),i[3].setComponents(l-o,f-h,p-_,w-y).normalize(),n)i[4].setComponents(c,d,m,M).normalize(),i[5].setComponents(l-c,f-d,p-m,w-M).normalize();else if(i[4].setComponents(l-c,f-d,p-m,w-M).normalize(),t===yn)i[5].setComponents(l+c,f+d,p+m,w+M).normalize();else if(t===Pr)i[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){ai.center.set(0,0,0);const t=Vu.distanceTo(e.center);return ai.radius=.7071067811865476+t,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(rr.x=i.normal.x>0?e.max.x:e.min.x,rr.y=i.normal.y>0?e.max.y:e.min.y,rr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class x0 extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Dr=new L,Lr=new L,tc=new Ue,ds=new ts,ar=new Tn,ga=new L,nc=new L;class Ko extends ht{constructor(e=new Lt,t=new x0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Dr.fromBufferAttribute(t,i-1),Lr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Dr.distanceTo(Lr);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(i),ar.radius+=r,e.ray.intersectsSphere(ar)===!1)return;tc.copy(i).invert(),ds.copy(e.ray).applyMatrix4(tc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=u.getX(_),x=u.getX(_+1),y=or(this,e,ds,c,p,x,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=or(this,e,ds,c,_,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=or(this,e,ds,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=or(this,e,ds,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function or(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(Dr.fromBufferAttribute(o,i),Lr.fromBufferAttribute(o,r),t.distanceSqToSegment(Dr,Lr,ga,nc)>n)return;ga.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ga);if(!(l<e.near||l>e.far))return{distance:l,point:nc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const ic=new L,sc=new L;class Gu extends Ko{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ic.fromBufferAttribute(t,i),sc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ic.distanceTo(sc);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wu extends Ko{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class y0 extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rc=new Ue,wo=new ts,lr=new Tn,cr=new L;class Xu extends ht{constructor(e=new Lt,t=new y0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(i),lr.radius+=r,e.ray.intersectsSphere(lr)===!1)return;rc.copy(i).invert(),wo.copy(e.ray).applyMatrix4(rc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);cr.fromBufferAttribute(h,m),ac(cr,m,c,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)cr.fromBufferAttribute(h,g),ac(cr,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ac(s,e,t,n,i,r,a){const o=wo.distanceSqToPoint(s);if(o<t){const c=new L;wo.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Zo extends wt{constructor(e,t,n=zn,i,r,a,o=Pt,c=Pt,l,u=ws,h=1){if(u!==ws&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class M0 extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $o extends Lt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=He(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,h=new L,d=new _e,f=new L,g=new L,_=new L;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=t;x++){const y=n+x*u*i,M=Math.sin(y),w=Math.cos(y);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*M,h.y=e[A].y,h.z=e[A].x*w,a.push(h.x,h.y,h.z),d.x=x/t,d.y=A/(e.length-1),o.push(d.x,d.y);const C=c[3*A+0]*M,D=c[3*A+1],S=c[3*A+0]*w;l.push(C,D,S)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const M=y+x*e.length,w=M,A=M+e.length,C=M+e.length+1,D=M+1;r.push(w,A,D),r.push(C,D,A)}this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.points,e.segments,e.phiStart,e.phiLength)}}class vi extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const x=p*d-a;for(let y=0;y<l;y++){const M=y*h-r;g.push(M,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const y=x+l*p,M=x+l*(p+1),w=x+1+l*(p+1),A=x+1+l*p;f.push(y,M,A),f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jo extends Lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let M=0;p===0&&a===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){const A=w/t;h.x=-e*Math.cos(i+A*r)*Math.sin(a+y*o),h.y=e*Math.cos(a+y*o),h.z=e*Math.sin(i+A*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(A+M,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const y=u[p][x+1],M=u[p][x],w=u[p+1][x],A=u[p+1][x+1];(p!==0||a>0)&&f.push(y,M,A),(p!==n-1||c<Math.PI)&&f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $i extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=l0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dn extends $i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qu extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yu extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function hr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ju(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ku(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function oc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function b0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Fs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Zu extends Fs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,o=2*t-n;break;case wl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:a=e,c=2*n-t;break;case wl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+x*a[l+w]+y*a[c+w]+M*a[h+w];return r}}class $u extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}}class Ju extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class fn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case Xr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&ju(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xr,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Cs;class ns extends fn{constructor(e,t,n){super(e,t,n)}}ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Rs;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;class S0 extends fn{constructor(e,t,n,i){super(e,t,n,i)}}S0.prototype.ValueTypeName="color";class Ji extends fn{constructor(e,t,n,i){super(e,t,n,i)}}Ji.prototype.ValueTypeName="number";class Qu extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let u=l+o;l!==u;l+=4)Sn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Qi extends fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qu(this.times,this.values,this.getValueSize(),e)}}Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends fn{constructor(e,t,n){super(e,t,n)}}is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Rs;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends fn{constructor(e,t,n,i){super(e,t,n,i)}}es.prototype.ValueTypeName="vector";class ed{constructor(e="",t=-1,n=[],i=Nh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(nd(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=Ku(c);c=oc(c,1,u),l=oc(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ji(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,_){if(f.length!==0){const m=[],p=[];b0(f,m,p,g),m.length!==0&&_.push(new h(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){const y=d[g];m.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new Ji(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{const f=".bones["+t[h].name+"]";n(es,f+".position",d,"pos",i),n(Qi,f+".quaternion",d,"rot",i),n(es,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function td(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return S0;case"quaternion":return Qi;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function nd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=td(s.type);if(s.times===void 0){const t=[],n=[];b0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const On={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class id{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const sd=new id;class xi{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}xi.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ln={};class rd extends Error{constructor(e,t){super(e),this.response=t}}class Qo extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=On.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ln[e]!==void 0){Ln[e].push({onLoad:t,onProgress:n,onError:i});return}Ln[e]=[],Ln[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ln[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:M})=>{if(y)p.close();else{_+=M.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,C=u.length;A<C;A++){const D=u[A];D.onProgress&&D.onProgress(w)}p.enqueue(M),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new rd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{On.add(`file:${e}`,l);const u=Ln[e];delete Ln[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=Ln[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ln[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ni=new WeakMap;class ad extends xi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=On.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ni.get(a);h===void 0&&(h=[],Ni.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=Ps("img");function c(){u(),t&&t(this);const h=Ni.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Ni.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),On.remove(`image:${e}`);const d=Ni.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}Ni.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),On.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class od extends xi{constructor(e){super(e)}load(e,t,n,i){const r=this,a=new Ns,o=new Qo(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:xn,a.wrapT=l.wrapT!==void 0?l.wrapT:xn,a.magFilter=l.magFilter!==void 0?l.magFilter:_t,a.minFilter=l.minFilter!==void 0?l.minFilter:_t,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=Ht),l.mipmapCount===1&&(a.minFilter=_t),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,i),a}}class E0 extends xi{constructor(e){super(e)}load(e,t,n,i){const r=new wt,a=new ad(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class zr extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ld extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _a=new Ue,lc=new L,cc=new L;class el{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(lc),cc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cc),t.updateMatrixWorld(),_a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cd extends el{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ki*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class hd extends zr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const hc=new Ue,fs=new L,va=new L;class ud extends el{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(fs),va.copy(n.position),va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(va),n.updateMatrixWorld(),i.makeTranslation(-fs.x,-fs.y,-fs.z),hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc,n.coordinateSystem,n.reversedDepth)}}class dd extends zr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class tl extends Br{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class fd extends el{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class T0 extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new fd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const xa=new WeakMap;class pd extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=On.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(xa.has(a)===!0)i&&i(xa.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return On.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),xa.set(c,l),On.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});On.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class md extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const nl="\\[\\]\\.:\\/",gd=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",_d="[^"+nl.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",il),xd=/(WCOD+)?/.source.replace("WCOD",_d),yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),Md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),bd=new RegExp("^"+vd+xd+yd+Md+"$"),Sd=["material","materials","bones","map"];class Ed{constructor(e,t,n){const i=n||Qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Qe{constructor(e,t,n){this.path=t,this.parsedPath=n||Qe.parseTrackName(t),this.node=Qe.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Qe.Composite(e,t,n):new Qe(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gd,"")}static parseTrackName(e){const t=bd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Qe.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Qe.Composite=Ed;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const uc=new Ue;class Td{constructor(e,t,n=0,i=1/0){this.ray=new ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(e,t=!0,n=[]){return Ao(e,this,n,t),n.sort(dc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ao(e[i],this,n,t);return n.sort(dc),n}}function dc(s,e){return s.distance-e.distance}function Ao(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Ao(r[a],e,t,!0)}}class fc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wd extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function pc(s,e,t,n){const i=Ad(n);switch(t){case r0:return s*e;case ko:return s*e/i.components*i.byteLength;case zo:return s*e/i.components*i.byteLength;case a0:return s*e*2/i.components*i.byteLength;case Ho:return s*e*2/i.components*i.byteLength;case Fr:return s*e*3/i.components*i.byteLength;case Zt:return s*e*4/i.components*i.byteLength;case Or:return s*e*4/i.components*i.byteLength;case xr:case yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Mr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ka:case $a:return Math.max(s,16)*Math.max(e,8)/4;case ja:case Za:return Math.max(s,8)*Math.max(e,8)/2;case Ja:case Qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case io:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case so:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ao:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case oo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case lo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case co:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ho:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case uo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case po:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case mo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case go:case _o:case vo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xo:case yo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Mo:case bo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ad(s){switch(s){case Jt:case n0:return{byteLength:1,components:1};case Es:case i0:case Kt:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case zn:case Fo:case Vt:return{byteLength:4,components:1};case s0:case Nr:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:No}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=No);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function w0(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Rd(s){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pd=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Qd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ef=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,af="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,bf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Rf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,pp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Op=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Yp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$p=`#define PHONG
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
}`,Jp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qp=`#define STANDARD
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
}`,em=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,tm=`#define TOON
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
}`,nm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,om=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Cd,alphahash_pars_fragment:Pd,alphamap_fragment:Dd,alphamap_pars_fragment:Ld,alphatest_fragment:Id,alphatest_pars_fragment:Ud,aomap_fragment:Nd,aomap_pars_fragment:Fd,batching_pars_vertex:Od,batching_vertex:Bd,begin_vertex:kd,beginnormal_vertex:zd,bsdfs:Hd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:jd,color_pars_fragment:Kd,color_pars_vertex:Zd,color_vertex:$d,common:Jd,cube_uv_reflection_fragment:Qd,defaultnormal_vertex:ef,displacementmap_pars_vertex:tf,displacementmap_vertex:nf,emissivemap_fragment:sf,emissivemap_pars_fragment:rf,colorspace_fragment:af,colorspace_pars_fragment:of,envmap_fragment:lf,envmap_common_pars_fragment:cf,envmap_pars_fragment:hf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:bf,envmap_vertex:df,fog_vertex:ff,fog_pars_vertex:pf,fog_fragment:mf,fog_pars_fragment:gf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:vf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:yf,lights_pars_begin:Mf,lights_toon_fragment:Sf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Tf,lights_phong_pars_fragment:wf,lights_physical_fragment:Af,lights_physical_pars_fragment:Rf,lights_fragment_begin:Cf,lights_fragment_maps:Pf,lights_fragment_end:Df,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:Nf,map_fragment:Ff,map_pars_fragment:Of,map_particle_fragment:Bf,map_particle_pars_fragment:kf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Vf,morphcolor_vertex:Gf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Xf,morphtarget_vertex:qf,normal_fragment_begin:Yf,normal_fragment_maps:jf,normal_pars_fragment:Kf,normal_pars_vertex:Zf,normal_vertex:$f,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:tp,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:op,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:_p,skinnormal_vertex:vp,specularmap_fragment:xp,specularmap_pars_fragment:yp,tonemapping_fragment:Mp,tonemapping_pars_fragment:bp,transmission_fragment:Sp,transmission_pars_fragment:Ep,uv_pars_fragment:Tp,uv_pars_vertex:wp,uv_vertex:Ap,worldpos_vertex:Rp,background_vert:Cp,background_frag:Pp,backgroundCube_vert:Dp,backgroundCube_frag:Lp,cube_vert:Ip,cube_frag:Up,depth_vert:Np,depth_frag:Fp,distanceRGBA_vert:Op,distanceRGBA_frag:Bp,equirect_vert:kp,equirect_frag:zp,linedashed_vert:Hp,linedashed_frag:Vp,meshbasic_vert:Gp,meshbasic_frag:Wp,meshlambert_vert:Xp,meshlambert_frag:qp,meshmatcap_vert:Yp,meshmatcap_frag:jp,meshnormal_vert:Kp,meshnormal_frag:Zp,meshphong_vert:$p,meshphong_frag:Jp,meshphysical_vert:Qp,meshphysical_frag:em,meshtoon_vert:tm,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:am,sprite_vert:om,sprite_frag:lm},ae={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},_n={basic:{uniforms:Nt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Nt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Nt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Nt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Nt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new De(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Nt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Nt([ae.points,ae.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Nt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Nt([ae.common,ae.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Nt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Nt([ae.sprite,ae.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Nt([ae.common,ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Nt([ae.lights,ae.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};_n.physical={uniforms:Nt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const ur={r:0,b:0,g:0},oi=new En,cm=new Ue;function hm(s,e,t,n,i,r,a){const o=new De(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1;const w=g(y);w===null?p(o,c):w&&w.isColor&&(p(w,1),M=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,M){const w=g(M);w&&(w.isCubeTexture||w.mapping===Ur)?(u===void 0&&(u=new yt(new Us(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Zi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),oi.copy(M.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(oi)),u.material.toneMapped=je.getTransfer(w.colorSpace)!==tt,(h!==w||d!==w.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new yt(new vi(2,2),new Ot({name:"BackgroundMaterial",uniforms:Zi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=je.getTransfer(w.colorSpace)!==tt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(ur,g0(s)),n.buffers.color.setClear(ur.r,ur.g,ur.b,M,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:_,addToRenderList:m,dispose:x}}function um(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(b,R,U,O,V){let H=!1;const B=h(O,U,R);r!==B&&(r=B,l(r.object)),H=f(b,O,U,V),H&&g(b,O,U,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(b,R,U,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,R,U){const O=U.wireframe===!0;let V=n[b.id];V===void 0&&(V={},n[b.id]=V);let H=V[R.id];H===void 0&&(H={},V[R.id]=H);let B=H[O];return B===void 0&&(B=d(c()),H[O]=B),B}function d(b){const R=[],U=[],O=[];for(let V=0;V<t;V++)R[V]=0,U[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,R,U,O){const V=r.attributes,H=R.attributes;let B=0;const q=U.getAttributes();for(const z in q)if(q[z].location>=0){const te=V[z];let de=H[z];if(de===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),te===void 0||te.attribute!==de||de&&te.data!==de.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(b,R,U,O){const V={},H=R.attributes;let B=0;const q=U.getAttributes();for(const z in q)if(q[z].location>=0){let te=H[z];te===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));const de={};de.attribute=te,te&&te.data&&(de.data=te.data),V[z]=de,B++}r.attributes=V,r.attributesNum=B,r.index=O}function _(){const b=r.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){const U=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;U[b]=1,O[b]===0&&(s.enableVertexAttribArray(b),O[b]=1),V[b]!==R&&(s.vertexAttribDivisor(b,R),V[b]=R)}function x(){const b=r.newAttributes,R=r.enabledAttributes;for(let U=0,O=R.length;U<O;U++)R[U]!==b[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function y(b,R,U,O,V,H,B){B===!0?s.vertexAttribIPointer(b,R,U,V,H):s.vertexAttribPointer(b,R,U,O,V,H)}function M(b,R,U,O){_();const V=O.attributes,H=U.getAttributes(),B=R.defaultAttributeValues;for(const q in H){const z=H[q];if(z.location>=0){let $=V[q];if($===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){const te=$.normalized,de=$.itemSize,me=e.get($);if(me===void 0)continue;const Ae=me.buffer,Xe=me.type,Ve=me.bytesPerElement,j=Xe===s.INT||Xe===s.UNSIGNED_INT||$.gpuType===Fo;if($.isInterleavedBufferAttribute){const Z=$.data,he=Z.stride,Re=$.offset;if(Z.isInstancedInterleavedBuffer){for(let ve=0;ve<z.locationSize;ve++)p(z.location+ve,Z.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<z.locationSize;ve++)m(z.location+ve);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let ve=0;ve<z.locationSize;ve++)y(z.location+ve,de/z.locationSize,Xe,te,he*Ve,(Re+de/z.locationSize*ve)*Ve,j)}else{if($.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)p(z.location+Z,$.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Z=0;Z<z.locationSize;Z++)m(z.location+Z);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let Z=0;Z<z.locationSize;Z++)y(z.location+Z,de/z.locationSize,Xe,te,de*Ve,de/z.locationSize*Z*Ve,j)}}else if(B!==void 0){const te=B[q];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(z.location,te);break;case 3:s.vertexAttrib3fv(z.location,te);break;case 4:s.vertexAttrib4fv(z.location,te);break;default:s.vertexAttrib1fv(z.location,te)}}}}x()}function w(){D();for(const b in n){const R=n[b];for(const U in R){const O=R[U];for(const V in O)u(O[V].object),delete O[V];delete R[U]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const R=n[b.id];for(const U in R){const O=R[U];for(const V in O)u(O[V].object),delete O[V];delete R[U]}delete n[b.id]}function C(b){for(const R in n){const U=n[R];if(U[b.id]===void 0)continue;const O=U[b.id];for(const V in O)u(O[V].object),delete O[V];delete U[b.id]}}function D(){S(),a=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function dm(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function fm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==Zt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Jt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Vt&&!D)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:w,maxSamples:A}}function pm(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Un,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const x=r?0:n,y=x*4;let M=p.clippingState||null;c.value=M,M=u(g,d,y,f);for(let w=0;w!==y;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==_;++y,M+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function mm(s){let e=new WeakMap;function t(a,o){return o===Ar?a.mapping=Yi:o===Ya&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ar||o===Ya)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Wi(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Bi=4,mc=[.125,.215,.35,.446,.526,.582],di=20,ya=new tl,gc=new De;let Ma=null,ba=0,Sa=0,Ea=!1;const ui=(1+Math.sqrt(5))/2,Fi=1/ui,_c=[new L(-ui,Fi,0),new L(ui,Fi,0),new L(-Fi,0,ui),new L(Fi,0,ui),new L(0,ui,-Fi),new L(0,ui,Fi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],gm=new L;class Ro{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=gm}=r;Ma=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ma,ba,Sa),this._renderer.xr.enabled=Ea,e.scissorTest=!1,dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ma=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Kt,format:Zt,colorSpace:Dt,depthBuffer:!1},i=vc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=vm(r,e,t)}return i}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,ya)}_sceneToCubeUV(e,t,n,i,r){const c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(gc),h.toneMapping=Qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const _=new mi({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new yt(new Us,_);let p=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(gc),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const w=this._cubeSize;dr(i,M*w,y>2?w:0,w,w),h.setRenderTarget(i),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Yi||e.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;dr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ya)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_c[(i-r-1)%_c.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new yt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*di-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const p=[];let x=0;for(let C=0;C<di;++C){const D=C/_,S=Math.exp(-D*D/2);p.push(S),C===0?x+=S:C<m&&(x+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const M=this._sizeLods[i],w=3*M*(i>y-Bi?i-y+Bi:0),A=4*(this._cubeSize-M);dr(t,w,A,3*M,2*M),c.setRenderTarget(t),c.render(h,ya)}}function _m(s){const e=[],t=[],n=[];let i=s;const r=s-Bi+1+mc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Bi?c=mc[a-s+Bi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,D=A>2?0:-1,S=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];x.set(S,_*g*A),y.set(d,m*g*A);const b=[A,A,A,A,A,A];M.set(b,p*g*A)}const w=new Lt;w.setAttribute("position",new At(x,_)),w.setAttribute("uv",new At(y,m)),w.setAttribute("faceIndex",new At(M,p)),e.push(w),i>Bi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vc(s,e,t){const n=new zt(s,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function vm(s,e,t){const n=new Float32Array(di),i=new L(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function xc(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function yc(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ar||c===Ya,u=c===Yi||c===ji;if(l||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ro(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new Ro(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ym(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Mm(s,e,t,n){const i={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,M=x.length;y<M;y+=3){const w=x[y+0],A=x[y+1],C=x[y+2];d.push(w,A,A,C,C,w)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,M=x.length/3-1;y<M;y+=3){const w=y+0,A=y+1,C=y+2;d.push(w,A,A,C,C,w)}}else return;const m=new(h0(d)?m0:p0)(d,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function bm(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Em(s,e,t){const n=new WeakMap,i=new Ke;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let b=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let w=o.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const C=new Float32Array(w*A*4*h),D=new u0(C,w,A,h);D.type=Vt,D.needsUpdate=!0;const S=M*4;for(let R=0;R<h;R++){const U=p[R],O=x[R],V=y[R],H=w*A*4*R;for(let B=0;B<U.count;B++){const q=B*S;g===!0&&(i.fromBufferAttribute(U,B),C[H+q+0]=i.x,C[H+q+1]=i.y,C[H+q+2]=i.z,C[H+q+3]=0),_===!0&&(i.fromBufferAttribute(O,B),C[H+q+4]=i.x,C[H+q+5]=i.y,C[H+q+6]=i.z,C[H+q+7]=0),m===!0&&(i.fromBufferAttribute(V,B),C[H+q+8]=i.x,C[H+q+9]=i.y,C[H+q+10]=i.z,C[H+q+11]=V.itemSize===4?i.w:1)}}d={count:h,texture:D,size:new _e(w,A)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Tm(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const A0=new wt,Mc=new Zo(1,1),R0=new u0,C0=new d0,P0=new _0,bc=[],Sc=[],Ec=new Float32Array(16),Tc=new Float32Array(9),wc=new Float32Array(4);function ss(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=bc[i];if(r===void 0&&(r=new Float32Array(i),bc[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Mt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Hr(s,e){let t=Sc[e];t===void 0&&(t=new Int32Array(e),Sc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function wm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Am(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2fv(this.addr,e),bt(t,e)}}function Rm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;s.uniform3fv(this.addr,e),bt(t,e)}}function Cm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4fv(this.addr,e),bt(t,e)}}function Pm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,n))return;wc.set(n),s.uniformMatrix2fv(this.addr,!1,wc),bt(t,n)}}function Dm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,n))return;Tc.set(n),s.uniformMatrix3fv(this.addr,!1,Tc),bt(t,n)}}function Lm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,n))return;Ec.set(n),s.uniformMatrix4fv(this.addr,!1,Ec),bt(t,n)}}function Im(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Um(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2iv(this.addr,e),bt(t,e)}}function Nm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3iv(this.addr,e),bt(t,e)}}function Fm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4iv(this.addr,e),bt(t,e)}}function Om(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Bm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2uiv(this.addr,e),bt(t,e)}}function km(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3uiv(this.addr,e),bt(t,e)}}function zm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4uiv(this.addr,e),bt(t,e)}}function Hm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Mc.compareFunction=c0,r=Mc):r=A0,t.setTexture2D(e||r,i)}function Vm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||C0,i)}function Gm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||P0,i)}function Wm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||R0,i)}function Xm(s){switch(s){case 5126:return wm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Pm;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return km;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(s,e){s.uniform1fv(this.addr,e)}function Ym(s,e){const t=ss(e,this.size,2);s.uniform2fv(this.addr,t)}function jm(s,e){const t=ss(e,this.size,3);s.uniform3fv(this.addr,t)}function Km(s,e){const t=ss(e,this.size,4);s.uniform4fv(this.addr,t)}function Zm(s,e){const t=ss(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $m(s,e){const t=ss(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jm(s,e){const t=ss(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qm(s,e){s.uniform1iv(this.addr,e)}function e1(s,e){s.uniform2iv(this.addr,e)}function t1(s,e){s.uniform3iv(this.addr,e)}function n1(s,e){s.uniform4iv(this.addr,e)}function i1(s,e){s.uniform1uiv(this.addr,e)}function s1(s,e){s.uniform2uiv(this.addr,e)}function r1(s,e){s.uniform3uiv(this.addr,e)}function a1(s,e){s.uniform4uiv(this.addr,e)}function o1(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||A0,r[a])}function l1(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||C0,r[a])}function c1(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||P0,r[a])}function h1(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||R0,r[a])}function u1(s){switch(s){case 5126:return qm;case 35664:return Ym;case 35665:return jm;case 35666:return Km;case 35674:return Zm;case 35675:return $m;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}class d1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xm(t.type)}}class f1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}}class p1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function Ac(s,e){s.seq.push(e),s.map[e.id]=e}function m1(s,e,t){const n=s.name,i=n.length;for(Ta.lastIndex=0;;){const r=Ta.exec(n),a=Ta.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Ac(t,l===void 0?new d1(o,s,e):new f1(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new p1(o),Ac(t,h)),t=h}}}class Er{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);m1(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Rc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const g1=37297;let _1=0;function v1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Cc=new Be;function x1(s){je._getMatrix(Cc,je.workingColorSpace,s);const e=`mat3( ${Cc.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case Cr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+v1(s.getShaderSource(e),o)}else return r}function y1(s,e){const t=x1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M1(s,e){let t;switch(e){case Rh:t="Linear";break;case Ch:t="Reinhard";break;case Ph:t="Cineon";break;case Qc:t="ACESFilmic";break;case Lh:t="AgX";break;case Ih:t="Neutral";break;case Dh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fr=new L;function b1(){je.getLuminanceCoefficients(fr);const s=fr.x.toFixed(4),e=fr.y.toFixed(4),t=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function E1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function _s(s){return s!==""}function Dc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(s){return s.replace(w1,R1)}const A1=new Map;function R1(s,e){let t=Oe[e];if(t===void 0){const n=A1.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Co(t)}const C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(s){return s.replace(C1,P1)}function P1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Uc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(e="SHADOWMAP_TYPE_VSM"),e}function L1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Yi:case ji:e="ENVMAP_TYPE_CUBE";break;case Ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function U1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jc:e="ENVMAP_BLENDING_MULTIPLY";break;case wh:e="ENVMAP_BLENDING_MIX";break;case Ah:e="ENVMAP_BLENDING_ADD";break}return e}function N1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function F1(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=D1(t),l=L1(t),u=I1(t),h=U1(t),d=N1(t),f=S1(t),g=E1(r),_=i.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Qn?M1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,y1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),a=Co(a),a=Dc(a,t),a=Lc(a,t),o=Co(o),o=Dc(o,t),o=Lc(o,t),a=Ic(a),o=Ic(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+a,M=x+p+o,w=Rc(i,i.VERTEX_SHADER,y),A=Rc(i,i.FRAGMENT_SHADER,M);i.attachShader(_,w),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(R){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(w)||"",V=i.getShaderInfoLog(A)||"",H=U.trim(),B=O.trim(),q=V.trim();let z=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,w,A);else{const te=Pc(i,w,"vertex"),de=Pc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+te+`
`+de)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||q==="")&&($=!1);$&&(R.diagnostics={runnable:z,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(w),i.deleteShader(A),D=new Er(i,_),S=T1(i,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,g1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let O1=0;class B1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new k1(e),t.set(e,n)),n}}class k1{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}}function z1(s,e,t,n,i,r,a){const o=new Wo,c=new B1,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,R,U,O){const V=U.fog,H=O.geometry,B=S.isMeshStandardMaterial?U.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),z=q&&q.mapping===Ur?q.image.height:null,$=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const te=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=te!==void 0?te.length:0;let me=0;H.morphAttributes.position!==void 0&&(me=1),H.morphAttributes.normal!==void 0&&(me=2),H.morphAttributes.color!==void 0&&(me=3);let Ae,Xe,Ve,j;if($){const $e=_n[$];Ae=$e.vertexShader,Xe=$e.fragmentShader}else Ae=S.vertexShader,Xe=S.fragmentShader,c.update(S),Ve=c.getVertexShaderID(S),j=c.getFragmentShaderID(S);const Z=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Re=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,We=!!S.map,it=!!S.matcap,P=!!q,rt=!!S.aoMap,Ne=!!S.lightMap,Le=!!S.bumpMap,xe=!!S.normalMap,ct=!!S.displacementMap,ye=!!S.emissiveMap,Ge=!!S.metalnessMap,St=!!S.roughnessMap,mt=S.anisotropy>0,T=S.clearcoat>0,v=S.dispersion>0,k=S.iridescence>0,Y=S.sheen>0,J=S.transmission>0,X=mt&&!!S.anisotropyMap,Ee=T&&!!S.clearcoatMap,se=T&&!!S.clearcoatNormalMap,Me=T&&!!S.clearcoatRoughnessMap,be=k&&!!S.iridescenceMap,ne=k&&!!S.iridescenceThicknessMap,ce=Y&&!!S.sheenColorMap,Pe=Y&&!!S.sheenRoughnessMap,Se=!!S.specularMap,oe=!!S.specularColorMap,ze=!!S.specularIntensityMap,I=J&&!!S.transmissionMap,ie=J&&!!S.thicknessMap,re=!!S.gradientMap,fe=!!S.alphaMap,Q=S.alphaTest>0,K=!!S.alphaHash,ge=!!S.extensions;let Fe=Qn;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Fe=s.toneMapping);const at={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:Ae,fragmentShader:Xe,defines:S.defines,customVertexShaderID:Ve,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:Re,instancingColor:Re&&O.instanceColor!==null,instancingMorph:Re&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Dt,alphaToCoverage:!!S.alphaToCoverage,map:We,matcap:it,envMap:P,envMapMode:P&&q.mapping,envMapCubeUVHeight:z,aoMap:rt,lightMap:Ne,bumpMap:Le,normalMap:xe,displacementMap:d&&ct,emissiveMap:ye,normalMapObjectSpace:xe&&S.normalMapType===kh,normalMapTangentSpace:xe&&S.normalMapType===l0,metalnessMap:Ge,roughnessMap:St,anisotropy:mt,anisotropyMap:X,clearcoat:T,clearcoatMap:Ee,clearcoatNormalMap:se,clearcoatRoughnessMap:Me,dispersion:v,iridescence:k,iridescenceMap:be,iridescenceThicknessMap:ne,sheen:Y,sheenColorMap:ce,sheenRoughnessMap:Pe,specularMap:Se,specularColorMap:oe,specularIntensityMap:ze,transmission:J,transmissionMap:I,thicknessMap:ie,gradientMap:re,opaque:S.transparent===!1&&S.blending===Vi&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:Q,alphaHash:K,combine:S.combine,mapUv:We&&_(S.map.channel),aoMapUv:rt&&_(S.aoMap.channel),lightMapUv:Ne&&_(S.lightMap.channel),bumpMapUv:Le&&_(S.bumpMap.channel),normalMapUv:xe&&_(S.normalMap.channel),displacementMapUv:ct&&_(S.displacementMap.channel),emissiveMapUv:ye&&_(S.emissiveMap.channel),metalnessMapUv:Ge&&_(S.metalnessMap.channel),roughnessMapUv:St&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:Ee&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(S.sheenRoughnessMap.channel),specularMapUv:Se&&_(S.specularMap.channel),specularColorMapUv:oe&&_(S.specularColorMap.channel),specularIntensityMapUv:ze&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:ie&&_(S.thicknessMap.channel),alphaMapUv:fe&&_(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xe||mt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(We||fe),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Fe,decodeVideoTexture:We&&S.map.isVideoTexture===!0&&je.getTransfer(S.map.colorSpace)===tt,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&je.getTransfer(S.emissiveMap.colorSpace)===tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vn,flipSided:S.side===Gt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&S.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const b=g[S.type];let R;if(b){const U=_n[b];R=Du.clone(U.uniforms)}else R=S.uniforms;return R}function w(S,b){let R;for(let U=0,O=u.length;U<O;U++){const V=u[U];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new F1(s,b,S,r),u.push(R)),R}function A(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function C(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:D}}function H1(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function V1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function o(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||V1),n.length>1&&n.sort(d||Nc),i.length>1&&i.sort(d||Nc)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function G1(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Fc,s.set(n,[a])):i>=r.length?(a=new Fc,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function W1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new De};break;case"SpotLight":t={position:new L,direction:new L,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function X1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let q1=0;function Y1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function j1(s){const e=new W1,t=X1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new Ue,a=new Ue;function o(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,y=0,M=0,w=0,A=0,C=0;l.sort(Y1);for(let S=0,b=l.length;S<b;S++){const R=l[S],U=R.color,O=R.intensity,V=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*O,h+=U.g*O,d+=U.b*O;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],O);C++}else if(R.isDirectionalLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=B,f++}else if(R.isSpotLight){const B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(U).multiplyScalar(O),B.distance=V,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[_]=B;const q=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=q.matrix,R.castShadow){const z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=H,M++}_++}else if(R.isRectAreaLight){const B=e.get(R);B.color.copy(U).multiplyScalar(O),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=B,m++}else if(R.isPointLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const q=R.shadow,z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=B,g++}else if(R.isHemisphereLight){const B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(O),B.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==x||D.numPointShadows!==y||D.numSpotShadows!==M||D.numSpotMaps!==w||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=x,D.numPointShadows=y,D.numSpotShadows=M,D.numSpotMaps=w,D.numLightProbes=C,n.version=q1++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Oc(s){const e=new j1(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function K1(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Oc(s),e.set(i,[o])):r>=a.length?(o=new Oc(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function J1(s,e,t){let n=new jo;const i=new _e,r=new _e,a=new Ke,o=new qu({depthPacking:Bh}),c=new Yu,l={},u=t.maxTextureSize,h={[kn]:Gt,[Gt]:kn,[vn]:vn},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Z1,fragmentShader:$1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let p=this.type;this.render=function(A,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Jn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==mn&&this.type===mn,V=p===mn&&this.type!==mn;for(let H=0,B=A.length;H<B;H++){const q=A[H],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const $=z.getFrameExtents();if(i.multiply($),r.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||O===!0||V===!0){const de=this.type!==mn?{minFilter:Pt,magFilter:Pt}:{};z.map!==null&&z.map.dispose(),z.map=new zt(i.x,i.y,de),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const te=z.getViewportCount();for(let de=0;de<te;de++){const me=z.getViewport(de);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),U.viewport(a),z.updateMatrices(q,de),n=z.getFrustum(),M(C,D,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===mn&&x(z,D),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,R)};function x(A,C){const D=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zt(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,D,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,D,f,_,null)}function y(A,C,D,S){let b=null;const R=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)b=R;else if(b=D.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=b.uuid,O=C.uuid;let V=l[U];V===void 0&&(V={},l[U]=V);let H=V[O];H===void 0&&(H=b.clone(),V[O]=H,C.addEventListener("dispose",w)),b=H}if(b.visible=C.visible,b.wireframe=C.wireframe,S===mn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=s.properties.get(b);U.light=D}return b}function M(A,C,D,S,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===mn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const O=e.update(A),V=A.material;if(Array.isArray(V)){const H=O.groups;for(let B=0,q=H.length;B<q;B++){const z=H[B],$=V[z.materialIndex];if($&&$.visible){const te=y(A,$,S,b);A.onBeforeShadow(s,A,C,D,O,te,z),s.renderBufferDirect(D,null,O,te,A,z),A.onAfterShadow(s,A,C,D,O,te,z)}}}else if(V.visible){const H=y(A,V,S,b);A.onBeforeShadow(s,A,C,D,O,H,null),s.renderBufferDirect(D,null,O,H,A,null),A.onAfterShadow(s,A,C,D,O,H,null)}}const U=A.children;for(let O=0,V=U.length;O<V;O++)M(U[O],C,D,S,b)}function w(A){A.target.removeEventListener("dispose",w);for(const D in l){const S=l[D],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Q1={[za]:Ha,[Va]:Xa,[Ga]:qa,[qi]:Wa,[Ha]:za,[Xa]:Va,[qa]:Ga,[Wa]:qi};function eg(s,e){function t(){let I=!1;const ie=new Ke;let re=null;const fe=new Ke(0,0,0,0);return{setMask:function(Q){re!==Q&&!I&&(s.colorMask(Q,Q,Q,Q),re=Q)},setLocked:function(Q){I=Q},setClear:function(Q,K,ge,Fe,at){at===!0&&(Q*=Fe,K*=Fe,ge*=Fe),ie.set(Q,K,ge,Fe),fe.equals(ie)===!1&&(s.clearColor(Q,K,ge,Fe),fe.copy(ie))},reset:function(){I=!1,re=null,fe.set(-1,0,0,0)}}}function n(){let I=!1,ie=!1,re=null,fe=null,Q=null;return{setReversed:function(K){if(ie!==K){const ge=e.get("EXT_clip_control");K?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ie=K;const Fe=Q;Q=null,this.setClear(Fe)}},getReversed:function(){return ie},setTest:function(K){K?Z(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(K){re!==K&&!I&&(s.depthMask(K),re=K)},setFunc:function(K){if(ie&&(K=Q1[K]),fe!==K){switch(K){case za:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case Va:s.depthFunc(s.LESS);break;case qi:s.depthFunc(s.LEQUAL);break;case Ga:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Xa:s.depthFunc(s.GREATER);break;case qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=K}},setLocked:function(K){I=K},setClear:function(K){Q!==K&&(ie&&(K=1-K),s.clearDepth(K),Q=K)},reset:function(){I=!1,re=null,fe=null,Q=null,ie=!1}}}function i(){let I=!1,ie=null,re=null,fe=null,Q=null,K=null,ge=null,Fe=null,at=null;return{setTest:function($e){I||($e?Z(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function($e){ie!==$e&&!I&&(s.stencilMask($e),ie=$e)},setFunc:function($e,wn,pn){(re!==$e||fe!==wn||Q!==pn)&&(s.stencilFunc($e,wn,pn),re=$e,fe=wn,Q=pn)},setOp:function($e,wn,pn){(K!==$e||ge!==wn||Fe!==pn)&&(s.stencilOp($e,wn,pn),K=$e,ge=wn,Fe=pn)},setLocked:function($e){I=$e},setClear:function($e){at!==$e&&(s.clearStencil($e),at=$e)},reset:function(){I=!1,ie=null,re=null,fe=null,Q=null,K=null,ge=null,Fe=null,at=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,y=null,M=null,w=null,A=null,C=new De(0,0,0),D=0,S=!1,b=null,R=null,U=null,O=null,V=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=q>=2);let $=null,te={};const de=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),Ae=new Ke().fromArray(de),Xe=new Ke().fromArray(me);function Ve(I,ie,re,fe){const Q=new Uint8Array(4),K=s.createTexture();s.bindTexture(I,K),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ge=0;ge<re;ge++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(ie+ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return K}const j={};j[s.TEXTURE_2D]=Ve(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=Ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=Ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=Ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(qi),Le(!1),xe(xl),Z(s.CULL_FACE),rt(Jn);function Z(I){u[I]!==!0&&(s.enable(I),u[I]=!0)}function he(I){u[I]!==!1&&(s.disable(I),u[I]=!1)}function Re(I,ie){return h[I]!==ie?(s.bindFramebuffer(I,ie),h[I]=ie,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ie),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function ve(I,ie){let re=f,fe=!1;if(I){re=d.get(ie),re===void 0&&(re=[],d.set(ie,re));const Q=I.textures;if(re.length!==Q.length||re[0]!==s.COLOR_ATTACHMENT0){for(let K=0,ge=Q.length;K<ge;K++)re[K]=s.COLOR_ATTACHMENT0+K;re.length=Q.length,fe=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,fe=!0);fe&&s.drawBuffers(re)}function We(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const it={[Zn]:s.FUNC_ADD,[hh]:s.FUNC_SUBTRACT,[uh]:s.FUNC_REVERSE_SUBTRACT};it[dh]=s.MIN,it[fh]=s.MAX;const P={[ph]:s.ZERO,[Oa]:s.ONE,[mh]:s.SRC_COLOR,[Ba]:s.SRC_ALPHA,[Mh]:s.SRC_ALPHA_SATURATE,[xh]:s.DST_COLOR,[_h]:s.DST_ALPHA,[gh]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[yh]:s.ONE_MINUS_DST_COLOR,[vh]:s.ONE_MINUS_DST_ALPHA,[bh]:s.CONSTANT_COLOR,[Sh]:s.ONE_MINUS_CONSTANT_COLOR,[Eh]:s.CONSTANT_ALPHA,[Th]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(I,ie,re,fe,Q,K,ge,Fe,at,$e){if(I===Jn){_===!0&&(he(s.BLEND),_=!1);return}if(_===!1&&(Z(s.BLEND),_=!0),I!==$c){if(I!==m||$e!==S){if((p!==Zn||M!==Zn)&&(s.blendEquation(s.FUNC_ADD),p=Zn,M=Zn),$e)switch(I){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yl:s.blendFunc(s.ONE,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ml:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,y=null,w=null,A=null,C.set(0,0,0),D=0,m=I,S=$e}return}Q=Q||ie,K=K||re,ge=ge||fe,(ie!==p||Q!==M)&&(s.blendEquationSeparate(it[ie],it[Q]),p=ie,M=Q),(re!==x||fe!==y||K!==w||ge!==A)&&(s.blendFuncSeparate(P[re],P[fe],P[K],P[ge]),x=re,y=fe,w=K,A=ge),(Fe.equals(C)===!1||at!==D)&&(s.blendColor(Fe.r,Fe.g,Fe.b,at),C.copy(Fe),D=at),m=I,S=!1}function Ne(I,ie){I.side===vn?he(s.CULL_FACE):Z(s.CULL_FACE);let re=I.side===Gt;ie&&(re=!re),Le(re),I.blending===Vi&&I.transparent===!1?rt(Jn):rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const fe=I.stencilWrite;o.setTest(fe),fe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){b!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),b=I)}function xe(I){I!==oh?(Z(s.CULL_FACE),I!==R&&(I===xl?s.cullFace(s.BACK):I===lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),R=I}function ct(I){I!==U&&(B&&s.lineWidth(I),U=I)}function ye(I,ie,re){I?(Z(s.POLYGON_OFFSET_FILL),(O!==ie||V!==re)&&(s.polygonOffset(ie,re),O=ie,V=re)):he(s.POLYGON_OFFSET_FILL)}function Ge(I){I?Z(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function St(I){I===void 0&&(I=s.TEXTURE0+H-1),$!==I&&(s.activeTexture(I),$=I)}function mt(I,ie,re){re===void 0&&($===null?re=s.TEXTURE0+H-1:re=$);let fe=te[re];fe===void 0&&(fe={type:void 0,texture:void 0},te[re]=fe),(fe.type!==I||fe.texture!==ie)&&($!==re&&(s.activeTexture(re),$=re),s.bindTexture(I,ie||j[I]),fe.type=I,fe.texture=ie)}function T(){const I=te[$];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function k(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(I){Ae.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Ae.copy(I))}function Pe(I){Xe.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Xe.copy(I))}function Se(I,ie){let re=l.get(ie);re===void 0&&(re=new WeakMap,l.set(ie,re));let fe=re.get(I);fe===void 0&&(fe=s.getUniformBlockIndex(ie,I.name),re.set(I,fe))}function oe(I,ie){const fe=l.get(ie).get(I);c.get(ie)!==fe&&(s.uniformBlockBinding(ie,fe,I.__bindingPointIndex),c.set(ie,fe))}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,te={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,y=null,M=null,w=null,A=null,C=new De(0,0,0),D=0,S=!1,b=null,R=null,U=null,O=null,V=null,Ae.set(0,0,s.canvas.width,s.canvas.height),Xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:he,bindFramebuffer:Re,drawBuffers:ve,useProgram:We,setBlending:rt,setMaterial:Ne,setFlipSided:Le,setCullFace:xe,setLineWidth:ct,setPolygonOffset:ye,setScissorTest:Ge,activeTexture:St,bindTexture:mt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:k,texImage2D:be,texImage3D:ne,updateUBOMapping:Se,uniformBlockBinding:oe,texStorage2D:se,texStorage3D:Me,texSubImage2D:Y,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:Ee,scissor:ce,viewport:Pe,reset:ze}}function tg(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return f?new OffscreenCanvas(T,v):Ps("canvas")}function _(T,v,k){let Y=1;const J=mt(T);if((J.width>k||J.height>k)&&(Y=k/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(Y*J.width),Ee=Math.floor(Y*J.height);h===void 0&&(h=g(X,Ee));const se=v?g(X,Ee):h;return se.width=X,se.height=Ee,se.getContext("2d").drawImage(T,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Ee+")."),se}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,v,k,Y,J=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=v;if(v===s.RED&&(k===s.FLOAT&&(X=s.R32F),k===s.HALF_FLOAT&&(X=s.R16F),k===s.UNSIGNED_BYTE&&(X=s.R8)),v===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.R8UI),k===s.UNSIGNED_SHORT&&(X=s.R16UI),k===s.UNSIGNED_INT&&(X=s.R32UI),k===s.BYTE&&(X=s.R8I),k===s.SHORT&&(X=s.R16I),k===s.INT&&(X=s.R32I)),v===s.RG&&(k===s.FLOAT&&(X=s.RG32F),k===s.HALF_FLOAT&&(X=s.RG16F),k===s.UNSIGNED_BYTE&&(X=s.RG8)),v===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RG8UI),k===s.UNSIGNED_SHORT&&(X=s.RG16UI),k===s.UNSIGNED_INT&&(X=s.RG32UI),k===s.BYTE&&(X=s.RG8I),k===s.SHORT&&(X=s.RG16I),k===s.INT&&(X=s.RG32I)),v===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGB8UI),k===s.UNSIGNED_SHORT&&(X=s.RGB16UI),k===s.UNSIGNED_INT&&(X=s.RGB32UI),k===s.BYTE&&(X=s.RGB8I),k===s.SHORT&&(X=s.RGB16I),k===s.INT&&(X=s.RGB32I)),v===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),k===s.UNSIGNED_INT&&(X=s.RGBA32UI),k===s.BYTE&&(X=s.RGBA8I),k===s.SHORT&&(X=s.RGBA16I),k===s.INT&&(X=s.RGBA32I)),v===s.RGB&&(k===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),v===s.RGBA){const Ee=J?Cr:je.getTransfer(Y);k===s.FLOAT&&(X=s.RGBA32F),k===s.HALF_FLOAT&&(X=s.RGBA16F),k===s.UNSIGNED_BYTE&&(X=Ee===tt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(T,v){let k;return T?v===null||v===zn||v===Ts?k=s.DEPTH24_STENCIL8:v===Vt?k=s.DEPTH32F_STENCIL8:v===Es&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zn||v===Ts?k=s.DEPTH_COMPONENT24:v===Vt?k=s.DEPTH_COMPONENT32F:v===Es&&(k=s.DEPTH_COMPONENT16),k}function w(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Pt&&T.minFilter!==_t?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){const v=T.target;v.removeEventListener("dispose",A),D(v),v.isVideoTexture&&u.delete(v)}function C(T){const v=T.target;v.removeEventListener("dispose",C),b(v)}function D(T){const v=n.get(T);if(v.__webglInit===void 0)return;const k=T.source,Y=d.get(k);if(Y){const J=Y[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(T),Object.keys(Y).length===0&&d.delete(k)}n.remove(T)}function S(T){const v=n.get(T);s.deleteTexture(v.__webglTexture);const k=T.source,Y=d.get(k);delete Y[v.__cacheKey],a.memory.textures--}function b(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let J=0;J<v.__webglFramebuffer[Y].length;J++)s.deleteFramebuffer(v.__webglFramebuffer[Y][J]);else s.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)s.deleteFramebuffer(v.__webglFramebuffer[Y]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=T.textures;for(let Y=0,J=k.length;Y<J;Y++){const X=n.get(k[Y]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(k[Y])}n.remove(T)}let R=0;function U(){R=0}function O(){const T=R;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),R+=1,T}function V(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function H(T,v){const k=n.get(T);if(T.isVideoTexture&&Ge(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,T,v);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+v)}function B(T,v){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){j(k,T,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+v)}function q(T,v){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){j(k,T,v);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+v)}function z(T,v){const k=n.get(T);if(T.version>0&&k.__version!==T.version){Z(k,T,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+v)}const $={[ei]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Rr]:s.MIRRORED_REPEAT},te={[Pt]:s.NEAREST,[t0]:s.NEAREST_MIPMAP_NEAREST,[gs]:s.NEAREST_MIPMAP_LINEAR,[_t]:s.LINEAR,[vr]:s.LINEAR_MIPMAP_NEAREST,[Ht]:s.LINEAR_MIPMAP_LINEAR},de={[zh]:s.NEVER,[qh]:s.ALWAYS,[Hh]:s.LESS,[c0]:s.LEQUAL,[Vh]:s.EQUAL,[Xh]:s.GEQUAL,[Gh]:s.GREATER,[Wh]:s.NOTEQUAL};function me(T,v){if(v.type===Vt&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===_t||v.magFilter===vr||v.magFilter===gs||v.magFilter===Ht||v.minFilter===_t||v.minFilter===vr||v.minFilter===gs||v.minFilter===Ht)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,$[v.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,$[v.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,$[v.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,te[v.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,te[v.minFilter]),v.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,de[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==gs&&v.minFilter!==Ht||v.type===Vt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ae(T,v){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));const Y=v.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const X=V(v);if(X!==T.__cacheKey){J[X]===void 0&&(J[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[X].usedTimes++;const Ee=J[T.__cacheKey];Ee!==void 0&&(J[T.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(v)),T.__cacheKey=X,T.__webglTexture=J[X].texture}return k}function Xe(T,v,k){return Math.floor(Math.floor(T/k)/v)}function Ve(T,v,k,Y){const X=T.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,k,Y,v.data);else{X.sort((ne,ce)=>ne.start-ce.start);let Ee=0;for(let ne=1;ne<X.length;ne++){const ce=X[Ee],Pe=X[ne],Se=ce.start+ce.count,oe=Xe(Pe.start,v.width,4),ze=Xe(ce.start,v.width,4);Pe.start<=Se+1&&oe===ze&&Xe(Pe.start+Pe.count-1,v.width,4)===oe?ce.count=Math.max(ce.count,Pe.start+Pe.count-ce.start):(++Ee,X[Ee]=Pe)}X.length=Ee+1;const se=s.getParameter(s.UNPACK_ROW_LENGTH),Me=s.getParameter(s.UNPACK_SKIP_PIXELS),be=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let ne=0,ce=X.length;ne<ce;ne++){const Pe=X[ne],Se=Math.floor(Pe.start/4),oe=Math.ceil(Pe.count/4),ze=Se%v.width,I=Math.floor(Se/v.width),ie=oe,re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),t.texSubImage2D(s.TEXTURE_2D,0,ze,I,ie,re,k,Y,v.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),s.pixelStorei(s.UNPACK_SKIP_ROWS,be)}}function j(T,v,k){let Y=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=s.TEXTURE_3D);const J=Ae(T,v),X=v.source;t.bindTexture(Y,T.__webglTexture,s.TEXTURE0+k);const Ee=n.get(X);if(X.version!==Ee.__version||J===!0){t.activeTexture(s.TEXTURE0+k);const se=je.getPrimaries(je.workingColorSpace),Me=v.colorSpace===Nn?null:je.getPrimaries(v.colorSpace),be=v.colorSpace===Nn||se===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ne=_(v.image,!1,i.maxTextureSize);ne=St(v,ne);const ce=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type);let Se=y(v.internalFormat,ce,Pe,v.colorSpace,v.isVideoTexture);me(Y,v);let oe;const ze=v.mipmaps,I=v.isVideoTexture!==!0,ie=Ee.__version===void 0||J===!0,re=X.dataReady,fe=w(v,ne);if(v.isDepthTexture)Se=M(v.format===As,v.type),ie&&(I?t.texStorage2D(s.TEXTURE_2D,1,Se,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Se,ne.width,ne.height,0,ce,Pe,null));else if(v.isDataTexture)if(ze.length>0){I&&ie&&t.texStorage2D(s.TEXTURE_2D,fe,Se,ze[0].width,ze[0].height);for(let Q=0,K=ze.length;Q<K;Q++)oe=ze[Q],I?re&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,ce,Pe,oe.data):t.texImage2D(s.TEXTURE_2D,Q,Se,oe.width,oe.height,0,ce,Pe,oe.data);v.generateMipmaps=!1}else I?(ie&&t.texStorage2D(s.TEXTURE_2D,fe,Se,ne.width,ne.height),re&&Ve(v,ne,ce,Pe)):t.texImage2D(s.TEXTURE_2D,0,Se,ne.width,ne.height,0,ce,Pe,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){I&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Se,ze[0].width,ze[0].height,ne.depth);for(let Q=0,K=ze.length;Q<K;Q++)if(oe=ze[Q],v.format!==Zt)if(ce!==null)if(I){if(re)if(v.layerUpdates.size>0){const ge=pc(oe.width,oe.height,v.format,v.type);for(const Fe of v.layerUpdates){const at=oe.data.subarray(Fe*ge/oe.data.BYTES_PER_ELEMENT,(Fe+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Fe,oe.width,oe.height,1,ce,at)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,ne.depth,ce,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Se,oe.width,oe.height,ne.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,ne.depth,ce,Pe,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,Se,oe.width,oe.height,ne.depth,0,ce,Pe,oe.data)}else{I&&ie&&t.texStorage2D(s.TEXTURE_2D,fe,Se,ze[0].width,ze[0].height);for(let Q=0,K=ze.length;Q<K;Q++)oe=ze[Q],v.format!==Zt?ce!==null?I?re&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,ce,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,Se,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?re&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,oe.width,oe.height,ce,Pe,oe.data):t.texImage2D(s.TEXTURE_2D,Q,Se,oe.width,oe.height,0,ce,Pe,oe.data)}else if(v.isDataArrayTexture)if(I){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Se,ne.width,ne.height,ne.depth),re)if(v.layerUpdates.size>0){const Q=pc(ne.width,ne.height,v.format,v.type);for(const K of v.layerUpdates){const ge=ne.data.subarray(K*Q/ne.data.BYTES_PER_ELEMENT,(K+1)*Q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,ce,Pe,ge)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ce,Pe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,ne.width,ne.height,ne.depth,0,ce,Pe,ne.data);else if(v.isData3DTexture)I?(ie&&t.texStorage3D(s.TEXTURE_3D,fe,Se,ne.width,ne.height,ne.depth),re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ce,Pe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Se,ne.width,ne.height,ne.depth,0,ce,Pe,ne.data);else if(v.isFramebufferTexture){if(ie)if(I)t.texStorage2D(s.TEXTURE_2D,fe,Se,ne.width,ne.height);else{let Q=ne.width,K=ne.height;for(let ge=0;ge<fe;ge++)t.texImage2D(s.TEXTURE_2D,ge,Se,Q,K,0,ce,Pe,null),Q>>=1,K>>=1}}else if(ze.length>0){if(I&&ie){const Q=mt(ze[0]);t.texStorage2D(s.TEXTURE_2D,fe,Se,Q.width,Q.height)}for(let Q=0,K=ze.length;Q<K;Q++)oe=ze[Q],I?re&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ce,Pe,oe):t.texImage2D(s.TEXTURE_2D,Q,Se,ce,Pe,oe);v.generateMipmaps=!1}else if(I){if(ie){const Q=mt(ne);t.texStorage2D(s.TEXTURE_2D,fe,Se,Q.width,Q.height)}re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,Pe,ne)}else t.texImage2D(s.TEXTURE_2D,0,Se,ce,Pe,ne);m(v)&&p(Y),Ee.__version=X.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Z(T,v,k){if(v.image.length!==6)return;const Y=Ae(T,v),J=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+k);const X=n.get(J);if(J.version!==X.__version||Y===!0){t.activeTexture(s.TEXTURE0+k);const Ee=je.getPrimaries(je.workingColorSpace),se=v.colorSpace===Nn?null:je.getPrimaries(v.colorSpace),Me=v.colorSpace===Nn||Ee===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const be=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,ce=[];for(let K=0;K<6;K++)!be&&!ne?ce[K]=_(v.image[K],!0,i.maxCubemapSize):ce[K]=ne?v.image[K].image:v.image[K],ce[K]=St(v,ce[K]);const Pe=ce[0],Se=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),ze=y(v.internalFormat,Se,oe,v.colorSpace),I=v.isVideoTexture!==!0,ie=X.__version===void 0||Y===!0,re=J.dataReady;let fe=w(v,Pe);me(s.TEXTURE_CUBE_MAP,v);let Q;if(be){I&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,ze,Pe.width,Pe.height);for(let K=0;K<6;K++){Q=ce[K].mipmaps;for(let ge=0;ge<Q.length;ge++){const Fe=Q[ge];v.format!==Zt?Se!==null?I?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,Fe.width,Fe.height,Se,Fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,ze,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,Fe.width,Fe.height,Se,oe,Fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,ze,Fe.width,Fe.height,0,Se,oe,Fe.data)}}}else{if(Q=v.mipmaps,I&&ie){Q.length>0&&fe++;const K=mt(ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,ze,K.width,K.height)}for(let K=0;K<6;K++)if(ne){I?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ce[K].width,ce[K].height,Se,oe,ce[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,ce[K].width,ce[K].height,0,Se,oe,ce[K].data);for(let ge=0;ge<Q.length;ge++){const at=Q[ge].image[K].image;I?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,at.width,at.height,Se,oe,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,ze,at.width,at.height,0,Se,oe,at.data)}}else{I?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se,oe,ce[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,Se,oe,ce[K]);for(let ge=0;ge<Q.length;ge++){const Fe=Q[ge];I?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Se,oe,Fe.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,ze,Se,oe,Fe.image[K])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),X.__version=J.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function he(T,v,k,Y,J,X){const Ee=r.convert(k.format,k.colorSpace),se=r.convert(k.type),Me=y(k.internalFormat,Ee,se,k.colorSpace),be=n.get(v),ne=n.get(k);if(ne.__renderTarget=v,!be.__hasExternalTextures){const ce=Math.max(1,v.width>>X),Pe=Math.max(1,v.height>>X);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,X,Me,ce,Pe,v.depth,0,Ee,se,null):t.texImage2D(J,X,Me,ce,Pe,0,Ee,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ye(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,J,ne.__webglTexture,0,ct(v)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,J,ne.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(T,v,k){if(s.bindRenderbuffer(s.RENDERBUFFER,T),v.depthBuffer){const Y=v.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,X=M(v.stencilBuffer,J),Ee=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=ct(v);ye(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,X,v.width,v.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,X,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,X,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,T)}else{const Y=v.textures;for(let J=0;J<Y.length;J++){const X=Y[J],Ee=r.convert(X.format,X.colorSpace),se=r.convert(X.type),Me=y(X.internalFormat,Ee,se,X.colorSpace),be=ct(v);k&&ye(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,Me,v.width,v.height):ye(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,Me,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Me,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);const J=Y.__webglTexture,X=ct(v);if(v.depthTexture.format===ws)ye(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(v.depthTexture.format===As)ye(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function We(T){const v=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Y}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Y=T.texture.mipmaps;Y&&Y.length>0?ve(v.__webglFramebuffer[0],T):ve(v.__webglFramebuffer,T)}else if(k){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=s.createRenderbuffer(),Re(v.__webglDepthbuffer[Y],T,!1);else{const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}else{const Y=T.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Re(v.__webglDepthbuffer,T,!1);else{const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(T,v,k){const Y=n.get(T);v!==void 0&&he(Y.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&We(T)}function P(T){const v=T.texture,k=n.get(T),Y=n.get(v);T.addEventListener("dispose",C);const J=T.textures,X=T.isWebGLCubeRenderTarget===!0,Ee=J.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=v.version,a.memory.textures++),X){k.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[se]=[];for(let Me=0;Me<v.mipmaps.length;Me++)k.__webglFramebuffer[se][Me]=s.createFramebuffer()}else k.__webglFramebuffer[se]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)k.__webglFramebuffer[se]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let se=0,Me=J.length;se<Me;se++){const be=n.get(J[se]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ye(T)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){const Me=J[se];k.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[se]);const be=r.convert(Me.format,Me.colorSpace),ne=r.convert(Me.type),ce=y(Me.internalFormat,be,ne,Me.colorSpace,T.isXRRenderTarget===!0),Pe=ct(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ce,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,k.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),me(s.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)he(k.__webglFramebuffer[se][Me],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me);else he(k.__webglFramebuffer[se],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(v)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let se=0,Me=J.length;se<Me;se++){const be=J[se],ne=n.get(be);let ce=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,ne.__webglTexture),me(ce,be),he(k.__webglFramebuffer,T,be,s.COLOR_ATTACHMENT0+se,ce,0),m(be)&&p(ce)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,Y.__webglTexture),me(se,v),v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)he(k.__webglFramebuffer[Me],T,v,s.COLOR_ATTACHMENT0,se,Me);else he(k.__webglFramebuffer,T,v,s.COLOR_ATTACHMENT0,se,0);m(v)&&p(se),t.unbindTexture()}T.depthBuffer&&We(T)}function rt(T){const v=T.textures;for(let k=0,Y=v.length;k<Y;k++){const J=v[k];if(m(J)){const X=x(T),Ee=n.get(J).__webglTexture;t.bindTexture(X,Ee),p(X),t.unbindTexture()}}}const Ne=[],Le=[];function xe(T){if(T.samples>0){if(ye(T)===!1){const v=T.textures,k=T.width,Y=T.height;let J=s.COLOR_BUFFER_BIT;const X=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(T),se=v.length>1;if(se)for(let be=0;be<v.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Me=T.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let be=0;be<v.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);const ne=n.get(v[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,k,Y,0,0,k,Y,J,s.NEAREST),c===!0&&(Ne.length=0,Le.length=0,Ne.push(s.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ne.push(X),Le.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Le)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let be=0;be<v.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);const ne=n.get(v[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function ct(T){return Math.min(i.maxSamples,T.samples)}function ye(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ge(T){const v=a.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function St(T,v){const k=T.colorSpace,Y=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Dt&&k!==Nn&&(je.getTransfer(k)===tt?(Y!==Zt||J!==Jt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function mt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=it,this.setupRenderTarget=P,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ye}function ng(s,e){function t(n,i=Nn){let r;const a=je.getTransfer(i);if(n===Jt)return s.UNSIGNED_BYTE;if(n===Oo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===s0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nr)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===n0)return s.BYTE;if(n===i0)return s.SHORT;if(n===Es)return s.UNSIGNED_SHORT;if(n===Fo)return s.INT;if(n===zn)return s.UNSIGNED_INT;if(n===Vt)return s.FLOAT;if(n===Kt)return s.HALF_FLOAT;if(n===r0)return s.ALPHA;if(n===Fr)return s.RGB;if(n===Zt)return s.RGBA;if(n===ws)return s.DEPTH_COMPONENT;if(n===As)return s.DEPTH_STENCIL;if(n===ko)return s.RED;if(n===zo)return s.RED_INTEGER;if(n===a0)return s.RG;if(n===Ho)return s.RG_INTEGER;if(n===Or)return s.RGBA_INTEGER;if(n===xr||n===yr||n===Mr||n===br)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Ka||n===Za||n===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Qa||n===eo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Qa)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===io)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===so)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===_o||n===vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xo||n===yo||n===Mo||n===bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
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

}`;class rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new M0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ot({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ag extends _i{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new rg,p={},x=t.getContextAttributes();let y=null,M=null;const w=[],A=[],C=new _e;let D=null;const S=new Ft;S.viewport=new Ke;const b=new Ft;b.viewport=new Ke;const R=[S,b],U=new md;let O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Z=w[j];return Z===void 0&&(Z=new da,w[j]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(j){let Z=w[j];return Z===void 0&&(Z=new da,w[j]=Z),Z.getGripSpace()},this.getHand=function(j){let Z=w[j];return Z===void 0&&(Z=new da,w[j]=Z),Z.getHandSpace()};function H(j){const Z=A.indexOf(j.inputSource);if(Z===-1)return;const he=w[Z];he!==void 0&&(he.update(j.inputSource,j.frame,l||a),he.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let j=0;j<w.length;j++){const Z=A[j];Z!==null&&(A[j]=null,w[j].disconnect(Z))}O=null,V=null,m.reset();for(const j in p)delete p[j];e.setRenderTarget(y),f=null,d=null,h=null,i=null,M=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Re=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?As:ws,Re=x.stencil?Ts:zn);const We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(We),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new zt(d.textureWidth,d.textureHeight,{format:Zt,type:Jt,depthTexture:new Zo(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new zt(f.framebufferWidth,f.framebufferHeight,{format:Zt,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(j){for(let Z=0;Z<j.removed.length;Z++){const he=j.removed[Z],Re=A.indexOf(he);Re>=0&&(A[Re]=null,w[Re].disconnect(he))}for(let Z=0;Z<j.added.length;Z++){const he=j.added[Z];let Re=A.indexOf(he);if(Re===-1){for(let We=0;We<w.length;We++)if(We>=A.length){A.push(he),Re=We;break}else if(A[We]===null){A[We]=he,Re=We;break}if(Re===-1)break}const ve=w[Re];ve&&ve.connect(he)}}const z=new L,$=new L;function te(j,Z,he){z.setFromMatrixPosition(Z.matrixWorld),$.setFromMatrixPosition(he.matrixWorld);const Re=z.distanceTo($),ve=Z.projectionMatrix.elements,We=he.projectionMatrix.elements,it=ve[14]/(ve[10]-1),P=ve[14]/(ve[10]+1),rt=(ve[9]+1)/ve[5],Ne=(ve[9]-1)/ve[5],Le=(ve[8]-1)/ve[0],xe=(We[8]+1)/We[0],ct=it*Le,ye=it*xe,Ge=Re/(-Le+xe),St=Ge*-Le;if(Z.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(St),j.translateZ(Ge),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ve[10]===-1)j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const mt=it+Ge,T=P+Ge,v=ct-St,k=ye+(Re-St),Y=rt*P/T*mt,J=Ne*P/T*mt;j.projectionMatrix.makePerspective(v,k,Y,J,mt,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function de(j,Z){Z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let Z=j.near,he=j.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(he=m.depthFar)),U.near=b.near=S.near=Z,U.far=b.far=S.far=he,(O!==U.near||V!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=j.layers.mask|6,S.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;const Re=j.parent,ve=U.cameras;de(U,Re);for(let We=0;We<ve.length;We++)de(ve[We],Re);ve.length===2?te(U,S,b):U.projectionMatrix.copy(S.projectionMatrix),me(j,U,Re)};function me(j,Z,he){he===null?j.matrix.copy(Z.matrixWorld):(j.matrix.copy(he.matrixWorld),j.matrix.invert(),j.matrix.multiply(Z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ki*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let Ae=null;function Xe(j,Z){if(u=Z.getViewerPose(l||a),g=Z,u!==null){const he=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Re=!1;he.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let P=0;P<he.length;P++){const rt=he[P];let Ne=null;if(f!==null)Ne=f.getViewport(rt);else{const xe=h.getViewSubImage(d,rt);Ne=xe.viewport,P===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let Le=R[P];Le===void 0&&(Le=new Ft,Le.layers.enable(P),Le.viewport=new Ke,R[P]=Le),Le.matrix.fromArray(rt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(rt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),P===0&&(U.matrix.copy(Le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(Le)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const P=h.getDepthInformation(he[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<he.length;P++){const rt=he[P].camera;if(rt){let Ne=p[rt];Ne||(Ne=new M0,p[rt]=Ne);const Le=h.getCameraImage(rt);Ne.sourceTexture=Le}}}}for(let he=0;he<w.length;he++){const Re=A[he],ve=w[he];Re!==null&&ve!==void 0&&ve.update(Re,Z,l||a)}Ae&&Ae(j,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Ve=new w0;Ve.setAnimationLoop(Xe),this.setAnimationLoop=function(j){Ae=j},this.dispose=function(){}}}const li=new En,og=new Ue;function lg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,g0(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,li.copy(M),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(li)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function cg(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const M=y.program;n.uniformBlockBinding(x,M)}function l(x,y){let M=i[x.id];M===void 0&&(g(x),M=u(x),i[x.id]=M,x.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(x,w);const A=e.render.frame;r[x.id]!==A&&(d(x),r[x.id]=A)}function u(x){const y=h();x.__bindingPointIndex=y;const M=s.createBuffer(),w=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,M),M}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],M=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,C=M.length;A<C;A++){const D=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,b=D.length;S<b;S++){const R=D[S];if(f(R,A,S,w)===!0){const U=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let H=0;H<O.length;H++){const B=O[H],q=_(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+V,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,y,M,w){const A=x.value,C=y+"_"+M;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{const D=w[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return w[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(x){const y=x.uniforms;let M=0;const w=16;for(let C=0,D=y.length;C<D;C++){const S=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,R=S.length;b<R;b++){const U=S[b],O=Array.isArray(U.value)?U.value:[U.value];for(let V=0,H=O.length;V<H;V++){const B=O[V],q=_(B),z=M%w,$=z%q.boundary,te=z+$;M+=$,te!==0&&w-te<q.storage&&(M+=w-te),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=q.storage}}}const A=M%w;return A>0&&(M+=w-A),x.__size=M,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class hg{constructor(e={}){const{canvas:t=cu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let w=!1;this._outputColorSpace=Tt;let A=0,C=0,D=null,S=-1,b=null;const R=new Ke,U=new Ke;let O=null;const V=new De(0);let H=0,B=t.width,q=t.height,z=1,$=null,te=null;const de=new Ke(0,0,B,q),me=new Ke(0,0,B,q);let Ae=!1;const Xe=new jo;let Ve=!1,j=!1;const Z=new Ue,he=new L,Re=new Ke,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function it(){return D===null?z:1}let P=n;function rt(E,N){return t.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${No}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Q,!1),P===null){const N="webgl2";if(P=rt(N,E),P===null)throw rt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ne,Le,xe,ct,ye,Ge,St,mt,T,v,k,Y,J,X,Ee,se,Me,be,ne,ce,Pe,Se,oe,ze;function I(){Ne=new ym(P),Ne.init(),Se=new ng(P,Ne),Le=new fm(P,Ne,e,Se),xe=new eg(P,Ne),Le.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),ct=new Sm(P),ye=new H1,Ge=new tg(P,Ne,xe,ye,Le,Se,ct),St=new mm(M),mt=new xm(M),T=new Rd(P),oe=new um(P,T),v=new Mm(P,T,ct,oe),k=new Tm(P,v,T,ct),ne=new Em(P,Le,Ge),se=new pm(ye),Y=new z1(M,St,mt,Ne,Le,oe,se),J=new lg(M,ye),X=new G1,Ee=new K1(Ne),be=new hm(M,St,mt,xe,k,f,c),Me=new J1(M,k,Le),ze=new cg(P,ct,Le,xe),ce=new dm(P,Ne,ct),Pe=new bm(P,Ne,ct),ct.programs=Y.programs,M.capabilities=Le,M.extensions=Ne,M.properties=ye,M.renderLists=X,M.shadowMap=Me,M.state=xe,M.info=ct}I();const ie=new ag(M,P);this.xr=ie,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(B,q,!1))},this.getSize=function(E){return E.set(B,q)},this.setSize=function(E,N,G=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,q=N,t.width=Math.floor(E*z),t.height=Math.floor(N*z),G===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(B*z,q*z).floor()},this.setDrawingBufferSize=function(E,N,G){B=E,q=N,z=G,t.width=Math.floor(E*G),t.height=Math.floor(N*G),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(de)},this.setViewport=function(E,N,G,W){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,N,G,W),xe.viewport(R.copy(de).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,N,G,W){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,N,G,W),xe.scissor(U.copy(me).multiplyScalar(z).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(E){xe.setScissorTest(Ae=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,G=!0){let W=0;if(E){let F=!1;if(D!==null){const ee=D.texture.format;F=ee===Or||ee===Ho||ee===zo}if(F){const ee=D.texture.type,le=ee===Jt||ee===zn||ee===Es||ee===Ts||ee===Oo||ee===Bo,pe=be.getClearColor(),ue=be.getClearAlpha(),Ce=pe.r,Ie=pe.g,Te=pe.b;le?(g[0]=Ce,g[1]=Ie,g[2]=Te,g[3]=ue,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ce,_[1]=Ie,_[2]=Te,_[3]=ue,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}N&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),be.dispose(),X.dispose(),Ee.dispose(),ye.dispose(),St.dispose(),mt.dispose(),k.dispose(),oe.dispose(),ze.dispose(),Y.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",pn),ie.removeEventListener("sessionend",fl),ti.stop()};function re(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=ct.autoReset,N=Me.enabled,G=Me.autoUpdate,W=Me.needsUpdate,F=Me.type;I(),ct.autoReset=E,Me.enabled=N,Me.autoUpdate=G,Me.needsUpdate=W,Me.type=F}function Q(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){const N=E.target;N.removeEventListener("dispose",K),ge(N)}function ge(E){Fe(E),ye.remove(E)}function Fe(E){const N=ye.get(E).programs;N!==void 0&&(N.forEach(function(G){Y.releaseProgram(G)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,G,W,F,ee){N===null&&(N=ve);const le=F.isMesh&&F.matrixWorld.determinant()<0,pe=th(E,N,G,W,F);xe.setMaterial(W,le);let ue=G.index,Ce=1;if(W.wireframe===!0){if(ue=v.getWireframeAttribute(G),ue===void 0)return;Ce=2}const Ie=G.drawRange,Te=G.attributes.position;let Ye=Ie.start*Ce,et=(Ie.start+Ie.count)*Ce;ee!==null&&(Ye=Math.max(Ye,ee.start*Ce),et=Math.min(et,(ee.start+ee.count)*Ce)),ue!==null?(Ye=Math.max(Ye,0),et=Math.min(et,ue.count)):Te!=null&&(Ye=Math.max(Ye,0),et=Math.min(et,Te.count));const ft=et-Ye;if(ft<0||ft===1/0)return;oe.setup(F,W,pe,G,ue);let ot,st=ce;if(ue!==null&&(ot=T.get(ue),st=Pe,st.setIndex(ot)),F.isMesh)W.wireframe===!0?(xe.setLineWidth(W.wireframeLinewidth*it()),st.setMode(P.LINES)):st.setMode(P.TRIANGLES);else if(F.isLine){let we=W.linewidth;we===void 0&&(we=1),xe.setLineWidth(we*it()),F.isLineSegments?st.setMode(P.LINES):F.isLineLoop?st.setMode(P.LINE_LOOP):st.setMode(P.LINE_STRIP)}else F.isPoints?st.setMode(P.POINTS):F.isSprite&&st.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))st.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const we=F._multiDrawStarts,ut=F._multiDrawCounts,Ze=F._multiDrawCount,Wt=ue?T.get(ue).bytesPerElement:1,yi=ye.get(W).currentProgram.getUniforms();for(let Xt=0;Xt<Ze;Xt++)yi.setValue(P,"_gl_DrawID",Xt),st.render(we[Xt]/Wt,ut[Xt])}else if(F.isInstancedMesh)st.renderInstances(Ye,ft,F.count);else if(G.isInstancedBufferGeometry){const we=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ut=Math.min(G.instanceCount,we);st.renderInstances(Ye,ft,ut)}else st.render(Ye,ft)};function at(E,N,G){E.transparent===!0&&E.side===vn&&E.forceSinglePass===!1?(E.side=Gt,E.needsUpdate=!0,ks(E,N,G),E.side=kn,E.needsUpdate=!0,ks(E,N,G),E.side=vn):ks(E,N,G)}this.compile=function(E,N,G=null){G===null&&(G=E),p=Ee.get(G),p.init(N),y.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==G&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const W=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ee=F.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const pe=ee[le];at(pe,G,F),W.add(pe)}else at(ee,G,F),W.add(ee)}),p=y.pop(),W},this.compileAsync=function(E,N,G=null){const W=this.compile(E,N,G);return new Promise(F=>{function ee(){if(W.forEach(function(le){ye.get(le).currentProgram.isReady()&&W.delete(le)}),W.size===0){F(E);return}setTimeout(ee,10)}Ne.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let $e=null;function wn(E){$e&&$e(E)}function pn(){ti.stop()}function fl(){ti.start()}const ti=new w0;ti.setAnimationLoop(wn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){$e=E,ie.setAnimationLoop(E),E===null?ti.stop():ti.start()},ie.addEventListener("sessionstart",pn),ie.addEventListener("sessionend",fl),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,N,D),p=Ee.get(E,y.length),p.init(N),y.push(p),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Xe.setFromProjectionMatrix(Z,yn,N.reversedDepth),j=this.localClippingEnabled,Ve=se.init(this.clippingPlanes,j),m=X.get(E,x.length),m.init(),x.push(m),ie.enabled===!0&&ie.isPresenting===!0){const ee=M.xr.getDepthSensingMesh();ee!==null&&Gr(ee,N,-1/0,M.sortObjects)}Gr(E,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort($,te),We=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,We&&be.addToRenderList(m,E),this.info.render.frame++,Ve===!0&&se.beginShadows();const G=p.state.shadowsArray;Me.render(G,E,N),Ve===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ee=N.cameras;if(F.length>0)for(let le=0,pe=ee.length;le<pe;le++){const ue=ee[le];ml(W,F,E,ue)}We&&be.render(E);for(let le=0,pe=ee.length;le<pe;le++){const ue=ee[le];pl(m,E,ue,ue.viewport)}}else F.length>0&&ml(W,F,E,N),We&&be.render(E),pl(m,E,N);D!==null&&C===0&&(Ge.updateMultisampleRenderTarget(D),Ge.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(M,E,N),oe.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Ve===!0&&se.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Gr(E,N,G,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Xe.intersectsSprite(E)){W&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);const le=k.update(E),pe=E.material;pe.visible&&m.push(E,le,pe,G,Re.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Xe.intersectsObject(E))){const le=k.update(E),pe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Re.copy(le.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(pe)){const ue=le.groups;for(let Ce=0,Ie=ue.length;Ce<Ie;Ce++){const Te=ue[Ce],Ye=pe[Te.materialIndex];Ye&&Ye.visible&&m.push(E,le,Ye,G,Re.z,Te)}}else pe.visible&&m.push(E,le,pe,G,Re.z,null)}}const ee=E.children;for(let le=0,pe=ee.length;le<pe;le++)Gr(ee[le],N,G,W)}function pl(E,N,G,W){const F=E.opaque,ee=E.transmissive,le=E.transparent;p.setupLightsView(G),Ve===!0&&se.setGlobalState(M.clippingPlanes,G),W&&xe.viewport(R.copy(W)),F.length>0&&Bs(F,N,G),ee.length>0&&Bs(ee,N,G),le.length>0&&Bs(le,N,G),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ml(E,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new zt(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Kt:Jt,minFilter:Ht,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const ee=p.state.transmissionRenderTarget[W.id],le=W.viewport||R;ee.setSize(le.z*M.transmissionResolutionScale,le.w*M.transmissionResolutionScale);const pe=M.getRenderTarget(),ue=M.getActiveCubeFace(),Ce=M.getActiveMipmapLevel();M.setRenderTarget(ee),M.getClearColor(V),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),We&&be.render(G);const Ie=M.toneMapping;M.toneMapping=Qn;const Te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ve===!0&&se.setGlobalState(M.clippingPlanes,W),Bs(E,G,W),Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let et=0,ft=N.length;et<ft;et++){const ot=N[et],st=ot.object,we=ot.geometry,ut=ot.material,Ze=ot.group;if(ut.side===vn&&st.layers.test(W.layers)){const Wt=ut.side;ut.side=Gt,ut.needsUpdate=!0,gl(st,G,W,we,ut,Ze),ut.side=Wt,ut.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee))}M.setRenderTarget(pe,ue,Ce),M.setClearColor(V,H),Te!==void 0&&(W.viewport=Te),M.toneMapping=Ie}function Bs(E,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ee=E.length;F<ee;F++){const le=E[F],pe=le.object,ue=le.geometry,Ce=le.group;let Ie=le.material;Ie.allowOverride===!0&&W!==null&&(Ie=W),pe.layers.test(G.layers)&&gl(pe,N,G,ue,Ie,Ce)}}function gl(E,N,G,W,F,ee){E.onBeforeRender(M,N,G,W,F,ee),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(M,N,G,W,E,ee),F.transparent===!0&&F.side===vn&&F.forceSinglePass===!1?(F.side=Gt,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,E,ee),F.side=kn,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,E,ee),F.side=vn):M.renderBufferDirect(G,N,W,F,E,ee),E.onAfterRender(M,N,G,W,F,ee)}function ks(E,N,G){N.isScene!==!0&&(N=ve);const W=ye.get(E),F=p.state.lights,ee=p.state.shadowsArray,le=F.state.version,pe=Y.getParameters(E,F.state,ee,N,G),ue=Y.getProgramCacheKey(pe);let Ce=W.programs;W.environment=E.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(E.isMeshStandardMaterial?mt:St).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",K),Ce=new Map,W.programs=Ce);let Ie=Ce.get(ue);if(Ie!==void 0){if(W.currentProgram===Ie&&W.lightsStateVersion===le)return vl(E,pe),Ie}else pe.uniforms=Y.getUniforms(E),E.onBeforeCompile(pe,M),Ie=Y.acquireProgram(pe,ue),Ce.set(ue,Ie),W.uniforms=pe.uniforms;const Te=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=se.uniform),vl(E,pe),W.needsLights=ih(E),W.lightsStateVersion=le,W.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ie,W.uniformsList=null,Ie}function _l(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function vl(E,N){const G=ye.get(E);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function th(E,N,G,W,F){N.isScene!==!0&&(N=ve),Ge.resetTextureUnits();const ee=N.fog,le=W.isMeshStandardMaterial?N.environment:null,pe=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Dt,ue=(W.isMeshStandardMaterial?mt:St).get(W.envMap||le),Ce=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ie=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Te=!!G.morphAttributes.position,Ye=!!G.morphAttributes.normal,et=!!G.morphAttributes.color;let ft=Qn;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ft=M.toneMapping);const ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=ot!==void 0?ot.length:0,we=ye.get(W),ut=p.state.lights;if(Ve===!0&&(j===!0||E!==b)){const It=E===b&&W.id===S;se.setState(W,E,It)}let Ze=!1;W.version===we.__version?(we.needsLights&&we.lightsStateVersion!==ut.state.version||we.outputColorSpace!==pe||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==ue||W.fog===!0&&we.fog!==ee||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==se.numPlanes||we.numIntersection!==se.numIntersection)||we.vertexAlphas!==Ce||we.vertexTangents!==Ie||we.morphTargets!==Te||we.morphNormals!==Ye||we.morphColors!==et||we.toneMapping!==ft||we.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,we.__version=W.version);let Wt=we.currentProgram;Ze===!0&&(Wt=ks(W,N,F));let yi=!1,Xt=!1,rs=!1;const dt=Wt.getUniforms(),Qt=we.uniforms;if(xe.useProgram(Wt.program)&&(yi=!0,Xt=!0,rs=!0),W.id!==S&&(S=W.id,Xt=!0),yi||b!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),dt.setValue(P,"projectionMatrix",E.projectionMatrix),dt.setValue(P,"viewMatrix",E.matrixWorldInverse);const Bt=dt.map.cameraPosition;Bt!==void 0&&Bt.setValue(P,he.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Xt=!0,rs=!0)}if(F.isSkinnedMesh){dt.setOptional(P,F,"bindMatrix"),dt.setOptional(P,F,"bindMatrixInverse");const It=F.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),dt.setValue(P,"boneTexture",It.boneTexture,Ge))}F.isBatchedMesh&&(dt.setOptional(P,F,"batchingTexture"),dt.setValue(P,"batchingTexture",F._matricesTexture,Ge),dt.setOptional(P,F,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",F._indirectTexture,Ge),dt.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",F._colorsTexture,Ge));const en=G.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ne.update(F,G,Wt),(Xt||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,dt.setValue(P,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Qt.envMap.value=ue,Qt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Qt.envMapIntensity.value=N.environmentIntensity),Xt&&(dt.setValue(P,"toneMappingExposure",M.toneMappingExposure),we.needsLights&&nh(Qt,rs),ee&&W.fog===!0&&J.refreshFogUniforms(Qt,ee),J.refreshMaterialUniforms(Qt,W,z,q,p.state.transmissionRenderTarget[E.id]),Er.upload(P,_l(we),Qt,Ge)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Er.upload(P,_l(we),Qt,Ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dt.setValue(P,"center",F.center),dt.setValue(P,"modelViewMatrix",F.modelViewMatrix),dt.setValue(P,"normalMatrix",F.normalMatrix),dt.setValue(P,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const It=W.uniformsGroups;for(let Bt=0,Wr=It.length;Bt<Wr;Bt++){const ni=It[Bt];ze.update(ni,Wt),ze.bind(ni,Wt)}}return Wt}function nh(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function ih(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,N,G){const W=ye.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=N,ye.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const G=ye.get(E);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const sh=P.createFramebuffer();this.setRenderTarget=function(E,N=0,G=0){D=E,A=N,C=G;let W=!0,F=null,ee=!1,le=!1;if(E){const ue=ye.get(E);if(ue.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(ue.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(ue.__hasExternalTextures)Ge.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Te=E.depthTexture;if(ue.__boundDepthTexture!==Te){if(Te!==null&&ye.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}const Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(le=!0);const Ie=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ie[N])?F=Ie[N][G]:F=Ie[N],ee=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?F=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Ie)?F=Ie[G]:F=Ie,R.copy(E.viewport),U.copy(E.scissor),O=E.scissorTest}else R.copy(de).multiplyScalar(z).floor(),U.copy(me).multiplyScalar(z).floor(),O=Ae;if(G!==0&&(F=sh),xe.bindFramebuffer(P.FRAMEBUFFER,F)&&W&&xe.drawBuffers(E,F),xe.viewport(R),xe.scissor(U),xe.setScissorTest(O),ee){const ue=ye.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,ue.__webglTexture,G)}else if(le){const ue=N;for(let Ce=0;Ce<E.textures.length;Ce++){const Ie=ye.get(E.textures[Ce]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ce,Ie.__webglTexture,G,ue)}}else if(E!==null&&G!==0){const ue=ye.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ue.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(E,N,G,W,F,ee,le,pe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){xe.bindFramebuffer(P.FRAMEBUFFER,ue);try{const Ce=E.textures[pe],Ie=Ce.format,Te=Ce.type;if(!Le.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+pe),P.readPixels(N,G,W,F,Se.convert(Ie),Se.convert(Te),ee))}finally{const Ce=D!==null?ye.get(D).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,N,G,W,F,ee,le,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue)if(N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F){xe.bindFramebuffer(P.FRAMEBUFFER,ue);const Ce=E.textures[pe],Ie=Ce.format,Te=Ce.type;if(!Le.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.bufferData(P.PIXEL_PACK_BUFFER,ee.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+pe),P.readPixels(N,G,W,F,Se.convert(Ie),Se.convert(Te),0);const et=D!==null?ye.get(D).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,et);const ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hu(P,ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ee),P.deleteBuffer(Ye),P.deleteSync(ft),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,G=0){const W=Math.pow(2,-G),F=Math.floor(E.image.width*W),ee=Math.floor(E.image.height*W),le=N!==null?N.x:0,pe=N!==null?N.y:0;Ge.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,le,pe,F,ee),xe.unbindTexture()};const rh=P.createFramebuffer(),ah=P.createFramebuffer();this.copyTextureToTexture=function(E,N,G=null,W=null,F=0,ee=null){ee===null&&(F!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let le,pe,ue,Ce,Ie,Te,Ye,et,ft;const ot=E.isCompressedTexture?E.mipmaps[ee]:E.image;if(G!==null)le=G.max.x-G.min.x,pe=G.max.y-G.min.y,ue=G.isBox3?G.max.z-G.min.z:1,Ce=G.min.x,Ie=G.min.y,Te=G.isBox3?G.min.z:0;else{const en=Math.pow(2,-F);le=Math.floor(ot.width*en),pe=Math.floor(ot.height*en),E.isDataArrayTexture?ue=ot.depth:E.isData3DTexture?ue=Math.floor(ot.depth*en):ue=1,Ce=0,Ie=0,Te=0}W!==null?(Ye=W.x,et=W.y,ft=W.z):(Ye=0,et=0,ft=0);const st=Se.convert(N.format),we=Se.convert(N.type);let ut;N.isData3DTexture?(Ge.setTexture3D(N,0),ut=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),ut=P.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),ut=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const Ze=P.getParameter(P.UNPACK_ROW_LENGTH),Wt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yi=P.getParameter(P.UNPACK_SKIP_PIXELS),Xt=P.getParameter(P.UNPACK_SKIP_ROWS),rs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ce),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ie),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Te);const dt=E.isDataArrayTexture||E.isData3DTexture,Qt=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const en=ye.get(E),It=ye.get(N),Bt=ye.get(en.__renderTarget),Wr=ye.get(It.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,Bt.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let ni=0;ni<ue;ni++)dt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,F,Te+ni),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(N).__webglTexture,ee,ft+ni)),P.blitFramebuffer(Ce,Ie,le,pe,Ye,et,le,pe,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||ye.has(E)){const en=ye.get(E),It=ye.get(N);xe.bindFramebuffer(P.READ_FRAMEBUFFER,rh),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,ah);for(let Bt=0;Bt<ue;Bt++)dt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,en.__webglTexture,F,Te+Bt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,en.__webglTexture,F),Qt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,It.__webglTexture,ee,ft+Bt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,It.__webglTexture,ee),F!==0?P.blitFramebuffer(Ce,Ie,le,pe,Ye,et,le,pe,P.COLOR_BUFFER_BIT,P.NEAREST):Qt?P.copyTexSubImage3D(ut,ee,Ye,et,ft+Bt,Ce,Ie,le,pe):P.copyTexSubImage2D(ut,ee,Ye,et,Ce,Ie,le,pe);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qt?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(ut,ee,Ye,et,ft,le,pe,ue,st,we,ot.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(ut,ee,Ye,et,ft,le,pe,ue,st,ot.data):P.texSubImage3D(ut,ee,Ye,et,ft,le,pe,ue,st,we,ot):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ee,Ye,et,le,pe,st,we,ot.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ee,Ye,et,ot.width,ot.height,st,ot.data):P.texSubImage2D(P.TEXTURE_2D,ee,Ye,et,le,pe,st,we,ot);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ze),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Wt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rs),ee===0&&N.generateMipmaps&&P.generateMipmap(ut),xe.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,xe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}function fi(s){return"/demo/aurelle/"+s.replace(/^\//,"")}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var jt=Uint8Array,ki=Uint16Array,ug=Int32Array,D0=new jt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),L0=new jt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dg=new jt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),I0=function(s,e){for(var t=new ki(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new ug(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},U0=I0(D0,2),N0=U0.b,fg=U0.r;N0[28]=258,fg[258]=28;var pg=I0(L0,0),mg=pg.b,Po=new ki(32768);for(var lt=0;lt<32768;++lt){var jn=(lt&43690)>>1|(lt&21845)<<1;jn=(jn&52428)>>2|(jn&13107)<<2,jn=(jn&61680)>>4|(jn&3855)<<4,Po[lt]=((jn&65280)>>8|(jn&255)<<8)>>1}var Ss=(function(s,e,t){for(var n=s.length,i=0,r=new ki(e);i<n;++i)s[i]&&++r[s[i]-1];var a=new ki(e);for(i=1;i<e;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(t){o=new ki(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],u=e-s[i],h=a[s[i]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[Po[h]>>c]=l}else for(o=new ki(n),i=0;i<n;++i)s[i]&&(o[i]=Po[a[s[i]-1]++]>>15-s[i]);return o}),Os=new jt(288);for(var lt=0;lt<144;++lt)Os[lt]=8;for(var lt=144;lt<256;++lt)Os[lt]=9;for(var lt=256;lt<280;++lt)Os[lt]=7;for(var lt=280;lt<288;++lt)Os[lt]=8;var F0=new jt(32);for(var lt=0;lt<32;++lt)F0[lt]=5;var gg=Ss(Os,9,1),_g=Ss(F0,5,1),wa=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},on=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Aa=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},vg=function(s){return(s+7)/8|0},xg=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new jt(s.subarray(e,t))},yg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ln=function(s,e,t){var n=new Error(e||yg[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,ln),!t)throw n;return n},Mg=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new jt(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new jt(i*3));var l=function(We){var it=t.length;if(We>it){var P=new jt(Math.max(it*2,We));P.set(t),t=P}},u=e.f||0,h=e.p||0,d=e.b||0,f=e.l,g=e.d,_=e.m,m=e.n,p=i*8;do{if(!f){u=on(s,h,1);var x=on(s,h+1,3);if(h+=3,x)if(x==1)f=gg,g=_g,_=9,m=5;else if(x==2){var A=on(s,h,31)+257,C=on(s,h+10,15)+4,D=A+on(s,h+5,31)+1;h+=14;for(var S=new jt(D),b=new jt(19),R=0;R<C;++R)b[dg[R]]=on(s,h+R*3,7);h+=C*3;for(var U=wa(b),O=(1<<U)-1,V=Ss(b,U,1),R=0;R<D;){var H=V[on(s,h,O)];h+=H&15;var y=H>>4;if(y<16)S[R++]=y;else{var B=0,q=0;for(y==16?(q=3+on(s,h,3),h+=2,B=S[R-1]):y==17?(q=3+on(s,h,7),h+=3):y==18&&(q=11+on(s,h,127),h+=7);q--;)S[R++]=B}}var z=S.subarray(0,A),$=S.subarray(A);_=wa(z),m=wa($),f=Ss(z,_,1),g=Ss($,m,1)}else ln(1);else{var y=vg(h)+4,M=s[y-4]|s[y-3]<<8,w=y+M;if(w>i){c&&ln(0);break}o&&l(d+M),t.set(s.subarray(y,w),d),e.b=d+=M,e.p=h=w*8,e.f=u;continue}if(h>p){c&&ln(0);break}}o&&l(d+131072);for(var te=(1<<_)-1,de=(1<<m)-1,me=h;;me=h){var B=f[Aa(s,h)&te],Ae=B>>4;if(h+=B&15,h>p){c&&ln(0);break}if(B||ln(2),Ae<256)t[d++]=Ae;else if(Ae==256){me=h,f=null;break}else{var Xe=Ae-254;if(Ae>264){var R=Ae-257,Ve=D0[R];Xe=on(s,h,(1<<Ve)-1)+N0[R],h+=Ve}var j=g[Aa(s,h)&de],Z=j>>4;j||ln(3),h+=j&15;var $=mg[Z];if(Z>3){var Ve=L0[Z];$+=Aa(s,h)&(1<<Ve)-1,h+=Ve}if(h>p){c&&ln(0);break}o&&l(d+131072);var he=d+Xe;if(d<$){var Re=r-$,ve=Math.min($,he);for(Re+d<0&&ln(3);d<ve;++d)t[d]=n[Re+d]}for(;d<he;++d)t[d]=t[d-$]}}e.l=f,e.p=me,e.b=d,e.f=u,f&&(u=1,e.m=_,e.d=g,e.n=m)}while(!u);return d!=t.length&&a?xg(t,0,d):t.subarray(0,d)},bg=new jt(0),Sg=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&ln(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},Eg=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function O0(s,e){var t=Sg(s);return t+8>s.length&&ln(6,"invalid gzip data"),Mg(s.subarray(t,-8),{i:2},new jt(Eg(s)),e)}var Tg=typeof TextDecoder<"u"&&new TextDecoder,wg=0;try{Tg.decode(bg,{stream:!0}),wg=1}catch{}class Ag{constructor(e,t,n){this.model=e,this.stones=t,this.center=t.find(l=>l.userData.role==="center"),this.centerScale=this.center.scale.x,this.origins=t.map(l=>l.position.clone()),this.mesh=e.getObjectByName("band");const i=this.mesh.geometry;this.rest=i.attributes.position.array.slice(),this.normals=i.attributes.normal.array.slice(),this.nativePose={position:e.position.clone(),rotation:e.quaternion.clone()};const r=new DataView(n),a=i.attributes.position.count;if(r.getUint32(0)!==1179210801||r.getUint32(4,!0)!==a||r.getUint32(8,!0)!==t.length||n.byteLength!==12+t.length*12+a*24)throw Error("Setting dimensions do not match the casting");const o=new Float32Array(n,12,t.length*3);this.shifts=t.map((l,u)=>new L().fromArray(o,u*3)),this.fields=new Int16Array(n,12+o.byteLength),i.computeVertexNormals();const c=i.attributes.normal.array;for(let l=0;l<c.length;l++)this.normals[l]-=c[l];this.stonePoints=new Float32Array(t.reduce((l,u)=>l+u.geometry.attributes.position.count*3,0))}apply(e,t){if(this.scale===e&&this.profile===t)return;this.scale=e,this.profile=t;const n=e-1,i=this.mesh.geometry,r=i.attributes.position,a=r.count,c={fine:1,classic:2,bold:3}[t]*a*3;for(let d=0;d<3;d++){const f=d*a;for(let g=0;g<a;g++){const _=g*3+d;r.array[_]=this.rest[_]+.001*(this.fields[f+g]*n+this.fields[c+f+g])}}r.needsUpdate=!0,i.computeVertexNormals();const l=i.attributes.normal;for(let d=0;d<l.array.length;d++)l.array[d]+=this.normals[d];i.normalizeNormals(),i.computeBoundingSphere(),this.volume=rl(i),this.center.scale.setScalar(this.centerScale*e),this.center.userData.mmPerUnit=this.center.scale.x;const u=new L;let h=0;this.stones.forEach((d,f)=>{d.position.copy(this.origins[f]).addScaledVector(this.shifts[f],n),d.updateMatrix();const g=d.geometry.attributes.position;for(let _=0;_<g.count;_++,h+=3)u.fromBufferAttribute(g,_).applyMatrix4(d.matrix).toArray(this.stonePoints,h)}),this.model.position.copy(this.nativePose.position),this.model.quaternion.copy(this.nativePose.rotation),this.restOnFloor(r.array),this.model.updateMatrixWorld(!0)}restOnFloor(e,t=[this.stonePoints]){let n=-.45,i=.85,r,a;for(let c=0;c<14;c++){r=(n+i)/2;const l=Math.sin(r),u=Math.cos(r);let h=1/0,d=1/0;for(const f of[e,...t])for(let g=1;g<f.length;g+=3){const _=f[g],m=l*_+u*f[g+1];_>0?h=Math.min(h,m):d=Math.min(d,m)}a=Math.min(h,d),h>d?i=r:n=r}const o=(r-Math.PI/2)/2;this.model.quaternion.set(0,Math.cos(o),-Math.sin(o),0),this.model.position.y=-a}}function rl(s){const e=s.attributes.position.array,t=s.index.array;let n=0;for(let i=0;i<t.length;i+=3){const r=3*t[i],a=3*t[i+1],o=3*t[i+2];n+=e[r]*(e[a+1]*e[o+2]-e[a+2]*e[o+1])+e[r+1]*(e[a+2]*e[o]-e[a]*e[o+2])+e[r+2]*(e[a]*e[o+1]-e[a+1]*e[o])}return Math.abs(n)/6}const B0=`
vec4 pathWeights(float mm){
  if(mm<1.)return vec4(mm,0.,0.,0.);
  if(mm<4.){float t=(mm-1.)/3.;return vec4(1.-t,t,0.,0.);}
  if(mm<12.){float t=(mm-4.)/8.;return vec4(0.,1.-t,t,0.);}
  float t=(mm-12.)/18.;return vec4(0.,0.,1.-t,t);
}`;function k0(s){const e=[];for(const t of s.opticalDensity){const n=new L().fromArray(t);e.length&&n.max(e[e.length-1]),e.push(n)}return e}class Rg{constructor(e){this.renderer=e,this.target=new zt(512,512,{depthBuffer:!1,type:e.extensions.has("EXT_color_buffer_float")?Kt:Jt}),this.uniforms={atlas:{value:null},roles:{value:1},sector:{value:0},centerScale:{value:1},nativeAnchor:{value:new _e(.5,.5)},centerAnchor:{value:new _e(.5,.5)},gain:{value:7},family:{value:new _e},sourceTint:{value:new De(1,1,1)},density:{value:Array.from({length:8},()=>new L)}};const t=new Ot({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 uv0;uniform sampler2D atlas;uniform float roles,sector,gain;uniform vec2 family,nativeAnchor,centerAnchor;uniform float centerScale;uniform vec3 sourceTint,density[8];
      ${B0}
      vec3 sampleLight(float angle,float ior,int role){
        vec2 tile=vec2(3.*ior+mod(angle,3.),3.*float(role)+floor(angle/3.));
        vec2 uv=role==0?nativeAnchor+(uv0-centerAnchor)/centerScale:uv0;
        vec3 moments=texture2D(atlas,(tile+clamp(uv,.001,.999))/vec2(6.,3.*roles)).rgb;
        vec2 energy=(exp(moments.rg*6.240276)-1.)/32.;
        vec4 w=pathWeights(-5.*log(max(1.-moments.b,.001))*(role==0?centerScale:1.));
        int first=role*4;
        vec3 opticalDepth=density[first]*w.x+density[first+1]*w.y+density[first+2]*w.z+density[first+3]*w.w;
        return energy.x+energy.y*exp(-max(opticalDepth,vec3(0.)));
      }
      vec3 illuminate(float ior,int role){
        vec3 key=mix(sampleLight(floor(sector),ior,role),sampleLight(mod(floor(sector)+1.,8.),ior,role),fract(sector));
        return 1.2*sampleLight(8.,ior,role)+gain*sourceTint*key;
      }
      void main(){
        vec3 light=mix(illuminate(0.,0),illuminate(1.,0),family.x);
        if(roles>1.5) light+=mix(illuminate(0.,1),illuminate(1.,1),family.y);
        // Log packing also preserves caustic peaks on normalized render targets.
        gl_FragColor=vec4(log2(1.+light)/8.,1.);
      }`});this.scene=new kr,this.scene.add(new yt(new vi(2,2),t)),this.camera=new Br}setGems(e,t=[]){if(t.length){const n=t.reduce((a,o)=>a+o.area,0),i=a=>t.reduce((o,c)=>o+c.area*a(c.gem),0)/n,r={ior:i(a=>a.ior),opticalDensity:e[1].opticalDensity.map((a,o)=>a.map((c,l)=>-Math.log(Math.max(1e-9,i(u=>Math.exp(-u.opticalDensity[o][l]))))))};e=[e[0],r]}this.uniforms.density.value=e.flatMap(k0),this.uniforms.family.value.fromArray(e.map(n=>xt.clamp((n.ior-1.59)/.827,0,1))),this.dirty=!0}update(){!this.dirty||!this.uniforms.atlas.value||(this.renderer.setRenderTarget(this.target),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.dirty=!1)}}const Bc={type:"change"},al={type:"start"},z0={type:"end"},pr=new ts,kc=new Un,Cg=Math.cos(70*xt.DEG2RAD),vt=new L,kt=2*Math.PI,nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ra=1e-6;class Pg extends wd{constructor(e,t=null){super(e,t),this.state=nt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Sn,this._lastTargetPosition=new L,this._quat=new Sn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fc,this._sphericalDelta=new fc,this._scale=1,this._panOffset=new L,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new L,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lg.bind(this),this._onPointerDown=Dg.bind(this),this._onPointerUp=Ig.bind(this),this._onContextMenu=zg.bind(this),this._onMouseWheel=Fg.bind(this),this._onKeyDown=Og.bind(this),this._onTouchStart=Bg.bind(this),this._onTouchMove=kg.bind(this),this._onMouseDown=Ug.bind(this),this._onMouseMove=Ng.bind(this),this._interceptControlDown=Hg.bind(this),this._interceptControlUp=Vg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bc),this.update(),this.state=nt.NONE}update(e=null){const t=this.object.position;vt.copy(t).sub(this.target),vt.applyQuaternion(this._quat),this._spherical.setFromVector3(vt),this.autoRotate&&this.state===nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=kt:n>Math.PI&&(n-=kt),i<-Math.PI?i+=kt:i>Math.PI&&(i-=kt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(vt.setFromSpherical(this._spherical),vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=vt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(pr.origin.copy(this.object.position),pr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pr.direction))<Cg?this.object.lookAt(this.target):(kc.setFromNormalAndCoplanarPoint(this.object.up,this.target),pr.intersectPlane(kc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ra||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ra||this._lastTargetPosition.distanceToSquared(this.target)>Ra?(this.dispatchEvent(Bc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kt/60*this.autoRotateSpeed*e:kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){vt.setFromMatrixColumn(t,0),vt.multiplyScalar(-e),this._panOffset.add(vt)}_panUp(e,t){this.screenSpacePanning===!0?vt.setFromMatrixColumn(t,1):(vt.setFromMatrixColumn(t,0),vt.crossVectors(this.object.up,vt)),vt.multiplyScalar(e),this._panOffset.add(vt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;vt.copy(i).sub(this.target);let r=vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new _e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Dg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Lg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Ig(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(z0),this.state=nt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ug(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=nt.DOLLY;break;case Hi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=nt.ROTATE}break;case Hi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=nt.PAN}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(al)}function Ng(s){switch(this.state){case nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Fg(s){this.enabled===!1||this.enableZoom===!1||this.state!==nt.NONE||(s.preventDefault(),this.dispatchEvent(al),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(z0))}function Og(s){this.enabled!==!1&&this._handleKeyDown(s)}function Bg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=nt.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=nt.TOUCH_PAN;break;default:this.state=nt.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=nt.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=nt.TOUCH_DOLLY_ROTATE;break;default:this.state=nt.NONE}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(al)}function kg(s){switch(this._trackPointer(s),this.state){case nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=nt.NONE}}function zg(s){this.enabled!==!1&&s.preventDefault()}function Hg(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vg(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zc(s,e){if(e===Fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===So||e===o0){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===So)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Gg extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jg(t)}),this.register(function(t){return new Kg(t)}),this.register(function(t){return new s2(t)}),this.register(function(t){return new r2(t)}),this.register(function(t){return new a2(t)}),this.register(function(t){return new $g(t)}),this.register(function(t){return new Jg(t)}),this.register(function(t){return new Qg(t)}),this.register(function(t){return new e2(t)}),this.register(function(t){return new Yg(t)}),this.register(function(t){return new t2(t)}),this.register(function(t){return new Zg(t)}),this.register(function(t){return new i2(t)}),this.register(function(t){return new n2(t)}),this.register(function(t){return new Xg(t)}),this.register(function(t){return new o2(t)}),this.register(function(t){return new l2(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=bs.extractUrlBase(e);a=bs.resolveURL(l,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Qo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===H0){try{a[qe.KHR_BINARY_GLTF]=new c2(e)}catch(h){i&&i(h);return}r=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new b2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:a[h]=new qg;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new h2(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[h]=new u2;break;case qe.KHR_MESH_QUANTIZATION:a[h]=new d2;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Wg(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xg{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new De(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Dt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new T0(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new dd(u),l.distance=h;break;case"spot":l=new hd(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),gn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class qg{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return mi}extendParams(e,t,n){const i=[];e.color=new De(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(i)}}class Yg{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class jg{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(o,o)}return Promise.all(r)}}class Kg{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Zg{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class $g{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Dt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Tt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Jg{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Qg{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(o[0],o[1],o[2],Dt),Promise.all(r)}}class e2{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class t2{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(o[0],o[1],o[2],Dt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Tt)),Promise.all(r)}}class n2{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class i2{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class s2{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class r2{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class a2{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class o2{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class l2{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==nn.TRIANGLES&&l.mode!==nn.TRIANGLE_STRIP&&l.mode!==nn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const g of h){const _=new Ue,m=new L,p=new Sn,x=new L(1,1,1),y=new Sr(g.geometry,g.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&x.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,_.compose(m,p,x));for(const M in c)if(M==="_COLOR_0"){const w=c[M];y.instanceColor=new To(w.array,w.itemSize,w.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);ht.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const H0="glTF",ps=12,Hc={JSON:1313821514,BIN:5130562};class c2{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ps),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==H0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ps,r=new DataView(e,ps);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Hc.JSON){const l=new Uint8Array(e,ps+a,o);this.content=n.decode(l)}else if(c===Hc.BIN){const l=ps+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class h2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=Do[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Do[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Xi[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}h(f)},o,l,Dt,d)})})}}class u2{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class d2{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}}class V0 extends Fs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,x=1-m,y=p-d+h;for(let M=0;M!==o;M++){const w=a[_+M+o],A=a[_+M+c]*u,C=a[g+M+o],D=a[g+M]*u;r[M]=x*w+y*A+m*C+p*D}return r}}const f2=new Sn;class p2 extends V0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return f2.fromArray(r).normalize().toArray(r),r}}const nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vc={9728:Pt,9729:_t,9984:t0,9985:vr,9986:gs,9987:Ht},Gc={33071:xn,33648:Rr,10497:ei},Ca={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Do={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Kn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m2={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},Pa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g2(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $i({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),s.DefaultMaterial}function ci(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _2(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function v2(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function x2(s){let e;const t=s.extensions&&s.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Da(t.attributes):e=s.indices+":"+Da(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Da(s.targets[n]);return e}function Da(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Lo(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function y2(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const M2=new Ue;class b2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new E0(this.options.manager):this.textureLoader=new pd(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ci(r,o,i),gn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(bs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ca[i.type],o=Xi[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new At(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Ca[i.type],l=Xi[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==h){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(x);y||(_=new l(o,p*f,i.count*f/u),y=new Nu(_,f/u),t.cache.add(x,y)),m=new qo(y,c,d%f/u,g)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),m=new At(_,c,g);if(i.sparse!==void 0){const p=Ca.SCALAR,x=Xi[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new x(a[1],y,i.sparse.count*p),A=new l(a[2],M,i.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,D=w.length;C<D;C++){const S=w[C];if(m.setX(S,A[C*c]),c>=2&&m.setY(S,A[C*c+1]),c>=3&&m.setZ(S,A[C*c+2]),c>=4&&m.setW(S,A[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Vc[d.magFilter]||_t,u.minFilter=Vc[d.minFilter]||Ht,u.wrapS=Gc[d.wrapS]||ei,u.wrapT=Gc[d.wrapT]||ei,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Pt&&u.minFilter!==_t,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new wt(_);m.needsUpdate=!0,d(m)}),t.load(bs.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),gn(h,a),h.userData.mimeType=a.mimeType||y2(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new y0,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new x0,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $i}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){const h=i[qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Dt),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Tt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=vn);const u=r.alphaMode||Pa.OPAQUE;if(u===Pa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Pa.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==mi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==mi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==mi){const h=r.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],Dt)}return r.emissiveTexture!==void 0&&a!==mi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),gn(h,r),t.associations.set(h,{materials:e}),r.extensions&&ci(i,h,r),h})}createUniqueName(e){const t=Qe.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Wc(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=x2(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Wc(new Lt,l,t),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?g2(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const _=u[f],m=a[f];let p;const x=l[f];if(m.mode===nn.TRIANGLES||m.mode===nn.TRIANGLE_STRIP||m.mode===nn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ou(_,x):new yt(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===nn.TRIANGLE_STRIP?p.geometry=zc(p.geometry,o0):m.mode===nn.TRIANGLE_FAN&&(p.geometry=zc(p.geometry,So));else if(m.mode===nn.LINES)p=new Gu(_,x);else if(m.mode===nn.LINE_STRIP)p=new Ko(_,x);else if(m.mode===nn.LINE_LOOP)p=new Wu(_,x);else if(m.mode===nn.POINTS)p=new Xu(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&v2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gn(p,r),m.extensions&&ci(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ci(i,h[0],r),h[0];const d=new Mn;r.extensions&&ci(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(xt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new tl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const d=new Ue;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yo(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let y=0,M=d.length;y<M;y++){const w=d[y],A=f[y],C=g[y],D=_[y],S=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const b=n._createAnimationTracks(w,A,C,D,S);if(b)for(let R=0;R<b.length;R++)p.push(b[R])}const x=new ed(r,void 0,p);return gn(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,M2)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new v0:l.length>1?u=new Mn:l.length===1?u=l[0]:u=new ht,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),gn(u,r),r.extensions&&ci(n,u,r),r.matrix!==void 0){const h=new Ue;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Mn;n.name&&(r.name=i.createUniqueName(n.name)),gn(r,n),n.extensions&&ci(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof bn||d instanceof wt)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];Kn[r.path]===Kn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Kn[r.path]){case Kn.weights:l=Ji;break;case Kn.rotation:l=Qi;break;case Kn.translation:case Kn.scale:l=es;break;default:switch(n.itemSize){case 1:l=Ji;break;case 2:case 3:default:l=es;break}break}const u=i.interpolation!==void 0?m2[i.interpolation]:Cs,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Kn[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Lo(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Qi?p2:V0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function S2(s,e,t){const n=e.attributes,i=new Hn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){const u=Lo(Xi[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=Lo(Xi[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Tn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Wc(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=Do[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return je.workingColorSpace!==Dt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),gn(s,e),S2(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_2(s,e.targets,t):s})}class E2 extends od{constructor(e){super(e),this.type=Kt}parse(e){const a=function(D,S){switch(D){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},h=function(D,S,b){S=S||1024;let U=D.pos,O=-1,V=0,H="",B=String.fromCharCode.apply(null,new Uint16Array(D.subarray(U,U+128)));for(;0>(O=B.indexOf(`
`))&&V<S&&U<D.byteLength;)H+=B,V+=B.length,U+=128,B+=String.fromCharCode.apply(null,new Uint16Array(D.subarray(U,U+128)));return-1<O?(D.pos+=V+O+1,H+B.slice(0,O)):!1},d=function(D){const S=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,V={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let H,B;for((D.pos>=D.byteLength||!(H=h(D)))&&a(1,"no header found"),(B=H.match(S))||a(3,"bad initial token"),V.valid|=1,V.programtype=B[1],V.string+=H+`
`;H=h(D),H!==!1;){if(V.string+=H+`
`,H.charAt(0)==="#"){V.comments+=H+`
`;continue}if((B=H.match(b))&&(V.gamma=parseFloat(B[1])),(B=H.match(R))&&(V.exposure=parseFloat(B[1])),(B=H.match(U))&&(V.valid|=2,V.format=B[1]),(B=H.match(O))&&(V.valid|=4,V.height=parseInt(B[1],10),V.width=parseInt(B[2],10)),V.valid&2&&V.valid&4)break}return V.valid&2||a(3,"missing format specifier"),V.valid&4||a(3,"missing image size specifier"),V},f=function(D,S,b){const R=S;if(R<8||R>32767||D[0]!==2||D[1]!==2||D[2]&128)return new Uint8Array(D);R!==(D[2]<<8|D[3])&&a(3,"wrong scanline width");const U=new Uint8Array(4*S*b);U.length||a(4,"unable to allocate buffer space");let O=0,V=0;const H=4*R,B=new Uint8Array(4),q=new Uint8Array(H);let z=b;for(;z>0&&V<D.byteLength;){V+4>D.byteLength&&a(1),B[0]=D[V++],B[1]=D[V++],B[2]=D[V++],B[3]=D[V++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=R)&&a(3,"bad rgbe scanline format");let $=0,te;for(;$<H&&V<D.byteLength;){te=D[V++];const me=te>128;if(me&&(te-=128),(te===0||$+te>H)&&a(3,"bad scanline data"),me){const Ae=D[V++];for(let Xe=0;Xe<te;Xe++)q[$++]=Ae}else q.set(D.subarray(V,V+te),$),$+=te,V+=te}const de=R;for(let me=0;me<de;me++){let Ae=0;U[O]=q[me+Ae],Ae+=R,U[O+1]=q[me+Ae],Ae+=R,U[O+2]=q[me+Ae],Ae+=R,U[O+3]=q[me+Ae],O+=4}z--}return U},g=function(D,S,b,R){const U=D[S+3],O=Math.pow(2,U-128)/255;b[R+0]=D[S+0]*O,b[R+1]=D[S+1]*O,b[R+2]=D[S+2]*O,b[R+3]=1},_=function(D,S,b,R){const U=D[S+3],O=Math.pow(2,U-128)/255;b[R+0]=js.toHalfFloat(Math.min(D[S+0]*O,65504)),b[R+1]=js.toHalfFloat(Math.min(D[S+1]*O,65504)),b[R+2]=js.toHalfFloat(Math.min(D[S+2]*O,65504)),b[R+3]=js.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=d(m),x=p.width,y=p.height,M=f(m.subarray(m.pos),x,y);let w,A,C;switch(this.type){case Vt:C=M.length/4;const D=new Float32Array(C*4);for(let b=0;b<C;b++)g(M,b*4,D,b*4);w=D,A=Vt;break;case Kt:C=M.length/4;const S=new Uint16Array(C*4);for(let b=0;b<C;b++)_(M,b*4,S,b*4);w=S,A=Kt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:y,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(a,o){switch(a.type){case Vt:case Kt:a.colorSpace=Dt,a.minFilter=_t,a.magFilter=_t,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,i)}}const In=24,mr=new WeakMap;function T2(s,e){const t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],i=Array(4).fill(1/0),r=Array(4).fill(-1/0);for(let l=0;l<s.length;l+=3){const u=s[l],h=s[l+1],d=s[l+2];for(let g=0;g<3;g++)t[g]=Math.min(t[g],s[l+g]),n[g]=Math.max(n[g],s[l+g]);const f=[u+h,u-h,d+h,d-h];for(let g=0;g<4;g++)i[g]=Math.min(i[g],f[g]),r[g]=Math.max(r[g],f[g])}const a=.001*Math.max(...n.map((l,u)=>l-t[u]));for(let l=0;l<3;l++)n[l]+=a,t[l]-=a;for(let l=0;l<4;l++)r[l]+=2*a,i[l]-=2*a;const o=n.map((l,u)=>(l-t[u])/In),c=new Uint32Array(4*In**3);for(let l=0;l<e.length;l++){const[u,h,d,f]=e[l],g=u*t[0]+h*t[1]+d*t[2]-f+a+Math.max(0,u*o[0])+Math.max(0,h*o[1])+Math.max(0,d*o[2]),_=1<<l%32,m=l>>5;for(let p=0;p<In;p++)for(let x=0;x<In;x++){const y=g+p*d*o[2]+x*h*o[1],M=u*o[0],w=(p*In+x)*In,A=M>0?Math.max(0,Math.ceil(-y/M)):0,C=M<0?Math.min(In-1,Math.floor(-y/M)):In-1;if(!(M===0&&y<0))for(let D=A;D<=C;D++)c[4*(w+D)+m]|=_}}return{masks:c,lo:t,hi:n,diagonalLo:i,diagonalHi:r,resolution:In}}function w2(s){const e=s.userData.planes,t=s.geometry;if(e.length<48||e.length>128)return null;if(mr.has(t))return mr.get(t);const n=t.getAttribute("position");if(n.isInterleavedBufferAttribute||n.normalized||n.itemSize!==3)return null;const i=T2(n.array,e),r=i.resolution,a=new d0(i.masks,r,r,r);a.format=Or,a.type=zn,a.internalFormat="RGBA32UI",a.minFilter=a.magFilter=Pt,a.needsUpdate=!0;const o={facetMasks:{value:a},boxLo:{value:new L(...i.lo)},boxHi:{value:new L(...i.hi)},diagLo:{value:new Ke(...i.diagonalLo)},diagHi:{value:new Ke(...i.diagonalHi)}};return mr.set(t,o),t.addEventListener("dispose",()=>{a.dispose(),mr.delete(t)}),o}const A2=`
#ifdef FACET_GRID
uniform highp usampler3D facetMasks;
uniform vec3 boxLo,boxHi;
uniform vec4 diagLo,diagHi;
uvec4 candidates(vec3 p,vec3 dir){
  vec3 positive=step(vec3(0.),dir);
  vec3 t=(mix(boxLo,boxHi,positive)-p)*mix(vec3(-1.),vec3(1.),positive)/max(abs(dir),vec3(1e-15));
  vec4 slant=vec4(1.,-1.,1.,-1.);
  vec4 d=dir.xxzz+slant*dir.y, origin=p.xxzz+slant*p.y;
  vec4 sign4=step(vec4(0.),d);
  vec4 td=(mix(diagLo,diagHi,sign4)-origin)*mix(vec4(-1.),vec4(1.),sign4)/max(abs(d),vec4(1e-15));
  float upper=min(min(t.x,min(t.y,t.z)),min(min(td.x,td.y),min(td.z,td.w)));
  vec3 uv=(p+max(upper,0.)*dir-boxLo)/(boxHi-boxLo);
  ivec3 size=textureSize(facetMasks,0);
  return texelFetch(facetMasks,clamp(ivec3(uv*vec3(size)),ivec3(0),size-1),0);
}
#endif

void testPlane(int i, vec3 p, vec3 dir, inout float numBest, inout float denBest, inout int face){
  vec4 plane=planes[i];
  float den=dot(plane.xyz,dir),num=plane.w-dot(plane.xyz,p);
  if(den>1e-6 && num>.000008*den && num*denBest<numBest*den){
    numBest=num; denBest=den; face=i;
  }
}
float nextFacet(vec3 p, vec3 dir, out int face){
  float numerator=1e7,denominator=1.;
  face=0;
  #ifdef FACET_GRID
    uvec4 bits=candidates(p,dir);
    for(int group=0;group<4;group++){
      uint word=bits[group];
      while(word!=0u){
        // An isolated bit is an exact power of two. Read its exponent in GLSL ES 3.0.
        uint low=word&(~word+1u);
        int i=group*32+int(floatBitsToUint(float(low))>>23u)-127;
        testPlane(i,p,dir,numerator,denominator,face);
        word&=word-1u;
      }
    }
    if(numerator<1e7)return numerator/denominator;
  #endif
  // Small cuts use the direct scan. Also handle a numerically outlying ray.
  for(int i=0;i<PLANE_COUNT;i++)testPlane(i,p,dir,numerator,denominator,face);
  return numerator/denominator;
}
`;function R2(s,e){const t=e.dispersion/3.267625929536328,n=[.61,.55,.46].map(i=>e.ior+t*(1/i**2-1/.5893**2));s.uniforms.indices.value.fromArray(n),s.uniforms.density.value=k0(e)}function C2(s,e,t){const n=s.userData.planes.map(a=>new Ke(...a)),i=w2(s),r={...i,planes:{value:n},indices:{value:new L},density:{value:Array.from({length:4},()=>new L)},mmPerUnit:{value:s.userData.mmPerUnit},localEye:{value:new L},probe:{value:t},worldAxes:{value:new Be}};return new Ot({uniforms:r,defines:{...i?{FACET_GRID:1}:{},...s.userData.seatId!==void 0?{BATCHED_MELEE:1}:{},PLANE_COUNT:n.length,PATH_LIMIT:e?18:7},vertexShader:`
      varying vec3 pObject; varying vec3 facet;
      #ifdef BATCHED_MELEE
        flat varying vec3 localEye;
        flat varying mat3 worldAxes;
        flat varying float mmPerUnit;
      #endif
      void main(){
        pObject=position; facet=normal;
        #ifdef BATCHED_MELEE
          mat4 world=modelMatrix*instanceMatrix;
          worldAxes=mat3(world);
          // Every melee instance and the try-on mount use uniform positive scale.
          localEye=transpose(worldAxes)*(cameraPosition-world[3].xyz)/dot(worldAxes[0],worldAxes[0]);
          mmPerUnit=length(instanceMatrix[0].xyz);
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        #else
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #endif
      }`,fragmentShader:`
      varying vec3 pObject; varying vec3 facet;
      uniform vec4 planes[PLANE_COUNT];
      uniform vec3 indices,density[4];
      ${A2}
      ${B0}
      #ifdef BATCHED_MELEE
        flat varying vec3 localEye;
        flat varying mat3 worldAxes;
        flat varying float mmPerUnit;
      #else
        uniform vec3 localEye;
        uniform float mmPerUnit;
        uniform mat3 worldAxes;
      #endif
      uniform samplerCube probe;
      float fresnel(float c,float a,float b){
        float s=(a*a)/(b*b)*max(0.,1.-c*c);
        if(s>=1.)return 1.;
        float t=sqrt(1.-s);
        vec2 k=vec2(a*c,b*c), m=vec2(b*t,a*t);
        vec2 r=(k-m)/max(k+m,vec2(.00001));return dot(r,r)*.5;
      }
      // Compute a fixed footprint per optical ray. Derivatives across a facet
      // discontinuity would average unrelated directions into a dark rim.
      vec3 lightAt(vec3 d){
        vec3 world=normalize(worldAxes*d);
        float cameraFlag=smoothstep(.86,.975,dot(world,normalize(worldAxes*(localEye-pObject))));
        return textureLod(probe,world,.35).rgb*(1.-.87*cameraFlag);
      }
      float transport(vec3 incident,vec3 entryNormal,float ior,vec4 depth,vec3 channel){
        float c=clamp(-dot(incident,entryNormal),0.,1.);
        float reflected=fresnel(c,1.,ior);
        float result=reflected*dot(lightAt(reflect(incident,entryNormal)),channel);
        float throughput=1.-reflected, pathMm=0.;
        vec3 dir=refract(incident,entryNormal,1./ior), p=pObject;
        for(int step=0;step<PATH_LIMIT;step++){
          int face;
          float length=nextFacet(p,dir,face);
          if(length>1e5)break;
          p+=dir*length;
          pathMm+=length*mmPerUnit;
          float surviving=throughput*exp(-dot(depth,pathWeights(pathMm)));
          vec3 n=planes[face].xyz;
          float cosine=clamp(dot(dir,n),0.,1.);
          reflected=fresnel(cosine,ior,1.);
          if(reflected<.99999){
            vec3 exitDir=refract(dir,-n,ior);
            result+=surviving*(1.-reflected)*dot(lightAt(exitDir),channel);
          }
          throughput*=reflected;
          if(surviving*reflected<.002)return result;
          dir=reflect(dir,n);
        }
        return result+throughput*.32*exp(-dot(depth,pathWeights(pathMm+mmPerUnit*2.5)))*dot(lightAt(dir),channel);
      }
      void main(){
        vec3 n=normalize(facet),incident=normalize(pObject-localEye);
        vec3 result=vec3(
          transport(incident,n,indices.r,vec4(density[0].r,density[1].r,density[2].r,density[3].r),vec3(1,0,0)),
          transport(incident,n,indices.g,vec4(density[0].g,density[1].g,density[2].g,density[3].g),vec3(0,1,0)),
          transport(incident,n,indices.b,vec4(density[0].b,density[1].b,density[2].b,density[3].b),vec3(0,0,1)));
        gl_FragColor=vec4(result,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}class P2{constructor(e,t){this.renderer=e,this.camera=t,this.eye=t.clone(),this.float=e.extensions.has("EXT_color_buffer_float");const n=this.float?Kt:Jt;this.view=new zt(1,1,{type:n,depthBuffer:!0,samples:Math.min(2,e.capabilities.maxSamples)}),this.sum=new zt(1,1,{type:n,depthBuffer:!1}),this.size=new _e,this.minimumSize=new _e(1,1),this.axisX=new L,this.axisY=new L,this.scene=new kr,this.ortho=new Br;const i="varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}";this.previewView=new zt(1,1,{type:n,depthTexture:new Zo(1,1,zn)}),this.preview=new zt(1,1,{type:n,depthBuffer:!1}),this.bokeh=new Ot({vertexShader:i,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{frame:{value:this.previewView.texture},depth:{value:this.previewView.depthTexture},coc:{value:new _e}},fragmentShader:`varying vec2 uv0;
        uniform sampler2D frame,depth;
        uniform vec2 coc;
        float radius(vec2 uv){return dot(vec2(texture2D(depth,uv).r,1.),coc);}
        void main(){
          vec2 px=1./vec2(textureSize(frame,0));
          float center=radius(uv0);
          vec3 sharp=texture2D(frame,uv0).rgb;
          float reach=min(abs(center),22.);
          if(reach<.55){gl_FragColor=vec4(sharp,1.);return;}
          vec3 sum=sharp;float weights=1.;
          vec2 axis=vec2(1.,0.);
          for(int i=0;i<24;i++){
            float distance=reach*sqrt((float(i)+.5)/24.);
            vec2 uv=uv0+px*axis*distance;
            float r=radius(uv);
            float w=smoothstep(distance-.8,distance+.8,abs(r));
            // Positive radii are in front of the focus plane.
            w*=1.-smoothstep(1.,3.,center-r);
            sum+=texture2D(frame,uv).rgb*w;weights+=w;
            axis=mat2(-.737369,.675490,-.675490,-.737369)*axis;
          }
          gl_FragColor=vec4(mix(sharp,sum/weights,smoothstep(.55,1.4,reach)),1.);
        }`}),this.add=new Ot({vertexShader:i,uniforms:{frame:{value:this.view.texture},weight:{value:1}},fragmentShader:"varying vec2 uv0;uniform sampler2D frame;uniform float weight;void main(){gl_FragColor=vec4(texture2D(frame,uv0).rgb*weight,1.);}",depthTest:!1,depthWrite:!1,transparent:!0,blending:$c,blendSrc:Oa,blendDst:Oa,blendEquation:Zn,toneMapped:!1}),this.sparkle=.65,this.peaks=new zt(1,1,{type:n,depthBuffer:!1}),this.rays=new zt(1,1,{type:n,depthBuffer:!1}),this.extract=new Ot({vertexShader:i,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{frame:{value:null},weight:{value:1},threshold:{value:2.25}},fragmentShader:`varying vec2 uv0;
      uniform sampler2D frame;
      uniform float weight,threshold;
      void main(){
        ivec2 size=textureSize(frame,0);
        vec2 center=uv0*vec2(size)-.5;
        ivec2 start=ivec2(floor(center))-2;
        vec3 energy=vec3(0.);
        float knee=threshold*.4;
        // Overlapping tents share each source pixel between neighboring glints.
        // Extract its HDR energy before downsampling so a small facet survives.
        for(int y=0;y<6;y++){
          for(int x=0;x<6;x++){
            ivec2 pixel=start+ivec2(x,y);
            vec2 tent=max(vec2(0.),1.-abs(vec2(pixel)-center)/3.);
            vec3 color=texelFetch(frame,clamp(pixel,ivec2(0),size-1),0).rgb*weight;
            float luminance=dot(color,vec3(.24,.61,.15));
            float shoulder=clamp(luminance-threshold+knee,0.,2.*knee);
            float excess=max(luminance-threshold,shoulder*shoulder/(4.*knee));
            energy+=tent.x*tent.y*color*(min(excess,22.)/max(luminance,.0001));
          }
        }
        gl_FragColor=vec4(energy/9.,1.);
      }`}),this.diffraction=new Ot({vertexShader:i,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{peaks:{value:this.peaks.texture},stepUV:{value:new _e}},fragmentShader:`varying vec2 uv0;uniform sampler2D peaks;uniform vec2 stepUV;
      void main(){
        vec3 rays=vec3(0.);
        for(int axis=0;axis<3;axis++){
          float ang=.20+float(axis)*1.04719755;
          vec2 stepDir=vec2(cos(ang),sin(ang))*stepUV;
          for(int j=1;j<=8;j++){
            float n=float(j);vec2 v=stepDir*n;
            rays+=(texture2D(peaks,uv0+v).rgb+texture2D(peaks,uv0-v).rgb)*exp(-n*.38);
          }
        }
        gl_FragColor=vec4(rays*.128,1.);
      }`}),this.resolve=new Ot({vertexShader:i,uniforms:{frame:{value:this.sum.texture},weight:{value:1},rays:{value:this.rays.texture},sparkle:{value:0},edgeAA:{value:!1}},fragmentShader:`varying vec2 uv0;uniform sampler2D frame,rays;uniform float weight,sparkle;
      uniform bool edgeAA;
      float perceived(vec3 c) {
        float light=dot(c,vec3(.2126,.7152,.0722));
        return sqrt(light/(1.+light));
      }
      vec3 resolveEdge(vec3 center){
        vec2 px=1./vec2(textureSize(frame,0));
        float nw=perceived(texture2D(frame,uv0+px*vec2(-1.,1.)).rgb);
        float ne=perceived(texture2D(frame,uv0+px).rgb);
        float sw=perceived(texture2D(frame,uv0-px).rgb);
        float se=perceived(texture2D(frame,uv0+px*vec2(1.,-1.)).rgb);
        float mid=perceived(center), lo=min(mid,min(min(nw,ne),min(sw,se)));
        float hi=max(mid,max(max(nw,ne),max(sw,se)));
        if(hi-lo < max(.025,hi*.075))return center;
        vec2 edge=vec2(-(nw+ne-sw-se),nw+sw-ne-se);
        float scale=min(abs(edge.x),abs(edge.y)) + max(.025,(nw+ne+sw+se)*.025);
        vec2 along=clamp(edge/scale,vec2(-4.),vec2(4.))*px;
        vec3 inner=.5*(texture2D(frame,uv0-along/6.).rgb+texture2D(frame,uv0+along/6.).rgb);
        vec3 wider=.5*inner+.25*(texture2D(frame,uv0-along*.5).rgb+texture2D(frame,uv0+along*.5).rgb);
        float l=perceived(wider);
        return mix(center,l<lo || l>hi?inner:wider,.8);
      }
      void main(){
        vec3 color=texture2D(frame,uv0).rgb;
        if(edgeAA)color=resolveEdge(color);
        gl_FragColor=vec4(color*weight+sparkle*texture2D(rays,uv0).rgb,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}),this.quad=new yt(new vi(2,2),this.add),this.scene.add(this.quad),this.resetHistory()}resetHistory(){this.samples=0,this.previewReady=!1}present(e,t,n=!1){const i=this.renderer;if(this.sparkle>0){const r=Math.max(1,Math.round(this.size.x/3)),a=Math.max(1,Math.round(this.size.y/3));(r!==this.peaks.width||a!==this.peaks.height)&&(this.peaks.setSize(r,a),this.rays.setSize(r,a));const o=this.extract.uniforms;o.frame.value=e,o.weight.value=t,o.threshold.value=(this.float?2.25:.78)/Math.max(.3,i.toneMappingExposure),this.quad.material=this.extract,i.setRenderTarget(this.peaks),i.render(this.scene,this.ortho),this.diffraction.uniforms.stepUV.value.set(3/i.domElement.width,3/i.domElement.height),this.quad.material=this.diffraction,i.setRenderTarget(this.rays),i.render(this.scene,this.ortho)}this.quad.material=this.resolve,this.resolve.uniforms.edgeAA.value=n,this.resolve.uniforms.frame.value=e,this.resolve.uniforms.weight.value=t,this.resolve.uniforms.sparkle.value=this.sparkle,i.setRenderTarget(null),i.render(this.scene,this.ortho)}drawPreview(e,t,n){const i=this.renderer,r=this.camera;this.size.multiplyScalar(.85).floor(),this.size.set(Math.max(1,this.size.x),Math.max(1,this.size.y)),this.previewView.setSize(this.size.x,this.size.y),this.preview.setSize(this.size.x,this.size.y);const a=n*.72*r.projectionMatrix.elements[5]*this.size.y*.5;this.bokeh.uniforms.coc.value.set(a*(1/r.far-1/r.near),a*(1/r.near-1/Math.max(r.near,t))),i.setRenderTarget(this.previewView),i.render(e,r),this.quad.material=this.bokeh,i.setRenderTarget(this.preview),i.render(this.scene,this.ortho),this.present(this.preview.texture,1,!0)}draw(e,t,n,i){const r=this.renderer,a=this.camera,o=!i&&this.float;i&&this.resetHistory(),r.getDrawingBufferSize(this.size);const c=i&&this.compactGPU;if(c){const f=Math.min(1,1.65/r.getPixelRatio(),Math.sqrt(1e6/(this.size.x*this.size.y)));this.size.multiplyScalar(f).floor().max(this.minimumSize)}if(n&&(i||!this.float||!this.previewReady))return this.drawPreview(e,t,n),this.previewReady=!i,!i&&this.float;if(!n&&!o){const f=c?this.previewView:this.view;return f.setSize(this.size.x,this.size.y),r.setRenderTarget(f),r.render(e,a),this.present(f.texture,1,!0),!1}(this.sum.width!==this.size.x||this.sum.height!==this.size.y||this.view.width!==this.size.x||this.view.height!==this.size.y)&&(this.view.setSize(this.size.x,this.size.y),this.sum.setSize(this.size.x,this.size.y),this.samples=0);const l=n?2:1,u=n?24:8,h=r.autoClear;this.samples||(r.setRenderTarget(this.sum),r.setClearColor(0,0),r.clear(!0,!1,!1),n&&(this.quad.material=this.add,this.add.uniforms.frame.value=this.preview.texture,this.add.uniforms.weight.value=2,r.render(this.scene,this.ortho),this.add.uniforms.frame.value=this.view.texture)),this.eye.copy(a,!1),this.axisX.setFromMatrixColumn(a.matrixWorld,0),this.axisY.setFromMatrixColumn(a.matrixWorld,1),this.quad.material=this.add,this.add.uniforms.weight.value=1;const d=n*.72;for(let f=0;f<l&&this.samples<u;f++,this.samples++){const g=d*Math.sqrt((this.samples*7%u+.5)/u),_=this.samples*2.399963229728653,m=g*Math.cos(_),p=g*Math.sin(_);this.eye.position.copy(a.position).addScaledVector(this.axisX,m).addScaledVector(this.axisY,p),this.eye.projectionMatrix.copy(a.projectionMatrix);const x=this.eye.projectionMatrix.elements;x[8]-=m*x[0]/Math.max(a.near,t),x[9]-=p*x[5]/Math.max(a.near,t);const y=this.samples%8;x[8]+=((y+.5)/8-.5)*2/this.size.x,x[9]+=((y*3%8+.5)/8-.5)*2/this.size.y,this.eye.projectionMatrixInverse.copy(this.eye.projectionMatrix).invert(),r.autoClear=!0,r.setRenderTarget(this.view),r.render(e,this.eye),r.autoClear=!1,r.setRenderTarget(this.sum),r.render(this.scene,this.ortho)}return r.autoClear=h,this.present(this.sum.texture,1/(this.samples+(n?2:0))),this.samples<u}}class D2{constructor(e){this.capture=new Wi(e,{format:Fr,type:Nr,generateMipmaps:!0,minFilter:Ht}),this.filterSource=new Wi(512,{type:Kt,depthBuffer:!1}),this.copyScene=new kr,this.copyScene.background=this.capture.texture,this.copyCamera=new Ms(.1,10,this.filterSource),this.localCube={value:null},this.ready={value:!1},this.size=e}apply(e){const t=this;e.onBeforeCompile=n=>{n.uniforms.localMetalCube=t.localCube,n.uniforms.localMetalReady=t.ready,n.uniforms.localMetalSize={value:t.size},n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",Oe.lights_physical_fragment.replace("max( roughnessFactor, 0.0525 )","max( roughnessFactor, 0.024 )")).replace("#include <envmap_physical_pars_fragment>",`uniform samplerCube localMetalCube;
         uniform bool localMetalReady;
         uniform float localMetalSize;
`+Oe.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );",`float footprint = max(length(dFdx(reflectVec)), length(dFdy(reflectVec)));
           if (localMetalReady && roughness < 0.12) {
             // Broaden both subpixel reflections and the physical specular lobe.
             float lod = log2(max(1.0, localMetalSize * max(roughness * roughness, footprint)));
             vec3 sharp = textureLod(localMetalCube, reflectVec, lod).rgb;
             if (roughness <= 0.07) return sharp * envMapIntensity;
             vec3 filtered = textureCubeUV(envMap, envMapRotation * reflectVec, roughness).rgb;
             return mix(sharp, filtered, smoothstep(0.07, 0.12, roughness)) * envMapIntensity;
           }
           vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`))},e.customProgramCacheKey=()=>"desktop-polished-metal"}pause(){this.localCube.value=null,this.ready.value=!1}filter(e,t,n){this.copyCamera.update(e,this.copyScene);const i=t.fromCubemap(this.filterSource.texture,n);return this.localCube.value=this.capture.texture,this.ready.value=!0,i}}const L2=JSON.parse("[0,0.320531,0.57,0.403051,0.320531,0.403051,0.57,0.320531,0,0.40305,0.320531,-0.403051,0,0.320531,-0.57,-0.403051,0.320531,-0.403051,-0.57,0.320531,0,-0.403051,0.320531,0.403051,0.002071,-0.882347,-0.005,0.005,-0.882347,-0.002071,0.005,-0.882347,0.002071,0.002071,-0.882347,0.005,-0.002071,-0.882347,0.005,-0.005,-0.882347,0.002071,-0.005,-0.882347,-0.002071,-0.002071,-0.882347,-0.005,1,-0.025,0,1,0.025,0,0.995185,0.012432,0.098017,0.995185,-0.012029,0.098018,0.995185,-0.012029,0.098018,0.995185,0.012432,0.098017,0.980785,0.00823,0.19509,0.980785,-0.007691,0.19509,0.980785,-0.007691,0.19509,0.980785,0.00823,0.19509,0.95694,0.012433,0.290285,0.95694,-0.012029,0.290285,0.95694,-0.012029,0.290285,0.95694,0.012433,0.290285,0.92388,0.025,0.382683,0.92388,-0.025,0.382684,0.92388,-0.025,0.382684,0.92388,0.025,0.382683,0.881921,0.012433,0.471397,0.881921,-0.012029,0.471397,0.881921,-0.012029,0.471397,0.881921,0.012433,0.471397,0.831469,0.00823,0.555569,0.831469,-0.007691,0.55557,0.831469,-0.007691,0.55557,0.831469,0.00823,0.555569,0.773011,0.012432,0.634393,0.77301,-0.012029,0.634393,0.77301,-0.012029,0.634393,0.773011,0.012432,0.634393,0.707107,0.025,0.707107,0.707107,-0.025,0.707107,0.707107,-0.025,0.707107,0.707107,0.025,0.707107,0.634393,0.012433,0.77301,0.634392,-0.012029,0.773011,0.634392,-0.012029,0.773011,0.634393,0.012433,0.77301,0.55557,0.00823,0.831469,0.55557,-0.007691,0.83147,0.55557,-0.007691,0.83147,0.55557,0.00823,0.831469,0.471397,0.012433,0.881921,0.471397,-0.012029,0.881921,0.471397,-0.012029,0.881921,0.471397,0.012433,0.881921,0.382683,0.025,0.92388,0.382683,-0.025,0.92388,0.382683,-0.025,0.92388,0.382683,0.025,0.92388,0.290285,0.012433,0.95694,0.290285,-0.012029,0.95694,0.290285,-0.012029,0.95694,0.290285,0.012433,0.95694,0.19509,0.00823,0.980785,0.19509,-0.007691,0.980785,0.19509,-0.007691,0.980785,0.19509,0.00823,0.980785,0.098017,0.012433,0.995185,0.098018,-0.012029,0.995185,0.098018,-0.012029,0.995185,0.098017,0.012433,0.995185,-0.000001,0.025,1,0,-0.025,1,0,-0.025,1,-0.000001,0.025,1,-0.098017,0.012433,0.995185,-0.098018,-0.012029,0.995185,-0.098018,-0.012029,0.995185,-0.098017,0.012433,0.995185,-0.19509,0.00823,0.980785,-0.19509,-0.007691,0.980785,-0.19509,-0.007691,0.980785,-0.19509,0.00823,0.980785,-0.290286,0.012433,0.95694,-0.290284,-0.012029,0.95694,-0.290284,-0.012029,0.95694,-0.290286,0.012433,0.95694,-0.382683,0.025,0.92388,-0.382684,-0.025,0.923879,-0.382684,-0.025,0.923879,-0.382683,0.025,0.92388,-0.471397,0.012433,0.881921,-0.471397,-0.012029,0.881921,-0.471397,-0.012029,0.881921,-0.471397,0.012433,0.881921,-0.555569,0.00823,0.83147,-0.55557,-0.007691,0.831469,-0.55557,-0.007691,0.831469,-0.555569,0.00823,0.83147,-0.634394,0.012433,0.77301,-0.634393,-0.012029,0.77301,-0.634393,-0.012029,0.77301,-0.634394,0.012433,0.77301,-0.707107,0.025,0.707107,-0.707107,-0.025,0.707107,-0.707107,-0.025,0.707107,-0.707107,0.025,0.707107,-0.773011,0.012433,0.634394,-0.773011,-0.012029,0.634393,-0.773011,-0.012029,0.634393,-0.773011,0.012433,0.634394,-0.83147,0.00823,0.55557,-0.83147,-0.007691,0.55557,-0.83147,-0.007691,0.55557,-0.83147,0.00823,0.55557,-0.881922,0.012433,0.471397,-0.881922,-0.012029,0.471398,-0.881922,-0.012029,0.471398,-0.881922,0.012433,0.471397,-0.923879,0.025,0.382683,-0.923879,-0.025,0.382683,-0.923879,-0.025,0.382683,-0.923879,0.025,0.382683,-0.95694,0.012433,0.290285,-0.95694,-0.012029,0.290285,-0.95694,-0.012029,0.290285,-0.95694,0.012433,0.290285,-0.980785,0.00823,0.19509,-0.980785,-0.007691,0.19509,-0.980785,-0.007691,0.19509,-0.980785,0.00823,0.19509,-0.995185,0.012433,0.098017,-0.995185,-0.012029,0.098018,-0.995185,-0.012029,0.098018,-0.995185,0.012433,0.098017,-1,0.025,0,-1,-0.025,0,-0.995185,0.012433,-0.098017,-0.995185,-0.012029,-0.098018,-1,-0.025,0,-1,0.025,0,-0.980785,0.00823,-0.19509,-0.980785,-0.007691,-0.19509,-0.995185,-0.012029,-0.098018,-0.995185,0.012433,-0.098017,-0.95694,0.012433,-0.290286,-0.95694,-0.012029,-0.290285,-0.980785,-0.007691,-0.19509,-0.980785,0.00823,-0.19509,-0.923879,0.025,-0.382683,-0.923879,-0.025,-0.382683,-0.95694,-0.012029,-0.290285,-0.95694,0.012433,-0.290286,-0.881921,0.012433,-0.471397,-0.881921,-0.012028,-0.471397,-0.923879,-0.025,-0.382683,-0.923879,0.025,-0.382683,-0.831469,0.00823,-0.555569,-0.83147,-0.007691,-0.55557,-0.881921,-0.012028,-0.471397,-0.881921,0.012433,-0.471397,-0.773011,0.012432,-0.634393,-0.77301,-0.012029,-0.634393,-0.83147,-0.007691,-0.55557,-0.831469,0.00823,-0.555569,-0.707107,0.025,-0.707107,-0.707107,-0.025,-0.707107,-0.77301,-0.012029,-0.634393,-0.773011,0.012432,-0.634393,-0.634393,0.012433,-0.773011,-0.634392,-0.012029,-0.773011,-0.707107,-0.025,-0.707107,-0.707107,0.025,-0.707107,-0.555571,0.00823,-0.831469,-0.555571,-0.007691,-0.831469,-0.634392,-0.012029,-0.773011,-0.634393,0.012433,-0.773011,-0.471397,0.012433,-0.881921,-0.471396,-0.012029,-0.881921,-0.555571,-0.007691,-0.831469,-0.555571,0.00823,-0.831469,-0.382683,0.025,-0.92388,-0.382684,-0.025,-0.92388,-0.471396,-0.012029,-0.881921,-0.471397,0.012433,-0.881921,-0.290285,0.012433,-0.95694,-0.290285,-0.012029,-0.95694,-0.382684,-0.025,-0.92388,-0.382683,0.025,-0.92388,-0.19509,0.00823,-0.980785,-0.19509,-0.007691,-0.980785,-0.290285,-0.012029,-0.95694,-0.290285,0.012433,-0.95694,-0.098017,0.012433,-0.995185,-0.098017,-0.012029,-0.995185,-0.19509,-0.007691,-0.980785,-0.19509,0.00823,-0.980785,0.000001,0.025,-1,0,-0.025,-1,-0.098017,-0.012029,-0.995185,-0.098017,0.012433,-0.995185,0.098017,0.012433,-0.995185,0.098018,-0.012028,-0.995185,0,-0.025,-1,0.000001,0.025,-1,0.19509,0.00823,-0.980785,0.195089,-0.007691,-0.980785,0.098018,-0.012028,-0.995185,0.098017,0.012433,-0.995185,0.290286,0.012433,-0.95694,0.290285,-0.012028,-0.95694,0.195089,-0.007691,-0.980785,0.19509,0.00823,-0.980785,0.382683,0.025,-0.923879,0.382683,-0.025,-0.923879,0.290285,-0.012028,-0.95694,0.290286,0.012433,-0.95694,0.471398,0.012433,-0.881922,0.471396,-0.012029,-0.881921,0.382683,-0.025,-0.923879,0.382683,0.025,-0.923879,0.55557,0.00823,-0.831469,0.555571,-0.007691,-0.831469,0.471396,-0.012029,-0.881921,0.471398,0.012433,-0.881922,0.634393,0.012432,-0.77301,0.634394,-0.012029,-0.77301,0.555571,-0.007691,-0.831469,0.55557,0.00823,-0.831469,0.707107,0.025,-0.707108,0.707107,-0.025,-0.707107,0.634394,-0.012029,-0.77301,0.634393,0.012432,-0.77301,0.773011,0.012433,-0.634393,0.773011,-0.012029,-0.634393,0.707107,-0.025,-0.707107,0.707107,0.025,-0.707108,0.83147,0.00823,-0.55557,0.831469,-0.007691,-0.55557,0.773011,-0.012029,-0.634393,0.773011,0.012433,-0.634393,0.881921,0.012433,-0.471397,0.881921,-0.012029,-0.471397,0.831469,-0.007691,-0.55557,0.83147,0.00823,-0.55557,0.92388,0.025,-0.382683,0.92388,-0.025,-0.382683,0.881921,-0.012029,-0.471397,0.881921,0.012433,-0.471397,0.95694,0.012433,-0.290286,0.95694,-0.012029,-0.290284,0.92388,-0.025,-0.382683,0.92388,0.025,-0.382683,0.980785,0.00823,-0.195089,0.980785,-0.007691,-0.19509,0.95694,-0.012029,-0.290284,0.95694,0.012433,-0.290286,0.995185,0.012433,-0.098017,0.995185,-0.012029,-0.098017,0.980785,-0.007691,-0.19509,0.980785,0.00823,-0.195089,1,0.025,0,1,-0.025,0,0.995185,-0.012029,-0.098017,0.995185,0.012433,-0.098017,0.705203,0.227609,0.292104,1,0.025,0,0.705202,0.227609,-0.292104,0.57,0.320531,0,0.705203,0.227609,0.292104,0.57,0.320531,0,0.403051,0.320531,0.403051,0.980785,0.00823,0.19509,0.995185,0.012432,0.098017,1,0.025,0,0.705203,0.227609,0.292104,0.92388,0.025,0.382683,0.95694,0.012433,0.290285,0.831469,0.00823,0.555569,0.881921,0.012433,0.471397,0.92388,0.025,0.382683,0.705203,0.227609,0.292104,0.707107,0.025,0.707107,0.773011,0.012432,0.634393,1,-0.025,0,0.230972,-0.687636,0.095673,0.005,-0.882347,0.002071,0.005,-0.882347,-0.002071,0.230972,-0.687638,-0.095672,1,-0.025,0,0.995185,-0.012029,0.098018,0.980785,-0.007691,0.19509,0.95694,-0.012029,0.290285,0.92388,-0.025,0.382684,0.230972,-0.687636,0.095673,0.92388,-0.025,0.382684,0.881921,-0.012029,0.471397,0.831469,-0.007691,0.55557,0.77301,-0.012029,0.634393,0.707107,-0.025,0.707107,0.230972,-0.687636,0.095673,0.707107,0.025,0.707107,0.705203,0.227609,0.292104,0.403051,0.320531,0.403051,0.292105,0.227609,0.705202,0.292105,0.227609,0.705202,0.403051,0.320531,0.403051,0,0.320531,0.57,0.55557,0.00823,0.831469,0.634393,0.012433,0.77301,0.707107,0.025,0.707107,0.292105,0.227609,0.705202,0.382683,0.025,0.92388,0.471397,0.012433,0.881921,0.290285,0.012433,0.95694,0.382683,0.025,0.92388,0.292105,0.227609,0.705202,-0.000001,0.025,1,0.098017,0.012433,0.995185,0.19509,0.00823,0.980785,0.230972,-0.687636,0.095673,0.707107,-0.025,0.707107,0.095672,-0.687638,0.230973,0.002071,-0.882347,0.005,0.005,-0.882347,0.002071,0.707107,-0.025,0.707107,0.634392,-0.012029,0.773011,0.55557,-0.007691,0.83147,0.471397,-0.012029,0.881921,0.382683,-0.025,0.92388,0.095672,-0.687638,0.230973,0.382683,-0.025,0.92388,0.290285,-0.012029,0.95694,0.19509,-0.007691,0.980785,0.098018,-0.012029,0.995185,0,-0.025,1,0.095672,-0.687638,0.230973,0.292105,0.227609,0.705202,0,0.320531,0.57,-0.292104,0.227609,0.705203,-0.000001,0.025,1,0,0.320531,0.57,-0.403051,0.320531,0.403051,-0.292104,0.227609,0.705203,-0.19509,0.00823,0.980785,-0.098017,0.012433,0.995185,-0.000001,0.025,1,-0.292104,0.227609,0.705203,-0.382683,0.025,0.92388,-0.290286,0.012433,0.95694,-0.471397,0.012433,0.881921,-0.382683,0.025,0.92388,-0.292104,0.227609,0.705203,-0.707107,0.025,0.707107,-0.634394,0.012433,0.77301,-0.555569,0.00823,0.83147,0.002071,-0.882347,0.005,0.095672,-0.687638,0.230973,0,-0.025,1,-0.095672,-0.687638,0.230971,-0.002071,-0.882347,0.005,-0.095672,-0.687638,0.230971,0,-0.025,1,-0.098018,-0.012029,0.995185,-0.19509,-0.007691,0.980785,-0.290284,-0.012029,0.95694,-0.382684,-0.025,0.923879,-0.095672,-0.687638,0.230971,-0.382684,-0.025,0.923879,-0.471397,-0.012029,0.881921,-0.55557,-0.007691,0.831469,-0.634393,-0.012029,0.77301,-0.707107,-0.025,0.707107,-0.292104,0.227609,0.705203,-0.403051,0.320531,0.403051,-0.705203,0.227608,0.292104,-0.707107,0.025,0.707107,-0.403051,0.320531,0.403051,-0.57,0.320531,0,-0.705203,0.227608,0.292104,-0.773011,0.012433,0.634394,-0.707107,0.025,0.707107,-0.705203,0.227608,0.292104,-0.923879,0.025,0.382683,-0.881922,0.012433,0.471397,-0.83147,0.00823,0.55557,-0.95694,0.012433,0.290285,-0.923879,0.025,0.382683,-0.705203,0.227608,0.292104,-1,0.025,0,-0.995185,0.012433,0.098017,-0.980785,0.00823,0.19509,-0.005,-0.882347,0.002071,-0.002071,-0.882347,0.005,-0.095672,-0.687638,0.230971,-0.707107,-0.025,0.707107,-0.230969,-0.687638,0.095671,-0.230969,-0.687638,0.095671,-0.707107,-0.025,0.707107,-0.773011,-0.012029,0.634393,-0.83147,-0.007691,0.55557,-0.881922,-0.012029,0.471398,-0.923879,-0.025,0.382683,-0.230969,-0.687638,0.095671,-0.923879,-0.025,0.382683,-0.95694,-0.012029,0.290285,-0.980785,-0.007691,0.19509,-0.995185,-0.012029,0.098018,-1,-0.025,0,-0.57,0.320531,0,-0.705203,0.227609,-0.292104,-1,0.025,0,-0.705203,0.227608,0.292104,-0.403051,0.320531,-0.403051,-0.705203,0.227609,-0.292104,-0.57,0.320531,0,-0.705203,0.227609,-0.292104,-0.923879,0.025,-0.382683,-0.95694,0.012433,-0.290286,-0.980785,0.00823,-0.19509,-0.995185,0.012433,-0.098017,-1,0.025,0,-0.705203,0.227609,-0.292104,-0.707107,0.025,-0.707107,-0.773011,0.012432,-0.634393,-0.831469,0.00823,-0.555569,-0.881921,0.012433,-0.471397,-0.923879,0.025,-0.382683,-0.23097,-0.687639,-0.09567,-0.005,-0.882347,-0.002071,-0.005,-0.882347,0.002071,-0.230969,-0.687638,0.095671,-1,-0.025,0,-0.923879,-0.025,-0.382683,-0.23097,-0.687639,-0.09567,-1,-0.025,0,-0.995185,-0.012029,-0.098018,-0.980785,-0.007691,-0.19509,-0.95694,-0.012029,-0.290285,-0.77301,-0.012029,-0.634393,-0.707107,-0.025,-0.707107,-0.23097,-0.687639,-0.09567,-0.923879,-0.025,-0.382683,-0.881921,-0.012028,-0.471397,-0.83147,-0.007691,-0.55557,-0.403051,0.320531,-0.403051,-0.292104,0.227609,-0.705202,-0.707107,0.025,-0.707107,-0.705203,0.227609,-0.292104,0,0.320531,-0.57,-0.292104,0.227609,-0.705202,-0.403051,0.320531,-0.403051,-0.292104,0.227609,-0.705202,-0.382683,0.025,-0.92388,-0.471397,0.012433,-0.881921,-0.555571,0.00823,-0.831469,-0.634393,0.012433,-0.773011,-0.707107,0.025,-0.707107,0.000001,0.025,-1,-0.098017,0.012433,-0.995185,-0.19509,0.00823,-0.980785,-0.290285,0.012433,-0.95694,-0.382683,0.025,-0.92388,-0.292104,0.227609,-0.705202,-0.095671,-0.687639,-0.230969,-0.002071,-0.882347,-0.005,-0.005,-0.882347,-0.002071,-0.23097,-0.687639,-0.09567,-0.707107,-0.025,-0.707107,-0.471396,-0.012029,-0.881921,-0.382684,-0.025,-0.92388,-0.095671,-0.687639,-0.230969,-0.707107,-0.025,-0.707107,-0.634392,-0.012029,-0.773011,-0.555571,-0.007691,-0.831469,-0.098017,-0.012029,-0.995185,0,-0.025,-1,-0.095671,-0.687639,-0.230969,-0.382684,-0.025,-0.92388,-0.290285,-0.012029,-0.95694,-0.19509,-0.007691,-0.980785,0.292104,0.227609,-0.705202,0.000001,0.025,-1,-0.292104,0.227609,-0.705202,0,0.320531,-0.57,0.40305,0.320531,-0.403051,0.292104,0.227609,-0.705202,0,0.320531,-0.57,0.292104,0.227609,-0.705202,0.382683,0.025,-0.923879,0.290286,0.012433,-0.95694,0.19509,0.00823,-0.980785,0.098017,0.012433,-0.995185,0.000001,0.025,-1,0.707107,0.025,-0.707108,0.634393,0.012432,-0.77301,0.55557,0.00823,-0.831469,0.471398,0.012433,-0.881922,0.382683,0.025,-0.923879,0.292104,0.227609,-0.705202,0,-0.025,-1,0.09567,-0.687638,-0.230971,0.002071,-0.882347,-0.005,-0.002071,-0.882347,-0.005,-0.095671,-0.687639,-0.230969,0.195089,-0.007691,-0.980785,0.290285,-0.012028,-0.95694,0.382683,-0.025,-0.923879,0.09567,-0.687638,-0.230971,0,-0.025,-1,0.098018,-0.012028,-0.995185,0.555571,-0.007691,-0.831469,0.634394,-0.012029,-0.77301,0.707107,-0.025,-0.707107,0.09567,-0.687638,-0.230971,0.382683,-0.025,-0.923879,0.471396,-0.012029,-0.881921,0.705202,0.227609,-0.292104,0.707107,0.025,-0.707108,0.292104,0.227609,-0.705202,0.40305,0.320531,-0.403051,0.57,0.320531,0,0.705202,0.227609,-0.292104,0.40305,0.320531,-0.403051,0.92388,0.025,-0.382683,0.881921,0.012433,-0.471397,0.83147,0.00823,-0.55557,0.773011,0.012433,-0.634393,0.707107,0.025,-0.707108,0.705202,0.227609,-0.292104,1,0.025,0,0.995185,0.012433,-0.098017,0.980785,0.00823,-0.195089,0.95694,0.012433,-0.290286,0.92388,0.025,-0.382683,0.705202,0.227609,-0.292104,0.707107,-0.025,-0.707107,0.230972,-0.687638,-0.095672,0.005,-0.882347,-0.002071,0.002071,-0.882347,-0.005,0.09567,-0.687638,-0.230971,0.831469,-0.007691,-0.55557,0.881921,-0.012029,-0.471397,0.92388,-0.025,-0.382683,0.230972,-0.687638,-0.095672,0.707107,-0.025,-0.707107,0.773011,-0.012029,-0.634393,0.95694,-0.012029,-0.290284,0.980785,-0.007691,-0.19509,0.995185,-0.012029,-0.098017,1,-0.025,0,0.230972,-0.687638,-0.095672,0.92388,-0.025,-0.382683]"),I2=JSON.parse("[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0.998796,0,0.049068,0.998796,0,0.049068,0.998796,0,0.049068,0.998796,0,0.049068,0.989177,0,0.14673,0.989177,0,0.14673,0.989177,0,0.14673,0.989177,0,0.14673,0.970031,0,0.24298,0.970031,0,0.24298,0.970031,0,0.24298,0.970031,0,0.24298,0.941544,0,0.33689,0.941544,0,0.33689,0.941544,0,0.33689,0.941544,0,0.33689,0.903989,0,0.427555,0.903989,0,0.427555,0.903989,0,0.427555,0.903989,0,0.427555,0.857729,0,0.514103,0.857729,0,0.514103,0.857729,0,0.514103,0.857729,0,0.514103,0.803208,0,0.595699,0.803208,0,0.595699,0.803208,0,0.595699,0.803208,0,0.595699,0.740951,0,0.671559,0.740951,0,0.671559,0.740951,0,0.671559,0.740951,0,0.671559,0.671559,0,0.740951,0.671559,0,0.740951,0.671559,0,0.740951,0.671559,0,0.740951,0.595699,0,0.803208,0.595699,0,0.803208,0.595699,0,0.803208,0.595699,0,0.803208,0.514103,0,0.857729,0.514103,0,0.857729,0.514103,0,0.857729,0.514103,0,0.857729,0.427555,0,0.903989,0.427555,0,0.903989,0.427555,0,0.903989,0.427555,0,0.903989,0.33689,0,0.941544,0.33689,0,0.941544,0.33689,0,0.941544,0.33689,0,0.941544,0.24298,0,0.970031,0.24298,0,0.970031,0.24298,0,0.970031,0.24298,0,0.970031,0.14673,0,0.989177,0.14673,0,0.989177,0.14673,0,0.989177,0.14673,0,0.989177,0.049068,0,0.998796,0.049068,0,0.998796,0.049068,0,0.998796,0.049068,0,0.998796,-0.049068,0,0.998795,-0.049068,0,0.998795,-0.049068,0,0.998795,-0.049068,0,0.998795,-0.146731,0,0.989177,-0.146731,0,0.989177,-0.146731,0,0.989177,-0.146731,0,0.989177,-0.24298,0,0.970031,-0.24298,0,0.970031,-0.24298,0,0.970031,-0.24298,0,0.970031,-0.33689,0,0.941544,-0.33689,0,0.941544,-0.33689,0,0.941544,-0.33689,0,0.941544,-0.427555,0,0.903989,-0.427555,0,0.903989,-0.427555,0,0.903989,-0.427555,0,0.903989,-0.514103,0,0.857729,-0.514103,0,0.857729,-0.514103,0,0.857729,-0.514103,0,0.857729,-0.595699,0,0.803208,-0.595699,0,0.803208,-0.595699,0,0.803208,-0.595699,0,0.803208,-0.671559,0,0.740951,-0.671559,0,0.740951,-0.671559,0,0.740951,-0.671559,0,0.740951,-0.740951,0,0.671559,-0.740951,0,0.671559,-0.740951,0,0.671559,-0.740951,0,0.671559,-0.803208,0,0.595699,-0.803208,0,0.595699,-0.803208,0,0.595699,-0.803208,0,0.595699,-0.857729,0,0.514103,-0.857729,0,0.514103,-0.857729,0,0.514103,-0.857729,0,0.514103,-0.903989,0,0.427555,-0.903989,0,0.427555,-0.903989,0,0.427555,-0.903989,0,0.427555,-0.941544,0,0.33689,-0.941544,0,0.33689,-0.941544,0,0.33689,-0.941544,0,0.33689,-0.970031,0,0.24298,-0.970031,0,0.24298,-0.970031,0,0.24298,-0.970031,0,0.24298,-0.989177,0,0.14673,-0.989177,0,0.14673,-0.989177,0,0.14673,-0.989177,0,0.14673,-0.998796,0,0.049067,-0.998796,0,0.049067,-0.998796,0,0.049067,-0.998796,0,0.049067,-0.998796,0,-0.049068,-0.998796,0,-0.049068,-0.998796,0,-0.049068,-0.998796,0,-0.049068,-0.989177,0,-0.14673,-0.989177,0,-0.14673,-0.989177,0,-0.14673,-0.989177,0,-0.14673,-0.970031,0,-0.24298,-0.970031,0,-0.24298,-0.970031,0,-0.24298,-0.970031,0,-0.24298,-0.941544,0,-0.33689,-0.941544,0,-0.33689,-0.941544,0,-0.33689,-0.941544,0,-0.33689,-0.903989,0,-0.427555,-0.903989,0,-0.427555,-0.903989,0,-0.427555,-0.903989,0,-0.427555,-0.857729,0,-0.514103,-0.857729,0,-0.514103,-0.857729,0,-0.514103,-0.857729,0,-0.514103,-0.803208,0,-0.595699,-0.803208,0,-0.595699,-0.803208,0,-0.595699,-0.803208,0,-0.595699,-0.740951,0,-0.671559,-0.740951,0,-0.671559,-0.740951,0,-0.671559,-0.740951,0,-0.671559,-0.671559,0,-0.740951,-0.671559,0,-0.740951,-0.671559,0,-0.740951,-0.671559,0,-0.740951,-0.595699,0,-0.803208,-0.595699,0,-0.803208,-0.595699,0,-0.803208,-0.595699,0,-0.803208,-0.514103,0,-0.857729,-0.514103,0,-0.857729,-0.514103,0,-0.857729,-0.514103,0,-0.857729,-0.427555,0,-0.903989,-0.427555,0,-0.903989,-0.427555,0,-0.903989,-0.427555,0,-0.903989,-0.33689,0,-0.941544,-0.33689,0,-0.941544,-0.33689,0,-0.941544,-0.33689,0,-0.941544,-0.24298,0,-0.970031,-0.24298,0,-0.970031,-0.24298,0,-0.970031,-0.24298,0,-0.970031,-0.14673,0,-0.989177,-0.14673,0,-0.989177,-0.14673,0,-0.989177,-0.14673,0,-0.989177,-0.049067,0,-0.998796,-0.049067,0,-0.998796,-0.049067,0,-0.998796,-0.049067,0,-0.998796,0.049068,0,-0.998795,0.049068,0,-0.998795,0.049068,0,-0.998795,0.049068,0,-0.998795,0.14673,0,-0.989177,0.14673,0,-0.989177,0.14673,0,-0.989177,0.14673,0,-0.989177,0.24298,0,-0.970031,0.24298,0,-0.970031,0.24298,0,-0.970031,0.24298,0,-0.970031,0.33689,0,-0.941544,0.33689,0,-0.941544,0.33689,0,-0.941544,0.33689,0,-0.941544,0.427555,0,-0.903989,0.427555,0,-0.903989,0.427555,0,-0.903989,0.427555,0,-0.903989,0.514103,0,-0.857729,0.514103,0,-0.857729,0.514103,0,-0.857729,0.514103,0,-0.857729,0.595699,0,-0.803208,0.595699,0,-0.803208,0.595699,0,-0.803208,0.595699,0,-0.803208,0.671559,0,-0.740951,0.671559,0,-0.740951,0.671559,0,-0.740951,0.671559,0,-0.740951,0.740951,0,-0.671559,0.740951,0,-0.671559,0.740951,0,-0.671559,0.740951,0,-0.671559,0.803208,0,-0.595699,0.803208,0,-0.595699,0.803208,0,-0.595699,0.803208,0,-0.595699,0.857729,0,-0.514103,0.857729,0,-0.514103,0.857729,0,-0.514103,0.857729,0,-0.514103,0.903989,0,-0.427555,0.903989,0,-0.427555,0.903989,0,-0.427555,0.903989,0,-0.427555,0.941544,0,-0.33689,0.941544,0,-0.33689,0.941544,0,-0.33689,0.941544,0,-0.33689,0.970031,0,-0.24298,0.970031,0,-0.24298,0.970031,0,-0.24298,0.970031,0,-0.24298,0.989177,0,-0.14673,0.989177,0,-0.14673,0.989177,0,-0.14673,0.989177,0,-0.14673,0.998796,0,-0.049068,0.998796,0,-0.049068,0.998796,0,-0.049068,0.998796,0,-0.049068,0.566406,0.824126,0,0.566406,0.824126,0,0.566406,0.824126,0,0.566406,0.824126,0,0.337614,0.930838,0.139844,0.337614,0.930838,0.139844,0.337614,0.930838,0.139844,0.644915,0.753411,0.128282,0.644915,0.753411,0.128282,0.644915,0.753411,0.128282,0.644915,0.753411,0.128282,0.644915,0.753411,0.128282,0.644915,0.753411,0.128282,0.546732,0.753411,0.365315,0.546732,0.753411,0.365315,0.546732,0.753411,0.365315,0.546732,0.753411,0.365315,0.546732,0.753411,0.365315,0.546732,0.753411,0.365315,0.65276,-0.757565,0,0.65276,-0.757565,0,0.65276,-0.757565,0,0.65276,-0.757565,0,0.65276,-0.757565,0,0.656444,-0.742988,0.130575,0.656444,-0.742988,0.130575,0.656444,-0.742988,0.130575,0.656444,-0.742988,0.130575,0.656444,-0.742988,0.130575,0.656444,-0.742988,0.130575,0.556506,-0.742988,0.371846,0.556506,-0.742988,0.371846,0.556506,-0.742988,0.371846,0.556506,-0.742988,0.371846,0.556506,-0.742988,0.371846,0.556506,-0.742988,0.371846,0.40051,0.824126,0.40051,0.40051,0.824126,0.40051,0.40051,0.824126,0.40051,0.40051,0.824126,0.40051,0.139844,0.930838,0.337614,0.139844,0.930838,0.337614,0.139844,0.930838,0.337614,0.365315,0.753411,0.546732,0.365315,0.753411,0.546732,0.365315,0.753411,0.546732,0.365315,0.753411,0.546732,0.365315,0.753411,0.546732,0.365315,0.753411,0.546732,0.128282,0.753411,0.644915,0.128282,0.753411,0.644915,0.128282,0.753411,0.644915,0.128282,0.753411,0.644915,0.128282,0.753411,0.644915,0.128282,0.753411,0.644915,0.461571,-0.757565,0.461571,0.461571,-0.757565,0.461571,0.461571,-0.757565,0.461571,0.461571,-0.757565,0.461571,0.461571,-0.757565,0.461571,0.371846,-0.742988,0.556506,0.371846,-0.742988,0.556506,0.371846,-0.742988,0.556506,0.371846,-0.742988,0.556506,0.371846,-0.742988,0.556506,0.371846,-0.742988,0.556506,0.130575,-0.742988,0.656444,0.130575,-0.742988,0.656444,0.130575,-0.742988,0.656444,0.130575,-0.742988,0.656444,0.130575,-0.742988,0.656444,0.130575,-0.742988,0.656444,0,0.824126,0.566406,0,0.824126,0.566406,0,0.824126,0.566406,0,0.824126,0.566406,-0.139844,0.930838,0.337614,-0.139844,0.930838,0.337614,-0.139844,0.930838,0.337614,-0.128282,0.753411,0.644915,-0.128282,0.753411,0.644915,-0.128282,0.753411,0.644915,-0.128282,0.753411,0.644915,-0.128282,0.753411,0.644915,-0.128282,0.753411,0.644915,-0.365315,0.753411,0.546732,-0.365315,0.753411,0.546732,-0.365315,0.753411,0.546732,-0.365315,0.753411,0.546732,-0.365315,0.753411,0.546732,-0.365315,0.753411,0.546732,0,-0.757565,0.65276,0,-0.757565,0.65276,0,-0.757565,0.65276,0,-0.757565,0.65276,0,-0.757565,0.65276,-0.130575,-0.742988,0.656444,-0.130575,-0.742988,0.656444,-0.130575,-0.742988,0.656444,-0.130575,-0.742988,0.656444,-0.130575,-0.742988,0.656444,-0.130575,-0.742988,0.656444,-0.371846,-0.742988,0.556506,-0.371846,-0.742988,0.556506,-0.371846,-0.742988,0.556506,-0.371846,-0.742988,0.556506,-0.371846,-0.742988,0.556506,-0.371846,-0.742988,0.556506,-0.40051,0.824126,0.40051,-0.40051,0.824126,0.40051,-0.40051,0.824126,0.40051,-0.40051,0.824126,0.40051,-0.337614,0.930838,0.139844,-0.337614,0.930838,0.139844,-0.337614,0.930838,0.139844,-0.546732,0.753411,0.365315,-0.546732,0.753411,0.365315,-0.546732,0.753411,0.365315,-0.546732,0.753411,0.365315,-0.546732,0.753411,0.365315,-0.546732,0.753411,0.365315,-0.644915,0.753411,0.128282,-0.644915,0.753411,0.128282,-0.644915,0.753411,0.128282,-0.644915,0.753411,0.128282,-0.644915,0.753411,0.128282,-0.644915,0.753411,0.128282,-0.461571,-0.757565,0.461571,-0.461571,-0.757565,0.461571,-0.461571,-0.757565,0.461571,-0.461571,-0.757565,0.461571,-0.461571,-0.757565,0.461571,-0.556506,-0.742988,0.371846,-0.556506,-0.742988,0.371846,-0.556506,-0.742988,0.371846,-0.556506,-0.742988,0.371846,-0.556506,-0.742988,0.371846,-0.556506,-0.742988,0.371846,-0.656444,-0.742988,0.130575,-0.656444,-0.742988,0.130575,-0.656444,-0.742988,0.130575,-0.656444,-0.742988,0.130575,-0.656444,-0.742988,0.130575,-0.656444,-0.742988,0.130575,-0.566406,0.824126,0,-0.566406,0.824126,0,-0.566406,0.824126,0,-0.566406,0.824126,0,-0.337614,0.930838,-0.139844,-0.337614,0.930838,-0.139844,-0.337614,0.930838,-0.139844,-0.644915,0.753411,-0.128282,-0.644915,0.753411,-0.128282,-0.644915,0.753411,-0.128282,-0.644915,0.753411,-0.128282,-0.644915,0.753411,-0.128282,-0.644915,0.753411,-0.128282,-0.546732,0.753411,-0.365315,-0.546732,0.753411,-0.365315,-0.546732,0.753411,-0.365315,-0.546732,0.753411,-0.365315,-0.546732,0.753411,-0.365315,-0.546732,0.753411,-0.365315,-0.65276,-0.757565,0,-0.65276,-0.757565,0,-0.65276,-0.757565,0,-0.65276,-0.757565,0,-0.65276,-0.757565,0,-0.656444,-0.742988,-0.130575,-0.656444,-0.742988,-0.130575,-0.656444,-0.742988,-0.130575,-0.656444,-0.742988,-0.130575,-0.656444,-0.742988,-0.130575,-0.656444,-0.742988,-0.130575,-0.556506,-0.742988,-0.371846,-0.556506,-0.742988,-0.371846,-0.556506,-0.742988,-0.371846,-0.556506,-0.742988,-0.371846,-0.556506,-0.742988,-0.371846,-0.556506,-0.742988,-0.371846,-0.40051,0.824126,-0.40051,-0.40051,0.824126,-0.40051,-0.40051,0.824126,-0.40051,-0.40051,0.824126,-0.40051,-0.139844,0.930838,-0.337614,-0.139844,0.930838,-0.337614,-0.139844,0.930838,-0.337614,-0.365315,0.753411,-0.546733,-0.365315,0.753411,-0.546733,-0.365315,0.753411,-0.546733,-0.365315,0.753411,-0.546733,-0.365315,0.753411,-0.546733,-0.365315,0.753411,-0.546733,-0.128281,0.753411,-0.644915,-0.128281,0.753411,-0.644915,-0.128281,0.753411,-0.644915,-0.128281,0.753411,-0.644915,-0.128281,0.753411,-0.644915,-0.128281,0.753411,-0.644915,-0.461571,-0.757565,-0.461571,-0.461571,-0.757565,-0.461571,-0.461571,-0.757565,-0.461571,-0.461571,-0.757565,-0.461571,-0.461571,-0.757565,-0.461571,-0.371845,-0.742988,-0.556506,-0.371845,-0.742988,-0.556506,-0.371845,-0.742988,-0.556506,-0.371845,-0.742988,-0.556506,-0.371845,-0.742988,-0.556506,-0.371845,-0.742988,-0.556506,-0.130575,-0.742988,-0.656444,-0.130575,-0.742988,-0.656444,-0.130575,-0.742988,-0.656444,-0.130575,-0.742988,-0.656444,-0.130575,-0.742988,-0.656444,-0.130575,-0.742988,-0.656444,0,0.824126,-0.566406,0,0.824126,-0.566406,0,0.824126,-0.566406,0,0.824126,-0.566406,0.139844,0.930838,-0.337614,0.139844,0.930838,-0.337614,0.139844,0.930838,-0.337614,0.128282,0.753411,-0.644915,0.128282,0.753411,-0.644915,0.128282,0.753411,-0.644915,0.128282,0.753411,-0.644915,0.128282,0.753411,-0.644915,0.128282,0.753411,-0.644915,0.365315,0.753411,-0.546733,0.365315,0.753411,-0.546733,0.365315,0.753411,-0.546733,0.365315,0.753411,-0.546733,0.365315,0.753411,-0.546733,0.365315,0.753411,-0.546733,0,-0.757565,-0.65276,0,-0.757565,-0.65276,0,-0.757565,-0.65276,0,-0.757565,-0.65276,0,-0.757565,-0.65276,0.130575,-0.742988,-0.656444,0.130575,-0.742988,-0.656444,0.130575,-0.742988,-0.656444,0.130575,-0.742988,-0.656444,0.130575,-0.742988,-0.656444,0.130575,-0.742988,-0.656444,0.371845,-0.742988,-0.556506,0.371845,-0.742988,-0.556506,0.371845,-0.742988,-0.556506,0.371845,-0.742988,-0.556506,0.371845,-0.742988,-0.556506,0.371845,-0.742988,-0.556506,0.40051,0.824126,-0.40051,0.40051,0.824126,-0.40051,0.40051,0.824126,-0.40051,0.40051,0.824126,-0.40051,0.337614,0.930838,-0.139844,0.337614,0.930838,-0.139844,0.337614,0.930838,-0.139844,0.546733,0.753411,-0.365315,0.546733,0.753411,-0.365315,0.546733,0.753411,-0.365315,0.546733,0.753411,-0.365315,0.546733,0.753411,-0.365315,0.546733,0.753411,-0.365315,0.644915,0.753411,-0.128281,0.644915,0.753411,-0.128281,0.644915,0.753411,-0.128281,0.644915,0.753411,-0.128281,0.644915,0.753411,-0.128281,0.644915,0.753411,-0.128281,0.461571,-0.757565,-0.461571,0.461571,-0.757565,-0.461571,0.461571,-0.757565,-0.461571,0.461571,-0.757565,-0.461571,0.461571,-0.757565,-0.461571,0.556506,-0.742988,-0.371845,0.556506,-0.742988,-0.371845,0.556506,-0.742988,-0.371845,0.556506,-0.742988,-0.371845,0.556506,-0.742988,-0.371845,0.556506,-0.742988,-0.371845,0.656444,-0.742988,-0.130575,0.656444,-0.742988,-0.130575,0.656444,-0.742988,-0.130575,0.656444,-0.742988,-0.130575,0.656444,-0.742988,-0.130575,0.656444,-0.742988,-0.130575]"),U2=[0,1,2,0,2,3,0,3,4,0,4,5,0,5,6,0,6,7,8,9,10,8,10,11,8,11,12,8,12,13,8,13,14,8,14,15,16,17,18,16,18,19,20,21,22,20,22,23,24,25,26,24,26,27,28,29,30,28,30,31,32,33,34,32,34,35,36,37,38,36,38,39,40,41,42,40,42,43,44,45,46,44,46,47,48,49,50,48,50,51,52,53,54,52,54,55,56,57,58,56,58,59,60,61,62,60,62,63,64,65,66,64,66,67,68,69,70,68,70,71,72,73,74,72,74,75,76,77,78,76,78,79,80,81,82,80,82,83,84,85,86,84,86,87,88,89,90,88,90,91,92,93,94,92,94,95,96,97,98,96,98,99,100,101,102,100,102,103,104,105,106,104,106,107,108,109,110,108,110,111,112,113,114,112,114,115,116,117,118,116,118,119,120,121,122,120,122,123,124,125,126,124,126,127,128,129,130,128,130,131,132,133,134,132,134,135,136,137,138,136,138,139,140,141,142,140,142,143,144,145,146,144,146,147,148,149,150,148,150,151,152,153,154,152,154,155,156,157,158,156,158,159,160,161,162,160,162,163,164,165,166,164,166,167,168,169,170,168,170,171,172,173,174,172,174,175,176,177,178,176,178,179,180,181,182,180,182,183,184,185,186,184,186,187,188,189,190,188,190,191,192,193,194,192,194,195,196,197,198,196,198,199,200,201,202,200,202,203,204,205,206,204,206,207,208,209,210,208,210,211,212,213,214,212,214,215,216,217,218,216,218,219,220,221,222,220,222,223,224,225,226,224,226,227,228,229,230,228,230,231,232,233,234,232,234,235,236,237,238,236,238,239,240,241,242,240,242,243,244,245,246,244,246,247,248,249,250,248,250,251,252,253,254,252,254,255,256,257,258,256,258,259,260,261,262,260,262,263,264,265,266,264,266,267,268,269,270,268,270,271,272,273,274,272,274,275,276,277,278,279,280,281,279,281,282,279,282,283,279,283,284,285,286,287,285,287,288,285,288,289,285,289,290,291,292,293,291,293,294,291,294,295,296,297,298,296,298,299,296,299,300,296,300,301,302,303,304,302,304,305,302,305,306,302,306,307,308,309,310,308,310,311,312,313,314,315,316,317,315,317,318,315,318,319,315,319,320,321,322,323,321,323,324,321,324,325,321,325,326,327,328,329,327,329,330,327,330,331,332,333,334,332,334,335,332,335,336,332,336,337,338,339,340,338,340,341,338,341,342,338,342,343,344,345,346,344,346,347,348,349,350,351,352,353,351,353,354,351,354,355,351,355,356,357,358,359,357,359,360,357,360,361,357,361,362,363,364,365,363,365,366,363,366,367,368,369,370,368,370,371,368,371,372,368,372,373,374,375,376,374,376,377,374,377,378,374,378,379,380,381,382,380,382,383,384,385,386,387,388,389,387,389,390,387,390,391,387,391,392,393,394,395,393,395,396,393,396,397,393,397,398,399,400,401,399,401,402,399,402,403,404,405,406,404,406,407,404,407,408,404,408,409,410,411,412,410,412,413,410,413,414,410,414,415,416,417,418,416,418,419,420,421,422,423,424,425,423,425,426,423,426,427,423,427,428,429,430,431,429,431,432,429,432,433,429,433,434,435,436,437,435,437,438,435,438,439,440,441,442,440,442,443,440,443,444,440,444,445,446,447,448,446,448,449,446,449,450,446,450,451,452,453,454,452,454,455,456,457,458,459,460,461,459,461,462,459,462,463,459,463,464,465,466,467,465,467,468,465,468,469,465,469,470,471,472,473,471,473,474,471,474,475,476,477,478,476,478,479,476,479,480,476,480,481,482,483,484,482,484,485,482,485,486,482,486,487,488,489,490,488,490,491,492,493,494,495,496,497,495,497,498,495,498,499,495,499,500,501,502,503,501,503,504,501,504,505,501,505,506,507,508,509,507,509,510,507,510,511,512,513,514,512,514,515,512,515,516,512,516,517,518,519,520,518,520,521,518,521,522,518,522,523,524,525,526,524,526,527,528,529,530,531,532,533,531,533,534,531,534,535,531,535,536,537,538,539,537,539,540,537,540,541,537,541,542,543,544,545,543,545,546,543,546,547,548,549,550,548,550,551,548,551,552,548,552,553,554,555,556,554,556,557,554,557,558,554,558,559],N2={role:"pave",cut:"round",planes:[[0,1,0,.3205308],[0,-1,0,.8823467],[.9987955,0,.0490677,.9987954],[.9891765,0,.1467305,.9987954],[.9700313,0,.2429802,.9987954],[.9415441,0,.3368899,.9987954],[.9039893,0,.4275551,.9987957],[.8577286,0,.5141028,.9987954],[.8032075,0,.5956993,.9987954],[.7409511,0,.671559,.998795],[.6715589,0,.7409512,.9987961],[.5956993,0,.8032075,.998795],[.5141027,0,.8577287,.9987953],[.4275551,0,.9039893,.9987956],[.3368899,0,.9415441,.9987956],[.2429801,0,.9700313,.9987954],[.1467305,0,.9891765,.9987954],[.0490677,0,.9987955,.9987955],[-.0490677,0,.9987954,.9987954],[-.1467306,0,.9891765,.9987954],[-.2429802,0,.9700313,.9987953],[-.3368899,0,.9415441,.998795],[-.4275551,0,.9039893,.9987955],[-.5141028,0,.8577286,.9987954],[-.5956994,0,.8032075,.9987953],[-.671559,0,.7409511,.998795],[-.7409512,0,.6715589,.9987959],[-.8032077,0,.5956992,.9987958],[-.8577286,0,.5141028,.9987956],[-.9039893,0,.4275551,.9987962],[-.9415441,0,.3368898,.9987952],[-.9700313,0,.2429801,.9987955],[-.9891766,0,.1467303,.9987955],[-.9987955,0,.0490675,.9987956],[-.9987955,0,-.0490677,.9987954],[-.9891765,0,-.1467305,.9987955],[-.9700313,0,-.2429802,.9987954],[-.9415441,0,-.33689,.9987953],[-.9039893,0,-.4275552,.9987959],[-.8577285,0,-.5141029,.9987947],[-.8032075,0,-.5956993,.9987957],[-.7409511,0,-.671559,.9987962],[-.6715589,0,-.7409512,.9987955],[-.5956992,0,-.8032076,.9987952],[-.5141029,0,-.8577286,.9987956],[-.4275549,0,-.9039894,.9987953],[-.3368899,0,-.9415441,.9987952],[-.2429799,0,-.9700313,.9987955],[-.1467304,0,-.9891766,.9987955],[-.0490673,0,-.9987955,.9987955],[.0490678,0,-.9987954,.9987955],[.1467304,0,-.9891766,.9987955],[.2429804,0,-.9700312,.9987955],[.3368899,0,-.9415441,.998795],[.4275554,0,-.9039891,.9987961],[.5141029,0,-.8577286,.9987951],[.5956993,0,-.8032076,.9987952],[.6715591,0,-.740951,.9987962],[.7409511,0,-.671559,.9987954],[.8032077,0,-.5956991,.9987951],[.8577287,0,-.5141027,.9987956],[.9039894,0,-.4275548,.9987954],[.9415441,0,-.3368897,.9987958],[.9700313,0,-.2429802,.9987953],[.9891766,0,-.1467302,.9987953],[.9987955,0,-.0490676,.9987955],[.5664062,.8241262,0,.5870093],[.3376142,.9308385,.1398444,.4908023],[.6449149,.7534113,.1282816,.6637504],[.5467325,.7534113,.365315,.66375],[.6527597,-.757565,0,.6716988],[.6564438,-.7429883,.1305748,.6750184],[.5565062,-.7429884,.3718456,.6750186],[.4005096,.8241261,.4005097,.58701],[.1398444,.9308385,.3376142,.4908024],[.365315,.7534113,.5467325,.6637497],[.1282816,.7534113,.6449149,.6637501],[.4615709,-.7575651,.4615707,.6716992],[.3718455,-.7429884,.5565062,.6750189],[.1305748,-.7429883,.6564438,.6750184],[0,.8241262,.5664062,.5870091],[-.1398444,.9308385,.3376142,.4908025],[-.1282816,.7534113,.6449149,.6637504],[-.365315,.7534113,.5467324,.6637506],[0,-.757565,.6527597,.6716989],[-.1305748,-.7429883,.6564438,.675019],[-.3718456,-.7429884,.5565062,.6750191],[-.4005098,.8241262,.4005097,.5870093],[-.3376142,.9308385,.1398444,.4908025],[-.5467324,.7534113,.365315,.6637508],[-.6449149,.7534113,.1282816,.6637504],[-.4615709,-.757565,.4615709,.6716988],[-.5565062,-.7429885,.3718456,.6750176],[-.6564438,-.7429884,.1305748,.6750175],[-.5664063,.8241262,-1e-7,.5870094],[-.3376142,.9308385,-.1398445,.4908026],[-.6449149,.7534113,-.1282816,.6637501],[-.5467325,.7534113,-.365315,.6637499],[-.6527597,-.757565,0,.6716992],[-.6564438,-.7429884,-.1305749,.6750183],[-.5565062,-.7429884,-.3718456,.6750183],[-.4005096,.8241262,-.4005098,.5870095],[-.1398444,.9308384,-.3376143,.4908026],[-.3653149,.7534114,-.5467325,.66375],[-.1282814,.7534114,-.644915,.6637502],[-.4615708,-.7575651,-.4615708,.6716989],[-.3718455,-.7429884,-.5565062,.6750182],[-.1305747,-.7429885,-.6564438,.6750187],[0,.8241261,-.5664062,.5870093],[.1398444,.9308384,-.3376143,.4908026],[.1282816,.7534113,-.6449149,.6637501],[.365315,.7534114,-.5467325,.6637507],[0,-.757565,-.6527597,.6716989],[.1305749,-.7429884,-.6564438,.6750185],[.3718455,-.7429884,-.5565062,.6750187],[.4005098,.8241262,-.4005096,.5870094],[.3376143,.9308385,-.1398443,.4908026],[.5467326,.7534113,-.3653148,.66375],[.644915,.7534114,-.1282813,.6637504],[.4615706,-.7575651,-.4615709,.6716992],[.5565063,-.7429885,-.3718454,.6750186],[.6564438,-.7429885,-.1305745,.6750185]],mmPerUnit:.6499999761581421,diamondCarats:.00796800758689642},Vr={POSITION:L2,NORMAL:I2,indices:U2,extras:N2},G0=1.2999999523162842,W0=.00796800758689642,X0={coverage:"shoulders",rows:1,pitch:1.45,weight:.008,sizing:"graduated"},Tr=s=>G0*Math.cbrt(s/W0),F2=s=>W0*(s/G0)**3,Xc=.5,wr=.1,O2=.78,ms=Math.sqrt(3)/2,Io=s=>Math.hypot(s.x,s.y);function vs(s,e,t=!1){const n=[],i=[];for(let o=0;o<s.strands;o++)for(const c of[-1,1]){const l=[];for(let h=0;h<=12;h++)l.push(new L(...s.section(e,o,c,t?Math.PI-h*Math.PI/24:h*Math.PI/24)));n.push(l);const u=l.map(h=>h.z);i.push([Math.min(...u),Math.max(...u)])}const r=[];for(const[o,c]of i.sort((l,u)=>l[0]-u[0])){const l=r.at(-1);l&&o<=l[1]+1e-4?l[1]=Math.max(l[1],c):r.push([o,c])}function a(o){let c=null;for(const l of n)for(let u=1;u<l.length;u++){const h=l[u-1],d=l[u];if(o<Math.min(h.z,d.z)-1e-6||o>Math.max(h.z,d.z)+1e-6||Math.abs(d.z-h.z)<1e-8)continue;const f=(o-h.z)/(d.z-h.z),g=h.clone().lerp(d,f);(!c||Io(g)>Io(c))&&(c=g)}return c}return{islands:r,at:a}}function q0(s,e,t){const n=s.islands.map(([r,a])=>({lo:r,hi:a,n:0}));for(let r=0;r<e.rows;r++){let a,o=-1/0;for(const c of n){const l=(c.hi-c.lo-2*Xc-c.n*ms*wr)/(1+c.n*ms);l>o+1e-4&&(a=c,o=l)}a.n++}const i=[];for(const{lo:r,hi:a,n:o}of n){const c=a-r-2*Xc,l=Math.max(0,Math.min(t,(c-(o-1)*ms*wr)/(1+(o-1)*ms)));for(let u=0;u<o;u++){const h=l>=O2&&(e.sizing==="graduated"||l>=t-.001);i.push({valid:h,d:l,z:(a+r)/2+(u-(o-1)/2)*(l+wr)*ms})}}return i}function B2(s,e,t,n,i,r){const a=Array.from({length:e.rows},()=>[]),o=Math.ceil(48*i/(Math.PI/2));for(let c=0;c<=o;c++){const l=r*xt.lerp(n,i,c/o),u=vs(s,l);for(const[h,d]of q0(u,e,t).entries()){const f=u.at(d.z)??new L(...s.section(l,0,1,.48)),g=a[h].at(-1),_=g?g.distance+g.p.distanceTo(f):0;a[h].push({a:l,p:f,distance:_})}}return a.map(c=>({length:c.at(-1).distance,angle(l){const u=c.findIndex(f=>f.distance>=l);if(u<=0)return(u===0?c[0]:c.at(-1)).a;const h=c[u-1],d=c[u];return xt.lerp(h.a,d.a,(l-h.distance)/(d.distance-h.distance))}}))}function k2(s,e,t,n,i,r){const a=[],o=[],c=[],l=s.coverage==="shoulders"||!s.coverage;if(s.coverage==="full"){const f=e[0].map((_,m)=>_.length+e[1][m].length),g=Math.floor(Math.min(...f)/t);if(r<i&&g>0)for(let _=0;_<s.rows;_++){const m=f[_]/g,p=_%2*.5;c.push(m);for(let x=0;x+p<=g;x++){const y=(x+p)*m,M=y<=e[1][_].length?1:0,w=M?y:Math.max(0,f[_]-y),A=M?x:g-x-_%2;a.push({a:e[M][_].angle(w),side:M,i:A,row:_,order:x})}}return{positions:a,angles:o,max:0,count:0,rowPitches:c}}const u=Math.min(...e.map(f=>f[0].length)),h=r>=i?0:Math.max(0,Math.min(l?14:1/0,1+Math.floor((u-n/2)/t))),d=l?Math.min(s.pave,h):h;for(let f=0;f<h;f++)o.push(Math.abs(e[1][0].angle(f*t)));for(const[f,g]of e.entries())for(let _=0;_<d;_++)for(let m=0;m<s.rows;m++){const p=(_+m%2*.5)*t;p+n/2<=g[m].length&&a.push({a:g[m].angle(p),side:f,i:_,row:m})}return{positions:a,angles:o,max:h,count:d,rowPitches:[t]}}function La(s,e,t){const n=Tr(e.weight),i=Math.max(e.pitch,n+wr),r=e.coverage==="full"?Math.PI:e.coverage==="threeQuarter"?3*Math.PI/4:Math.PI/2,a=[-1,1].map(f=>B2(s,e,n,t,r,f)),{positions:o,angles:c,max:l,count:u,rowPitches:h}=k2(e,a,i,n,r,t),d=[];for(const{a:f,side:g,i:_,row:m,order:p}of o){const x=vs(s,f),y=q0(x,e,n)[m];if(!y.valid)continue;const{d:M,z:w}=y,A=x.at(w),C=x.at(w-.025),D=x.at(w+.025);if(!A||!C||!D)continue;const S=vs(s,f+.002).at(w),b=vs(s,f-.002).at(w);if(!S||!b)continue;const R=S.sub(b).normalize(),U=D.sub(C).normalize(),O=U.clone().cross(R).normalize();O.dot(A.clone().setZ(0))<0&&O.negate(),U.crossVectors(R,O).normalize();const V=vs(s,f,!0).at(w);!V||A.clone().sub(V).dot(O)<M*.55+.25||![-.44,.44].every(B=>{const q=A.clone().addScaledVector(U,M*B),z=x.at(q.z);return z&&z.sub(q).dot(O)>-M*.22})||d.some(B=>B.p.distanceTo(A)<(B.d+M)/2+.07)||d.push({i:_,row:m,side:g,a:f,p:A,d:M,along:R,across:U,normal:O,order:p,id:_<50?m*100+2*_+g:300+6*(_-50)+2*m+g})}return{seats:d,requested:o.length,rowPitches:h,start:t,max:l,angles:c,pitchMm:h[0]??i,pitch:i/Io(new L(...s.section(t,0,1,0))),count:u}}const z2=[[0,.55],[.24,.65],[.47,.83],[.65,.98],[.74,1],[.84,.93],[.92,.75],[.975,.44],[1,0]],H2=new $o(z2.map(([s,e])=>new _e(e,s)),14);function V2(s){const e=[],t=new Map;for(const r of s){const a=r.order===void 0?r.side+":"+r.row:"wrap:"+r.row;t.has(a)||t.set(a,[]),t.get(a).push(r)}function n(r,a){const o=a.clone().sub(r.p);o.addScaledVector(r.normal,-o.dot(r.normal)).normalize();const l=r.p.clone().addScaledVector(o,r.d*.468).addScaledVector(r.normal,r.d*.053).clone().sub(a),u=l.length();l.normalize();const h=l.clone().cross(o).normalize(),d=l.clone().cross(h).normalize(),f=new Ue().makeBasis(d,l,h).scale(new L(r.d*.09,u,r.d*.08)).setPosition(a);e.push(f)}function i(r,a){for(const o of[-1,1]){const c=r.along.clone().multiplyScalar(a*.8).addScaledVector(r.across,o*.6);n(r,r.p.clone().addScaledVector(c,.53*r.d).addScaledVector(r.normal,-.12*r.d))}}for(const r of t.values()){const a=r[0].order!==void 0||r[0].side?1:-1;i(r[0],-a);for(let o=1;o<r.length;o++){const c=r[o-1],l=r[o],u=c.p.distanceTo(l.p)-(c.d+l.d)/2;if((l.order??l.i)!==(c.order??c.i)+1||u>.32*Math.min(c.d,l.d)){i(c,a),i(l,-a);continue}for(const h of[-1,1]){const d=Math.min(c.d,l.d),f=c.normal.clone().add(l.normal).normalize(),g=l.p.clone().sub(c.p);g.addScaledVector(f,-g.dot(f)).normalize();const _=g.clone().cross(f).normalize(),m=h*.19*d,p=(w,A)=>w.p.clone().addScaledVector(_,m).addScaledVector(g,A*Math.sqrt((w.d*.48)**2-m**2)),x=p(c,1),y=p(l,-1),M=x.clone().lerp(y,.5).addScaledVector(f,-.115*d);e.push(new Ue().makeBasis(g,f,_).scale(new L(Math.max(.075*d,x.distanceTo(y)*.56),.19*d,.08*d)).setPosition(M))}}i(r.at(-1),a)}return e}const Y0=Math.PI*2,hi=xt.smoothstep,G2={width:[1.6,6],thickness:[1.4,3.4],front:[1.6,6.5],pave:[0,14],pitch:[.9,3.5],weight:[.002,.075],rows:[1,3]};function gr(s){const e=s.fit,t=e.mesh.geometry.attributes.position.array;let n=0,i=1/0,r=0;for(let c=0;c<t.length;c+=3){if(t[c+1]>=0||Math.abs(t[c])>.7)continue;const l=Math.hypot(t[c],t[c+1]);i=Math.min(i,l),r=Math.max(r,l),n=Math.max(n,2*Math.abs(t[c+2]))}const a=(c,l)=>xt.clamp(Math.round(c*10)/10,...G2[l]),o=s.state.setting;return{...X0,...o==="cluster"?{weight:.004,pitch:1.16}:{},width:a(n,"width"),thickness:a(r-i,"thickness"),front:a(o==="dome"?5.6:o==="knife"?3.6:Math.max(2.7,n),"front"),shape:{knife:"knife",eastwest:"flat",dome:"domed"}[o]||"round",shoulders:o==="split"?"split":"straight",finish:"polished",edge:"plain",pave:Math.min(14,e.stones.filter(c=>c.userData.role==="pave").length/2)}}function Ia(s,e,t){const n=e.shoulders==="split",i=n?1:{cable:2,interlace:2,double:2,marquise:2,fluted:5}[s]||1;function r(a,o,c,l){const u=Math.abs(a),h=1-hi(u,e.shoulders==="flare"?.62:.38,e.shoulders==="taper"?1.85:2.55),d=Math.max(2.6*(1-hi(u,.15,.65)),xt.lerp(e.width,n?Math.max(3.4,e.front):e.front,h)),f=xt.lerp(e.thickness,Math.max(1.85,e.thickness),h);let g=d,_=f,m=0,p=0,x=0;const y=o?1:-1,M=hi(u,.12,.55);i===2?(g*=.58,s==="cable"?(m=y*d*.21*Math.sin(12*a),p=y*f*.18*Math.cos(12*a),_*=.75):s==="interlace"?(m=y*.27*d*Math.cos(3*a),p=y*.15*f*Math.sin(3*a),_*=.8):s==="marquise"?m=y*d*(.09+.3*Math.sin(3*a)**2):m=y*d*.25):i===5&&(g*=.32,m=(o-2)*d*.17,_*=1-.07*Math.abs(o-2)),s==="wishbone"&&(m+=1.9*Math.exp(-(a*a)/.15)-.97*Math.exp(-(a*a)/.98)),s==="bypass"&&(m+=1.35*Math.sin(2*a)*Math.exp(-a*a/.94),p+=.65*Math.exp(-a*a/.35)),s==="ribbon"&&(x=.68*Math.sin(3*a)*M);const w=n?(1-hi(u,.75,1.65))*hi(u,.04,.4):0,A=hi(w,.4,1)*Math.max(0,Math.min(.5,1-2.1/g)),C=Math.sin(l),D=l<=Math.PI/2,S=e.shape==="flat"?6:e.shape==="domed"&&!D?5:2;let b=Math.pow(Math.max(0,1-Math.pow(C,S)),1/S);if(e.shape==="knife"&&D&&(b=Math.pow(Math.max(0,1-C*C/(.07+.93*C)),.8)),e.edge==="bevel"&&(b=Math.min(b,(1-C)*2.1+.11)),w>0){const H=Math.min(1,C/.56);b*=xt.lerp(1,Math.sqrt(Math.max(0,1-(1-H)**2)),hi(w,0,.4))}const R=c*(A+(1-A)*C)*g/2,U=(D?1:-1)*b*_/2,O=t+f/2+p+U*Math.cos(x)-R*Math.sin(x),V=m+R*Math.cos(x)+U*Math.sin(x);return[O*Math.sin(a),O*Math.cos(a),V]}return{strands:i,section:r}}function W2(s){const e=[],t=[],n=[];for(let h=0;h<s.strands;h++)for(const d of[-1,1]){const f=e.length/3;for(let g=0;g<=192;g++){const _=(g/192-.5)*Y0;for(let m=0;m<=20;m++){if(e.push(...s.section(_,h,d,m/20*Math.PI)),t.push(g/192*12,d*m/20),g===192||m===20)continue;const p=f+g*21+m,x=p+20+1;d===1?n.push(p,p+1,x,x,p+1,x+1):n.push(p,x,p+1,x,x+1,p+1)}}}const a=new Lt;a.setAttribute("position",new pt(e,3)),a.setAttribute("uv",new pt(t,2)),a.setIndex(n),a.computeVertexNormals();const o=a.attributes.normal.array,c=new Map,l=21,u=193*l;for(let h=0;h<s.strands;h++)for(let d=0;d<2;d++)for(let f=0;f<=192;f++)for(let g=0;g<=20;g++){if(f!==0&&f!==192&&g!==0&&g!==20)continue;const _=(h*2+d)*u+f*l+g,m=e.slice(_*3,_*3+3).map(p=>Math.round(p*1e5)).join(",");c.has(m)||c.set(m,[]),c.get(m).push(_)}for(const h of c.values()){if(h.length<2)continue;const d=new L;for(const f of h)d.add(new L().fromArray(o,f*3));if(!(d.lengthSq()<1e-5)){d.normalize();for(const f of h)d.toArray(o,f*3)}}return a}function X2(s){const t=new Uint8Array(65536);let n=53;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:65},()=>[i()*128,i()*128,6+i()*9]),a=Array.from({length:128},()=>i());for(let c=0;c<128;c++)for(let l=0;l<128;l++){let u=.5;if(s==="brushed")u=.24+.5*a[c]+.18*a[(c+Math.round(1.5*Math.sin(l/128*Y0))+128)%128]+.08*i();else for(const[d,f,g]of r){const _=Math.min(Math.abs(d-l),128-Math.abs(d-l)),m=Math.min(Math.abs(f-c),128-Math.abs(f-c));u=Math.min(u,.52-.48*Math.max(0,1-(_*_+m*m)/(g*g))**2)}const h=(c*128+l)*4;t[h]=t[h+1]=t[h+2]=Math.round(255*u),t[h+3]=255}const o=new Ns(t,128,128);return o.wrapS=o.wrapT=ei,o.generateMipmaps=!0,o.minFilter=Ht,o.magFilter=_t,o.needsUpdate=!0,o}const Ua=20,qc=Array.from({length:Ua},(s,e)=>[Math.cos(2*Math.PI*e/Ua),Math.sin(2*Math.PI*e/Ua)]);function q2(s,e){if(!e.length)return s;const t=s.attributes.position,n=s.attributes.normal,i=s.attributes.uv,r=Array.from(t.array),a=Array.from(n.array),o=Array.from(i.array),c=[],l=new Map;for(const x of e)for(let y=Math.floor(x.p.y-x.d-1);y<=Math.floor(x.p.y+x.d+1);y++)l.has(y)||l.set(y,[]),l.get(y).push(x);function u(x,y,M,w){const A=r.length/3;return r.push(x.x,x.y,x.z),a.push(y.x,y.y,y.z),o.push(M,w),A}const h=x=>new L().fromArray(r,3*x),d=x=>new L().fromArray(a,3*x);function f(x,y,M){return u(h(x).lerp(h(y),M),d(x).lerp(d(y),M).normalize(),xt.lerp(o[2*x],o[2*y],M),xt.lerp(o[2*x+1],o[2*y+1],M))}function g(x){for(let y=2;y<x.length;y++)c.push(x[0],x[y-1],x[y])}function _(x,y){const M=U=>h(U).sub(y.p),w=.5*y.d+Math.min(.032,.038*y.d),A=new Map;function C(U){if(!A.has(U)){const O=M(U);A.set(U,[O.dot(y.along),O.dot(y.across)])}return A.get(U)}const D=x.map(C),S=w*1.02;for(const U of[0,1])if(D.every(O=>O[U]>S)||D.every(O=>O[U]<-S))return[x];const b=[];let R=x;for(const[U,O]of qc){const V=z=>{const[$,te]=C(z);return $*U+te*O-w},H=R.map(V);if(H.every(z=>z>0))return[x];if(H.every(z=>z<=0))continue;const B=[],q=[];for(let z=0;z<R.length;z++){const $=(z+1)%R.length,te=R[z],de=R[$],me=H[z],Ae=H[$];if((me<=0?B:q).push(te),me<0&&Ae>0||me>0&&Ae<0){const Xe=f(te,de,me/(me-Ae));B.push(Xe),q.push(Xe)}else me===0&&q.push(te)}if(q.length>=3&&b.push(q),R=B,R.length<3)return b}for(let U=0;U<R.length;U++){const O=R[U],V=R[(U+1)%R.length],H=C(O),B=C(V),q=qc.find(([it,P])=>Math.abs(H[0]*it+H[1]*P-w)<1e-5&&Math.abs(B[0]*it+B[1]*P-w)<1e-5);if(!q||Math.hypot(H[0]-B[0],H[1]-B[1])<1e-6)continue;const z=y.along.clone().multiplyScalar(-q[0]).addScaledVector(y.across,-q[1]),$=(it,P,rt,Ne)=>u(y.p.clone().addScaledVector(y.along,it[0]*P).addScaledVector(y.across,it[1]*P).addScaledVector(y.normal,rt*y.d),Ne,it[0],it[1]),te=z.clone().addScaledVector(y.normal,.78).normalize(),de=u(h(O),te,...H),me=u(h(V),te,...B),Ae=.5*y.d/w,Xe=$(H,Ae,-.055,te),Ve=$(B,Ae,-.055,te);c.push(de,me,Ve,de,Ve,Xe);const j=$(H,.96,-.15,z),Z=$(B,.96,-.15,z);c.push(Xe,Ve,Z,Xe,Z,j);const he=z.clone().addScaledVector(y.normal,1.1).normalize(),Re=$(H,.96,-.15,he),ve=$(B,.96,-.15,he),We=$([0,0],0,-.55,he);c.push(Re,ve,We)}return b}const m=s.index.array;for(let x=0;x<m.length;x+=3){const y=m[x],M=m[x+1],w=m[x+2],A=t.getX(y),C=t.getY(y),D=t.getZ(y);let S;for(const b of l.get(Math.floor(C))||[]){const R=b.d*.72+.9;if(Math.abs(A-b.p.x)>R||Math.abs(C-b.p.y)>R||Math.abs(D-b.p.z)>R||n.getX(y)*b.normal.x+n.getY(y)*b.normal.y+n.getZ(y)*b.normal.z<.08)continue;const U=(A-b.p.x)*b.normal.x+(C-b.p.y)*b.normal.y+(D-b.p.z)*b.normal.z;U<-.42*b.d||U>.5*b.d||(S=(S??[[y,M,w]]).flatMap(O=>_(O,b)))}if(S)for(const b of S)g(b);else c.push(y,M,w)}const p=new Lt;return p.setAttribute("position",new pt(r,3)),p.setAttribute("normal",new pt(a,3)),p.setAttribute("uv",new pt(o,2)),p.setIndex(c),p.computeBoundingSphere(),p}const j0=1,Na=new L,_r=new Ue,Ls=new Lt;Ls.setAttribute("position",new pt(Vr.POSITION,3));Ls.setAttribute("normal",new pt(Vr.NORMAL,3));Ls.setIndex(Vr.indices);const Y2=new Jo(1,16,12),Fa=new Map;function j2(s){const e=O0(new Uint8Array(s)),t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint32(4,!0),i=t.getUint32(8,!0);if(t.getUint32(0,!0)!==826557768||e.length!==12+22*n+2*i)throw Error("Invalid setting head");const r=new Int16Array(e.buffer,e.byteOffset+12,11*n),a=new Float32Array(3*n),o=new Float32Array(3*n);for(let u=0;u<n;u++)for(let h=0;h<3;h++)a[3*u+h]=r[11*u+h]*.001,o[3*u+h]=r[11*u+3+h]/32767;const c=new Lt;c.setAttribute("position",new At(a.slice(),3)),c.setIndex(new At(new Uint16Array(e.buffer,e.byteOffset+12+n*22,i),1)),c.computeVertexNormals();const l=c.attributes.normal.array;for(let u=0;u<o.length;u++)o[u]-=l[u];return{geo:c,rest:a,normal:o,raw:r}}function Yc(s,e){if(s.scale===e.scale&&s.profile===e.profile)return;const{geo:t,rest:n,normal:i,raw:r}=s,a=t.attributes.position,o=e.mesh.geometry.attributes.position.array;for(let l=0;l<a.count;l++){const u=11*l,h=3*(r[u+6]&65535),d=3*(r[u+7]&65535),f=3*(r[u+8]&65535),g=r[u+9]/1e4,_=r[u+10]/1e4;for(let m=0;m<3;m++)a.array[l*3+m]=n[l*3+m]+g*(o[h+m]-e.rest[h+m])+_*(o[d+m]-e.rest[d+m])+(1-g-_)*(o[f+m]-e.rest[f+m])}t.computeVertexNormals();const c=t.attributes.normal.array;for(let l=0;l<c.length;l++)c[l]+=i[l];t.normalizeNormals(),t.computeBoundingSphere(),a.needsUpdate=!0,s.scale=e.scale,s.profile=e.profile,s.volume=rl(t)}class K2{constructor(e){this.studio=e,this.metal=new $i({metalness:1,roughness:.085}),this.gems=[],this.options=null,this.ticket=0}applyNativeFinish(e){if(this.nativeFinish)return;const t=e.mesh,n=t.geometry,i=n.getIndex(),r=new Float32Array(e.rest.length/3*2),a=(this.studio.model.userData.bandDiameter||16.5068)/2,o=gr(this.studio);for(let u=0;u<r.length/2;u++){const[h,d,f]=e.rest.subarray(u*3,u*3+3);r[2*u]=(Math.atan2(h,-d)/(2*Math.PI)+.5)*12,r[2*u+1]=Math.atan2(f/o.width,(Math.hypot(h,d)-a-o.thickness/2)/o.thickness)/(2*Math.PI)}const c=[],l=[];for(let u=0;u<i.count;u+=3){const h=i.getX(u),d=i.getX(u+1),f=i.getX(u+2);((e.rest[3*h+1]+e.rest[3*d+1]+e.rest[3*f+1])/3<9.9?l:c).push(h,d,f)}this.nativeFinish={mesh:t,index:i,uv:n.getAttribute("uv"),groups:n.groups.slice(),material:t.material},n.dispose(),n.setAttribute("uv",new At(r,2)),n.setIndex([...c,...l]),n.clearGroups(),n.addGroup(0,c.length,0),n.addGroup(c.length,l.length,1),t.material=[this.studio.bandMat,this.metal]}clearNativeFinish(){if(!this.nativeFinish)return;const{mesh:e,index:t,uv:n,groups:i,material:r}=this.nativeFinish,a=e.geometry;a.dispose(),a.setIndex(t),n?a.setAttribute("uv",n):a.deleteAttribute("uv"),a.groups=i,e.material=r,this.nativeFinish=null}clearGeometry(){if(this.clearNativeFinish(),this.surface=null,this.plan=null,this.preview=null,!!this.group){this.group.removeFromParent(),this.blank!==this.shank.geometry&&this.blank.dispose(),this.shank.geometry.dispose(),this.batches?.traverse(e=>{e.isInstancedMesh&&e.dispose()}),this.batches=null,this.grains?.dispose(),this.grains=null,this.beads?.dispose(),this.beads=null,this.group=null,this.gems=[],this.volume=null,this.studio.fit.mesh.visible=!0,this.studio.stones=this.studio.fit.stones;for(const e of this.studio.stones)e.visible=!0}}detach(){this.ticket++,this.clearGeometry(),this.head=null,this.options=null}async edit(e,t=!1){const n=this.studio,i=n.fit,r=++this.ticket;if(!e&&i.stones.some(h=>h.userData.role==="pave")){const h=gr(n),d=Ia(n.state.setting,h,(n.model.userData.bandDiameter||16.5068)/2);return h.pave=Math.min(h.pave,La(d,h,this.firstAngle(Tr(h.weight))).max),this.edit(h,!0)}if(this.preset=t,e&&(e={...X0,...e}),!e)return this.clearGeometry(),this.options=null,n.focusPick=null,i.scale=void 0,n.setGems(n.state.center,n.state.accent),!0;if(this.group&&this.options&&Object.keys(e).every(h=>h==="finish"||e[h]===this.options[h]))return this.options=e,this.refreshFinish(),n.invalidate(!0),!0;const a=gr(n);if(!a.pave&&Object.keys(a).every(h=>h==="finish"||a[h]===e[h]))return this.group&&(this.clearGeometry(),n.focusPick=null,i.scale=void 0,n.setGems(n.state.center,n.state.accent)),this.options=e,this.refreshFinish(),e.finish==="polished"?this.clearNativeFinish():this.applyNativeFinish(i),n.invalidate(!0),!0;if(this.group&&["width","front","thickness","shape","edge","shoulders"].every(h=>e[h]===this.options[h]))return this.options=e,this.plan=null,n.focusPick=null,this.refreshFinish(),n.setGems(n.state.center,n.state.accent),!0;i.headPromise||(i.headPromise=fetch(fi("assets/heads/"+n.state.setting+"-"+n.state.cut+".head")).then(h=>{if(!h.ok)throw Error("Setting head unavailable");return h.arrayBuffer()}).then(j2).catch(h=>{throw i.headPromise=null,h}));const o=await i.headPromise;if(r!==this.ticket||n.fit!==i)return!1;this.head=o,this.options=e,this.clearGeometry(),n.focusPick=null,Yc(o,i);const c=i.stones;n.stones=c.filter(h=>h.userData.role!=="pave"),c.forEach(h=>h.visible=h.userData.role!=="pave"),i.mesh.visible=!1,this.group=new Mn,n.model.add(this.group);const l=new yt(o.geo,n.bandMat);l.name="setting-head",l.userData.role="head",l.castShadow=!0,this.group.add(l),this.bore=(n.model.userData.bandDiameter||16.5068)/2;const u=Ia(n.state.setting,e,this.bore);return this.blank=W2(u),this.shank=new yt(this.blank,this.metal),this.shank.name="custom-shank",this.shank.userData.role="band",this.shank.castShadow=!0,this.group.add(this.shank),this.surface=u,this.refreshFinish(),n.setGems(n.state.center,n.state.accent),!0}refreshFinish(){const e=this.studio,t=this.options.finish,n=this.metal;n.color.copy(e.bandMat.color),n.envMap=e.bandMat.envMap,t!=="polished"&&!Fa.has(t)&&Fa.set(t,X2(t));const i=Fa.get(t)||null;!!n.bumpMap!=!!i&&(n.needsUpdate=!0),n.bumpMap=i,n.bumpScale=t==="brushed"?.014:.095,n.roughness={polished:e.polishRoughness,brushed:.34,hammered:.16}[t]}firstAngle(e){let t=.26;for(const n of this.studio.fit.stones){if(n.userData.role==="pave")continue;const i=Math.abs(Math.atan2(n.position.x,n.position.y)),r=n.geometry.boundingBox||(n.geometry.computeBoundingBox(),n.geometry.boundingBox),a=Math.max(r.max.x,-r.min.x)*n.scale.x;t=Math.max(t,i+Math.atan2(a+e/2+.18,Math.hypot(n.position.x,n.position.y)))}return t}row(){if(this.plan)return this.plan;const e=this.studio,t=e.fit;if(this.preview?.fit===t&&this.preview.scale===t.scale&&this.preview.profile===t.profile)return this.preview.plan;const n=this.options??gr(e),i=Ia(e.state.setting,n,(e.model.userData.bandDiameter||16.5068)/2),r=La(i,n,this.firstAngle(Tr(n.weight)));return this.preview={fit:t,scale:t.scale,profile:t.profile,plan:r},r}placeStones(e){const t=new Map(this.gems.map(n=>[n.userData.seatId,n]));this.gems=[];for(const n of e){const{id:i}=n;let r=t.get(i);r||(r=new yt(Ls,this.metal),r.userData={...Vr.extras,seatId:i},r.name="pave-"+i,r.layers.set(j0),r.matrixAutoUpdate=!1,this.group.add(r)),r.position.copy(n.p).addScaledVector(n.normal,-.055*n.d),r.scale.setScalar(n.d/2),r.userData.mmPerUnit=r.scale.x,r.userData.diamondCarats=F2(n.d),r.quaternion.setFromRotationMatrix(_r.makeBasis(n.along,n.normal,n.across)),t.delete(i),this.gems.push(r)}for(const n of t.values())n.userData.bandHidden=!0,n.removeFromParent();this.studio.stones=[...this.studio.fit.stones.filter(n=>n.userData.role!=="pave"),...this.gems]}syncBatches(){if(!this.group)return;this.batches||(this.batches=new Mn,this.group.add(this.batches));const e=new Map;for(const n of this.gems)n.visible&&(e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(n));const t=new Map(this.batches.children.map(n=>[n.material,n]));for(const[n,i]of e){let r=t.get(n);!r||r.instanceMatrix.count<i.length?(r=new Sr(Ls,n,i.length),r.raycast=()=>{},this.batches.add(r)):t.delete(n),r.count=i.length,i.forEach((a,o)=>{a.updateMatrix(),r.setMatrixAt(o,a.matrix)}),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere()}for(const n of t.values())n.removeFromParent(),n.dispose()}stonePoint(e,t=1,n=0){return this.surface.section(e,0,t,n)}layout(){if(!this.group)return;const e=this.studio,t=e.fit;Yc(this.head,t);const n=this.firstAngle(Tr(this.options.weight));if(this.plan?.start===n&&this.lastScale===t.scale&&this.lastProfile===t.profile)return;this.lastScale=t.scale,this.lastProfile=t.profile;const i=this.plan=La(this.surface,this.options,n);this.placeStones(i.seats),(e.focusPick?.object===this.shank||e.focusPick?.object.userData.bandHidden)&&(e.focusPick=null),this.shank.geometry!==this.blank&&this.shank.geometry.dispose(),this.shank.geometry=q2(this.blank,i.seats),this.grains&&(e.focusPick?.object===this.grains&&(e.focusPick=null),this.grains.removeFromParent(),this.grains.dispose(),this.grains=null);const r=V2(i.seats),a=[];let o=0;if(r.length&&(this.grains=new Sr(H2,e.bandMat,r.length),this.grains.name="pave-grains",this.grains.userData.role="band",this.grains.castShadow=!0,r.forEach((l,u)=>{this.grains.setMatrixAt(u,l),o+=Math.abs(l.determinant())*1.4}),this.grains.computeBoundingSphere(),this.group.add(this.grains)),this.options.edge==="beaded")for(let l=0;l<154;l++)for(const u of[-1,1]){const h=l/154*2*Math.PI-Math.PI,d=this.surface.section(h,u<0?0:this.surface.strands-1,u,1.19);a.push([...d,.125])}if(this.beads&&this.beads.count!==a.length&&(e.focusPick?.object===this.beads&&(e.focusPick=null),this.beads.removeFromParent(),this.beads.dispose(),this.beads=null),a.length){const l=this.beads??new Sr(Y2,e.bandMat,a.length);a.forEach(([u,h,d,f],g)=>{_r.makeScale(f,f,f),_r.setPosition(u,h,d),l.setMatrixAt(g,_r),o+=.5*4/3*Math.PI*f**3}),l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),l.castShadow=!0,l.name="band-beads",l.userData.role="band",l.parent||this.group.add(l),this.beads=l}this.shankVolume??=new WeakMap,this.shankVolume.has(this.shank.geometry)||this.shankVolume.set(this.shank.geometry,rl(this.shank.geometry)),this.volume=this.shankVolume.get(this.shank.geometry)+this.head.volume+o;const c=[this.shank.geometry.attributes.position.array,this.head.geo.attributes.position.array];for(const l of e.stones){if(l.userData.bandHidden)continue;l.updateMatrix();const u=l.geometry.attributes.position,h=new Float32Array(u.count*3);for(let d=0;d<u.count;d++)Na.fromBufferAttribute(u,d).applyMatrix4(l.matrix).toArray(h,d*3);c.push(h)}if(r.length){const l=[];for(const u of r){for(let h=0;h<8;h++)Na.set(Math.cos(h*Math.PI/4),.74,Math.sin(h*Math.PI/4)).applyMatrix4(u).toArray(l,l.length);Na.set(0,1,0).applyMatrix4(u).toArray(l,l.length)}c.push(l)}if(a.length){const l=[];for(const[u,h,d,f]of a)for(let g=0;g<16;g++)l.push(u,h+f*Math.cos(g*Math.PI/8),d+f*Math.sin(g*Math.PI/8));c.push(l)}t.restOnFloor(c[0],c.slice(1)),e.model.updateMatrixWorld(!0)}}class Z2{constructor(e,t,n,i,r,a){this.lib=t,this.rigs=n,this.poses=i,this.onFrame=r,this.onFocus=a,this.state={setting:"trilogy",cut:"emerald",carats:1.5,profile:"classic",center:"natural-diamond",accent:"natural-diamond",metal:"yellow-gold",rig:"softbox",rotation:0,exposure:1,aperture:0,spin:!1,tool:"orbit"},this.canvas=e,this.band=new K2(this),this.renderer=new hg({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,matchMedia("(pointer:coarse)").matches?2.5:2)),this.renderer.toneMapping=Qc,this.renderer.outputColorSpace=Tt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mn,this.renderer.shadowMap.autoUpdate=!1,this.scene=new kr,this.scene.background=new De("#dfdfd5"),this.camera=new Ft(29,1,.3,1400),this.controls=new Pg(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.11,this.controls.enablePan=!1,this.controls.minDistance=22,this.controls.maxDistance=150,this.controls.minPolarAngle=.05,this.controls.maxPolarAngle=Math.PI*.485,this.controls.autoRotateSpeed=1.7,this.controls.rotateSpeed=.8,this.lens=new P2(this.renderer,this.camera),this.assembly=new Mn,this.scene.add(this.assembly),this.model=null,this.stones=[],this.accentOverrides=new Map,this.materials=[],this.assets=new Map,this.lightCache=new Map,this.gltf=new Gg,this.hdr=new E2,this.texLoader=new E0;const o=matchMedia("(pointer:coarse)").matches||navigator.deviceMemory&&navigator.deviceMemory<=4;this.compactGPU=o,this.lens.compactGPU=o;const c=!o&&this.renderer.capabilities.maxCubemapSize>=2048&&this.renderer.capabilities.maxTextureSize>=2048&&this.renderer.extensions.has("EXT_color_buffer_float"),l=c?1536:Math.min(o?512:1024,this.renderer.capabilities.maxCubemapSize,Math.floor(this.renderer.capabilities.maxTextureSize/4));this.probeTarget=new Wi(l,{format:c?Fr:Zt,type:c?Nr:this.renderer.extensions.has("EXT_color_buffer_float")?Kt:Jt,generateMipmaps:!0,minFilter:Ht}),this.shoulderProbes=[0,1].map(()=>{const h=new Wi(l/2,{format:this.probeTarget.texture.format,type:this.probeTarget.texture.type,generateMipmaps:!0,minFilter:Ht}),d=new Ms(.06,190,h);return this.scene.add(d),{target:h,camera:d,stone:null}}),this.desktopMetal=c?new D2(2048):null,this.polishRoughness=c?.03:.085,this.metalTarget=this.desktopMetal?.capture??new Wi(l,{type:this.probeTarget.texture.type}),this.metalCamera=new Ms(.15,190,this.metalTarget),this.scene.add(this.metalCamera),this.prefilter=new Ro(this.renderer),this.metalReflection=null,this.probeCamera=new Ms(.12,190,this.probeTarget),this.scene.add(this.probeCamera),this.bandMat=new $i({metalness:1,roughness:this.polishRoughness}),this.desktopMetal?.apply(this.bandMat),this.desktopMetal?.apply(this.band.metal),this.scene.add(new ld(16777215,10590859,.6)),this.key=new T0(16777215,1.45),this.key.castShadow=!0;const u=this.key.shadow.camera;Object.assign(u,{left:-22,right:22,top:26,bottom:-22,near:.1,far:160}),this.key.shadow.mapSize.set(1024,1024),this.key.shadow.radius=10,this.key.shadow.blurSamples=10,this.key.shadow.bias=-28e-5,this.key.shadow.normalBias=.022,this.scene.add(this.key,this.key.target),this.emptyFloor=new Ns(new Uint8Array([0,0,0,255]),1,1),this.emptyFloor.needsUpdate=!0,this.causticMap=new Rg(this.renderer),this.floorUniforms={mask:{value:this.emptyFloor},causticMap:{value:this.causticMap.target.texture},origin:{value:new _e}},this.floorMat=new $i({color:"#ccc9c0",metalness:0,roughness:1,envMapIntensity:.33}),this.floorMat.onBeforeCompile=h=>{Object.assign(h.uniforms,this.floorUniforms),h.vertexShader=`varying vec2 floorPosition;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 floorPosition=(modelMatrix*vec4(position,1.)).xz;`),h.fragmentShader=`varying vec2 floorPosition;uniform sampler2D mask,causticMap;uniform vec2 origin;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 floorUV=(floorPosition-origin)/58.+.5;
        vec3 m=texture2D(mask,clamp(floorUV,0.,1.)).rgb;
        float edge=smoothstep(0.,.03,min(min(floorUV.x,1.-floorUV.x),min(floorUV.y,1.-floorUV.y)));
        float broad=exp(-dot(floorPosition-vec2(-10.,-3.),floorPosition-vec2(-10.,-3.))*.00031);
        diffuseColor.rgb*=mix(.79,1.045,broad);
        vec3 causticLight=vec3(0.);
        if(edge>0.){
          vec3 light=exp2(8.*texture2D(causticMap,floorUV).rgb)-1.;
          causticLight=edge*diffuseColor.rgb*light;
          diffuseColor.rgb*=1.-.72*edge*m.r;
        }
      `).replace("#include <opaque_fragment>",`outgoingLight+=causticLight;
#include <opaque_fragment>`)},this.ground=new yt(new vi(2200,2200),this.floorMat),this.ground.rotation.x=-Math.PI/2,this.ground.receiveShadow=!0,this.scene.add(this.ground),this.ray=new Td,this.ray.layers.enable(j0),this.ndc=new _e,this.focusPoint=new L(0,14,0),this.focusRole="center",this.revision=0,this.rigRevision=0,this.raf=0,this.moving=!1,this.frames=[],this.lastTime=0,this.lastStats=0,this.probeDirty=!0,this.lastProbe=0,this.controls.addEventListener("change",()=>this.invalidate()),this.controls.addEventListener("start",()=>{this.moving=!0,this.invalidate()}),this.controls.addEventListener("end",()=>{this.moving=!1,this.invalidate()}),this.connectPointer(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.reset(),this.resize(),document.addEventListener("visibilitychange",()=>{this.continuousFrame=!1,document.hidden||this.invalidate()})}resize(){const e=this.canvas.clientWidth,t=this.canvas.clientHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=xt.radToDeg(2*Math.atan(Math.tan(xt.degToRad(14.5))*Math.max(1,.9/(e/t)))),this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.invalidate()}reset(){this.assembly.position.set(0,0,0),this.controls.target.set(0,2.4,1.5),this.camera.position.set(-25,34,44),this.controls.update(),this.key.target.position.set(0,0,0),this.setAngle(this.state.rotation),this.floorUniforms.origin.value.set(0,0),this.focusCenter(),this.invalidate()}zoom(e){const t=this.camera.position.clone().sub(this.controls.target);this.camera.position.copy(this.controls.target).add(t.setLength(xt.clamp(t.length()*e,22,150))),this.controls.update(),this.invalidate()}async geometry(e,t){const n=e+"-"+t;if(!this.assets.has(n)){const i=Promise.all([this.gltf.loadAsync(fi("assets/rings/"+n+".glb")),this.texLoader.loadAsync(fi("assets/floors/"+n+".png")),this.texLoader.loadAsync(fi("assets/floors/"+n+"-transport.png")),fetch(fi("assets/fit/"+n+".fit")).then(async r=>{if(!r.ok)throw Error("Missing setting dimensions");return O0(new Uint8Array(await r.arrayBuffer())).buffer})]).then(([r,a,o,c])=>{for(const u of[a,o])u.flipY=!1,u.colorSpace=Nn,u.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());o.generateMipmaps=!1,o.minFilter=_t,o.anisotropy=1;const l=new Set;return r.scene.traverse(u=>{u.isMesh&&l.add(u.material)}),l.forEach(u=>u.dispose()),{scene:r.scene,floor:a,keyAtlas:o,binding:c}});this.assets.set(n,i),i.catch(()=>{this.assets.get(n)===i&&this.assets.delete(n)})}return this.assets.get(n)}async setDesign(e,t){const n=++this.revision,i=await this.geometry(e,t);if(n!==this.revision)return!1;this.state.setting!==e&&this.accentOverrides.clear(),Object.assign(this.state,{setting:e,cut:t});const r=this.band.preset?null:this.band.options;this.band.detach(),this.model&&this.assembly.remove(this.model),this.materials.forEach(l=>l.dispose()),this.materials=[],this.model=i.scene,this.focusPick=null,this.stones=[];const a=e+"-"+t,o=this.assets.get(a);for(this.assets.delete(a),this.assets.set(a,o);this.assets.size>2;){const[l,u]=this.assets.entries().next().value;this.assets.delete(l),u.then(h=>{h.floor.dispose(),h.keyAtlas.dispose(),h.fit?.headPromise?.then(f=>f.geo.dispose(),()=>{});const d=new Set;h.scene.traverse(f=>{f.isMesh&&d.add(f.geometry)}),d.forEach(f=>f.dispose())},()=>{})}const c=this.poses[a];return this.model.quaternion.fromArray(c.rotation),this.model.position.fromArray(c.translation),this.assembly.add(this.model),this.assembly.updateMatrixWorld(!0),this.model.traverse(l=>{if(!l.isMesh)return;const u=l.userData.role;l.frustumCulled=!0,u==="head"||u==="band"?(l.material=this.bandMat,l.castShadow=!0):this.stones.push(l)}),i.fit??=new Ag(this.model,this.stones,i.binding),this.fit=i.fit,this.fit.scale=void 0,this.ground.position.y=-.015,this.floorUniforms.mask.value=i.floor,this.causticMap.uniforms.atlas.value=i.keyAtlas,this.causticMap.uniforms.roles.value=this.stones.length>1?2:1,this.setGems(this.state.center,this.state.accent),this.focusCenter(),this.setMetal(this.state.metal),(r||this.fit.stones.some(l=>l.userData.role==="pave"))&&await this.band.edit(r),n!==this.revision?!1:(this.invalidate(!0),!0)}setProfile(e){["fine","classic","bold"].includes(e)&&(this.state.profile=e,this.setGems(this.state.center,this.state.accent),this.invalidate(!0))}setCarats(e){this.state.carats=xt.clamp(e,.5,3),this.setGems(this.state.center,this.state.accent),this.invalidate(!0)}fitCenter(e,t=!0){if(!this.fit)return;const n=this.fit.center,i=this.lib.gems.find(l=>l.id==="natural-diamond"),r=Math.cbrt(this.state.carats*i.density/(n.userData.diamondCarats*e.density)),a=this.fit.origins[this.fit.stones.indexOf(n)].clone().applyQuaternion(this.fit.nativePose.rotation).add(this.fit.nativePose.position);this.fit.apply(r,this.state.profile),this.band.layout(),t&&this.band.syncBatches();for(let l=0;l<2;l++){const u=this.stones.filter(d=>!d.userData.bandHidden&&d.userData.role!=="center"&&(d.position.x>0?1:0)===l),h=u.find(d=>d.userData.role==="side");this.shoulderProbes[l].stone=h??u[Math.floor(u.length/2)]??null}this.model.updateWorldMatrix(!0,!0);const o=n.getWorldPosition(new L).sub(this.assembly.position),c=this.causticMap.uniforms;if(c.centerScale.value=r,c.nativeAnchor.value.set(.5+a.x/58,.5+a.z/58),c.centerAnchor.value.set(.5+o.x/58,.5+o.z/58),this.causticMap.dirty=!0,n.material?.uniforms?.mmPerUnit&&(n.material.uniforms.mmPerUnit.value=n.scale.x),this.focusPick){const{object:l,face:u,barycoord:h}=this.focusPick,d=l.geometry.attributes.position,f=new L;if(this.focusPoint.fromBufferAttribute(d,u.a).multiplyScalar(h.x).addScaledVector(f.fromBufferAttribute(d,u.b),h.y).addScaledVector(f.fromBufferAttribute(d,u.c),h.z),l.isInstancedMesh){const g=new Ue;l.getMatrixAt(this.focusPick.instanceId,g),this.focusPoint.applyMatrix4(g)}l.localToWorld(this.focusPoint)}else this.focusCenter()}setMetal(e){const t=this.lib.metals.find(n=>n.id===e);t&&(this.state.metal=e,this.bandMat.color.fromArray(t.reflectance),this.band.options&&this.band.refreshFinish(),this.invalidate(!0))}setGems(e,t){this.state.center=e,this.state.accent=t;const n=[e,t].map(a=>this.lib.gems.find(o=>o.id===a)),i=[];this.fitCenter(n[0],!1);const r=new Map;for(const a of this.stones){const o=a.userData.role==="center",c=this.accentOverrides.get(a.name)&&!o?this.lib.gems.find(d=>d.id===this.accentOverrides.get(a.name)):n[o?0:1];!a.userData.bandHidden&&!o&&this.accentOverrides.size&&i.push({gem:c,area:a.scale.x**2});const l=a.userData.seatId!==void 0?a.userData.seatId%2:a.position.x>0?1:0,u=a.geometry.uuid+(o?"center":l)+c.id;let h=r.get(u);h||(h=this.materials.find(d=>d.userData.key===u),h||(h=C2(a,o,o?this.probeTarget.texture:this.shoulderProbes[l].target.texture),h.userData.key=u,this.materials.push(h)),h.uniforms.mmPerUnit.value=a.userData.mmPerUnit,R2(h,c),r.set(u,h)),a.material=h,a.onBeforeRender=(d,f,g)=>{h.uniforms.mmPerUnit.value=a.userData.mmPerUnit,g.getWorldPosition(h.uniforms.localEye.value),a.worldToLocal(h.uniforms.localEye.value),h.uniforms.worldAxes.value.setFromMatrix4(a.matrixWorld),h.uniformsNeedUpdate=!0}}this.band.syncBatches(),this.causticMap.setGems(n,i),this.materials=this.materials.filter(a=>r.has(a.userData.key)?!0:(a.dispose(),!1)),this.invalidate(!0)}async setLight(e){const t=++this.rigRevision,n=this.rigs.find(a=>a.id===e);if(!this.lightCache.has(e)){const a=this.hdr.loadAsync(fi(this.compactGPU?n.compactEnvironment??n.environment:n.environment)).then(o=>(o.mapping=Ar,o));this.lightCache.set(e,a),a.catch(()=>{this.lightCache.get(e)===a&&this.lightCache.delete(e)})}const i=await this.lightCache.get(e);if(t!==this.rigRevision)return!1;const r=this.lightCache.get(e);for(this.lightCache.delete(e),this.lightCache.set(e,r);this.lightCache.size>2;){const[a,o]=this.lightCache.entries().next().value;this.lightCache.delete(a),o.then(c=>c.dispose(),()=>{})}return this.state.rig=e,this.activeRig=n,this.env=i,this.scene.environment=i,this.scene.background=new De(n.backgroundColor),this.scene.fog=new Xo(n.backgroundColor,93,230),this.floorMat.color.set(n.stageColor),this.key.color.set(e==="window"?"#f2f6ff":e==="gallery"?"#ffe2af":"#fffaf2"),this.key.intensity=e==="window"?.65:e==="darkfield"?.35:1.1,this.causticMap.uniforms.gain.value=e==="window"?4:e==="darkfield"?5:e==="spotlights"?13:e==="gallery"?8:7,this.causticMap.uniforms.sourceTint.value.copy(this.key.color),this.setAngle(this.state.rotation),this.setExposure(this.state.exposure),!0}setExposure(e){this.state.exposure=e,this.renderer.toneMappingExposure=e*(this.activeRig?.exposure??1),this.invalidate()}setAngle(e){this.state.rotation=e;const t=e*Math.PI/180+(this.activeRig?.rotationY??0);this.scene.environmentRotation.y=t,this.causticMap.dirty=!0,this.causticMap.uniforms.sector.value=xt.euclideanModulo((t-.8)/(Math.PI/4),8),this.key.position.set(Math.cos(t-.8)*56,32,Math.sin(t-.8)*56).add(this.assembly.position),this.key.target.position.copy(this.assembly.position),this.invalidate(!0)}focusCenter(){this.focusPick=null;const e=this.stones.find(t=>t.userData.role==="center");if(e){const t=e.userData.planes.find(n=>n[1]>.9999);e.geometry.boundingBox||e.geometry.computeBoundingBox(),this.focusPoint.set(0,t?.[3]??e.geometry.boundingBox.max.y,0),e.localToWorld(this.focusPoint)}this.focusRole="center",this.onFocus("Center stone"),this.invalidate()}setTool(e){this.state.tool=e,this.controls.enabled=e==="orbit",this.canvas.dataset.tool=e,this.invalidate()}connectPointer(){const e=this.canvas,t=new Un(new L(0,1,0),0);let n=null;const i=l=>{const u=e.getBoundingClientRect();this.ndc.set(2*(l.clientX-u.left)/u.width-1,1-2*(l.clientY-u.top)/u.height),this.ray.setFromCamera(this.ndc,this.camera)},r=l=>(i(l),this.model?this.ray.intersectObject(this.model,!0).find(u=>u.object.visible):null),a=new Set;let o;e.addEventListener("pointerdown",l=>{a.add(l.pointerId),o=a.size===1&&l.button===0&&this.state.tool==="orbit"?[l.clientX,l.clientY]:null}),e.addEventListener("pointermove",l=>{o&&Math.hypot(l.clientX-o[0],l.clientY-o[1])>7&&(o=null)}),e.addEventListener("pointerup",l=>{if(a.delete(l.pointerId),o&&!a.size&&this.state.tool==="orbit"&&!this.tryingOn&&Math.hypot(l.clientX-o[0],l.clientY-o[1])<=7){let u=r(l);if(!u&&l.pointerType==="touch"){for(const[h,d]of[[0,-4],[-4,0],[4,0],[0,4]])if(u=r({clientX:l.clientX+h,clientY:l.clientY+d}),u)break}u&&this.onPart?.(u,l.pointerType)}o=null});for(const l of["pointercancel","lostpointercapture"])e.addEventListener(l,u=>{a.delete(u.pointerId),a.size||(o=null)});e.addEventListener("pointerdown",l=>{if(l.button!==0||this.state.tool==="orbit")return;const u=r(l);if(this.state.tool==="focus"){u&&(this.focusPick=u,this.focusPoint.copy(u.point),this.focusRole="picked",this.onFocus("Picked surface"),this.invalidate());return}t.constant=-this.ground.position.y;const h=new L;this.ray.ray.intersectPlane(t,h)&&(n={id:l.pointerId,origin:this.assembly.position.clone(),point:h},e.setPointerCapture(l.pointerId))}),e.addEventListener("pointermove",l=>{if(n?.id!==l.pointerId)return;i(l);const u=this.ray.ray.intersectPlane(t,new L);if(!u)return;const h=n.origin.clone().add(u.sub(n.point));h.x=xt.clamp(h.x,-18,18),h.z=xt.clamp(h.z,-18,18),h.y=0;const d=h.clone().sub(this.assembly.position);this.focusPoint.add(d),this.assembly.position.copy(h),this.floorUniforms.origin.value.set(h.x,h.z),this.key.position.add(d),this.key.target.position.copy(h),this.renderer.shadowMap.needsUpdate=!0,this.invalidate()});const c=()=>{n=null};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("wheel",l=>{this.state.tool!=="orbit"&&(l.preventDefault(),this.zoom(Math.exp(Math.sign(l.deltaY)*.09)))},{passive:!1})}updateProbe(){if(!this.env||!this.model)return;this.stones.find(i=>i.userData.role==="center").getWorldPosition(this.probeCamera.position);const t=this.scene.background,n=this.scene.fog;this.scene.background=this.env,this.scene.backgroundRotation.copy(this.scene.environmentRotation),this.scene.fog=null,this.desktopMetal?.pause(),this.band.metal.envMap=null,this.bandMat.envMap=null,this.bandMat.needsUpdate=!0,this.band.batches&&(this.band.batches.visible=!1);for(const i of this.stones)i.visible=!1;this.probeCamera.update(this.renderer,this.scene);for(const i of this.shoulderProbes)i.stone&&(i.stone.getWorldPosition(i.camera.position),i.camera.update(this.renderer,this.scene));for(const i of this.stones)i.visible=!i.userData.bandHidden;this.band.batches&&(this.band.batches.visible=!0),this.metalCamera.position.copy(this.assembly.position).add(new L(0,4,0)),this.ground.visible=this.reflectViewingSurface===!0,this.metalCamera.update(this.renderer,this.scene),this.ground.visible=!0,this.metalReflection=this.desktopMetal?this.desktopMetal.filter(this.renderer,this.prefilter,this.metalReflection):this.prefilter.fromCubemap(this.metalTarget.texture,this.metalReflection),this.bandMat.envMap=this.metalReflection.texture,this.bandMat.needsUpdate=!0,this.band.options&&this.band.refreshFinish(),this.scene.background=t,this.scene.fog=n}invalidate(e=!1){e&&(this.probeDirty=!0,this.editingBand||(this.renderer.shadowMap.needsUpdate=!0)),this.lens.resetHistory(),this.scheduleFrame()}captureImage(e=!1,t){return new Promise((n,i)=>{if(this.snapshot||this.tryingOn){i(new Error("Capture unavailable"));return}this.snapshot={resolve:n,reject:i,preview:e,readState:t,model:this.model},e?(cancelAnimationFrame(this.raf),this.frame(performance.now())):this.scheduleFrame()})}scheduleFrame(){!this.raf&&!document.hidden&&(this.raf=requestAnimationFrame(e=>this.frame(e)))}frame(e){if(this.raf=0,this.snapshot&&(this.tryingOn||this.snapshot.model!==this.model)&&(this.snapshot.reject(new Error("Studio view changed")),this.snapshot=null),this.tryingOn)return;const t=e-this.lastTime;this.lastTime=e,this.controls.autoRotate=this.state.spin&&!this.snapshot,this.causticMap.update();const n=!this.snapshot&&this.controls.update(Math.min(t/1e3,.06));!this.editingBand&&this.probeDirty&&this.model&&this.env&&e-this.lastProbe>65&&(this.updateProbe(),this.lens.resetHistory(),this.probeDirty=!1,this.lastProbe=e),this.camera.updateMatrixWorld();const i=-this.focusPoint.clone().applyMatrix4(this.camera.matrixWorldInverse).z;if(this.selectedPart){const{object:a,anchor:o,mark:c}=this.selectedPart,l=a.localToWorld(o.clone()).project(this.camera),u=this.canvas.getBoundingClientRect();c.style.left=u.left+(.5+l.x*.5)*u.width+"px",c.style.top=u.top+(.5-l.y*.5)*u.height+"px"}this.onBandFrame?.();const r=this.lens.draw(this.scene,i,this.state.aperture,!this.snapshot&&(n||this.state.spin||this.moving));if(this.snapshot&&(this.snapshot.preview||!r&&!this.probeDirty)){const{resolve:a,reject:o,preview:c,readState:l}=this.snapshot,u=l?.();this.snapshot=null;let h=this.canvas;if(c){const d=Math.min(1,960/Math.max(h.width,h.height)),f=document.createElement("canvas");f.width=Math.max(1,Math.round(h.width*d)),f.height=Math.max(1,Math.round(h.height*d));const g=f.getContext("2d");g.imageSmoothingQuality="high",g.drawImage(h,0,0,f.width,f.height),h=f}h.toBlob(d=>d?a(l?{blob:d,state:u}:d):o(new Error("Image encoding failed")),c?"image/jpeg":"image/png",c?.79:void 0)}this.continuousFrame&&t>0?this.frames.push(t):this.frames=[],this.frames.length>90&&this.frames.shift(),e-this.lastStats>350&&this.frames.length>5&&(this.onFrame(1e3*this.frames.length/this.frames.reduce((a,o)=>a+o,0)),this.lastStats=e),this.continuousFrame=!!(r||n||this.state.spin||this.moving||!this.editingBand&&this.probeDirty&&this.env&&this.model),this.continuousFrame&&this.scheduleFrame()}}const $2="Direction-averaged D65 transmission over 4 mm, swatches over 8 mm; reference-size settings",J2=[{id:"round",name:"Round brilliant"},{id:"emerald",name:"Emerald"},{id:"oval",name:"Oval"},{id:"princess",name:"Princess"},{id:"pear",name:"Pear"},{id:"cushion",name:"Cushion"},{id:"asscher",name:"Asscher"},{id:"marquise",name:"Marquise"},{id:"radiant",name:"Radiant"},{id:"baguette",name:"Baguette"},{id:"trillion",name:"Trillion"},{id:"rose",name:"Rose"},{id:"old-mine",name:"Old mine"},{id:"old-european",name:"Old European"},{id:"hexagon",name:"Hexagon step"},{id:"kite",name:"Kite step"},{id:"portuguese",name:"Portuguese"},{id:"checkerboard",name:"Checkerboard"}],Q2=JSON.parse('[{"absorption":[0.0003831,0.0012792,0.0060739],"color":"#fffefa","density":3.52,"dispersion":0.044,"family":"Diamond","id":"natural-diamond","ior":2.4170001,"name":"Diamond","opticalDensity":[[0.0003829,0.0012776,0.006073],[0.0015323,0.0051168,0.0242958],[0.0045727,0.0154139,0.0729188],[0.0113207,0.0388668,0.1825107]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":3.52,"dispersion":0.044,"family":"Diamond","id":"lab-diamond","ior":2.4170001,"name":"Laboratory-grown diamond","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0.0219625,0.0801358,0.3679399],"color":"#eabf31","density":3.52,"dispersion":0.044,"family":"Diamond","id":"cape-yellow-diamond","ior":2.4170001,"name":"Cape yellow diamond","opticalDensity":[[0.0217749,0.0764855,0.3557312],[0.08785,0.3205431,1.4717598],[0.3095984,0.993899,18.420681],[0.9416344,2.4615252,18.420681]],"typicalCut":"cushion"},{"absorption":[0.0281555,0.1171689,0.4966286],"color":"#e2a800","density":3.52,"dispersion":0.044,"family":"Diamond","id":"canary-diamond","ior":2.4170001,"name":"Canary diamond","opticalDensity":[[0.024836,0.1135276,0.4634486],[0.1126221,0.4686755,1.9865146],[0.4565109,1.3938123,18.420681],[1.423383,3.2617538,18.420681]],"typicalCut":"radiant"},{"absorption":[0.0563832,0.1531457,0.0159784],"color":"#d391f0","density":3.52,"dispersion":0.044,"family":"Diamond","id":"pink-diamond","ior":2.4170001,"name":"Pink diamond","opticalDensity":[[0.0581179,0.1508031,0.0147094],[0.225533,0.6125827,0.0639137],[0.6223215,2.0081596,0.2129528],[1.289706,18.420681,0.5457346]],"typicalCut":"oval"},{"absorption":[0.0920313,0.0444397,0.0194903],"color":"#b7daee","density":3.52,"dispersion":0.044,"family":"Diamond","id":"blue-diamond","ior":2.4170001,"name":"Blue diamond","opticalDensity":[[0.0912968,0.0443545,0.0193174],[0.3681252,0.1777587,0.0779611],[1.1381396,0.535364,0.238477],[3.3881221,1.345989,0.6134511]],"typicalCut":"princess"},{"absorption":[0.0497026,0.0113092,0.0406929],"color":"#d6f5dd","density":3.52,"dispersion":0.044,"family":"Diamond","id":"green-diamond","ior":2.4170001,"name":"Green diamond","opticalDensity":[[0.0501777,0.010961,0.0411292],[0.1988104,0.0452369,0.1627718],[0.5855543,0.1443778,0.4757234],[1.4503721,0.3905127,1.1321987]],"typicalCut":"cushion"},{"absorption":[0.0490708,0.0768871,0.127129],"color":"#d6c2a2","density":3.52,"dispersion":0.044,"family":"Diamond","id":"champagne-diamond","ior":2.4170001,"name":"Champagne diamond","opticalDensity":[[0.0488256,0.0767084,0.1268734],[0.1962831,0.3075485,0.5085162],[0.5970902,0.9269118,1.5380812],[1.5342702,2.3295109,4.0317869]],"typicalCut":"round"},{"absorption":[0.2547059,0.7120418,0.5499055],"color":"#7d0023","density":4,"dispersion":0.018,"family":"Corundum","id":"ruby","ior":1.77,"name":"Ruby","opticalDensity":[[0.3299209,0.702555,0.6016881],[1.0188236,2.8481672,2.1996222],[1.9961153,18.420681,6.0816965],[3.064055,18.420681,18.420681]],"typicalCut":"oval"},{"absorption":[0.7456614,0.2713993,0.097443],"color":"#0060b6","density":4,"dispersion":0.018,"family":"Corundum","id":"blue-sapphire","ior":1.77,"name":"Blue sapphire","opticalDensity":[[0.5806268,0.2760556,0.0977811],[2.9826455,1.085597,0.389772],[18.420681,3.2620146,1.0849279],[4.7795324,18.420681,2.215817]],"typicalCut":"oval-mixed"},{"absorption":[0.1130883,0.2482481,0.2305591],"color":"#b36774","density":4,"dispersion":0.018,"family":"Corundum","id":"pink-sapphire","ior":1.77,"name":"Pink sapphire","opticalDensity":[[0.1259352,0.2491858,0.2411817],[0.4523532,0.9929923,0.9222363],[1.0696471,3.0677142,2.5135329],[1.8983222,18.420681,5.7889123]],"typicalCut":"cushion-mixed"},{"absorption":[0.0689246,0.1595457,0.1822525],"color":"#cc8f8a","density":4,"dispersion":0.018,"family":"Corundum","id":"padparadscha","ior":1.77,"name":"Padparadscha sapphire","opticalDensity":[[0.0752379,0.15861,0.1930353],[0.2756983,0.6381829,0.72901],[0.6940981,1.953462,1.9427994],[1.3516308,18.420681,4.2616558]],"typicalCut":"cushion-mixed"},{"absorption":[0.0041396,0.005945,0.1674137],"color":"#fdf88c","density":4,"dispersion":0.018,"family":"Corundum","id":"yellow-sapphire","ior":1.77,"name":"Yellow sapphire","opticalDensity":[[0.0059637,0.0034922,0.168263],[0.0165584,0.0237802,0.6696548],[0.0218104,0.1131088,2.0548604],[0.0298513,0.3516737,18.420681]],"typicalCut":"cushion-mixed"},{"absorption":[0.0005,0.0005,0.0005001],"color":"#ffffff","density":4,"dispersion":0.018,"family":"Corundum","id":"white-sapphire","ior":1.77,"name":"White sapphire","opticalDensity":[[0.0005,0.0005001,0.0005001],[0.0019998,0.0020002,0.0020004],[0.006,0.0059999,0.0059998],[0.0149994,0.0150002,0.015]],"typicalCut":"oval"},{"absorption":[0.2547059,0.7120418,0.5499055],"color":"#7d0023","density":4,"dispersion":0.018,"family":"Corundum","id":"verneuil-ruby","ior":1.77,"name":"Flame-fusion synthetic ruby","opticalDensity":[[0.3299209,0.702555,0.6016881],[1.0188236,2.8481672,2.1996222],[1.9961153,18.420681,6.0816965],[3.064055,18.420681,18.420681]],"typicalCut":"oval"},{"absorption":[0.2547059,0.7120418,0.5499055],"color":"#7d0023","density":4,"dispersion":0.018,"family":"Corundum","id":"flux-ruby","ior":1.77,"name":"Flux-grown synthetic ruby","opticalDensity":[[0.3299209,0.702555,0.6016881],[1.0188236,2.8481672,2.1996222],[1.9961153,18.420681,6.0816965],[3.064055,18.420681,18.420681]],"typicalCut":"cushion"},{"absorption":[4.6051702,0.1546632,0.325228],"color":"#009a58","density":2.72,"dispersion":0.014,"family":"Beryl","id":"emerald","ior":1.5829999,"name":"Emerald","opticalDensity":[[0.744136,0.1669741,0.3499086],[18.420681,0.6186528,1.3009121],[18.420681,1.5921597,3.1357071],[18.420681,3.3169615,5.4734583]],"typicalCut":"emerald"},{"absorption":[4.6051702,0.1514918,0.323016],"color":"#009b59","density":2.72,"dispersion":0.014,"family":"Beryl","id":"hydrothermal-emerald","ior":1.5829999,"name":"Hydrothermal synthetic emerald","opticalDensity":[[0.7340232,0.1636718,0.3477629],[18.420681,0.6059672,1.2920641],[18.420681,1.5559713,3.1074378],[18.420681,3.2291372,5.3976054]],"typicalCut":"emerald"},{"absorption":[0.0538104,0.0179513,0.022474],"color":"#d2efec","density":2.72,"dispersion":0.014,"family":"Beryl","id":"aquamarine","ior":1.5829999,"name":"Aquamarine","opticalDensity":[[0.0534813,0.0178659,0.0227168],[0.2152416,0.0718053,0.089896],[0.660324,0.2175943,0.2623294],[1.8227794,0.5511211,0.6197567]],"typicalCut":"emerald"},{"absorption":[0.0146519,0.0555946,0.0259206],"color":"#f2d1e9","density":2.8,"dispersion":0.014,"family":"Beryl","id":"morganite","ior":1.59,"name":"Morganite","opticalDensity":[[0.0143899,0.0554584,0.0258683],[0.0586078,0.2223784,0.1036825],[0.1823558,0.6725324,0.3124939],[0.475051,1.7329366,0.7869298]],"typicalCut":"cushion"},{"absorption":[0.0021397,0.0115806,0.1116694],"color":"#fef4ac","density":2.72,"dispersion":0.014,"family":"Beryl","id":"heliodor","ior":1.58,"name":"Heliodor","opticalDensity":[[0.0033629,0.0102411,0.1133139],[0.0085588,0.0463223,0.4466774],[0.007518,0.1636649,1.3192614],[0.0118553,0.4541616,4.2390556]],"typicalCut":"oval"},{"absorption":[0.0007998,0.0008001,0.0008001],"color":"#fefefe","density":2.7,"dispersion":0.014,"family":"Beryl","id":"goshenite","ior":1.5779999,"name":"Goshenite","opticalDensity":[[0.0007989,0.0008004,0.0008],[0.0031991,0.0032006,0.0032003],[0.0096,0.0095996,0.0096004],[0.0239992,0.0240002,0.0240003]],"typicalCut":"emerald"},{"absorption":[0.1960715,0.457468,0.4282893],"color":"#8a2436","density":2.6600001,"dispersion":0.014,"family":"Beryl","id":"red-beryl","ior":1.574,"name":"Red beryl","opticalDensity":[[0.2220196,0.4509385,0.4429551],[0.784286,1.829872,1.7131571],[1.8208032,18.420681,4.8932819],[3.1207533,18.420681,18.420681]],"typicalCut":"emerald"},{"absorption":[0.6847991,0.4035043,0.2733789],"color":"#064a67","density":3.73,"dispersion":0.015,"family":"Chrysoberyl","id":"alexandrite","ior":1.7460001,"name":"Alexandrite","opticalDensity":[[0.6681749,0.4708127,0.2933269],[2.7391965,1.614017,1.0935158],[5.9898438,3.5167844,2.7547741],[5.0037532,6.9750619,5.6158004]],"typicalCut":"cushion"},{"absorption":[0.00695,0.0052198,0.164312],"color":"#fbf893","density":3.73,"dispersion":0.015,"family":"Chrysoberyl","id":"chrysoberyl","ior":1.7460001,"name":"Chrysoberyl","opticalDensity":[[0.0103669,0.0015856,0.1723944],[0.0278002,0.0208794,0.6572481],[0.0343224,0.1181367,1.7670398],[0.0401055,0.3754143,6.5070639]],"typicalCut":"oval"},{"absorption":[0.214907,0.5845423,0.6355307],"color":"#810013","density":3.78,"dispersion":0.022,"family":"Garnet","id":"pyrope","ior":1.73,"name":"Pyrope garnet","opticalDensity":[[0.2464527,0.5609636,0.6598429],[0.8596279,2.3381693,2.5421226],[2.0596924,18.420681,18.420681],[3.6507621,18.420681,18.420681]],"typicalCut":"round"},{"absorption":[0.2818612,1.0461079,0.9955644],"color":"#620000","density":4.0500002,"dispersion":0.024,"family":"Garnet","id":"almandine","ior":1.79,"name":"Almandine garnet","opticalDensity":[[0.2748663,0.9411567,0.9666935],[1.1274449,4.1844316,3.9822576],[2.8983619,18.420681,18.420681],[5.3373108,18.420681,18.420681]],"typicalCut":"oval"},{"absorption":[0.1284253,0.4986342,0.2137074],"color":"#a30d75","density":3.8399999,"dispersion":0.026,"family":"Garnet","id":"rhodolite","ior":1.76,"name":"Rhodolite garnet","opticalDensity":[[0.1234104,0.4803485,0.2108461],[0.5137011,1.994537,0.8548294],[1.4486768,18.420681,2.6006904],[2.8830621,18.420681,6.7685056]],"typicalCut":"oval"},{"absorption":[0.0133796,0.1027889,0.6119987],"color":"#f1ae00","density":4.1500001,"dispersion":0.027,"family":"Garnet","id":"spessartine","ior":1.8,"name":"Spessartine garnet","opticalDensity":[[0.0276077,0.0819442,0.6877055],[0.0535185,0.4111556,2.4479949],[0.2467852,1.2764372,18.420681],[0.8848166,3.0482061,18.420681]],"typicalCut":"cushion"},{"absorption":[0.0203447,0.0620085,0.2913146],"color":"#eecb55","density":3.6500001,"dispersion":0.028,"family":"Garnet","id":"hessonite","ior":1.74,"name":"Hessonite garnet","opticalDensity":[[0.0242496,0.0566203,0.2993401],[0.0813787,0.2480342,1.1652583],[0.2470936,0.7927046,4.3156948],[0.7504317,1.9696486,18.420681]],"typicalCut":"oval"},{"absorption":[4.6051702,0.1876967,0.3912061],"color":"#008745","density":3.6099999,"dispersion":0.028,"family":"Garnet","id":"tsavorite","ior":1.74,"name":"Tsavorite garnet","opticalDensity":[[0.6525663,0.1975385,0.4177183],[18.420681,0.7507869,1.5648243],[18.420681,2.0045588,3.8019822],[18.420681,4.3230119,6.7198734]],"typicalCut":"cushion"},{"absorption":[0.3939731,0.0450206,0.3177231],"color":"#00d660","density":3.8399999,"dispersion":0.057,"family":"Garnet","id":"demantoid","ior":1.888,"name":"Demantoid garnet","opticalDensity":[[0.3357791,0.0344988,0.3761327],[1.5758922,0.1800823,1.2708923],[18.420681,0.6004676,2.8842194],[18.420681,1.4205716,6.7493315]],"typicalCut":"round"},{"absorption":[0.0989554,0.6048512,0.4638494],"color":"#b5002c","density":3.5999999,"dispersion":0.02,"family":"Spinel","id":"red-spinel","ior":1.7180001,"name":"Red spinel","opticalDensity":[[0.0854391,0.5810913,0.4802959],[0.3958215,2.4194047,1.8553975],[1.0844069,18.420681,6.0102921],[1.958015,18.420681,18.420681]],"typicalCut":"cushion"},{"absorption":[0.6749489,0.2593946,0],"color":"#0078ff","density":3.5999999,"dispersion":0.02,"family":"Spinel","id":"cobalt-spinel","ior":1.7180001,"name":"Cobalt blue spinel","opticalDensity":[[0.517007,0.3011708,0],[2.6997957,1.0375786,0],[18.420681,2.0835989,0],[18.420681,3.1555765,0.0278269]],"typicalCut":"oval"},{"absorption":[0.0324878,0.2295925,0.0688116],"color":"#e16cc7","density":3.5999999,"dispersion":0.02,"family":"Spinel","id":"pink-spinel","ior":1.7180001,"name":"Pink spinel","opticalDensity":[[0.0272515,0.2269993,0.0671754],[0.1299511,0.9183701,0.2752464],[0.4468297,3.1038404,0.8503351],[1.0388899,18.420681,2.1381192]],"typicalCut":"oval"},{"absorption":[0,0,0],"color":"#ffffff","density":3.5999999,"dispersion":0.02,"family":"Spinel","id":"white-spinel","ior":1.7180001,"name":"White spinel","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0.0039215,0.0029218,0.0019827],"color":"#fbfcfd","density":2.6500001,"dispersion":0.013,"family":"Quartz","id":"rock-crystal","ior":1.544,"name":"Rock crystal","opticalDensity":[[0.0039198,0.0029225,0.0019828],[0.0156859,0.0116872,0.0079308],[0.0470727,0.0350637,0.0237978],[0.1177691,0.0876633,0.0595272]],"typicalCut":"round"},{"absorption":[0.1040185,0.2866834,0.0772941],"color":"#b251c2","density":2.6500001,"dispersion":0.013,"family":"Quartz","id":"amethyst","ior":1.544,"name":"Amethyst","opticalDensity":[[0.1056709,0.2781379,0.0759851],[0.4160739,1.1467336,0.3091762],[1.1662345,5.5869274,0.9315645],[2.4158206,18.420681,2.2196617]],"typicalCut":"oval"},{"absorption":[0.0014773,0.0248831,0.1835161],"color":"#ffe884","density":2.6500001,"dispersion":0.013,"family":"Quartz","id":"citrine","ior":1.544,"name":"Citrine","opticalDensity":[[0.0036391,0.0221518,0.1858352],[0.0059093,0.0995323,0.7340645],[0.0029522,0.3369427,2.2847006],[0.0614472,0.8729794,18.420681]],"typicalCut":"checkerboard"},{"absorption":[0.0774864,0.121126,0.2370451],"color":"#c1a56b","density":2.6500001,"dispersion":0.013,"family":"Quartz","id":"smoky-quartz","ior":1.544,"name":"Smoky quartz","opticalDensity":[[0.0773168,0.120099,0.2361842],[0.3099456,0.4845041,0.9481804],[0.9477208,1.4704385,2.9386547],[2.4685514,3.6900346,18.420681]],"typicalCut":"emerald"},{"absorption":[0,0.0333095,0.0300219],"color":"#ffe3e5","density":2.6500001,"dispersion":0.013,"family":"Quartz","id":"rose-quartz","ior":1.544,"name":"Rose quartz","opticalDensity":[[0,0.033412,0.0301175],[0,0.1332379,0.1200875],[0,0.3964533,0.3572132],[0.0374821,0.9733617,0.8760906]],"typicalCut":"oval"},{"absorption":[0.0404395,0.0129314,0.0233972],"color":"#ddf4eb","density":2.6500001,"dispersion":0.013,"family":"Quartz","id":"prasiolite","ior":1.544,"name":"Prasiolite","opticalDensity":[[0.0403925,0.0128453,0.0235091],[0.1617579,0.0517256,0.0935888],[0.4883847,0.157502,0.2773767],[1.2625948,0.4028914,0.6763406]],"typicalCut":"emerald"},{"absorption":[0.0039215,0.0029218,0.0019827],"color":"#fbfcfd","density":2.6500001,"dispersion":0.013,"family":"Quartz","id":"rutilated-quartz","ior":1.544,"name":"Rutilated quartz","opticalDensity":[[0.0039198,0.0029225,0.0019828],[0.0156859,0.0116872,0.0079308],[0.0470727,0.0350637,0.0237978],[0.1177691,0.0876633,0.0595272]],"typicalCut":"oval"},{"absorption":[0.0422069,0.4187364,0.2851586],"color":"#cf2c5a","density":3.0599999,"dispersion":0.017,"family":"Tourmaline","id":"rubellite","ior":1.6440001,"name":"Rubellite tourmaline","opticalDensity":[[0.0051315,0.4148344,0.2869578],[0.1688275,1.6749455,1.1406344],[0.7622501,18.420681,3.4397149],[1.6847939,18.420681,18.420681]],"typicalCut":"oval"},{"absorption":[0.4461083,0.1786586,0.0422649],"color":"#0087d9","density":3.0599999,"dispersion":0.017,"family":"Tourmaline","id":"indicolite","ior":1.6440001,"name":"Indicolite tourmaline","opticalDensity":[[0.4001171,0.1793929,0.0383919],[1.784433,0.7146346,0.1690597],[18.420681,2.1408811,0.5662419],[6.2740536,18.420681,1.4909117]],"typicalCut":"emerald"},{"absorption":[0.1610825,0.0772666,0.1925824],"color":"#90c082","density":3.0599999,"dispersion":0.017,"family":"Tourmaline","id":"green-tourmaline","ior":1.6440001,"name":"Green tourmaline","opticalDensity":[[0.162926,0.0745768,0.1973448],[0.64433,0.3090662,0.7703296],[1.9094685,0.9738029,2.2043347],[5.2349453,2.5221941,5.3735714]],"typicalCut":"emerald"},{"absorption":[0.3683143,0.0796034,0.0149545],"color":"#00c0f0","density":3.0599999,"dispersion":0.017,"family":"Tourmaline","id":"paraiba-tourmaline","ior":1.643,"name":"Paraiba tourmaline","opticalDensity":[[0.3327575,0.0782089,0.0130006],[1.4732573,0.3184138,0.0598178],[18.420681,0.9517772,0.2139313],[18.420681,2.2958295,0.6059206]],"typicalCut":"oval"},{"absorption":[0.0105484,0.0873822,0.2040502],"color":"#f5ba7b","density":3.53,"dispersion":0.014,"family":"Topaz","id":"imperial-topaz","ior":1.6289999,"name":"Imperial topaz","opticalDensity":[[0.010312,0.0854934,0.2065558],[0.0421934,0.349529,0.8162006],[0.1577413,1.0827112,2.4635305],[0.5179722,2.8665006,18.420681]],"typicalCut":"pear"},{"absorption":[0.1709351,0.0774404,0.0036938],"color":"#84c2fb","density":3.5599999,"dispersion":0.014,"family":"Topaz","id":"sky-blue-topaz","ior":1.609,"name":"Sky blue topaz","opticalDensity":[[0.164686,0.0780461,0.0024832],[0.6837403,0.3097618,0.0147753],[2.5030141,0.9136226,0.0703071],[18.420681,2.2819018,0.2403669]],"typicalCut":"oval"},{"absorption":[0.5723003,0.2766716,0.0213597],"color":"#005ce8","density":3.5599999,"dispersion":0.014,"family":"Topaz","id":"london-blue-topaz","ior":1.609,"name":"London blue topaz","opticalDensity":[[0.4975697,0.2814902,0.0122353],[2.2892013,1.1066862,0.0854388],[18.420681,3.6759908,0.3551638],[3.7608507,18.420681,0.9442164]],"typicalCut":"cushion"},{"absorption":[0.0007998,0.0008001,0.0008001],"color":"#fefefe","density":3.5599999,"dispersion":0.014,"family":"Topaz","id":"white-topaz","ior":1.609,"name":"White topaz","opticalDensity":[[0.0007989,0.0008004,0.0008],[0.0031991,0.0032006,0.0032003],[0.0096,0.0095996,0.0096004],[0.0239992,0.0240002,0.0240003]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":4.6999998,"dispersion":0.038,"family":"Zircon","id":"white-zircon","ior":1.925,"name":"White zircon","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0.2675211,0.0912968,0.0057366],"color":"#4cb9f8","density":4.6999998,"dispersion":0.038,"family":"Zircon","id":"blue-zircon","ior":1.925,"name":"Blue zircon","opticalDensity":[[0.2507861,0.0916059,0.0038085],[1.0700846,0.3651872,0.0229463],[18.420681,1.0796398,0.1055127],[18.420681,2.7320673,0.3400553]],"typicalCut":"round"},{"absorption":[0.0275131,0.0779186,0.2813168],"color":"#e7c057","density":4.6999998,"dispersion":0.038,"family":"Zircon","id":"red-zircon","ior":1.925,"name":"Red-brown zircon","opticalDensity":[[0.0294073,0.0747898,0.2797906],[0.1100525,0.3116745,1.1252674],[0.3404678,0.9680032,4.1239786],[0.9767722,2.3947582,18.420681]],"typicalCut":"oval"},{"absorption":[0.0715303,0.0391266,0.1486066],"color":"#c6de96","density":3.3399999,"dispersion":0.02,"family":"Olivine","id":"peridot","ior":1.654,"name":"Peridot","opticalDensity":[[0.0715068,0.0392027,0.1489642],[0.2861212,0.1565062,0.5944264],[0.8621511,0.4665039,1.8050507],[2.2123754,1.1538304,18.420681]],"typicalCut":"oval"},{"absorption":[0.3665416,0.4637651,0.0379591],"color":"#5700dc","density":3.3499999,"dispersion":0.021,"family":"Zoisite","id":"tanzanite","ior":1.691,"name":"Tanzanite","opticalDensity":[[0.4056668,0.4414749,0.0271706],[1.4661664,1.8550602,0.1518366],[2.719173,18.420681,0.5165858],[3.2538903,18.420681,1.1543593]],"typicalCut":"cushion-mixed"},{"absorption":[0.3263651,0.2395658,0.0225451],"color":"#4c6ae8","density":2.6099999,"dispersion":0.017,"family":"Cordierite","id":"iolite","ior":1.551,"name":"Iolite","opticalDensity":[[0.3215357,0.2404799,0.0168272],[1.3054603,0.9582633,0.0901805],[3.7239516,3.1356647,0.342977],[3.6525512,18.420681,0.8981765]],"typicalCut":"emerald"},{"absorption":[0.014244,0.0553026,0.0126751],"color":"#f2d1f4","density":3.1800001,"dispersion":0.017,"family":"Spodumene","id":"kunzite","ior":1.66,"name":"Kunzite","opticalDensity":[[0.0140564,0.0550419,0.0126162],[0.0569758,0.2212105,0.0507004],[0.175456,0.6741581,0.1533864],[0.4501563,1.794464,0.3849111]],"typicalCut":"emerald"},{"absorption":[0.0787187,0.0134209,0.0291951],"color":"#c0f3e6","density":3.1800001,"dispersion":0.017,"family":"Spodumene","id":"hiddenite","ior":1.66,"name":"Hiddenite","opticalDensity":[[0.0780476,0.0131099,0.0293698],[0.3148749,0.0536834,0.1167803],[0.9810877,0.1685182,0.3450381],[3.4021263,0.4438474,0.8360438]],"typicalCut":"emerald"},{"absorption":[0.0030774,0.0116779,0.0985328],"color":"#fdf4b5","density":2.5599999,"dispersion":0.012,"family":"Feldspar","id":"orthoclase","ior":1.526,"name":"Yellow orthoclase","opticalDensity":[[0.0041705,0.0105298,0.1005086],[0.0123098,0.0467116,0.3941311],[0.0195957,0.1620029,1.1439437],[0.0369807,0.4481136,3.0756528]],"typicalCut":"cushion"},{"absorption":[0.1108171,0.1660894,0.1618864],"color":"#b18c92","density":2.7,"dispersion":0.012,"family":"Feldspar","id":"oregon-sunstone","ior":1.5599999,"name":"Oregon sunstone","opticalDensity":[[0.1169867,0.1659753,0.167016],[0.4432682,0.6643575,0.6475457],[1.1551054,2.0055454,1.8261813],[2.213191,6.5274515,4.2375035]],"typicalCut":"oval"},{"absorption":[0.1526929,0.0606902,0.0062066],"color":"#98d3f8","density":3.1800001,"dispersion":0.013,"family":"Apatite","id":"apatite","ior":1.638,"name":"Apatite","opticalDensity":[[0.1644997,0.0698149,0.0041082],[0.6107716,0.242761,0.0248266],[1.725404,0.6035104,0.1021741],[18.420681,1.3181431,0.3023388]],"typicalCut":"oval"},{"absorption":[0.0790383,0.1170696,0.0223897],"color":"#c2a7eb","density":3.1800001,"dispersion":0.007,"family":"Fluorite","id":"fluorite","ior":1.434,"name":"Fluorite","opticalDensity":[[0.0806924,0.1161937,0.0216848],[0.3161534,0.4682783,0.0895589],[0.8928615,1.4529592,0.2825544],[1.9113963,8.7633066,0.7248988]],"typicalCut":"oval"},{"absorption":[0.034361,0.0270478,0.1490286],"color":"#e4e797","density":3.52,"dispersion":0.051,"family":"Titanite","id":"sphene","ior":1.9,"name":"Sphene (titanite)","opticalDensity":[[0.0370107,0.0251957,0.1523004],[0.137444,0.1081913,0.5961146],[0.3630998,0.3533381,1.7419611],[0.8082253,0.9168036,18.420681]],"typicalCut":"oval"},{"absorption":[0.4369698,0.2610491,0.0760803],"color":"#2861c1","density":3.6800001,"dispersion":0.046,"family":"Benitoite","id":"benitoite","ior":1.757,"name":"Benitoite","opticalDensity":[[0.4173334,0.2595862,0.0720229],[1.7478794,1.0441965,0.3043211],[6.01859,3.3954432,0.9589886],[4.8870254,18.420681,2.3548179]],"typicalCut":"trillion"},{"absorption":[0.0677426,0.0489268,0.1442944],"color":"#cad699","density":3.1700001,"dispersion":0.016,"family":"Andalusite","id":"andalusite","ior":1.643,"name":"Andalusite","opticalDensity":[[0.0692155,0.047697,0.1454798],[0.2709706,0.1957071,0.5771778],[0.7788417,0.6113653,1.713649],[1.8442537,1.5799843,4.7158666]],"typicalCut":"emerald"},{"absorption":[0.4033088,0.2714458,0.0839417],"color":"#315ebd","density":3.6800001,"dispersion":0.02,"family":"Kyanite","id":"kyanite","ior":1.7309999,"name":"Kyanite","opticalDensity":[[0.3890578,0.2725828,0.0813221],[1.6132352,1.0857832,0.3357668],[5.4824452,3.4240973,1.0085026],[4.7672906,18.420681,2.2508471]],"typicalCut":"emerald"},{"absorption":[0.0012082,0.0013625,0.0109103],"color":"#fefef5","density":3,"dispersion":0.017,"family":"Danburite","id":"danburite","ior":1.63,"name":"Danburite","opticalDensity":[[0.0012241,0.0013468,0.0109341],[0.0048327,0.0054498,0.0436414],[0.0140229,0.0168296,0.1301958],[0.032777,0.0444165,0.3218135]],"typicalCut":"round"},{"absorption":[1.1961111,0.0649672,0.2763654],"color":"#00c964","density":3.29,"dispersion":0.013,"family":"Pyroxene","id":"chrome-diopside","ior":1.675,"name":"Chrome diopside","opticalDensity":[[0.5386897,0.0594197,0.2913168],[4.7844443,0.2598688,1.1054616],[18.420681,0.7890016,2.8612907],[18.420681,1.7585088,6.8293543]],"typicalCut":"round"},{"absorption":[0.0062727,0.052865,0.2650367],"color":"#f9d25d","density":2,"dispersion":0.007,"family":"Opal","id":"fire-opal","ior":1.4299999,"name":"Fire opal","opticalDensity":[[0.0082022,0.0491316,0.2651135],[0.0250908,0.2114599,1.0601467],[0.0898825,0.6739054,3.935585],[0.3658721,1.6695402,18.420681]],"typicalCut":"oval"},{"absorption":[0.1052107,0.0543645,0.137222],"color":"#b0d19e","density":2.3599999,"dispersion":0.01,"family":"Natural glass","id":"moldavite","ior":1.49,"name":"Moldavite","opticalDensity":[[0.1063349,0.053021,0.1393392],[0.4208428,0.217458,0.5488879],[1.2365547,0.6798505,1.594586],[3.0334699,1.766273,3.8624213]],"typicalCut":"emerald"},{"absorption":[0.0050574,0.0495057,0.370214],"color":"#fbd335","density":1.08,"dispersion":0.01,"family":"Organic","id":"amber","ior":1.54,"name":"Amber","opticalDensity":[[0.0112266,0.0410668,0.3766287],[0.0202294,0.198023,1.4808561],[0.0680755,0.653332,18.420681],[0.334069,1.5853257,18.420681]],"typicalCut":"oval"},{"absorption":[0.0007998,0.0008001,0.0008001],"color":"#fefefe","density":2.71,"dispersion":0.017,"family":"Carbonate","id":"calcite","ior":1.658,"name":"Optical calcite","opticalDensity":[[0.0007989,0.0008004,0.0008],[0.0031991,0.0032006,0.0032003],[0.0096,0.0095996,0.0096004],[0.0239992,0.0240002,0.0240003]],"typicalCut":"emerald"},{"absorption":[0.0050336,0.0234269,0.1870916],"color":"#fce983","density":4.0500002,"dispersion":0.156,"family":"Sulfide","id":"sphalerite","ior":2.3699999,"name":"Sphalerite","opticalDensity":[[0.0077408,0.0202981,0.1908361],[0.0201343,0.0937075,0.7483665],[0.0375291,0.3240263,2.2962112],[0.1320665,0.8482298,18.420681]],"typicalCut":"round"},{"absorption":[0.0182246,0.0734489,0.2764099],"color":"#eec359","density":6.9499998,"dispersion":0.071,"family":"Oxide","id":"cassiterite","ior":1.997,"name":"Cassiterite","opticalDensity":[[0.0190868,0.0703493,0.2748444],[0.0728985,0.2937957,1.1056395],[0.2473464,0.9143211,4.0756226],[0.776621,2.2661352,18.420681]],"typicalCut":"round"},{"absorption":[0.1011758,0.3071462,0.1856159],"color":"#b34e83","density":3.7,"dispersion":0.015,"family":"Carbonate","id":"rhodochrosite","ior":1.817,"name":"Rhodochrosite","opticalDensity":[[0.1006358,0.3027989,0.1865948],[0.4047033,1.2285846,0.7424636],[1.1545463,4.3927612,2.2121389],[2.353761,18.420681,5.6162152]],"typicalCut":"emerald"},{"absorption":[0,0,0],"color":"#ffffff","density":3.22,"dispersion":0.104,"family":"Simulants","id":"moissanite","ior":2.648,"name":"Moissanite","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":5.8000002,"dispersion":0.06,"family":"Simulants","id":"cz","ior":2.1700001,"name":"Cubic zirconia","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":4.5500002,"dispersion":0.028,"family":"Simulants","id":"yag","ior":1.8329999,"name":"YAG","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":7.0799999,"dispersion":0.045,"family":"Simulants","id":"ggg","ior":1.97,"name":"GGG","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":5.1300001,"dispersion":0.19,"family":"Simulants","id":"strontium-titanate","ior":2.4089999,"name":"Strontium titanate","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0,0.0178737,0.0807881],"color":"#ffefbf","density":4.2600002,"dispersion":0.33,"family":"Simulants","id":"synthetic-rutile","ior":2.6159999,"name":"Synthetic rutile","opticalDensity":[[0,0.0177989,0.0801289],[0,0.0714946,0.3231524],[0,0.2151961,0.9993627],[0,0.5285227,3.0078473]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":2.51,"dispersion":0.0137806,"family":"Glass and plastic","id":"crown-glass","ior":1.5168,"name":"Crown glass","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":3.5999999,"dispersion":0.0291712,"family":"Glass and plastic","id":"flint-glass","ior":1.6200401,"name":"Flint glass (paste)","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"old-mine"},{"absorption":[0,0,0],"color":"#ffffff","density":1.1900001,"dispersion":0.014188,"family":"Glass and plastic","id":"acrylic","ior":1.492527,"name":"Acrylic (PMMA)","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"},{"absorption":[0,0,0],"color":"#ffffff","density":1.2,"dispersion":0.0291895,"family":"Glass and plastic","id":"polycarbonate","ior":1.58,"name":"Polycarbonate","opticalDensity":[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"typicalCut":"round"}]'),e_=[{color:"#d7d1c9",density:20.7000008,id:"platinum",name:"Platinum 950",reflectance:[.6788428,.6395748,.5835674]},{color:"#e7e3e0",density:15.6000004,id:"white-gold",name:"18k white gold",reflectance:[.7969271,.7645994,.742391]},{color:"#ffe4b8",density:15.5,id:"yellow-gold",name:"18k yellow gold",reflectance:[1,.7782208,.4772003]},{color:"#ffeecb",density:13.1000004,id:"yellow-gold-14k",name:"14k yellow gold",reflectance:[.9974219,.8576077,.5943562]},{color:"#ffd9b2",density:15.1000004,id:"rose-gold",name:"18k rose gold",reflectance:[1,.6962244,.4444517]},{color:"#fefbf7",density:10.3999996,id:"silver",name:"Sterling silver",reflectance:[.9894921,.9640421,.9270471]},{color:"#ded9d3",density:12,id:"palladium",name:"Palladium 950",reflectance:[.7325667,.6969504,.6523092]}],t_=[{id:"solitaire",name:"Solitaire"},{id:"trilogy",name:"Three-stone"},{id:"pave",name:"Pavé"},{id:"cathedral",name:"Cathedral"},{id:"split",name:"Split shank"},{id:"eastwest",name:"East–west"},{id:"knife",name:"Knife edge"},{id:"dome",name:"Domed band"},{id:"cluster",name:"Pavé trilogy"},{id:"cable",name:"Cable twist"},{id:"ribbon",name:"Twisted ribbon"},{id:"wishbone",name:"Wishbone"},{id:"bypass",name:"Bypass"},{id:"interlace",name:"Interlace"},{id:"double",name:"Double rail"},{id:"marquise",name:"Marquise lattice"},{id:"fluted",name:"Fluted band"},{id:"petal",name:"Petal basket"}],n_=6,i_={colorModel:$2,cuts:J2,gems:Q2,metals:e_,settings:t_,sizeUS:n_},s_=[{id:"softbox",name:"Studio softbox",environment:"/assets/lights/softbox.hdr",rotationY:0,exposure:.98,stageColor:"#b3b1a6",backgroundColor:"#e1e2da",compactEnvironment:"/assets/lights/softbox-compact.hdr"},{id:"window",name:"Window light",environment:"/assets/lights/window.hdr",compactEnvironment:"/assets/lights/window-compact.hdr",rotationY:0,exposure:1,stageColor:"#bbbcc0",backgroundColor:"#e7e8ea"},{id:"spotlights",name:"Jewelry spotlights",environment:"/assets/lights/spotlights.hdr",rotationY:-.18,exposure:1,stageColor:"#868a90",backgroundColor:"#b9bfc7",compactEnvironment:"/assets/lights/spotlights-compact.hdr"},{id:"gallery",name:"Warm gallery",environment:"/assets/lights/gallery.hdr",rotationY:.14,exposure:.96,stageColor:"#b2a597",backgroundColor:"#d9cec0",compactEnvironment:"/assets/lights/gallery-compact.hdr"},{id:"darkfield",name:"Darkfield",environment:"/assets/lights/darkfield.hdr",rotationY:0,exposure:1.07,stageColor:"#25282c",backgroundColor:"#363a40",compactEnvironment:"/assets/lights/darkfield-compact.hdr"}],r_={"bypass-asscher":{rotation:[0,.7435378724,.6686938256,0],translation:[0,2.00689781,0]},"bypass-baguette":{rotation:[0,.7811836366,.6243013102,0],translation:[0,3.06941958,0]},"bypass-checkerboard":{rotation:[0,.7498393595,.6616199324,0],translation:[0,2.1807154,0]},"bypass-cushion":{rotation:[0,.7476246603,.6641215004,0],translation:[0,2.1196091,0]},"bypass-emerald":{rotation:[0,.7569276763,.6534986556,0],translation:[0,2.37860755,0]},"bypass-hexagon":{rotation:[0,.7576400651,.6526726068,0],translation:[0,2.39815582,0]},"bypass-kite":{rotation:[0,.7829945294,.6220285901,0],translation:[0,3.12386866,0]},"bypass-marquise":{rotation:[0,.7793318679,.6266113945,0],translation:[0,3.01709671,0]},"bypass-old-european":{rotation:[0,.7445883457,.6675239287,0],translation:[0,2.03548065,0]},"bypass-old-mine":{rotation:[0,.7465659625,.6653114035,0],translation:[0,2.08928752,0]},"bypass-oval":{rotation:[0,.7595408711,.6504595799,0],translation:[0,2.45338404,0]},"bypass-pear":{rotation:[0,.7817103009,.6236417285,0],translation:[0,3.08719073,0]},"bypass-portuguese":{rotation:[0,.7439069054,.6682832604,0],translation:[0,2.01630703,0]},"bypass-princess":{rotation:[0,.7472436012,.6645502242,0],translation:[0,2.10757185,0]},"bypass-radiant":{rotation:[0,.7558850704,.6547043305,0],translation:[0,2.34904053,0]},"bypass-rose":{rotation:[0,.7696391196,.6384791505,0],translation:[0,2.73882417,0]},"bypass-round":{rotation:[0,.7463880558,.6655109843,0],translation:[0,2.08544616,0]},"bypass-trillion":{rotation:[0,.7475945125,.6641554373,0],translation:[0,2.11812725,0]},"cable-asscher":{rotation:[0,.7425086915,.6698364301,0],translation:[0,2.14225517,0]},"cable-baguette":{rotation:[0,.7803181702,.6253827254,0],translation:[0,3.21478405,0]},"cable-checkerboard":{rotation:[0,.7484398814,.6632026417,0],translation:[0,2.30670716,0]},"cable-cushion":{rotation:[0,.7465701223,.6653067356,0],translation:[0,2.2549668,0]},"cable-emerald":{rotation:[0,.7557153464,.654900233,0],translation:[0,2.51048031,0]},"cable-hexagon":{rotation:[0,.7553146402,.6553623382,0],translation:[0,2.50035514,0]},"cable-kite":{rotation:[0,.79253344,.6098284567,0],translation:[0,3.57393307,0]},"cable-marquise":{rotation:[0,.7922649286,.6101772553,0],translation:[0,3.56516774,0]},"cable-old-european":{rotation:[0,.7422505454,.6701224722,0],translation:[0,2.13544188,0]},"cable-old-mine":{rotation:[0,.7456334503,.6663563294,0],translation:[0,2.22988344,0]},"cable-oval":{rotation:[0,.7572481053,.6531273283,0],translation:[0,2.55398106,0]},"cable-pear":{rotation:[0,.7907171034,.6121817233,0],translation:[0,3.51692582,0]},"cable-portuguese":{rotation:[0,.7415353034,.6709138497,0],translation:[0,2.11609958,0]},"cable-princess":{rotation:[0,.746131599,.6657984958,0],translation:[0,2.24371109,0]},"cable-radiant":{rotation:[0,.754425918,.6563852026,0],translation:[0,2.47490594,0]},"cable-rose":{rotation:[0,.7670649908,.6415694038,0],translation:[0,2.83252418,0]},"cable-round":{rotation:[0,.7440819948,.6680883063,0],translation:[0,2.18555153,0]},"cable-trillion":{rotation:[0,.7407156071,.6718187176,0],translation:[0,2.09301657,0]},"cathedral-asscher":{rotation:[0,.7426291901,.6697028341,0],translation:[0,1.92927222,0]},"cathedral-baguette":{rotation:[0,.7786699269,.6274337773,0],translation:[0,2.93065681,0]},"cathedral-checkerboard":{rotation:[0,.7485237669,.6631079628,0],translation:[0,2.08737879,0]},"cathedral-cushion":{rotation:[0,.7464929786,.6653932919,0],translation:[0,2.03357953,0]},"cathedral-emerald":{rotation:[0,.7552859535,.6553953986,0],translation:[0,2.27270826,0]},"cathedral-hexagon":{rotation:[0,.755999105,.6545726493,0],translation:[0,2.2914937,0]},"cathedral-kite":{rotation:[0,.789932162,.6131942428,0],translation:[0,3.25814491,0]},"cathedral-marquise":{rotation:[0,.7900382847,.6130575085,0],translation:[0,3.26098669,0]},"cathedral-old-european":{rotation:[0,.7434654066,.6687743934,0],translation:[0,1.9517052,0]},"cathedral-old-mine":{rotation:[0,.7455346521,.6664668653,0],translation:[0,2.00678727,0]},"cathedral-oval":{rotation:[0,.7578415872,.6524386015,0],translation:[0,2.34218322,0]},"cathedral-pear":{rotation:[0,.788684809,.6147977489,0],translation:[0,3.22026222,0]},"cathedral-portuguese":{rotation:[0,.7428197412,.6694914728,0],translation:[0,1.93266148,0]},"cathedral-princess":{rotation:[0,.7461158922,.6658160973,0],translation:[0,2.02283078,0]},"cathedral-radiant":{rotation:[0,.754082521,.6567796827,0],translation:[0,2.237852,0]},"cathedral-rose":{rotation:[0,.7671997701,.6414082263,0],translation:[0,2.60614508,0]},"cathedral-round":{rotation:[0,.74520541,.6668349848,0],translation:[0,1.99851778,0]},"cathedral-trillion":{rotation:[0,.7410447902,.6714555971,0],translation:[0,1.88448285,0]},"cluster-asscher":{rotation:[0,.7456788214,.666305557,0],translation:[0,2.01161992,0]},"cluster-baguette":{rotation:[0,.7833968657,.6215218024,0],translation:[0,3.06916539,0]},"cluster-checkerboard":{rotation:[0,.7516324999,.6595821292,0],translation:[0,2.17285922,0]},"cluster-cushion":{rotation:[0,.7497668133,.6617021427,0],translation:[0,2.12222898,0]},"cluster-emerald":{rotation:[0,.7589627914,.6511339963,0],translation:[0,2.3755231,0]},"cluster-hexagon":{rotation:[0,.7584670863,.6517113464,0],translation:[0,2.36167797,0]},"cluster-kite":{rotation:[0,.7955617695,.6058724873,0],translation:[0,3.42195297,0]},"cluster-marquise":{rotation:[0,.7953009366,.6062148302,0],translation:[0,3.41434804,0]},"cluster-old-european":{rotation:[0,.745350924,.6666723334,0],translation:[0,2.00276764,0]},"cluster-old-mine":{rotation:[0,.7488283345,.6627640044,0],translation:[0,2.09679631,0]},"cluster-oval":{rotation:[0,.7603978919,.6494575013,0],translation:[0,2.41564379,0]},"cluster-pear":{rotation:[0,.7937107625,.6082953439,0],translation:[0,3.36802268,0]},"cluster-portuguese":{rotation:[0,.7446656368,.6674377044,0],translation:[0,1.98427625,0]},"cluster-princess":{rotation:[0,.7492676217,.6622673411,0],translation:[0,2.10869786,0]},"cluster-radiant":{rotation:[0,.7576364079,.6526768522,0],translation:[0,2.33849221,0]},"cluster-rose":{rotation:[0,.7706184643,.6372967774,0],translation:[0,2.70300887,0]},"cluster-round":{rotation:[0,.7471625934,.6646413011,0],translation:[0,2.05171388,0]},"cluster-trillion":{rotation:[0,.7439023957,.6682882803,0],translation:[0,1.96369669,0]},"dome-asscher":{rotation:[0,.7328189095,.6804237253,0],translation:[0,2.51417293,0]},"dome-baguette":{rotation:[0,.7715721816,.6361417834,0],translation:[0,3.545339,0]},"dome-checkerboard":{rotation:[0,.7390341711,.6736679404,0],translation:[0,2.67643953,0]},"dome-cushion":{rotation:[0,.7370087972,.6758831503,0],translation:[0,2.62362357,0]},"dome-emerald":{rotation:[0,.7462419086,.6656748559,0],translation:[0,2.86581482,0]},"dome-hexagon":{rotation:[0,.7460717881,.6658655172,0],translation:[0,2.86159096,0]},"dome-kite":{rotation:[0,.7722539084,.6353140176,0],translation:[0,3.56445477,0]},"dome-marquise":{rotation:[0,.7683313646,.6400522746,0],translation:[0,3.45899832,0]},"dome-old-european":{rotation:[0,.7327368212,.6805121239,0],translation:[0,2.51137778,0]},"dome-old-mine":{rotation:[0,.7361326329,.6768373119,0],translation:[0,2.59970191,0]},"dome-oval":{rotation:[0,.7480068711,.6636909829,0],translation:[0,2.91239986,0]},"dome-pear":{rotation:[0,.770806175,.6370697298,0],translation:[0,3.52595544,0]},"dome-portuguese":{rotation:[0,.7319232372,.6813870962,0],translation:[0,2.49051467,0]},"dome-princess":{rotation:[0,.7365654515,.6763662733,0],translation:[0,2.6120772,0]},"dome-radiant":{rotation:[0,.7454622479,.6665478504,0],translation:[0,2.84540085,0]},"dome-rose":{rotation:[0,.7568201199,.6536232141,0],translation:[0,3.14829754,0]},"dome-round":{rotation:[0,.7346530593,.6784429839,0],translation:[0,2.56200211,0]},"dome-trillion":{rotation:[0,.7371731063,.6757039376,0],translation:[0,2.62782434,0]},"double-asscher":{rotation:[0,.7353775918,.6776575812,0],translation:[0,2.4329265,0]},"double-baguette":{rotation:[0,.7739393172,.6332597677,0],translation:[0,3.5036934,0]},"double-checkerboard":{rotation:[0,.741543947,.6709042962,0],translation:[0,2.59884999,0]},"double-cushion":{rotation:[0,.7395555914,.6730954815,0],translation:[0,2.54601183,0]},"double-emerald":{rotation:[0,.7487580411,.6628434173,0],translation:[0,2.79785527,0]},"double-hexagon":{rotation:[0,.7485596046,.6630675066,0],translation:[0,2.79416162,0]},"double-kite":{rotation:[0,.786493917,.6175980235,0],translation:[0,3.86427615,0]},"double-marquise":{rotation:[0,.7861551157,.618029234,0],translation:[0,3.85282371,0]},"double-old-european":{rotation:[0,.7353015868,.6777400508,0],translation:[0,2.42968924,0]},"double-old-mine":{rotation:[0,.7386661766,.6740714202,0],translation:[0,2.52045174,0]},"double-oval":{rotation:[0,.7504906201,.6608811006,0],translation:[0,2.84737416,0]},"double-pear":{rotation:[0,.7845727216,.620036809,0],translation:[0,3.80637651,0]},"double-portuguese":{rotation:[0,.7345185627,.6785885948,0],translation:[0,2.40846166,0]},"double-princess":{rotation:[0,.7391036186,.6735917466,0],translation:[0,2.53442578,0]},"double-radiant":{rotation:[0,.7475212919,.6642378475,0],translation:[0,2.76406116,0]},"double-rose":{rotation:[0,.7596045459,.6503852196,0],translation:[0,3.10054442,0]},"double-round":{rotation:[0,.7371824445,.6756937498,0],translation:[0,2.48215225,0]},"double-trillion":{rotation:[0,.7334923021,.6796977584,0],translation:[0,2.38052743,0]},"eastwest-asscher":{rotation:[0,.7454450352,.6665671005,0],translation:[0,2.06548884,0]},"eastwest-baguette":{rotation:[0,.7424872213,.6698602288,0],translation:[0,1.98176907,0]},"eastwest-checkerboard":{rotation:[0,.7446677698,.6674353246,0],translation:[0,2.04339567,0]},"eastwest-cushion":{rotation:[0,.7450273066,.6670339664,0],translation:[0,2.05247598,0]},"eastwest-emerald":{rotation:[0,.7404744637,.6720844952,0],translation:[0,1.92486173,0]},"eastwest-hexagon":{rotation:[0,.7406046695,.6719410119,0],translation:[0,1.92846045,0]},"eastwest-kite":{rotation:[0,.7639544268,.6452702021,0],translation:[0,2.60117733,0]},"eastwest-marquise":{rotation:[0,.7535133109,.6574326508,0],translation:[0,2.29804827,0]},"eastwest-old-european":{rotation:[0,.7451426566,.6669051067,0],translation:[0,2.05810649,0]},"eastwest-old-mine":{rotation:[0,.7462766974,.6656358546,0],translation:[0,2.0896461,0]},"eastwest-oval":{rotation:[0,.741547668,.6709001834,0],translation:[0,1.95577397,0]},"eastwest-pear":{rotation:[0,.7500385386,.6613941266,0],translation:[0,2.19443643,0]},"eastwest-portuguese":{rotation:[0,.7444722121,.6676534471,0],translation:[0,2.03800685,0]},"eastwest-princess":{rotation:[0,.7490444602,.662519733,0],translation:[0,2.16973706,0]},"eastwest-radiant":{rotation:[0,.7449138652,.6671606504,0],translation:[0,2.05055543,0]},"eastwest-rose":{rotation:[0,.7704368684,.6375162992,0],translation:[0,2.78825766,0]},"eastwest-round":{rotation:[0,.7469578748,.664871366,0],translation:[0,2.10930918,0]},"eastwest-trillion":{rotation:[0,.7693161293,.6388682909,0],translation:[0,2.75841241,0]},"fluted-asscher":{rotation:[0,.7297403846,.6837243385,0],translation:[0,2.66016733,0]},"fluted-baguette":{rotation:[0,.7690000681,.6392486959,0],translation:[0,3.72483804,0]},"fluted-checkerboard":{rotation:[0,.7360560012,.6769206476,0],translation:[0,2.82879735,0]},"fluted-cushion":{rotation:[0,.7339886574,.6791617266,0],translation:[0,2.77346559,0]},"fluted-emerald":{rotation:[0,.7432372522,.6690279419,0],translation:[0,3.02284688,0]},"fluted-hexagon":{rotation:[0,.7432583828,.6690044667,0],translation:[0,3.02157126,0]},"fluted-kite":{rotation:[0,.7819113101,.623389688,0],translation:[0,4.08240144,0]},"fluted-marquise":{rotation:[0,.7814507479,.6239669291,0],translation:[0,4.07083504,0]},"fluted-old-european":{rotation:[0,.7297557041,.6837079876,0],translation:[0,2.6614575,0]},"fluted-old-mine":{rotation:[0,.7330814736,.6801408332,0],translation:[0,2.74974783,0]},"fluted-oval":{rotation:[0,.7451997815,.6668412747,0],translation:[0,3.07389513,0]},"fluted-pear":{rotation:[0,.7798413495,.6259772117,0],translation:[0,4.02602468,0]},"fluted-portuguese":{rotation:[0,.7289136632,.6846056322,0],translation:[0,2.63892125,0]},"fluted-princess":{rotation:[0,.7335440022,.6796419623,0],translation:[0,2.76179189,0]},"fluted-radiant":{rotation:[0,.7420203363,.6703773718,0],translation:[0,2.98923404,0]},"fluted-rose":{rotation:[0,.7537356903,.6571776847,0],translation:[0,3.30773491,0]},"fluted-round":{rotation:[0,.7317419211,.6815818079,0],translation:[0,2.71298602,0]},"fluted-trillion":{rotation:[0,.7276919139,.6859041322,0],translation:[0,2.60718175,0]},"interlace-asscher":{rotation:[0,.7351005378,.6779581103,0],translation:[0,2.4441809,0]},"interlace-baguette":{rotation:[0,.7734486504,.6338589632,0],translation:[0,3.5248922,0]},"interlace-checkerboard":{rotation:[0,.7412035905,.6712802972,0],translation:[0,2.61246301,0]},"interlace-cushion":{rotation:[0,.7392433797,.6734383606,0],translation:[0,2.55804483,0]},"interlace-emerald":{rotation:[0,.7483853847,.6632641374,0],translation:[0,2.81304076,0]},"interlace-hexagon":{rotation:[0,.7482051934,.6634673983,0],translation:[0,2.80945136,0]},"interlace-kite":{rotation:[0,.7860335293,.6181838649,0],translation:[0,3.88637139,0]},"interlace-marquise":{rotation:[0,.7855921695,.6187446511,0],translation:[0,3.87481515,0]},"interlace-old-european":{rotation:[0,.7350333937,.6780309065,0],translation:[0,2.44095971,0]},"interlace-old-mine":{rotation:[0,.7383696484,.6743962206,0],translation:[0,2.53266822,0]},"interlace-oval":{rotation:[0,.750144581,.6612738522,0],translation:[0,2.8622747,0]},"interlace-pear":{rotation:[0,.784057287,.6206884651,0],translation:[0,3.8304219,0]},"interlace-portuguese":{rotation:[0,.734236474,.6788938063,0],translation:[0,2.42012547,0]},"interlace-princess":{rotation:[0,.7388426668,.6738779665,0],translation:[0,2.5460701,0]},"interlace-radiant":{rotation:[0,.7471368991,.6646701844,0],translation:[0,2.77903246,0]},"interlace-rose":{rotation:[0,.7591423552,.6509246381,0],translation:[0,3.11697712,0]},"interlace-round":{rotation:[0,.7369179698,.6759821786,0],translation:[0,2.49343538,0]},"interlace-trillion":{rotation:[0,.7332176136,.679994067,0],translation:[0,2.39137484,0]},"knife-asscher":{rotation:[0,.7528008654,.6582483248,0],translation:[0,2.17487496,0]},"knife-baguette":{rotation:[0,.7811716634,.6243162918,0],translation:[0,2.9366023,0]},"knife-checkerboard":{rotation:[0,.759771075,.6501906747,0],translation:[0,2.360154,0]},"knife-cushion":{rotation:[0,.7576246976,.6526904454,0],translation:[0,2.30326071,0]},"knife-emerald":{rotation:[0,.7667945514,.6418926047,0],translation:[0,2.54803898,0]},"knife-hexagon":{rotation:[0,.7685491081,.6397908005,0],translation:[0,2.59419598,0]},"knife-kite":{rotation:[0,.7969072918,.6041016208,0],translation:[0,3.36635219,0]},"knife-marquise":{rotation:[0,.7921721403,.6102977143,0],translation:[0,3.23592939,0]},"knife-old-european":{rotation:[0,.7545802845,.6562077371,0],translation:[0,2.22250456,0]},"knife-old-mine":{rotation:[0,.7558823308,.6547074935,0],translation:[0,2.2562884,0]},"knife-oval":{rotation:[0,.7693357381,.6388446776,0],translation:[0,2.61587291,0]},"knife-pear":{rotation:[0,.7908932374,.6119541543,0],translation:[0,3.20300793,0]},"knife-portuguese":{rotation:[0,.7537961748,.6571083068,0],translation:[0,2.20169174,0]},"knife-princess":{rotation:[0,.7514697408,.6597675565,0],translation:[0,2.14033648,0]},"knife-radiant":{rotation:[0,.7625632696,.6469136418,0],translation:[0,2.4336784,0]},"knife-rose":{rotation:[0,.7807449234,.6248498737,0],translation:[0,2.92416051,0]},"knife-round":{rotation:[0,.7563080566,.6542156552,0],translation:[0,2.26787452,0]},"knife-trillion":{rotation:[0,.7470612275,.6647552349,0],translation:[0,2.02229586,0]},"marquise-asscher":{rotation:[0,.7324398533,.6808317422,0],translation:[0,2.55107381,0]},"marquise-baguette":{rotation:[0,.7732106083,.6341493162,0],translation:[0,3.53666798,0]},"marquise-checkerboard":{rotation:[0,.738987414,.6737192308,0],translation:[0,2.7062719,0]},"marquise-cushion":{rotation:[0,.7368665371,.6760382434,0],translation:[0,2.65474424,0]},"marquise-emerald":{rotation:[0,.7465648703,.665312629,0],translation:[0,2.88722465,0]},"marquise-hexagon":{rotation:[0,.7464841817,.6654031608,0],translation:[0,2.88352162,0]},"marquise-kite":{rotation:[0,.786456068,.6176462201,0],translation:[0,3.86702797,0]},"marquise-marquise":{rotation:[0,.7860670933,.6181411852,0],translation:[0,3.85700712,0]},"marquise-old-european":{rotation:[0,.7324110783,.6808626972,0],translation:[0,2.55082447,0]},"marquise-old-mine":{rotation:[0,.7359218401,.6770664999,0],translation:[0,2.63345976,0]},"marquise-oval":{rotation:[0,.7484861316,.6631504436,0],translation:[0,2.93352191,0]},"marquise-pear":{rotation:[0,.7843857334,.6202733439,0],translation:[0,3.81510433,0]},"marquise-portuguese":{rotation:[0,.7315672951,.6817692372,0],translation:[0,2.53014912,0]},"marquise-princess":{rotation:[0,.7364191484,.6765255633,0],translation:[0,2.64483292,0]},"marquise-radiant":{rotation:[0,.7452641524,.6667693328,0],translation:[0,2.85596803,0]},"marquise-rose":{rotation:[0,.7579059933,.652363783,0],translation:[0,3.16083699,0]},"marquise-round":{rotation:[0,.7344460033,.6786671263,0],translation:[0,2.59858942,0]},"marquise-trillion":{rotation:[0,.7304097516,.6830092201,0],translation:[0,2.50189625,0]},"pave-asscher":{rotation:[0,.7456468044,.6663413863,0],translation:[0,2.01074591,0]},"pave-baguette":{rotation:[0,.7834326608,.6214766818,0],translation:[0,3.07018952,0]},"pave-checkerboard":{rotation:[0,.7515769444,.6596454325,0],translation:[0,2.17150512,0]},"pave-cushion":{rotation:[0,.7497471619,.6617244088,0],translation:[0,2.12168637,0]},"pave-emerald":{rotation:[0,.7589401204,.6511604208,0],translation:[0,2.37488074,0]},"pave-hexagon":{rotation:[0,.7584672113,.6517112009,0],translation:[0,2.36167245,0]},"pave-kite":{rotation:[0,.7955653452,.6058677921,0],translation:[0,3.42204862,0]},"pave-marquise":{rotation:[0,.7953930076,.606094022,0],translation:[0,3.41702343,0]},"pave-old-european":{rotation:[0,.7453510629,.6666721781,0],translation:[0,2.00276168,0]},"pave-old-mine":{rotation:[0,.7488164282,.6627774565,0],translation:[0,2.0964642,0]},"pave-oval":{rotation:[0,.7603980166,.6494573553,0],translation:[0,2.41563829,0]},"pave-pear":{rotation:[0,.793758648,.6082328574,0],translation:[0,3.36940834,0]},"pave-portuguese":{rotation:[0,.7446657736,.6674375518,0],translation:[0,1.98427047,0]},"pave-princess":{rotation:[0,.7493292438,.6621976173,0],translation:[0,2.11035824,0]},"pave-radiant":{rotation:[0,.7576528033,.6526578198,0],translation:[0,2.33894064,0]},"pave-rose":{rotation:[0,.7706186016,.6372966114,0],translation:[0,2.70300384,0]},"pave-round":{rotation:[0,.7471627298,.6646411477,0],translation:[0,2.05170793,0]},"pave-trillion":{rotation:[0,.743869583,.6683248038,0],translation:[0,1.96280287,0]},"petal-asscher":{rotation:[0,.7432675871,.6689942406,0],translation:[0,1.94545778,0]},"petal-baguette":{rotation:[0,.7799837411,.6257997792,0],translation:[0,2.96879335,0]},"petal-checkerboard":{rotation:[0,.7495077205,.6619956019,0],translation:[0,2.11490569,0]},"petal-cushion":{rotation:[0,.7473531176,.6644270597,0],translation:[0,2.0551848,0]},"petal-emerald":{rotation:[0,.7564527448,.6540483505,0],translation:[0,2.30506813,0]},"petal-hexagon":{rotation:[0,.7571603976,.6532290045,0],translation:[0,2.32400163,0]},"petal-kite":{rotation:[0,.7913396071,.6113768283,0],translation:[0,3.29793161,0]},"petal-marquise":{rotation:[0,.7914072782,.6112892278,0],translation:[0,3.30097015,0]},"petal-old-european":{rotation:[0,.7443527854,.6677865908,0],translation:[0,1.97529577,0]},"petal-old-mine":{rotation:[0,.7461928145,.6657298879,0],translation:[0,2.02517834,0]},"petal-oval":{rotation:[0,.759051341,.6510307686,0],translation:[0,2.37590087,0]},"petal-pear":{rotation:[0,.7901490731,.6129147104,0],translation:[0,3.26420157,0]},"petal-portuguese":{rotation:[0,.7437060646,.668506761,0],translation:[0,1.95574877,0]},"petal-princess":{rotation:[0,.7468303941,.6650145581,0],translation:[0,2.04259436,0]},"petal-radiant":{rotation:[0,.7548739195,.6558699305,0],translation:[0,2.26042363,0]},"petal-rose":{rotation:[0,.7687890939,.6395024074,0],translation:[0,2.65148789,0]},"petal-round":{rotation:[0,.7461590312,.6657677524,0],translation:[0,2.02163047,0]},"petal-trillion":{rotation:[0,.7416296745,.6708095302,0],translation:[0,1.90114863,0]},"ribbon-asscher":{rotation:[0,.7355467508,.6774739681,0],translation:[0,2.33426245,0]},"ribbon-baguette":{rotation:[0,.7734688193,.6338343519,0],translation:[0,3.41934799,0]},"ribbon-checkerboard":{rotation:[0,.7420463599,.6703485659,0],translation:[0,2.5182499,0]},"ribbon-cushion":{rotation:[0,.7397827127,.6728458501,0],translation:[0,2.45400908,0]},"ribbon-emerald":{rotation:[0,.7489898048,.6625815213,0],translation:[0,2.71580001,0]},"ribbon-hexagon":{rotation:[0,.7498225023,.6616390368,0],translation:[0,2.73957757,0]},"ribbon-kite":{rotation:[0,.775508556,.631337057,0],translation:[0,3.47951469,0]},"ribbon-marquise":{rotation:[0,.7716867791,.6360027633,0],translation:[0,3.36970465,0]},"ribbon-old-european":{rotation:[0,.7367522894,.6761627496,0],translation:[0,2.368615,0]},"ribbon-old-mine":{rotation:[0,.7385968053,.6741474313,0],translation:[0,2.4204399,0]},"ribbon-oval":{rotation:[0,.7517405957,.6594589272,0],translation:[0,2.79344994,0]},"ribbon-pear":{rotation:[0,.7741138896,.6330463537,0],translation:[0,3.44032244,0]},"ribbon-portuguese":{rotation:[0,.7360025864,.6769787241,0],translation:[0,2.34698625,0]},"ribbon-princess":{rotation:[0,.7392322504,.6734505772,0],translation:[0,2.4386245,0]},"ribbon-radiant":{rotation:[0,.7478909673,.6638215883,0],translation:[0,2.68444828,0]},"ribbon-rose":{rotation:[0,.7608523592,.6489250245,0],translation:[0,3.05608023,0]},"ribbon-round":{rotation:[0,.7386321276,.6741087301,0],translation:[0,2.42019254,0]},"ribbon-trillion":{rotation:[0,.7394985956,.6731580997,0],translation:[0,2.44623861,0]},"solitaire-asscher":{rotation:[0,.745699428,.666282495,0],translation:[0,2.01059305,0]},"solitaire-baguette":{rotation:[0,.7834642326,.6214368803,0],translation:[0,3.06950098,0]},"solitaire-checkerboard":{rotation:[0,.7516100488,.6596077126,0],translation:[0,2.17178625,0]},"solitaire-cushion":{rotation:[0,.7497543073,.6617163129,0],translation:[0,2.12143106,0]},"solitaire-emerald":{rotation:[0,.7589623726,.6511344846,0],translation:[0,2.37402895,0]},"solitaire-hexagon":{rotation:[0,.7584787767,.6516977408,0],translation:[0,2.36116185,0]},"solitaire-kite":{rotation:[0,.7956110903,.6058077195,0],translation:[0,3.42290047,0]},"solitaire-marquise":{rotation:[0,.7953802943,.6061107056,0],translation:[0,3.41649715,0]},"solitaire-old-european":{rotation:[0,.7453854273,.6666337561,0],translation:[0,2.00128629,0]},"solitaire-old-mine":{rotation:[0,.7488399346,.6627508977,0],translation:[0,2.09617612,0]},"solitaire-oval":{rotation:[0,.7604103716,.6494428896,0],translation:[0,2.41509367,0]},"solitaire-pear":{rotation:[0,.7937856852,.6081975714,0],translation:[0,3.36933267,0]},"solitaire-portuguese":{rotation:[0,.7446741296,.6674282288,0],translation:[0,1.98391743,0]},"solitaire-princess":{rotation:[0,.7493509244,.6621730832,0],translation:[0,2.10952593,0]},"solitaire-radiant":{rotation:[0,.7576737492,.6526335034,0],translation:[0,2.33830472,0]},"solitaire-rose":{rotation:[0,.7706199812,.6372949431,0],translation:[0,2.70295332,0]},"solitaire-round":{rotation:[0,.7471776152,.6646244137,0],translation:[0,2.05105911,0]},"solitaire-trillion":{rotation:[0,.7439195421,.6682691935,0],translation:[0,1.96408366,0]},"split-asscher":{rotation:[0,.7453343919,.6666908161,0],translation:[0,1.99410866,0]},"split-baguette":{rotation:[0,.7826957072,.6224045549,0],translation:[0,3.02261578,0]},"split-checkerboard":{rotation:[0,.7512077388,.6600658551,0],translation:[0,2.15227061,0]},"split-cushion":{rotation:[0,.7493603327,.6621624361,0],translation:[0,2.10242189,0]},"split-emerald":{rotation:[0,.7584650027,.6517137713,0],translation:[0,2.34757782,0]},"split-hexagon":{rotation:[0,.7578110974,.6524740153,0],translation:[0,2.33119546,0]},"split-kite":{rotation:[0,.794875102,.6067730813,0],translation:[0,3.36966335,0]},"split-marquise":{rotation:[0,.794657256,.6070583542,0],translation:[0,3.36481601,0]},"split-old-european":{rotation:[0,.7448416308,.6672412944,0],translation:[0,1.98078985,0]},"split-old-mine":{rotation:[0,.7484300082,.6632137837,0],translation:[0,2.07696764,0]},"split-oval":{rotation:[0,.7597218864,.6502481491,0],translation:[0,2.38367704,0]},"split-pear":{rotation:[0,.7930595519,.6091441103,0],translation:[0,3.31798575,0]},"split-portuguese":{rotation:[0,.7441700081,.6679902687,0],translation:[0,1.96217422,0]},"split-princess":{rotation:[0,.7488798511,.6627057934,0],translation:[0,2.08849633,0]},"split-radiant":{rotation:[0,.7572050044,.653177297,0],translation:[0,2.31420638,0]},"split-rose":{rotation:[0,.7697692226,.6383222884,0],translation:[0,2.66003568,0]},"split-round":{rotation:[0,.7466333912,.665235732,0],translation:[0,2.02879811,0]},"split-trillion":{rotation:[0,.7435822593,.6686444673,0],translation:[0,1.94636591,0]},"trilogy-asscher":{rotation:[0,.7456994417,.6662824797,0],translation:[0,2.0105926,0]},"trilogy-baguette":{rotation:[0,.7834525195,.621451647,0],translation:[0,3.06916191,0]},"trilogy-checkerboard":{rotation:[0,.7516205422,.6595957555,0],translation:[0,2.1710688,0]},"trilogy-cushion":{rotation:[0,.7497493196,.6617219641,0],translation:[0,2.12159604,0]},"trilogy-emerald":{rotation:[0,.7589505681,.6511482437,0],translation:[0,2.37514144,0]},"trilogy-hexagon":{rotation:[0,.7584961341,.6516775387,0],translation:[0,2.36039549,0]},"trilogy-kite":{rotation:[0,.7956270513,.6057867572,0],translation:[0,3.4216711,0]},"trilogy-marquise":{rotation:[0,.795395898,.6060902288,0],translation:[0,3.41575444,0]},"trilogy-old-european":{rotation:[0,.7453571706,.6666653495,0],translation:[0,2.00249946,0]},"trilogy-old-mine":{rotation:[0,.7488433654,.6627470212,0],translation:[0,2.09596324,0]},"trilogy-oval":{rotation:[0,.760398449,.649456849,0],translation:[0,2.41561923,0]},"trilogy-pear":{rotation:[0,.7937998678,.6081790608,0],translation:[0,3.36974712,0]},"trilogy-portuguese":{rotation:[0,.7446661068,.6674371801,0],translation:[0,1.9842564,0]},"trilogy-princess":{rotation:[0,.7493427894,.6621822891,0],translation:[0,2.10986484,0]},"trilogy-radiant":{rotation:[0,.7577015157,.6526012666,0],translation:[0,2.33853597,0]},"trilogy-rose":{rotation:[0,.7706095629,.6373075409,0],translation:[0,2.70333482,0]},"trilogy-round":{rotation:[0,.7471904737,.6646099578,0],translation:[0,2.05049862,0]},"trilogy-trillion":{rotation:[0,.7439216367,.6682668617,0],translation:[0,1.96399908,0]},"wishbone-asscher":{rotation:[0,.7427911044,.6695232447,0],translation:[0,2.03886911,0]},"wishbone-baguette":{rotation:[0,.7804630809,.6252018709,0],translation:[0,3.10050045,0]},"wishbone-checkerboard":{rotation:[0,.7490940647,.6624636459,0],translation:[0,2.21324346,0]},"wishbone-cushion":{rotation:[0,.7468822871,.6649562762,0],translation:[0,2.15150717,0]},"wishbone-emerald":{rotation:[0,.7561748853,.6543695766,0],translation:[0,2.41084935,0]},"wishbone-hexagon":{rotation:[0,.7568824573,.6535510277,0],translation:[0,2.43151146,0]},"wishbone-kite":{rotation:[0,.7823301625,.6228639633,0],translation:[0,3.15572235,0]},"wishbone-marquise":{rotation:[0,.7786550137,.6274522848,0],translation:[0,3.04860281,0]},"wishbone-old-european":{rotation:[0,.7438366536,.6683614537,0],translation:[0,2.06767549,0]},"wishbone-old-mine":{rotation:[0,.745791319,.6661796368,0],translation:[0,2.12113236,0]},"wishbone-oval":{rotation:[0,.7588155736,.6513055545,0],translation:[0,2.48526502,0]},"wishbone-pear":{rotation:[0,.7810519691,.6244660292,0],translation:[0,3.11807999,0]},"wishbone-portuguese":{rotation:[0,.743140928,.6691349349,0],translation:[0,2.04859213,0]},"wishbone-princess":{rotation:[0,.7464649567,.6654247278,0],translation:[0,2.14047432,0]},"wishbone-radiant":{rotation:[0,.7551117649,.6555960818,0],translation:[0,2.38163478,0]},"wishbone-rose":{rotation:[0,.7688313872,.6394515604,0],translation:[0,2.76829431,0]},"wishbone-round":{rotation:[0,.74566451,.6663215729,0],translation:[0,2.11690772,0]},"wishbone-trillion":{rotation:[0,.746809817,.6650376661,0],translation:[0,2.15064164,0]}},a_=Object.freeze({setting:["solitaire","trilogy","pave"],cut:["round","oval","emerald","pear"],metal:["platinum","yellow-gold","rose-gold"]}),o_=Object.freeze({setting:"solitaire",cut:"oval",metal:"yellow-gold",carats:1.5});function jc(s,e=o_){const t={...e};for(const[i,r]of Object.entries(a_))r.includes(s[i])&&(t[i]=s[i]);const n=Number(s.carats);return Number.isFinite(n)&&n>=.5&&n<=3&&(t.carats=Math.round(n*20)/20),t}function l_(s){const e=s.ground.material;let t;function n(){const r=new dn({color:"#132e21",metalness:0,roughness:1,specularIntensity:.28,sheen:.25,sheenColor:"#34523b",sheenRoughness:.95,envMapIntensity:.25});return r.onBeforeCompile=e.onBeforeCompile,r.customProgramCacheKey=()=>"aurelle-forest-nap",s.texLoader.load(fi("assets/surfaces/forest-nap.webp"),a=>{a.wrapS=a.wrapT=ei,a.repeat.setScalar(s.ground.geometry.parameters.width/33),a.anisotropy=Math.min(8,s.renderer.capabilities.getMaxAnisotropy()),r.map=r.bumpMap=a,r.bumpScale=.022,r.needsUpdate=!0,s.ground.material===r&&s.invalidate(!0)}),r}let i;return r=>{if(r===i)return;i=r;const a=r==="pine";s.ground.material=a?t??=n():e,s.scene.background.set(a?"#253f31":s.activeRig.backgroundColor),s.scene.fog.color.copy(s.scene.background),s.reflectViewingSurface=!0,s.causticMap.uniforms.gain.value=3.5,s.causticMap.dirty=!0,s.invalidate(!0)}}const K0="aurelle.viewing-surface";function Ir(...s){return s.find(e=>e==="pine"||e==="chalk")??"pine"}function c_(s,{onStatus:e=()=>{},initialSurface:t}={}){const n=new Z2(s,i_,s_,r_,()=>{},()=>{}),i=l_(n);let r=Ir(t);function a(m){r=Ir(m,r),n.env&&i(r)}n.controls.enableZoom=!1,n.controls.enableDamping=!0,n.controls.enablePan=!1,n.lens.sparkle=.5;function o(){n.reset(),n.controls.target.set(0,1.5,3.3),n.camera.position.set(0,18,49),n.controls.update(),n.invalidate()}o();let c=jc(Object.fromEntries(new URLSearchParams(location.search))),l=Promise.resolve(),u=0,h=!1,d=!1;const f=(m,p)=>e({status:m,design:{...c},error:p});function g(m={}){c=jc(m,c);const p={...c},x=++u;return f("loading"),l=l.catch(()=>{}).then(async()=>{if(x===u)try{n.env||await n.setLight("softbox"),i(r),(!n.model||n.state.setting!==p.setting||n.state.cut!==p.cut)&&await n.setDesign(p.setting,p.cut),n.setMetal(p.metal),n.setCarats(p.carats),x===u&&(s.dataset.ready="true",f("ready"))}catch(y){throw x===u&&f("error",y),y}}),l}return new IntersectionObserver(([m])=>{h=!m.isIntersecting,n.state.spin=d&&!h,h||n.invalidate()},{rootMargin:"120px"}).observe(s),s.addEventListener("keydown",m=>{const p={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]};if(!p[m.key])return;m.preventDefault();const[x,y]=p[m.key],M=n.camera.position.distanceTo(n.controls.target),w=n.controls.getAzimuthalAngle()+x,A=Math.max(.1,Math.min(Math.PI*.48,n.controls.getPolarAngle()+y));n.camera.position.set(n.controls.target.x+M*Math.sin(A)*Math.sin(w),n.controls.target.y+M*Math.cos(A),n.controls.target.z+M*Math.sin(A)*Math.cos(w)),n.controls.update(),n.invalidate()}),{ready:g(c),update:g,setSurface:a,getDesign:()=>({...c}),toggleSpin(){return d=!d,n.state.spin=d&&!h,n.invalidate(),d},reset:o,zoom:m=>n.zoom(m)}}const ke=s=>document.getElementById(s),Is={solitaire:{name:"The Solé",cut:"oval",metal:"yellow-gold"},trilogy:{name:"The Three",cut:"emerald",metal:"platinum"},pave:{name:"The Lumière",cut:"round",metal:"rose-gold"}},Z0={round:"Round brilliant",oval:"Oval",emerald:"Emerald-cut",pear:"Pear-shaped"},h_={round:"Round / A circular outline with brilliant-cut facets.",oval:"Oval / An elongated silhouette with softly rounded ends.",emerald:"Emerald / Long step-cut facets with clipped corners.",pear:"Pear / A rounded base tapering to a single point."},Uo={platinum:"Platinum","yellow-gold":"18k yellow gold","rose-gold":"18k rose gold"},u_=["setting","cut","metal","carats"];let $t,$0,J0;try{J0=localStorage.getItem(K0)}catch{}let $n=Ir(new URLSearchParams(location.search).get("surface"),J0);const ol=ke("viewing-surface");function Q0(){for(const s of ol.querySelectorAll("input"))s.checked=s.value===$n;document.querySelector(".ring-stage").dataset.surface=$n}Q0();ol.addEventListener("change",s=>{$n=Ir(s.target.value,$n),Q0(),$t?.setSurface($n);try{localStorage.setItem(K0,$n)}catch{}});function d_(s){return`${Is[s.setting].name} · ${Z0[s.cut]} · ${Number(s.carats).toFixed(2)} ct · ${Uo[s.metal]}`}function ll(s){if(!(!s||!Is[s.setting])){for(const e of["setting","cut","metal"])document.querySelectorAll(`[data-${e}]`).forEach(t=>t.setAttribute("aria-pressed",String(t.dataset[e]===s[e])));ke("current-ring-name").textContent=Is[s.setting].name,ke("current-ring-description").textContent=`${Z0[s.cut]} diamond · ${Uo[s.metal]}`,ke("metal-label").textContent=Uo[s.metal],ke("setting-label").textContent=document.querySelector('[data-setting="'+s.setting+'"]').textContent,ke("cut-description").textContent=h_[s.cut],ke("carat-display").textContent=`${Number(s.carats).toFixed(2)} ct`,ke("carats").value=s.carats,ke("enquiry-design").value=d_(s),ke("contact-design").textContent=ke("enquiry-design").value}}function Kc({status:s,design:e,error:t}){const n=ke("studio-loading"),i=document.querySelector(".ring-stage");s==="ready"&&(i.dataset.ready="true"),s==="error"&&(i.dataset.ready="false"),ol.disabled=s==="error",n.hidden=s==="ready",n.classList.toggle("is-error",s==="error"),ke("studio-status").textContent=s==="error"?"The ring studio could not open. You can still explore our rings below.":"Bringing your ring to light…",ke("studio-retry").hidden=s!=="error",s==="ready"&&(ll(e),ke("studio-feedback").textContent=""),s==="error"&&(ke("studio-feedback").textContent="3D viewing needs a browser with WebGL 2 enabled.",t&&console.error("Ring studio:",t))}async function cl(s){try{await $t.ready,await $t.update(s),ll($t.getDesign())}catch{ke("studio-feedback").textContent="That design could not load. Please try again."}}try{$t=c_(ke("ring-canvas"),{onStatus:Kc,initialSurface:$n}),$t.ready.catch(()=>{})}catch(s){Kc({status:"error",error:s})}for(const s of["setting","cut","metal"])document.querySelectorAll(`[data-${s}]`).forEach(e=>e.addEventListener("click",()=>cl({[s]:e.dataset[s]})));ke("carats").addEventListener("input",s=>{ke("carat-display").textContent=`${Number(s.target.value).toFixed(2)} ct`,cl({carats:Number(s.target.value)})});ke("spin-ring").addEventListener("click",async()=>{try{await $t.ready;const s=$t.toggleSpin();ke("spin-ring").setAttribute("aria-pressed",String(s)),ke("spin-ring").textContent=s?"Pause":"Rotate",ke("spin-ring").setAttribute("aria-label",s?"Pause automatic ring rotation":"Rotate ring automatically")}catch{ke("studio-feedback").textContent="Open the 3D studio to rotate your ring."}});ke("reset-ring").addEventListener("click",()=>$t?.reset());ke("studio-retry").addEventListener("click",()=>location.reload());let pi="diamond";const f_={setting:"Choose diamond",diamond:"Choose metal",metal:"Enquire about this ring"};function hl(s,e=!1){pi=s;for(const t of document.querySelectorAll("[data-panel]"))t.hidden=t.dataset.panel!==pi;for(const t of document.querySelectorAll("[data-step]"))t.setAttribute("aria-pressed",String(t.dataset.step===pi));ke("step-next").textContent=f_[pi],e&&document.querySelector('[data-step="'+pi+'"]').focus()}document.querySelectorAll("[data-step]").forEach(s=>s.addEventListener("click",()=>hl(s.dataset.step)));ke("step-next").addEventListener("click",()=>{if(pi==="metal"){eh(ke("step-next"));return}hl(pi==="setting"?"diamond":"metal",!0)});document.querySelectorAll("[data-explore]").forEach(s=>s.addEventListener("click",()=>{const e=s.dataset.explore;hl("diamond"),cl({setting:e,cut:Is[e].cut,metal:Is[e].metal,carats:1.5})}));ke("share-design").addEventListener("click",async()=>{if(!$t){ke("studio-feedback").textContent="The 3D studio is unavailable. You can still begin an enquiry below.";return}const s=new URL(location.href),e=$t.getDesign();for(const t of u_)s.searchParams.set(t,e[t]);s.searchParams.set("surface",$n),s.hash="create";try{await navigator.clipboard.writeText(s.href),ke("studio-feedback").textContent="Design link copied. Keep it, or share it with someone special.",ke("share-design").textContent="Link copied",window.setTimeout(()=>{ke("share-design").textContent="Save this design"},2800)}catch{const t=document.createElement("input");t.value=s.href,t.readOnly=!0,t.setAttribute("aria-label","Your design link"),t.className="share-fallback",ke("studio-feedback").replaceChildren("Copy your design link: ",t),t.focus(),t.select()}});const zi=document.querySelector(".menu-toggle"),ul=ke("site-nav");function dl(){ul.classList.remove("is-open"),zi.setAttribute("aria-expanded","false"),zi.textContent="Menu"}zi.addEventListener("click",()=>{const s=zi.getAttribute("aria-expanded")!=="true";zi.setAttribute("aria-expanded",String(s)),zi.textContent=s?"Close":"Menu",ul.classList.toggle("is-open",s)});ul.querySelectorAll("a,button").forEach(s=>s.addEventListener("click",dl));document.addEventListener("keydown",s=>{s.key==="Escape"&&dl()});document.addEventListener("click",s=>{s.target.closest(".site-header")||dl()});const gi=ke("enquiry-dialog");function eh(s){$0=s,$t&&ll($t.getDesign()),ke("enquiry-feedback").textContent="",gi.showModal(),document.body.classList.add("dialog-open")}document.querySelectorAll("[data-enquire]").forEach(s=>s.addEventListener("click",()=>eh(s)));ke("close-enquiry").addEventListener("click",()=>gi.close());gi.addEventListener("click",s=>{if(s.target!==gi)return;const e=gi.getBoundingClientRect();(s.clientX<e.left||s.clientX>e.right||s.clientY<e.top||s.clientY>e.bottom)&&gi.close()});gi.addEventListener("close",()=>{document.body.classList.remove("dialog-open"),$0?.focus()});ke("enquiry-form").addEventListener("submit",s=>{s.preventDefault();const e=s.currentTarget;if(!e.reportValidity())return;const t=new FormData(e),n=`Ring enquiry from ${t.get("name")}`,i=`Hello Aurelle,

I would like to talk about a ring.

Name: ${t.get("name")}
Email: ${t.get("email")}
Design: ${t.get("design")}

${t.get("message")||""}

Thank you.`,r=document.createElement("a");r.href=`mailto:?subject=${encodeURIComponent(n)}&body=${encodeURIComponent(i)}`,r.click(),ke("enquiry-feedback").textContent="If your email app opened, review the draft there before sending."});
