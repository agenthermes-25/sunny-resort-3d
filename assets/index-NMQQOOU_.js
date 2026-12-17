(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ba="170",Tu=0,Za=1,Eu=2,Ec=1,Ac=2,zn=3,oi=0,tn=1,Lt=2,si=0,ns=1,Gn=2,ja=3,Qa=4,Au=5,Si=100,Cu=101,Ru=102,Pu=103,Lu=104,Du=200,Iu=201,Uu=202,Nu=203,Ro=204,Po=205,Fu=206,Ou=207,Bu=208,zu=209,ku=210,Gu=211,Vu=212,Hu=213,Wu=214,Lo=0,Do=1,Io=2,rs=3,Uo=4,No=5,Fo=6,Oo=7,Cc=0,Xu=1,qu=2,ri=0,Yu=1,$u=2,Ju=3,Rc=4,Ku=5,Zu=6,ju=7,Pc=300,os=301,as=302,Bo=303,zo=304,Fr=306,gn=1e3,pn=1001,ko=1002,bn=1003,Qu=1004,qs=1005,Pn=1006,Vr=1007,bi=1008,$n=1009,Lc=1010,Dc=1011,Os=1012,Ta=1013,Ai=1014,Vn=1015,zs=1016,Ea=1017,Aa=1018,ls=1020,Ic=35902,Uc=1021,Nc=1022,wn=1023,Fc=1024,Oc=1025,is=1026,cs=1027,Bc=1028,Ca=1029,zc=1030,Ra=1031,Pa=1033,Mr=33776,Sr=33777,wr=33778,br=33779,Go=35840,Vo=35841,Ho=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,$o=37808,Jo=37809,Ko=37810,Zo=37811,jo=37812,Qo=37813,ea=37814,ta=37815,na=37816,ia=37817,sa=37818,ra=37819,oa=37820,aa=37821,Tr=36492,la=36494,ca=36495,kc=36283,ua=36284,ha=36285,fa=36286,eh=3200,th=3201,Gc=0,nh=1,ii="",Pt="srgb",_s="srgb-linear",Or="linear",St="srgb",Fi=7680,el=519,ih=512,sh=513,rh=514,Vc=515,oh=516,ah=517,lh=518,ch=519,da=35044,tl="300 es",Hn=2e3,Pr=2001;class vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nl=1234567;const Is=Math.PI/180,Bs=180/Math.PI;function Wn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Yt(i,e,t){return Math.max(e,Math.min(t,i))}function La(i,e){return(i%e+e)%e}function uh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hh(i,e,t){return i!==e?(t-i)/(e-i):0}function Us(i,e,t){return(1-t)*i+t*e}function fh(i,e,t,n){return Us(i,e,1-Math.exp(-t*n))}function dh(i,e=1){return e-Math.abs(La(i,e*2)-e)}function ph(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _h(i,e){return i+Math.random()*(e-i)}function vh(i){return i*(.5-Math.random())}function xh(i){i!==void 0&&(nl=i);let e=nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yh(i){return i*Is}function Mh(i){return i*Bs}function Sh(i){return(i&i-1)===0&&i!==0}function wh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Th(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const vt={DEG2RAD:Is,RAD2DEG:Bs,generateUUID:Wn,clamp:Yt,euclideanModulo:La,mapLinear:uh,inverseLerp:hh,lerp:Us,damp:fh,pingpong:dh,smoothstep:ph,smootherstep:mh,randInt:gh,randFloat:_h,randFloatSpread:vh,seededRandom:xh,degToRad:yh,radToDeg:Mh,isPowerOfTwo:Sh,ceilPowerOfTwo:wh,floorPowerOfTwo:bh,setQuaternionFromProperEuler:Th,normalize:_t,denormalize:Sn};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,n,s,r,o,a,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],T=s[4],y=s[7],N=s[2],A=s[5],R=s[8];return r[0]=o*x+a*b+l*N,r[3]=o*m+a*T+l*A,r[6]=o*f+a*y+l*R,r[1]=c*x+h*b+u*N,r[4]=c*m+h*T+u*A,r[7]=c*f+h*y+u*R,r[2]=d*x+p*b+g*N,r[5]=d*m+p*T+g*A,r[8]=d*f+p*y+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hr=new st;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eh(){const i=Lr("canvas");return i.style.display="block",i}const il={};function Rs(i){i in il||(il[i]=!0,console.warn(i))}function Ah(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ch(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ut={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?Or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const sl=[.64,.33,.3,.6,.15,.06],rl=[.2126,.7152,.0722],ol=[.3127,.329],al=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut.define({[_s]:{primaries:sl,whitePoint:ol,transfer:Or,toXYZ:al,fromXYZ:ll,luminanceCoefficients:rl,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:sl,whitePoint:ol,transfer:St,toXYZ:al,fromXYZ:ll,luminanceCoefficients:rl,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});let Oi;class Ph{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=Lr("canvas")),Oi.width=e.width,Oi.height=e.height;const n=Oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lh=0;class Wc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wr(s[o].image)):r.push(Wr(s[o]))}else r=Wr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dh=0;class nn extends vs{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=pn,s=pn,r=Pn,o=bi,a=wn,l=$n,c=nn.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Wn(),this.name="",this.source=new Wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Pc;nn.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,n=0,s=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(p+1)/2,N=(f+1)/2,A=(h+d)/4,R=(u+x)/4,I=(g+m)/4;return T>y&&T>N?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=R/n):y>N?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=I/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=R/r,s=I/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ih extends vs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Wc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Ih{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xc extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uh extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ks{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a;const f=l*d+c*p+h*g+u*x,b=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){const N=Math.sqrt(T),A=Math.atan2(N,f*b);m=Math.sin(m*A)/N,a=Math.sin(a*A)/N}const y=a*b;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xr.copy(this).projectOnVector(e),this.sub(Xr)}reflect(e){return this.sub(Xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xr=new L,cl=new ks;class Gs{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),$s.subVectors(this.max,ys),Bi.subVectors(e.a,ys),zi.subVectors(e.b,ys),ki.subVectors(e.c,ys),Zn.subVectors(zi,Bi),jn.subVectors(ki,zi),pi.subVectors(Bi,ki);let t=[0,-Zn.z,Zn.y,0,-jn.z,jn.y,0,-pi.z,pi.y,Zn.z,0,-Zn.x,jn.z,0,-jn.x,pi.z,0,-pi.x,-Zn.y,Zn.x,0,-jn.y,jn.x,0,-pi.y,pi.x,0];return!qr(t,Bi,zi,ki,$s)||(t=[1,0,0,0,1,0,0,0,1],!qr(t,Bi,zi,ki,$s))?!1:(Js.crossVectors(Zn,jn),t=[Js.x,Js.y,Js.z],qr(t,Bi,zi,ki,$s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const In=[new L,new L,new L,new L,new L,new L,new L,new L],xn=new L,Ys=new Gs,Bi=new L,zi=new L,ki=new L,Zn=new L,jn=new L,pi=new L,ys=new L,$s=new L,Js=new L,mi=new L;function qr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);const a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Nh=new Gs,Ms=new L,Yr=new L;class Br{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Yr)),this.expandByPoint(Ms.copy(e.center).sub(Yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new L,$r=new L,Ks=new L,Qn=new L,Jr=new L,Zs=new L,Kr=new L;class Da{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$r.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub($r);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ks),a=Qn.dot(this.direction),l=-Qn.dot(Ks),c=Qn.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($r).addScaledVector(Ks,d),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Jr.subVectors(t,e),Zs.subVectors(n,e),Kr.crossVectors(Jr,Zs);let o=this.direction.dot(Kr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,e);const l=a*this.direction.dot(Zs.crossVectors(Qn,Zs));if(l<0)return null;const c=a*this.direction.dot(Jr.cross(Qn));if(c<0||l+c>o)return null;const h=-a*Qn.dot(Kr);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,g,x,m){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),o=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fh,e,Oh)}lookAt(e,t,n){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ei.crossVectors(n,an),ei.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ei.crossVectors(n,an)),ei.normalize(),js.crossVectors(an,ei),s[0]=ei.x,s[4]=js.x,s[8]=an.x,s[1]=ei.y,s[5]=js.y,s[9]=an.y,s[2]=ei.z,s[6]=js.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],T=n[7],y=n[11],N=n[15],A=s[0],R=s[4],I=s[8],w=s[12],_=s[1],C=s[5],B=s[9],z=s[13],W=s[2],G=s[6],k=s[10],Z=s[14],H=s[3],K=s[7],de=s[11],be=s[15];return r[0]=o*A+a*_+l*W+c*H,r[4]=o*R+a*C+l*G+c*K,r[8]=o*I+a*B+l*k+c*de,r[12]=o*w+a*z+l*Z+c*be,r[1]=h*A+u*_+d*W+p*H,r[5]=h*R+u*C+d*G+p*K,r[9]=h*I+u*B+d*k+p*de,r[13]=h*w+u*z+d*Z+p*be,r[2]=g*A+x*_+m*W+f*H,r[6]=g*R+x*C+m*G+f*K,r[10]=g*I+x*B+m*k+f*de,r[14]=g*w+x*z+m*Z+f*be,r[3]=b*A+T*_+y*W+N*H,r[7]=b*R+T*C+y*G+N*K,r[11]=b*I+T*B+y*k+N*de,r[15]=b*w+T*z+y*Z+N*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],b=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,T=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,y=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,N=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=t*b+n*T+s*y+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=b*R,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*R,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*R,e[4]=T*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*R,e[8]=y*R,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*R,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*R,e[12]=N*R,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,b=l*c,T=l*h,y=l*u,N=n.x,A=n.y,R=n.z;return s[0]=(1-(x+f))*N,s[1]=(p+y)*N,s[2]=(g-T)*N,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(d+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+T)*R,s[9]=(m-b)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),a=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);const c=1/r,h=1/o,u=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let p,g;if(a===Hn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hn){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,p=(n+s)*h;let g,x;if(a===Hn)g=(o+r)*u,x=-2*u;else if(a===Pr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new L,yn=new At,Fh=new L(0,0,0),Oh=new L(1,1,1),ei=new L,js=new L,an=new L,ul=new At,hl=new ks;class Ln{constructor(e=0,t=0,n=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Ia{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bh=0;const fl=new L,Vi=new ks,Nn=new At,Qs=new L,Ss=new L,zh=new L,kh=new ks,dl=new L(1,0,0),pl=new L(0,1,0),ml=new L(0,0,1),gl={type:"added"},Gh={type:"removed"},Hi={type:"childadded",child:null},Zr={type:"childremoved",child:null};class Vt extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new L,t=new Ln,n=new ks,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new st}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return fl.copy(e).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qs.copy(e):Qs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ss,Qs,this.up):Nn.lookAt(Qs,Ss,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gh),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,zh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,kh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Vt.DEFAULT_UP=new L(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new L,Fn=new L,jr=new L,On=new L,Wi=new L,Xi=new L,_l=new L,Qr=new L,eo=new L,to=new L,no=new wt,io=new wt,so=new wt;class dn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Fn.subVectors(n,t),jr.subVectors(e,t);const o=Mn.dot(Mn),a=Mn.dot(Fn),l=Mn.dot(jr),c=Fn.dot(Fn),h=Fn.dot(jr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(o,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(e,t),io.fromBufferAttribute(e,n),so.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(no,r.x),o.addScaledVector(io,r.y),o.addScaledVector(so,r.z),o}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Fn.subVectors(e,t),Mn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Mn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Wi.subVectors(s,n),Xi.subVectors(r,n),Qr.subVectors(e,n);const l=Wi.dot(Qr),c=Xi.dot(Qr);if(l<=0&&c<=0)return t.copy(n);eo.subVectors(e,s);const h=Wi.dot(eo),u=Xi.dot(eo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Wi,o);to.subVectors(e,r);const p=Wi.dot(to),g=Xi.dot(to);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Xi,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return _l.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(_l,a);const f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},er={h:0,s:0,l:0};function ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class at{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=La(e,1),t=Yt(t,0,1),n=Yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ro(o,r,e+1/3),this.g=ro(o,r,e),this.b=ro(o,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=qc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ut.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Yt(Zt.r*255,0,255))*65536+Math.round(Yt(Zt.g*255,0,255))*256+Math.round(Yt(Zt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Zt.copy(this),t);const n=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Pt){ut.fromWorkingColorSpace(Zt.copy(this),e);const t=Zt.r,n=Zt.g,s=Zt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(er);const n=Us(ti.h,er.h,t),s=Us(ti.s,er.s,t),r=Us(ti.l,er.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new at;at.NAMES=qc;let Vh=0;class Li extends vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Wn(),this.name="",this.blending=ns,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Et extends Li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new L,tr=new Ne;class sn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==da&&(e.usage=this.usage),e}}class Yc extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $c extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Hh=0;const fn=new At,oo=new Vt,qi=new L,ln=new Gs,ws=new Gs,qt=new L;class kt extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?$c:Yc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(ln.min,ws.min),ln.expandByPoint(qt),qt.addVectors(ln.max,ws.max),ln.expandByPoint(qt)):(ln.expandByPoint(ws.min),ln.expandByPoint(ws.max))}ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(qi.fromBufferAttribute(e,c),qt.add(qi)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;const c=new L,h=new L,u=new L,d=new Ne,p=new Ne,g=new Ne,x=new L,m=new L;function f(I,w,_){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[I].add(x),a[w].add(x),a[_].add(x),l[I].add(m),l[w].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,w=b.length;I<w;++I){const _=b[I],C=_.start,B=_.count;for(let z=C,W=C+B;z<W;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const T=new L,y=new L,N=new L,A=new L;function R(I){N.fromBufferAttribute(s,I),A.copy(N);const w=a[I];T.copy(w),T.sub(N.multiplyScalar(N.dot(w))).normalize(),y.crossVectors(A,w);const C=y.dot(l[I])<0?-1:1;o.setXYZW(I,T.x,T.y,T.z,C)}for(let I=0,w=b.length;I<w;++I){const _=b[I],C=_.start,B=_.count;for(let z=C,W=C+B;z<W;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new At,gi=new Da,nr=new Br,xl=new L,ir=new L,sr=new L,rr=new L,ao=new L,or=new L,yl=new L,ar=new L;class re extends Vt{constructor(e=new kt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ao.fromBufferAttribute(u,e),o?or.addScaledVector(ao,h):or.addScaledVector(ao.sub(t),h))}t.add(or)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(nr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(nr,xl)===null||gi.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(vl.copy(r).invert(),gi.copy(e.ray).applyMatrix4(vl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,N=T;y<N;y+=3){const A=a.getX(y),R=a.getX(y+1),I=a.getX(y+2);s=lr(this,f,e,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const b=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=lr(this,o,e,n,c,h,u,b,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,N=T;y<N;y+=3){const A=y,R=y+1,I=y+2;s=lr(this,f,e,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const b=m,T=m+1,y=m+2;s=lr(this,o,e,n,c,h,u,b,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Wh(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===oi,a),l===null)return null;ar.copy(a),ar.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ar);return c<t.near||c>t.far?null:{distance:c,point:ar.clone(),object:i}}function lr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ir),i.getVertexPosition(l,sr),i.getVertexPosition(c,rr);const h=Wh(i,e,t,n,ir,sr,rr,yl);if(h){const u=new L;dn.getBarycoord(yl,ir,sr,rr,u),s&&(h.uv=dn.getInterpolatedAttribute(s,a,l,c,u,new Ne)),r&&(h.uv1=dn.getInterpolatedAttribute(r,a,l,c,u,new Ne)),o&&(h.normal=dn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};dn.getNormal(ir,sr,rr,d.normal),h.face=d,h.barycoord=u}return h}class bt extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function g(x,m,f,b,T,y,N,A,R,I,w){const _=y/R,C=N/I,B=y/2,z=N/2,W=A/2,G=R+1,k=I+1;let Z=0,H=0;const K=new L;for(let de=0;de<k;de++){const be=de*C-z;for(let Le=0;Le<G;Le++){const Ze=Le*_-B;K[x]=Ze*b,K[m]=be*T,K[f]=W,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[f]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(Le/R),u.push(1-de/I),Z+=1}}for(let de=0;de<I;de++)for(let be=0;be<R;be++){const Le=d+be+G*de,Ze=d+be+G*(de+1),se=d+(be+1)+G*(de+1),fe=d+(be+1)+G*de;l.push(Le,Ze,fe),l.push(Ze,se,fe),H+=6}a.addGroup(p,H,w),p+=H,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function us(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function en(i){const e={};for(let t=0;t<i.length;t++){const n=us(i[t]);for(const s in n)e[s]=n[s]}return e}function Xh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const qh={clone:us,merge:en};var Yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends Li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yh,this.fragmentShader=$h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Xh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Kc extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new L,Ml=new Ne,Sl=new Ne;class cn extends Kc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Ml,Sl),t.subVectors(Sl,Ml)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yi=-90,$i=1;class Jh extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(Yi,$i,e,t);s.layers=this.layers,this.add(s);const r=new cn(Yi,$i,e,t);r.layers=this.layers,this.add(r);const o=new cn(Yi,$i,e,t);o.layers=this.layers,this.add(o);const a=new cn(Yi,$i,e,t);a.layers=this.layers,this.add(a);const l=new cn(Yi,$i,e,t);l.layers=this.layers,this.add(l);const c=new cn(Yi,$i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zc extends nn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:os,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kh extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:si});r.uniforms.tEquirect.value=t;const o=new re(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Pn),new Jh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const lo=new L,Zh=new L,jh=new st;class yi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=lo.subVectors(n,t).cross(Zh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||jh.getNormalMatrix(e),s=this.coplanarPoint(lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Br,cr=new L;class Ua{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],T=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-p,y-f).normalize(),n[1].setComponents(l+r,d+c,m+p,y+f).normalize(),n[2].setComponents(l+o,d+h,m+g,y+b).normalize(),n[3].setComponents(l-o,d-h,m-g,y-b).normalize(),n[4].setComponents(l-a,d-u,m-x,y-T).normalize(),t===Hn)n[5].setComponents(l+a,d+u,m+x,y+T).normalize();else if(t===Pr)n[5].setComponents(a,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(cr.x=s.normal.x>0?e.max.x:e.min.x,cr.y=s.normal.y>0?e.max.y:e.min.y,cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qh(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class mn extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const b=f*d-o;for(let T=0;T<c;T++){const y=T*u-r;g.push(y,-b,0),x.push(0,0,1),m.push(T/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){const T=b+c*f,y=b+c*(f+1),N=b+1+c*(f+1),A=b+1+c*f;p.push(T,y,A),p.push(y,N,A)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,Tf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ef=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Qf=`struct PhysicalMaterial {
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
}`,ed=`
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
#endif`,td=`#if defined( RE_IndirectDiffuse )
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
#endif`,nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ud=`#if defined( USE_POINTS_UV )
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
#endif`,hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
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
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wd=`#ifdef USE_NORMALMAP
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
#endif`,bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ld=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Id=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zd=`float getShadowMask() {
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
}`,kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Vd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,Wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Jd=`#ifdef USE_TRANSMISSION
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lp=`#define DISTANCE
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
}`,cp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,pp=`#include <common>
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#define LAMBERT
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
}`,_p=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,yp=`#define NORMAL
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
}`,Mp=`#define NORMAL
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
}`,Sp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,bp=`#define STANDARD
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
}`,Tp=`#define STANDARD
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
}`,Ep=`#define TOON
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
}`,Ap=`#define TOON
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
}`,Cp=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Lp=`uniform vec3 color;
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
}`,Dp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:ef,alphahash_pars_fragment:tf,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:of,aomap_fragment:af,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:uf,begin_vertex:hf,beginnormal_vertex:ff,bsdfs:df,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:vf,clipping_planes_vertex:xf,color_fragment:yf,color_pars_fragment:Mf,color_pars_vertex:Sf,color_vertex:wf,common:bf,cube_uv_reflection_fragment:Tf,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Af,displacementmap_vertex:Cf,emissivemap_fragment:Rf,emissivemap_pars_fragment:Pf,colorspace_fragment:Lf,colorspace_pars_fragment:Df,envmap_fragment:If,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Nf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Yf,envmap_vertex:Of,fog_vertex:Bf,fog_pars_vertex:zf,fog_fragment:kf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:$f,lights_toon_pars_fragment:Jf,lights_phong_fragment:Kf,lights_phong_pars_fragment:Zf,lights_physical_fragment:jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:ed,lights_fragment_maps:td,lights_fragment_end:nd,logdepthbuf_fragment:id,logdepthbuf_pars_fragment:sd,logdepthbuf_pars_vertex:rd,logdepthbuf_vertex:od,map_fragment:ad,map_pars_fragment:ld,map_particle_fragment:cd,map_particle_pars_fragment:ud,metalnessmap_fragment:hd,metalnessmap_pars_fragment:fd,morphinstance_vertex:dd,morphcolor_vertex:pd,morphnormal_vertex:md,morphtarget_pars_vertex:gd,morphtarget_vertex:_d,normal_fragment_begin:vd,normal_fragment_maps:xd,normal_pars_fragment:yd,normal_pars_vertex:Md,normal_vertex:Sd,normalmap_pars_fragment:wd,clearcoat_normal_fragment_begin:bd,clearcoat_normal_fragment_maps:Td,clearcoat_pars_fragment:Ed,iridescence_pars_fragment:Ad,opaque_fragment:Cd,packing:Rd,premultiplied_alpha_fragment:Pd,project_vertex:Ld,dithering_fragment:Dd,dithering_pars_fragment:Id,roughnessmap_fragment:Ud,roughnessmap_pars_fragment:Nd,shadowmap_pars_fragment:Fd,shadowmap_pars_vertex:Od,shadowmap_vertex:Bd,shadowmask_pars_fragment:zd,skinbase_vertex:kd,skinning_pars_vertex:Gd,skinning_vertex:Vd,skinnormal_vertex:Hd,specularmap_fragment:Wd,specularmap_pars_fragment:Xd,tonemapping_fragment:qd,tonemapping_pars_fragment:Yd,transmission_fragment:$d,transmission_pars_fragment:Jd,uv_pars_fragment:Kd,uv_pars_vertex:Zd,uv_vertex:jd,worldpos_vertex:Qd,background_vert:ep,background_frag:tp,backgroundCube_vert:np,backgroundCube_frag:ip,cube_vert:sp,cube_frag:rp,depth_vert:op,depth_frag:ap,distanceRGBA_vert:lp,distanceRGBA_frag:cp,equirect_vert:up,equirect_frag:hp,linedashed_vert:fp,linedashed_frag:dp,meshbasic_vert:pp,meshbasic_frag:mp,meshlambert_vert:gp,meshlambert_frag:_p,meshmatcap_vert:vp,meshmatcap_frag:xp,meshnormal_vert:yp,meshnormal_frag:Mp,meshphong_vert:Sp,meshphong_frag:wp,meshphysical_vert:bp,meshphysical_frag:Tp,meshtoon_vert:Ep,meshtoon_frag:Ap,points_vert:Cp,points_frag:Rp,shadow_vert:Pp,shadow_frag:Lp,sprite_vert:Dp,sprite_frag:Ip},Ie={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Cn={basic:{uniforms:en([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:en([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:en([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:en([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:en([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:en([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:en([Ie.points,Ie.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:en([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:en([Ie.common,Ie.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:en([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:en([Ie.sprite,Ie.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:en([Ie.common,Ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:en([Ie.lights,Ie.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Cn.physical={uniforms:en([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const ur={r:0,b:0,g:0},vi=new Ln,Up=new At;function Np(i,e,t,n,s,r,o){const a=new at(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?t:e).get(T)),T}function x(b){let T=!1;const y=g(b);y===null?f(a,l):y&&y.isColor&&(f(y,1),T=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,T){const y=g(T);y&&(y.isCubeTexture||y.mapping===Fr)?(h===void 0&&(h=new re(new bt(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:us(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(T.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler(vi)),h.material.toneMapped=ut.getTransfer(y.colorSpace)!==St,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new re(new mn(2,2),new ai({name:"BackgroundMaterial",uniforms:us(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ut.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,T){b.getRGB(ur,Jc(i)),n.buffers.color.setClear(ur.r,ur.g,ur.b,T,o)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),l=T,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:x,addToRenderList:m}}function Fp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(_,C,B,z,W){let G=!1;const k=u(z,B,C);r!==k&&(r=k,c(r.object)),G=p(_,z,B,W),G&&g(_,z,B,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(_,C,B,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,C,B){const z=B.wireframe===!0;let W=n[_.id];W===void 0&&(W={},n[_.id]=W);let G=W[C.id];G===void 0&&(G={},W[C.id]=G);let k=G[z];return k===void 0&&(k=d(l()),G[z]=k),k}function d(_){const C=[],B=[],z=[];for(let W=0;W<t;W++)C[W]=0,B[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:z,object:_,attributes:{},index:null}}function p(_,C,B,z){const W=r.attributes,G=C.attributes;let k=0;const Z=B.getAttributes();for(const H in Z)if(Z[H].location>=0){const de=W[H];let be=G[H];if(be===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(be=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(be=_.instanceColor)),de===void 0||de.attribute!==be||be&&de.data!==be.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function g(_,C,B,z){const W={},G=C.attributes;let k=0;const Z=B.getAttributes();for(const H in Z)if(Z[H].location>=0){let de=G[H];de===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));const be={};be.attribute=de,de&&de.data&&(be.data=de.data),W[H]=be,k++}r.attributes=W,r.attributesNum=k,r.index=z}function x(){const _=r.newAttributes;for(let C=0,B=_.length;C<B;C++)_[C]=0}function m(_){f(_,0)}function f(_,C){const B=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;B[_]=1,z[_]===0&&(i.enableVertexAttribArray(_),z[_]=1),W[_]!==C&&(i.vertexAttribDivisor(_,C),W[_]=C)}function b(){const _=r.newAttributes,C=r.enabledAttributes;for(let B=0,z=C.length;B<z;B++)C[B]!==_[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function T(_,C,B,z,W,G,k){k===!0?i.vertexAttribIPointer(_,C,B,W,G):i.vertexAttribPointer(_,C,B,z,W,G)}function y(_,C,B,z){x();const W=z.attributes,G=B.getAttributes(),k=C.defaultAttributeValues;for(const Z in G){const H=G[Z];if(H.location>=0){let K=W[Z];if(K===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){const de=K.normalized,be=K.itemSize,Le=e.get(K);if(Le===void 0)continue;const Ze=Le.buffer,se=Le.type,fe=Le.bytesPerElement,Te=se===i.INT||se===i.UNSIGNED_INT||K.gpuType===Ta;if(K.isInterleavedBufferAttribute){const Se=K.data,Ue=Se.stride,F=K.offset;if(Se.isInstancedInterleavedBuffer){for(let J=0;J<H.locationSize;J++)f(H.location+J,Se.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let J=0;J<H.locationSize;J++)T(H.location+J,be/H.locationSize,se,de,Ue*fe,(F+be/H.locationSize*J)*fe,Te)}else{if(K.isInstancedBufferAttribute){for(let Se=0;Se<H.locationSize;Se++)f(H.location+Se,K.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Se=0;Se<H.locationSize;Se++)m(H.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Se=0;Se<H.locationSize;Se++)T(H.location+Se,be/H.locationSize,se,de,be*fe,be/H.locationSize*Se*fe,Te)}}else if(k!==void 0){const de=k[Z];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(H.location,de);break;case 3:i.vertexAttrib3fv(H.location,de);break;case 4:i.vertexAttrib4fv(H.location,de);break;default:i.vertexAttrib1fv(H.location,de)}}}}b()}function N(){I();for(const _ in n){const C=n[_];for(const B in C){const z=C[B];for(const W in z)h(z[W].object),delete z[W];delete C[B]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const B in C){const z=C[B];for(const W in z)h(z[W].object),delete z[W];delete C[B]}delete n[_.id]}function R(_){for(const C in n){const B=n[C];if(B[_.id]===void 0)continue;const z=B[_.id];for(const W in z)h(z[W].object),delete z[W];delete B[_.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Op(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==$n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:N,maxSamples:A}}function zp(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new yi,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,T=b*4;let y=f.clippingState||null;l.value=y,y=h(g,d,T,p);for(let N=0;N!==T;++N)y[N]=t[N];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,y=p;T!==x;++T,y+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function kp(i){let e=new WeakMap;function t(o,a){return a===Bo?o.mapping=os:a===zo&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Bo||a===zo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Kh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Qc extends Kc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ts=4,wl=[.125,.215,.35,.446,.526,.582],wi=20,co=new Qc,bl=new at;let uo=null,ho=0,fo=0,po=!1;const Mi=(1+Math.sqrt(5))/2,Ji=1/Mi,Tl=[new L(-Mi,Ji,0),new L(Mi,Ji,0),new L(-Ji,0,Mi),new L(Ji,0,Mi),new L(0,Mi,-Ji),new L(0,Mi,Ji),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class El{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){uo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uo,ho,fo),this._renderer.xr.enabled=po,e.scissorTest=!1,hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:zs,format:wn,colorSpace:_s,depthBuffer:!1},s=Al(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Al(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gp(r)),this._blurMaterial=Vp(r,e,t)}return s}_compileMaterial(e){const t=new re(this._lodPlanes[0],e);this._renderer.compile(t,co)}_sceneToCubeUV(e,t,n,s){const a=new cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bl),h.toneMapping=ri,h.autoClear=!1;const p=new Et({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new re(new bt,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(bl),x=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):b===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const T=this._cubeSize;hr(s,b*T,f>2?T:0,T,T),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===os||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;hr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,co)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tl[(s-r-1)%Tl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*wi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):wi;m>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const f=[];let b=0;for(let R=0;R<wi;++R){const I=R/x,w=Math.exp(-I*I/2);f.push(w),R===0?b+=w:R<m&&(b+=2*w)}for(let R=0;R<f.length;R++)f[R]=f[R]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const y=this._sizeLods[s],N=3*y*(s>T-ts?s-T+ts:0),A=4*(this._cubeSize-y);hr(t,N,A,3*y,2*y),l.setRenderTarget(t),l.render(u,co)}}function Gp(i){const e=[],t=[],n=[];let s=i;const r=i-ts+1+wl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ts?l=wl[o-i+ts-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),T=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,I=A>2?0:-1,w=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];b.set(w,x*g*A),T.set(d,m*g*A);const _=[A,A,A,A,A,A];y.set(_,f*g*A)}const N=new kt;N.setAttribute("position",new sn(b,x)),N.setAttribute("uv",new sn(T,m)),N.setAttribute("faceIndex",new sn(y,f)),e.push(N),s>ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Al(i,e,t){const n=new Ci(i,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vp(i,e,t){const n=new Float32Array(wi),s=new L(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Na(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Cl(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Na(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Rl(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Na(){return`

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
	`}function Hp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Bo||l===zo,h=l===os||l===as;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new El(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new El(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Wp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xp(i,e,t,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const b=p.array;x=p.version;for(let T=0,y=b.length;T<y;T+=3){const N=b[T+0],A=b[T+1],R=b[T+2];d.push(N,A,A,R,R,N)}}else if(g!==void 0){const b=g.array;x=g.version;for(let T=0,y=b.length/3-1;T<y;T+=3){const N=T+0,A=T+1,R=T+2;d.push(N,A,A,R,R,N)}}else return;const m=new(Hc(d)?$c:Yc)(d,1);m.version=x;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qp(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,e,t){const n=new WeakMap,s=new wt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let _=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var p=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let N=a.attributes.position.count*y,A=1;N>e.maxTextureSize&&(A=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const R=new Float32Array(N*A*4*u),I=new Xc(R,N,A,u);I.type=Vn,I.needsUpdate=!0;const w=y*4;for(let C=0;C<u;C++){const B=f[C],z=b[C],W=T[C],G=N*A*4*C;for(let k=0;k<B.count;k++){const Z=k*w;g===!0&&(s.fromBufferAttribute(B,k),R[G+Z+0]=s.x,R[G+Z+1]=s.y,R[G+Z+2]=s.z,R[G+Z+3]=0),x===!0&&(s.fromBufferAttribute(z,k),R[G+Z+4]=s.x,R[G+Z+5]=s.y,R[G+Z+6]=s.z,R[G+Z+7]=0),m===!0&&(s.fromBufferAttribute(W,k),R[G+Z+8]=s.x,R[G+Z+9]=s.y,R[G+Z+10]=s.z,R[G+Z+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new Ne(N,A)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Jp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class eu extends nn{constructor(e,t,n,s,r,o,a,l,c,h=is){if(h!==is&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=Ai),n===void 0&&h===cs&&(n=ls),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const tu=new nn,Pl=new eu(1,1),nu=new Xc,iu=new Uh,su=new Zc,Ll=[],Dl=[],Il=new Float32Array(16),Ul=new Float32Array(9),Nl=new Float32Array(4);function xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ll[s];if(r===void 0&&(r=new Float32Array(s),Ll[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zr(i,e){let t=Dl[e];t===void 0&&(t=new Int32Array(e),Dl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function em(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Nl.set(n),i.uniformMatrix2fv(this.addr,!1,Nl),Wt(t,n)}}function tm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Ul.set(n),i.uniformMatrix3fv(this.addr,!1,Ul),Wt(t,n)}}function nm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Il.set(n),i.uniformMatrix4fv(this.addr,!1,Il),Wt(t,n)}}function im(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function am(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function hm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pl.compareFunction=Vc,r=Pl):r=tu,t.setTexture2D(e||r,s)}function fm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||iu,s)}function dm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||su,s)}function pm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nu,s)}function mm(i){switch(i){case 5126:return Kp;case 35664:return Zp;case 35665:return jp;case 35666:return Qp;case 35674:return em;case 35675:return tm;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return om;case 5125:return am;case 36294:return lm;case 36295:return cm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(i,e){i.uniform1fv(this.addr,e)}function _m(i,e){const t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function vm(i,e){const t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function xm(i,e){const t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function ym(i,e){const t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mm(i,e){const t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sm(i,e){const t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wm(i,e){i.uniform1iv(this.addr,e)}function bm(i,e){i.uniform2iv(this.addr,e)}function Tm(i,e){i.uniform3iv(this.addr,e)}function Em(i,e){i.uniform4iv(this.addr,e)}function Am(i,e){i.uniform1uiv(this.addr,e)}function Cm(i,e){i.uniform2uiv(this.addr,e)}function Rm(i,e){i.uniform3uiv(this.addr,e)}function Pm(i,e){i.uniform4uiv(this.addr,e)}function Lm(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||tu,r[o])}function Dm(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||iu,r[o])}function Im(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||su,r[o])}function Um(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nu,r[o])}function Nm(i){switch(i){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return xm;case 35674:return ym;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return wm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return Am;case 36294:return Cm;case 36295:return Rm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Um}}class Fm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mm(t.type)}}class Om{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nm(t.type)}}class Bm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Fl(i,e){i.seq.push(e),i.map[e.id]=e}function zm(i,e,t){const n=i.name,s=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),o=mo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fl(t,c===void 0?new Fm(a,i,e):new Om(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Bm(a),Fl(t,u)),t=u}}}class Er{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zm(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ol(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const km=37297;let Gm=0;function Vm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bl=new st;function Hm(i){ut._getMatrix(Bl,ut.workingColorSpace,i);const e=`mat3( ${Bl.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Vm(i.getShaderSource(e),o)}else return s}function Wm(i,e){const t=Hm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xm(i,e){let t;switch(e){case Yu:t="Linear";break;case $u:t="Reinhard";break;case Ju:t="Cineon";break;case Rc:t="ACESFilmic";break;case Zu:t="AgX";break;case ju:t="Neutral";break;case Ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fr=new L;function qm(){ut.getLuminanceCoefficients(fr);const i=fr.x.toFixed(4),e=fr.y.toFixed(4),t=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ym(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function $m(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ps(i){return i!==""}function kl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(i){return i.replace(Km,jm)}const Zm=new Map;function jm(i,e){let t=rt[e];if(t===void 0){const n=Zm.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pa(t)}const Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(i){return i.replace(Qm,e0)}function e0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ec?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ac?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function n0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function s0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:e="ENVMAP_BLENDING_MULTIPLY";break;case Xu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function r0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function o0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=t0(t),c=n0(t),h=i0(t),u=s0(t),d=r0(t),p=Ym(t),g=$m(r),x=s.createProgram();let m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),f.length>0&&(f+=`
`)):(m=[Hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),f=[Hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?rt.tonemapping_pars_fragment:"",t.toneMapping!==ri?Xm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Wm("linearToOutputTexel",t.outputColorSpace),qm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),o=pa(o),o=kl(o,t),o=Gl(o,t),a=pa(a),a=kl(a,t),a=Gl(a,t),o=Vl(o),a=Vl(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const T=b+m+o,y=b+f+a,N=Ol(s,s.VERTEX_SHADER,T),A=Ol(s,s.FRAGMENT_SHADER,y);s.attachShader(x,N),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(N).trim(),W=s.getShaderInfoLog(A).trim();let G=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,N,A);else{const Z=zl(s,N,"vertex"),H=zl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+Z+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||W==="")&&(k=!1);k&&(C.diagnostics={runnable:G,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(N),s.deleteShader(A),I=new Er(s,x),w=Jm(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,km)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=A,this}let a0=0;class l0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new c0(e),t.set(e,n)),n}}class c0{constructor(e){this.id=a0++,this.code=e,this.usedTimes=0}}function u0(i,e,t,n,s,r,o){const a=new Ia,l=new l0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,_,C,B,z){const W=B.fog,G=z.geometry,k=w.isMeshStandardMaterial?B.environment:null,Z=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),H=Z&&Z.mapping===Fr?Z.image.height:null,K=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const de=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=de!==void 0?de.length:0;let Le=0;G.morphAttributes.position!==void 0&&(Le=1),G.morphAttributes.normal!==void 0&&(Le=2),G.morphAttributes.color!==void 0&&(Le=3);let Ze,se,fe,Te;if(K){const We=Cn[K];Ze=We.vertexShader,se=We.fragmentShader}else Ze=w.vertexShader,se=w.fragmentShader,l.update(w),fe=l.getVertexShaderID(w),Te=l.getFragmentShaderID(w);const Se=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),F=z.isInstancedMesh===!0,J=z.isBatchedMesh===!0,Y=!!w.map,$=!!w.matcap,he=!!Z,U=!!w.aoMap,Ye=!!w.lightMap,Ve=!!w.bumpMap,Ge=!!w.normalMap,Ce=!!w.displacementMap,nt=!!w.emissiveMap,$e=!!w.metalnessMap,P=!!w.roughnessMap,v=w.anisotropy>0,V=w.clearcoat>0,le=w.dispersion>0,ie=w.iridescence>0,j=w.sheen>0,Re=w.transmission>0,_e=v&&!!w.anisotropyMap,xe=V&&!!w.clearcoatMap,Je=V&&!!w.clearcoatNormalMap,me=V&&!!w.clearcoatRoughnessMap,pe=ie&&!!w.iridescenceMap,De=ie&&!!w.iridescenceThicknessMap,ze=j&&!!w.sheenColorMap,Ae=j&&!!w.sheenRoughnessMap,Ke=!!w.specularMap,Be=!!w.specularColorMap,Fe=!!w.specularIntensityMap,O=Re&&!!w.transmissionMap,ve=Re&&!!w.thicknessMap,q=!!w.gradientMap,ae=!!w.alphaMap,ye=w.alphaTest>0,we=!!w.alphaHash,ke=!!w.extensions;let tt=ri;w.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(tt=i.toneMapping);const ft={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:Ze,fragmentShader:se,defines:w.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:J,batchingColor:J&&z._colorsTexture!==null,instancing:F,instancingColor:F&&z.instanceColor!==null,instancingMorph:F&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:_s,alphaToCoverage:!!w.alphaToCoverage,map:Y,matcap:$,envMap:he,envMapMode:he&&Z.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:Ye,bumpMap:Ve,normalMap:Ge,displacementMap:d&&Ce,emissiveMap:nt,normalMapObjectSpace:Ge&&w.normalMapType===nh,normalMapTangentSpace:Ge&&w.normalMapType===Gc,metalnessMap:$e,roughnessMap:P,anisotropy:v,anisotropyMap:_e,clearcoat:V,clearcoatMap:xe,clearcoatNormalMap:Je,clearcoatRoughnessMap:me,dispersion:le,iridescence:ie,iridescenceMap:pe,iridescenceThicknessMap:De,sheen:j,sheenColorMap:ze,sheenRoughnessMap:Ae,specularMap:Ke,specularColorMap:Be,specularIntensityMap:Fe,transmission:Re,transmissionMap:O,thicknessMap:ve,gradientMap:q,opaque:w.transparent===!1&&w.blending===ns&&w.alphaToCoverage===!1,alphaMap:ae,alphaTest:ye,alphaHash:we,combine:w.combine,mapUv:Y&&x(w.map.channel),aoMapUv:U&&x(w.aoMap.channel),lightMapUv:Ye&&x(w.lightMap.channel),bumpMapUv:Ve&&x(w.bumpMap.channel),normalMapUv:Ge&&x(w.normalMap.channel),displacementMapUv:Ce&&x(w.displacementMap.channel),emissiveMapUv:nt&&x(w.emissiveMap.channel),metalnessMapUv:$e&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:_e&&x(w.anisotropyMap.channel),clearcoatMapUv:xe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Je&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(w.sheenRoughnessMap.channel),specularMapUv:Ke&&x(w.specularMap.channel),specularColorMapUv:Be&&x(w.specularColorMap.channel),specularIntensityMapUv:Fe&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:ve&&x(w.thicknessMap.channel),alphaMapUv:ae&&x(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ge||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Y||ae),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Y&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===St,decodeVideoTextureEmissive:nt&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===St,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Lt,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function f(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)_.push(C),_.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(b(_,w),T(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function b(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function T(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const _=g[w.type];let C;if(_){const B=Cn[_];C=qh.clone(B.uniforms)}else C=w.uniforms;return C}function N(w,_){let C;for(let B=0,z=h.length;B<z;B++){const W=h[B];if(W.cacheKey===_){C=W,++C.usedTimes;break}}return C===void 0&&(C=new o0(i,_,w,r),h.push(C)),C}function A(w){if(--w.usedTimes===0){const _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:N,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function h0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){const f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,x,m){const f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||f0),n.length>1&&n.sort(d||Wl),s.length>1&&s.sort(d||Wl)}function h(){for(let u=e,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function d0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Xl,i.set(n,[o])):s>=r.length?(o=new Xl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function p0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new at};break;case"SpotLight":t={position:new L,direction:new L,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function m0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let g0=0;function _0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v0(i){const e=new p0,t=m0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new At,o=new At;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,T=0,y=0,N=0,A=0,R=0;c.sort(_0);for(let w=0,_=c.length;w<_;w++){const C=c[w],B=C.color,z=C.intensity,W=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],z);R++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=k,p++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(B).multiplyScalar(z),k.distance=W,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;const Z=C.shadow;if(C.map&&(n.spotLightMap[N]=C.map,N++,Z.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=Z.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=G,y++}x++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(B).multiplyScalar(z),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=k,g++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(z),k.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==b||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==N||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=b,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=N,I.numLightProbes=R,n.version=g0++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const T=c[f];if(T.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ql(i){const e=new v0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x0(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ql(i),e.set(s,[a])):r>=o.length?(a=new ql(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class y0 extends Li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class M0 extends Li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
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
}`;function b0(i,e,t){let n=new Ua;const s=new Ne,r=new Ne,o=new wt,a=new y0({depthPacking:th}),l=new M0,c={},h=t.maxTextureSize,u={[oi]:tn,[tn]:oi,[Lt]:Lt},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:S0,fragmentShader:w0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new kt;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let f=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(si),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const z=f!==zn&&this.type===zn,W=f===zn&&this.type!==zn;for(let G=0,k=A.length;G<k;G++){const Z=A[G],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const K=H.getFrameExtents();if(s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y)),H.map===null||z===!0||W===!0){const be=this.type!==zn?{minFilter:bn,magFilter:bn}:{};H.map!==null&&H.map.dispose(),H.map=new Ci(s.x,s.y,be),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const de=H.getViewportCount();for(let be=0;be<de;be++){const Le=H.getViewport(be);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),B.viewport(o),H.updateMatrices(Z,be),n=H.getFrustum(),y(R,I,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===zn&&b(H,I),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,_,C)};function b(A,R){const I=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ci(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,I,p,x,null)}function T(A,R,I,w){let _=null;const C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)_=C;else if(_=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=_.uuid,z=R.uuid;let W=c[B];W===void 0&&(W={},c[B]=W);let G=W[z];G===void 0&&(G=_.clone(),W[z]=G,R.addEventListener("dispose",N)),_=G}if(_.visible=R.visible,_.wireframe=R.wireframe,w===zn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const B=i.properties.get(_);B.light=I}return _}function y(A,R,I,w,_){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const z=e.update(A),W=A.material;if(Array.isArray(W)){const G=z.groups;for(let k=0,Z=G.length;k<Z;k++){const H=G[k],K=W[H.materialIndex];if(K&&K.visible){const de=T(A,K,w,_);A.onBeforeShadow(i,A,R,I,z,de,H),i.renderBufferDirect(I,null,z,de,A,H),A.onAfterShadow(i,A,R,I,z,de,H)}}}else if(W.visible){const G=T(A,W,w,_);A.onBeforeShadow(i,A,R,I,z,G,null),i.renderBufferDirect(I,null,z,G,A,null),A.onAfterShadow(i,A,R,I,z,G,null)}}const B=A.children;for(let z=0,W=B.length;z<W;z++)y(B[z],R,I,w,_)}function N(A){A.target.removeEventListener("dispose",N);for(const I in c){const w=c[I],_=A.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const T0={[Lo]:Do,[Io]:Fo,[Uo]:Oo,[rs]:No,[Do]:Lo,[Fo]:Io,[Oo]:Uo,[No]:rs};function E0(i,e){function t(){let O=!1;const ve=new wt;let q=null;const ae=new wt(0,0,0,0);return{setMask:function(ye){q!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),q=ye)},setLocked:function(ye){O=ye},setClear:function(ye,we,ke,tt,ft){ft===!0&&(ye*=tt,we*=tt,ke*=tt),ve.set(ye,we,ke,tt),ae.equals(ve)===!1&&(i.clearColor(ye,we,ke,tt),ae.copy(ve))},reset:function(){O=!1,q=null,ae.set(-1,0,0,0)}}}function n(){let O=!1,ve=!1,q=null,ae=null,ye=null;return{setReversed:function(we){if(ve!==we){const ke=e.get("EXT_clip_control");ve?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const tt=ye;ye=null,this.setClear(tt)}ve=we},getReversed:function(){return ve},setTest:function(we){we?Se(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(we){q!==we&&!O&&(i.depthMask(we),q=we)},setFunc:function(we){if(ve&&(we=T0[we]),ae!==we){switch(we){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=we}},setLocked:function(we){O=we},setClear:function(we){ye!==we&&(ve&&(we=1-we),i.clearDepth(we),ye=we)},reset:function(){O=!1,q=null,ae=null,ye=null,ve=!1}}}function s(){let O=!1,ve=null,q=null,ae=null,ye=null,we=null,ke=null,tt=null,ft=null;return{setTest:function(We){O||(We?Se(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(We){ve!==We&&!O&&(i.stencilMask(We),ve=We)},setFunc:function(We,pt,Dt){(q!==We||ae!==pt||ye!==Dt)&&(i.stencilFunc(We,pt,Dt),q=We,ae=pt,ye=Dt)},setOp:function(We,pt,Dt){(we!==We||ke!==pt||tt!==Dt)&&(i.stencilOp(We,pt,Dt),we=We,ke=pt,tt=Dt)},setLocked:function(We){O=We},setClear:function(We){ft!==We&&(i.clearStencil(We),ft=We)},reset:function(){O=!1,ve=null,q=null,ae=null,ye=null,we=null,ke=null,tt=null,ft=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,T=null,y=null,N=null,A=null,R=new at(0,0,0),I=0,w=!1,_=null,C=null,B=null,z=null,W=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Z>=2);let K=null,de={};const be=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Ze=new wt().fromArray(be),se=new wt().fromArray(Le);function fe(O,ve,q,ae){const ye=new Uint8Array(4),we=i.createTexture();i.bindTexture(O,we),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<q;ke++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ve+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return we}const Te={};Te[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(rs),Ve(!1),Ge(Za),Se(i.CULL_FACE),U(si);function Se(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ue(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function F(O,ve){return u[O]!==ve?(i.bindFramebuffer(O,ve),u[O]=ve,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function J(O,ve){let q=p,ae=!1;if(O){q=d.get(ve),q===void 0&&(q=[],d.set(ve,q));const ye=O.textures;if(q.length!==ye.length||q[0]!==i.COLOR_ATTACHMENT0){for(let we=0,ke=ye.length;we<ke;we++)q[we]=i.COLOR_ATTACHMENT0+we;q.length=ye.length,ae=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ae=!0);ae&&i.drawBuffers(q)}function Y(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const $={[Si]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};$[Pu]=i.MIN,$[Lu]=i.MAX;const he={[Du]:i.ZERO,[Iu]:i.ONE,[Uu]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[ku]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function U(O,ve,q,ae,ye,we,ke,tt,ft,We){if(O===si){x===!0&&(Ue(i.BLEND),x=!1);return}if(x===!1&&(Se(i.BLEND),x=!0),O!==Au){if(O!==m||We!==w){if((f!==Si||y!==Si)&&(i.blendEquation(i.FUNC_ADD),f=Si,y=Si),We)switch(O){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qa:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,T=null,N=null,A=null,R.set(0,0,0),I=0,m=O,w=We}return}ye=ye||ve,we=we||q,ke=ke||ae,(ve!==f||ye!==y)&&(i.blendEquationSeparate($[ve],$[ye]),f=ve,y=ye),(q!==b||ae!==T||we!==N||ke!==A)&&(i.blendFuncSeparate(he[q],he[ae],he[we],he[ke]),b=q,T=ae,N=we,A=ke),(tt.equals(R)===!1||ft!==I)&&(i.blendColor(tt.r,tt.g,tt.b,ft),R.copy(tt),I=ft),m=O,w=!1}function Ye(O,ve){O.side===Lt?Ue(i.CULL_FACE):Se(i.CULL_FACE);let q=O.side===tn;ve&&(q=!q),Ve(q),O.blending===ns&&O.transparent===!1?U(si):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const ae=O.stencilWrite;a.setTest(ae),ae&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function Ge(O){O!==Tu?(Se(i.CULL_FACE),O!==C&&(O===Za?i.cullFace(i.BACK):O===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),C=O}function Ce(O){O!==B&&(k&&i.lineWidth(O),B=O)}function nt(O,ve,q){O?(Se(i.POLYGON_OFFSET_FILL),(z!==ve||W!==q)&&(i.polygonOffset(ve,q),z=ve,W=q)):Ue(i.POLYGON_OFFSET_FILL)}function $e(O){O?Se(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+G-1),K!==O&&(i.activeTexture(O),K=O)}function v(O,ve,q){q===void 0&&(K===null?q=i.TEXTURE0+G-1:q=K);let ae=de[q];ae===void 0&&(ae={type:void 0,texture:void 0},de[q]=ae),(ae.type!==O||ae.texture!==ve)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(O,ve||Te[O]),ae.type=O,ae.texture=ve)}function V(){const O=de[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ze(O){Ze.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ze.copy(O))}function Ae(O){se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function Ke(O,ve){let q=c.get(ve);q===void 0&&(q=new WeakMap,c.set(ve,q));let ae=q.get(O);ae===void 0&&(ae=i.getUniformBlockIndex(ve,O.name),q.set(O,ae))}function Be(O,ve){const ae=c.get(ve).get(O);l.get(ve)!==ae&&(i.uniformBlockBinding(ve,ae,O.__bindingPointIndex),l.set(ve,ae))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,de={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,T=null,y=null,N=null,A=null,R=new at(0,0,0),I=0,w=!1,_=null,C=null,B=null,z=null,W=null,Ze.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:Ue,bindFramebuffer:F,drawBuffers:J,useProgram:Y,setBlending:U,setMaterial:Ye,setFlipSided:Ve,setCullFace:Ge,setLineWidth:Ce,setPolygonOffset:nt,setScissorTest:$e,activeTexture:P,bindTexture:v,unbindTexture:V,compressedTexImage2D:le,compressedTexImage3D:ie,texImage2D:pe,texImage3D:De,updateUBOMapping:Ke,uniformBlockBinding:Be,texStorage2D:Je,texStorage3D:me,texSubImage2D:j,texSubImage3D:Re,compressedTexSubImage2D:_e,compressedTexSubImage3D:xe,scissor:ze,viewport:Ae,reset:Fe}}function Yl(i,e,t,n){const s=A0(n);switch(t){case Uc:return i*e;case Fc:return i*e;case Oc:return i*e*2;case Bc:return i*e/s.components*s.byteLength;case Ca:return i*e/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case Ra:return i*e*2/s.components*s.byteLength;case Nc:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Pa:return i*e*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Go:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tr:case la:case ca:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kc:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(i){switch(i){case $n:case Lc:return{byteLength:1,components:1};case Os:case Dc:case zs:return{byteLength:2,components:1};case Ea:case Aa:return{byteLength:2,components:4};case Ai:case Ta:case Vn:return{byteLength:4,components:1};case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function C0(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,v){return p?new OffscreenCanvas(P,v):Lr("canvas")}function x(P,v,V){let le=1;const ie=$e(P);if((ie.width>V||ie.height>V)&&(le=V/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(le*ie.width),Re=Math.floor(le*ie.height);u===void 0&&(u=g(j,Re));const _e=v?g(j,Re):u;return _e.width=j,_e.height=Re,_e.getContext("2d").drawImage(P,0,0,j,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Re+")."),_e}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,v,V,le,ie=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=v;if(v===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),v===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),v===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),v===i.RGBA){const Re=ie?Or:ut.getTransfer(le);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Re===St?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(P,v){let V;return P?v===null||v===Ai||v===ls?V=i.DEPTH24_STENCIL8:v===Vn?V=i.DEPTH32F_STENCIL8:v===Os&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===ls?V=i.DEPTH_COMPONENT24:v===Vn?V=i.DEPTH_COMPONENT32F:v===Os&&(V=i.DEPTH_COMPONENT16),V}function N(P,v){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==Pn?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function A(P){const v=P.target;v.removeEventListener("dispose",A),I(v),v.isVideoTexture&&h.delete(v)}function R(P){const v=P.target;v.removeEventListener("dispose",R),_(v)}function I(P){const v=n.get(P);if(v.__webglInit===void 0)return;const V=P.source,le=d.get(V);if(le){const ie=le[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(P),Object.keys(le).length===0&&d.delete(V)}n.remove(P)}function w(P){const v=n.get(P);i.deleteTexture(v.__webglTexture);const V=P.source,le=d.get(V);delete le[v.__cacheKey],o.memory.textures--}function _(P){const v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(v.__webglFramebuffer[le]))for(let ie=0;ie<v.__webglFramebuffer[le].length;ie++)i.deleteFramebuffer(v.__webglFramebuffer[le][ie]);else i.deleteFramebuffer(v.__webglFramebuffer[le]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[le])}else{if(Array.isArray(v.__webglFramebuffer))for(let le=0;le<v.__webglFramebuffer.length;le++)i.deleteFramebuffer(v.__webglFramebuffer[le]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let le=0;le<v.__webglColorRenderbuffer.length;le++)v.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[le]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=P.textures;for(let le=0,ie=V.length;le<ie;le++){const j=n.get(V[le]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[le])}n.remove(P)}let C=0;function B(){C=0}function z(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function W(P){const v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function G(P,v){const V=n.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const le=P.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(V,P,v);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function k(P,v){const V=n.get(P);if(P.version>0&&V.__version!==P.version){se(V,P,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function Z(P,v){const V=n.get(P);if(P.version>0&&V.__version!==P.version){se(V,P,v);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function H(P,v){const V=n.get(P);if(P.version>0&&V.__version!==P.version){fe(V,P,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}const K={[gn]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},de={[bn]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},be={[ih]:i.NEVER,[ch]:i.ALWAYS,[sh]:i.LESS,[Vc]:i.LEQUAL,[rh]:i.EQUAL,[lh]:i.GEQUAL,[oh]:i.GREATER,[ah]:i.NOTEQUAL};function Le(P,v){if(v.type===Vn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Pn||v.magFilter===Vr||v.magFilter===qs||v.magFilter===bi||v.minFilter===Pn||v.minFilter===Vr||v.minFilter===qs||v.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,de[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===bn||v.minFilter!==qs&&v.minFilter!==bi||v.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ze(P,v){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",A));const le=v.source;let ie=d.get(le);ie===void 0&&(ie={},d.set(le,ie));const j=W(v);if(j!==P.__cacheKey){ie[j]===void 0&&(ie[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[j].usedTimes++;const Re=ie[P.__cacheKey];Re!==void 0&&(ie[P.__cacheKey].usedTimes--,Re.usedTimes===0&&w(v)),P.__cacheKey=j,P.__webglTexture=ie[j].texture}return V}function se(P,v,V){let le=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(le=i.TEXTURE_3D);const ie=Ze(P,v),j=v.source;t.bindTexture(le,P.__webglTexture,i.TEXTURE0+V);const Re=n.get(j);if(j.version!==Re.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);const _e=ut.getPrimaries(ut.workingColorSpace),xe=v.colorSpace===ii?null:ut.getPrimaries(v.colorSpace),Je=v.colorSpace===ii||_e===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let me=x(v.image,!1,s.maxTextureSize);me=nt(v,me);const pe=r.convert(v.format,v.colorSpace),De=r.convert(v.type);let ze=T(v.internalFormat,pe,De,v.colorSpace,v.isVideoTexture);Le(le,v);let Ae;const Ke=v.mipmaps,Be=v.isVideoTexture!==!0,Fe=Re.__version===void 0||ie===!0,O=j.dataReady,ve=N(v,me);if(v.isDepthTexture)ze=y(v.format===cs,v.type),Fe&&(Be?t.texStorage2D(i.TEXTURE_2D,1,ze,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ze,me.width,me.height,0,pe,De,null));else if(v.isDataTexture)if(Ke.length>0){Be&&Fe&&t.texStorage2D(i.TEXTURE_2D,ve,ze,Ke[0].width,Ke[0].height);for(let q=0,ae=Ke.length;q<ae;q++)Ae=Ke[q],Be?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,pe,De,Ae.data):t.texImage2D(i.TEXTURE_2D,q,ze,Ae.width,Ae.height,0,pe,De,Ae.data);v.generateMipmaps=!1}else Be?(Fe&&t.texStorage2D(i.TEXTURE_2D,ve,ze,me.width,me.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,pe,De,me.data)):t.texImage2D(i.TEXTURE_2D,0,ze,me.width,me.height,0,pe,De,me.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Be&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,ze,Ke[0].width,Ke[0].height,me.depth);for(let q=0,ae=Ke.length;q<ae;q++)if(Ae=Ke[q],v.format!==wn)if(pe!==null)if(Be){if(O)if(v.layerUpdates.size>0){const ye=Yl(Ae.width,Ae.height,v.format,v.type);for(const we of v.layerUpdates){const ke=Ae.data.subarray(we*ye/Ae.data.BYTES_PER_ELEMENT,(we+1)*ye/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,we,Ae.width,Ae.height,1,pe,ke)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,me.depth,pe,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,ze,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,me.depth,pe,De,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,ze,Ae.width,Ae.height,me.depth,0,pe,De,Ae.data)}else{Be&&Fe&&t.texStorage2D(i.TEXTURE_2D,ve,ze,Ke[0].width,Ke[0].height);for(let q=0,ae=Ke.length;q<ae;q++)Ae=Ke[q],v.format!==wn?pe!==null?Be?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,pe,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,q,ze,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,pe,De,Ae.data):t.texImage2D(i.TEXTURE_2D,q,ze,Ae.width,Ae.height,0,pe,De,Ae.data)}else if(v.isDataArrayTexture)if(Be){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,ze,me.width,me.height,me.depth),O)if(v.layerUpdates.size>0){const q=Yl(me.width,me.height,v.format,v.type);for(const ae of v.layerUpdates){const ye=me.data.subarray(ae*q/me.data.BYTES_PER_ELEMENT,(ae+1)*q/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,me.width,me.height,1,pe,De,ye)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,pe,De,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,me.width,me.height,me.depth,0,pe,De,me.data);else if(v.isData3DTexture)Be?(Fe&&t.texStorage3D(i.TEXTURE_3D,ve,ze,me.width,me.height,me.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,pe,De,me.data)):t.texImage3D(i.TEXTURE_3D,0,ze,me.width,me.height,me.depth,0,pe,De,me.data);else if(v.isFramebufferTexture){if(Fe)if(Be)t.texStorage2D(i.TEXTURE_2D,ve,ze,me.width,me.height);else{let q=me.width,ae=me.height;for(let ye=0;ye<ve;ye++)t.texImage2D(i.TEXTURE_2D,ye,ze,q,ae,0,pe,De,null),q>>=1,ae>>=1}}else if(Ke.length>0){if(Be&&Fe){const q=$e(Ke[0]);t.texStorage2D(i.TEXTURE_2D,ve,ze,q.width,q.height)}for(let q=0,ae=Ke.length;q<ae;q++)Ae=Ke[q],Be?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,De,Ae):t.texImage2D(i.TEXTURE_2D,q,ze,pe,De,Ae);v.generateMipmaps=!1}else if(Be){if(Fe){const q=$e(me);t.texStorage2D(i.TEXTURE_2D,ve,ze,q.width,q.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,De,me)}else t.texImage2D(i.TEXTURE_2D,0,ze,pe,De,me);m(v)&&f(le),Re.__version=j.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function fe(P,v,V){if(v.image.length!==6)return;const le=Ze(P,v),ie=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const j=n.get(ie);if(ie.version!==j.__version||le===!0){t.activeTexture(i.TEXTURE0+V);const Re=ut.getPrimaries(ut.workingColorSpace),_e=v.colorSpace===ii?null:ut.getPrimaries(v.colorSpace),xe=v.colorSpace===ii||Re===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Je=v.isCompressedTexture||v.image[0].isCompressedTexture,me=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let ae=0;ae<6;ae++)!Je&&!me?pe[ae]=x(v.image[ae],!0,s.maxCubemapSize):pe[ae]=me?v.image[ae].image:v.image[ae],pe[ae]=nt(v,pe[ae]);const De=pe[0],ze=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),Ke=T(v.internalFormat,ze,Ae,v.colorSpace),Be=v.isVideoTexture!==!0,Fe=j.__version===void 0||le===!0,O=ie.dataReady;let ve=N(v,De);Le(i.TEXTURE_CUBE_MAP,v);let q;if(Je){Be&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ke,De.width,De.height);for(let ae=0;ae<6;ae++){q=pe[ae].mipmaps;for(let ye=0;ye<q.length;ye++){const we=q[ye];v.format!==wn?ze!==null?Be?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,we.width,we.height,ze,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,Ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,we.width,we.height,ze,Ae,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,Ke,we.width,we.height,0,ze,Ae,we.data)}}}else{if(q=v.mipmaps,Be&&Fe){q.length>0&&ve++;const ae=$e(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ke,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(me){Be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,pe[ae].width,pe[ae].height,ze,Ae,pe[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ke,pe[ae].width,pe[ae].height,0,ze,Ae,pe[ae].data);for(let ye=0;ye<q.length;ye++){const ke=q[ye].image[ae].image;Be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,ke.width,ke.height,ze,Ae,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,Ke,ke.width,ke.height,0,ze,Ae,ke.data)}}else{Be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ze,Ae,pe[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ke,ze,Ae,pe[ae]);for(let ye=0;ye<q.length;ye++){const we=q[ye];Be?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,ze,Ae,we.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,Ke,ze,Ae,we.image[ae])}}}m(v)&&f(i.TEXTURE_CUBE_MAP),j.__version=ie.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Te(P,v,V,le,ie,j){const Re=r.convert(V.format,V.colorSpace),_e=r.convert(V.type),xe=T(V.internalFormat,Re,_e,V.colorSpace),Je=n.get(v),me=n.get(V);if(me.__renderTarget=v,!Je.__hasExternalTextures){const pe=Math.max(1,v.width>>j),De=Math.max(1,v.height>>j);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,xe,pe,De,v.depth,0,Re,_e,null):t.texImage2D(ie,j,xe,pe,De,0,Re,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ge(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ie,me.__webglTexture,0,Ve(v)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ie,me.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){const le=v.depthTexture,ie=le&&le.isDepthTexture?le.type:null,j=y(v.stencilBuffer,ie),Re=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Ve(v);Ge(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,j,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{const le=v.textures;for(let ie=0;ie<le.length;ie++){const j=le[ie],Re=r.convert(j.format,j.colorSpace),_e=r.convert(j.type),xe=T(j.internalFormat,Re,_e,j.colorSpace),Je=Ve(v);V&&Ge(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,xe,v.width,v.height):Ge(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,xe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(v.depthTexture);le.__renderTarget=v,(!le.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);const ie=le.__webglTexture,j=Ve(v);if(v.depthTexture.format===is)Ge(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(v.depthTexture.format===cs)Ge(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function F(P){const v=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),le){const ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=le}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ue(v.__webglFramebuffer,P)}else if(V){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=i.createRenderbuffer(),Se(v.__webglDepthbuffer[le],P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Se(v.__webglDepthbuffer,P,!1);else{const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(P,v,V){const le=n.get(P);v!==void 0&&Te(le.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&F(P)}function Y(P){const v=P.texture,V=n.get(P),le=n.get(v);P.addEventListener("dispose",R);const ie=P.textures,j=P.isWebGLCubeRenderTarget===!0,Re=ie.length>1;if(Re||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=v.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[_e]=[];for(let xe=0;xe<v.mipmaps.length;xe++)V.__webglFramebuffer[_e][xe]=i.createFramebuffer()}else V.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let _e=0;_e<v.mipmaps.length;_e++)V.__webglFramebuffer[_e]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let _e=0,xe=ie.length;_e<xe;_e++){const Je=n.get(ie[_e]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ge(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _e=0;_e<ie.length;_e++){const xe=ie[_e];V.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[_e]);const Je=r.convert(xe.format,xe.colorSpace),me=r.convert(xe.type),pe=T(xe.internalFormat,Je,me,xe.colorSpace,P.isXRRenderTarget===!0),De=Ve(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,V.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Le(i.TEXTURE_CUBE_MAP,v);for(let _e=0;_e<6;_e++)if(v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)Te(V.__webglFramebuffer[_e][xe],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,xe);else Te(V.__webglFramebuffer[_e],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(v)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let _e=0,xe=ie.length;_e<xe;_e++){const Je=ie[_e],me=n.get(Je);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),Le(i.TEXTURE_2D,Je),Te(V.__webglFramebuffer,P,Je,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(Je)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_e=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,le.__webglTexture),Le(_e,v),v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)Te(V.__webglFramebuffer[xe],P,v,i.COLOR_ATTACHMENT0,_e,xe);else Te(V.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,_e,0);m(v)&&f(_e),t.unbindTexture()}P.depthBuffer&&F(P)}function $(P){const v=P.textures;for(let V=0,le=v.length;V<le;V++){const ie=v[V];if(m(ie)){const j=b(P),Re=n.get(ie).__webglTexture;t.bindTexture(j,Re),f(j),t.unbindTexture()}}}const he=[],U=[];function Ye(P){if(P.samples>0){if(Ge(P)===!1){const v=P.textures,V=P.width,le=P.height;let ie=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),_e=v.length>1;if(_e)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const Je=n.get(v[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,V,le,0,0,V,le,ie,i.NEAREST),l===!0&&(he.length=0,U.length=0,he.push(i.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(he.push(j),U.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const Je=n.get(v[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ve(P){return Math.min(s.maxSamples,P.samples)}function Ge(P){const v=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(P){const v=o.render.frame;h.get(P)!==v&&(h.set(P,v),P.update())}function nt(P,v){const V=P.colorSpace,le=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==_s&&V!==ii&&(ut.getTransfer(V)===St?(le!==wn||ie!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=J,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ge}function R0(i,e){function t(n,s=ii){let r;const o=ut.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===zs)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===wn)return i.RGBA;if(n===Fc)return i.LUMINANCE;if(n===Oc)return i.LUMINANCE_ALPHA;if(n===is)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===zc)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===wr||n===br)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Vo||n===Ho||n===Wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Jo||n===Ko||n===Zo||n===jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ea)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===la||n===ca)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===ua||n===ha||n===fa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class P0 extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class et extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L0={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const D0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`;class U0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ai({vertexShader:D0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N0 extends vs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const x=new U0,m=t.getContextAttributes();let f=null,b=null;const T=[],y=[],N=new Ne;let A=null;const R=new cn;R.viewport=new wt;const I=new cn;I.viewport=new wt;const w=[R,I],_=new P0;let C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let fe=T[se];return fe===void 0&&(fe=new go,T[se]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(se){let fe=T[se];return fe===void 0&&(fe=new go,T[se]=fe),fe.getGripSpace()},this.getHand=function(se){let fe=T[se];return fe===void 0&&(fe=new go,T[se]=fe),fe.getHandSpace()};function z(se){const fe=y.indexOf(se.inputSource);if(fe===-1)return;const Te=T[fe];Te!==void 0&&(Te.update(se.inputSource,se.frame,c||o),Te.dispatchEvent({type:se.type,data:se.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",G);for(let se=0;se<T.length;se++){const fe=y[se];fe!==null&&(y[se]=null,T[se].disconnect(fe))}C=null,B=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,b=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){const fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ci(p.framebufferWidth,p.framebufferHeight,{format:wn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let fe=null,Te=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?cs:is,Te=m.stencil?ls:Ai);const Ue={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ci(d.textureWidth,d.textureHeight,{format:wn,type:$n,depthTexture:new eu(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(se){for(let fe=0;fe<se.removed.length;fe++){const Te=se.removed[fe],Se=y.indexOf(Te);Se>=0&&(y[Se]=null,T[Se].disconnect(Te))}for(let fe=0;fe<se.added.length;fe++){const Te=se.added[fe];let Se=y.indexOf(Te);if(Se===-1){for(let F=0;F<T.length;F++)if(F>=y.length){y.push(Te),Se=F;break}else if(y[F]===null){y[F]=Te,Se=F;break}if(Se===-1)break}const Ue=T[Se];Ue&&Ue.connect(Te)}}const k=new L,Z=new L;function H(se,fe,Te){k.setFromMatrixPosition(fe.matrixWorld),Z.setFromMatrixPosition(Te.matrixWorld);const Se=k.distanceTo(Z),Ue=fe.projectionMatrix.elements,F=Te.projectionMatrix.elements,J=Ue[14]/(Ue[10]-1),Y=Ue[14]/(Ue[10]+1),$=(Ue[9]+1)/Ue[5],he=(Ue[9]-1)/Ue[5],U=(Ue[8]-1)/Ue[0],Ye=(F[8]+1)/F[0],Ve=J*U,Ge=J*Ye,Ce=Se/(-U+Ye),nt=Ce*-U;if(fe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(nt),se.translateZ(Ce),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ue[10]===-1)se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const $e=J+Ce,P=Y+Ce,v=Ve-nt,V=Ge+(Se-nt),le=$*Y/P*$e,ie=he*Y/P*$e;se.projectionMatrix.makePerspective(v,V,le,ie,$e,P),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function K(se,fe){fe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(fe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let fe=se.near,Te=se.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(Te=x.depthFar)),_.near=I.near=R.near=fe,_.far=I.far=R.far=Te,(C!==_.near||B!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,B=_.far),R.layers.mask=se.layers.mask|2,I.layers.mask=se.layers.mask|4,_.layers.mask=R.layers.mask|I.layers.mask;const Se=se.parent,Ue=_.cameras;K(_,Se);for(let F=0;F<Ue.length;F++)K(Ue[F],Se);Ue.length===2?H(_,R,I):_.projectionMatrix.copy(R.projectionMatrix),de(se,_,Se)};function de(se,fe,Te){Te===null?se.matrix.copy(fe.matrixWorld):(se.matrix.copy(Te.matrixWorld),se.matrix.invert(),se.matrix.multiply(fe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Bs*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let be=null;function Le(se,fe){if(h=fe.getViewerPose(c||o),g=fe,h!==null){const Te=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Se=!1;Te.length!==_.cameras.length&&(_.cameras.length=0,Se=!0);for(let F=0;F<Te.length;F++){const J=Te[F];let Y=null;if(p!==null)Y=p.getViewport(J);else{const he=u.getViewSubImage(d,J);Y=he.viewport,F===0&&(e.setRenderTargetTextures(b,he.colorTexture,d.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(b))}let $=w[F];$===void 0&&($=new cn,$.layers.enable(F),$.viewport=new wt,w[F]=$),$.matrix.fromArray(J.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(J.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Y.x,Y.y,Y.width,Y.height),F===0&&(_.matrix.copy($.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Se===!0&&_.cameras.push($)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const F=u.getDepthInformation(Te[0]);F&&F.isValid&&F.texture&&x.init(e,F,s.renderState)}}for(let Te=0;Te<T.length;Te++){const Se=y[Te],Ue=T[Te];Se!==null&&Ue!==void 0&&Ue.update(Se,fe,c||o)}be&&be(se,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}const Ze=new jc;Ze.setAnimationLoop(Le),this.setAnimationLoop=function(se){be=se},this.dispose=function(){}}}const xi=new Ln,F0=new At;function O0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Jc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,T,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,b,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=e.get(f),T=b.envMap,y=b.envMapRotation;T&&(m.envMap.value=T,xi.copy(y),xi.x*=-1,xi.y*=-1,xi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(xi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B0(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){const y=T.program;n.uniformBlockBinding(b,y)}function c(b,T){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));const N=T.program;n.updateUBOMapping(b,N);const A=e.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function h(b){const T=u();b.__bindingPointIndex=T;const y=i.createBuffer(),N=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const T=s[b.id],y=b.uniforms,N=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,R=y.length;A<R;A++){const I=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,_=I.length;w<_;w++){const C=I[w];if(p(C,A,w,N)===!0){const B=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let W=0;for(let G=0;G<z.length;G++){const k=z[G],Z=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,B+W,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,T,y,N){const A=b.value,R=T+"_"+y;if(N[R]===void 0)return typeof A=="number"||typeof A=="boolean"?N[R]=A:N[R]=A.clone(),!0;{const I=N[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return N[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(b){const T=b.uniforms;let y=0;const N=16;for(let R=0,I=T.length;R<I;R++){const w=Array.isArray(T[R])?T[R]:[T[R]];for(let _=0,C=w.length;_<C;_++){const B=w[_],z=Array.isArray(B.value)?B.value:[B.value];for(let W=0,G=z.length;W<G;W++){const k=z[W],Z=x(k),H=y%N,K=H%Z.boundary,de=H+K;y+=K,de!==0&&N-de<Z.storage&&(y+=N-de),B.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=Z.storage}}}const A=y%N;return A>0&&(y+=N-A),b.__size=y,b.__cache={},this}function x(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){const T=b.target;T.removeEventListener("dispose",m);const y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class z0{constructor(e={}){const{canvas:t=Eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=ri,this.toneMappingExposure=1;const y=this;let N=!1,A=0,R=0,I=null,w=-1,_=null;const C=new wt,B=new wt;let z=null;const W=new at(0);let G=0,k=t.width,Z=t.height,H=1,K=null,de=null;const be=new wt(0,0,k,Z),Le=new wt(0,0,k,Z);let Ze=!1;const se=new Ua;let fe=!1,Te=!1;const Se=new At,Ue=new At,F=new L,J=new wt,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function he(){return I===null?H:1}let U=n;function Ye(E,X){return t.getContext(E,X)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ba}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",we,!1),U===null){const X="webgl2";if(U=Ye(X,E),U===null)throw Ye(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ve,Ge,Ce,nt,$e,P,v,V,le,ie,j,Re,_e,xe,Je,me,pe,De,ze,Ae,Ke,Be,Fe,O;function ve(){Ve=new Wp(U),Ve.init(),Be=new R0(U,Ve),Ge=new Bp(U,Ve,e,Be),Ce=new E0(U,Ve),Ge.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),nt=new Yp(U),$e=new h0,P=new C0(U,Ve,Ce,$e,Ge,Be,nt),v=new kp(y),V=new Hp(y),le=new Qh(U),Fe=new Fp(U,le),ie=new Xp(U,le,nt,Fe),j=new Jp(U,ie,le,nt),ze=new $p(U,Ge,P),me=new zp($e),Re=new u0(y,v,V,Ve,Ge,Fe,me),_e=new O0(y,$e),xe=new d0,Je=new x0(Ve),De=new Np(y,v,V,Ce,j,p,l),pe=new b0(y,j,Ge),O=new B0(U,nt,Ge,Ce),Ae=new Op(U,Ve,nt),Ke=new qp(U,Ve,nt),nt.programs=Re.programs,y.capabilities=Ge,y.extensions=Ve,y.properties=$e,y.renderLists=xe,y.shadowMap=pe,y.state=Ce,y.info=nt}ve();const q=new N0(y,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(k,Z,!1))},this.getSize=function(E){return E.set(k,Z)},this.setSize=function(E,X,ne=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,Z=X,t.width=Math.floor(E*H),t.height=Math.floor(X*H),ne===!0&&(t.style.width=E+"px",t.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(k*H,Z*H).floor()},this.setDrawingBufferSize=function(E,X,ne){k=E,Z=X,H=ne,t.width=Math.floor(E*ne),t.height=Math.floor(X*ne),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,X,ne,te){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,X,ne,te),Ce.viewport(C.copy(be).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Le)},this.setScissor=function(E,X,ne,te){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,X,ne,te),Ce.scissor(B.copy(Le).multiplyScalar(H).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){Ce.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(E=!0,X=!0,ne=!0){let te=0;if(E){let M=!1;if(I!==null){const S=I.texture.format;M=S===Pa||S===Ra||S===Ca}if(M){const S=I.texture.type,D=S===$n||S===Ai||S===Os||S===ls||S===Ea||S===Aa,Q=De.getClearColor(),ce=De.getClearAlpha(),ue=Q.r,Me=Q.g,ge=Q.b;D?(g[0]=ue,g[1]=Me,g[2]=ge,g[3]=ce,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=ue,x[1]=Me,x[2]=ge,x[3]=ce,U.clearBufferiv(U.COLOR,0,x))}else te|=U.COLOR_BUFFER_BIT}X&&(te|=U.DEPTH_BUFFER_BIT),ne&&(te|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",we,!1),xe.dispose(),Je.dispose(),$e.dispose(),v.dispose(),V.dispose(),j.dispose(),Fe.dispose(),O.dispose(),Re.dispose(),q.dispose(),q.removeEventListener("sessionstart",Bt),q.removeEventListener("sessionend",ee),xt.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const E=nt.autoReset,X=pe.enabled,ne=pe.autoUpdate,te=pe.needsUpdate,M=pe.type;ve(),nt.autoReset=E,pe.enabled=X,pe.autoUpdate=ne,pe.needsUpdate=te,pe.type=M}function we(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ke(E){const X=E.target;X.removeEventListener("dispose",ke),tt(X)}function tt(E){ft(E),$e.remove(E)}function ft(E){const X=$e.get(E).programs;X!==void 0&&(X.forEach(function(ne){Re.releaseProgram(ne)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,ne,te,M,S){X===null&&(X=Y);const D=M.isMesh&&M.matrixWorld.determinant()<0,Q=Jt(E,X,ne,te,M);Ce.setMaterial(te,D);let ce=ne.index,ue=1;if(te.wireframe===!0){if(ce=ie.getWireframeAttribute(ne),ce===void 0)return;ue=2}const Me=ne.drawRange,ge=ne.attributes.position;let He=Me.start*ue,Oe=(Me.start+Me.count)*ue;S!==null&&(He=Math.max(He,S.start*ue),Oe=Math.min(Oe,(S.start+S.count)*ue)),ce!==null?(He=Math.max(He,0),Oe=Math.min(Oe,ce.count)):ge!=null&&(He=Math.max(He,0),Oe=Math.min(Oe,ge.count));const qe=Oe-He;if(qe<0||qe===1/0)return;Fe.setup(M,te,Q,ne,ce);let it,Qe=Ae;if(ce!==null&&(it=le.get(ce),Qe=Ke,Qe.setIndex(it)),M.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*he()),Qe.setMode(U.LINES)):Qe.setMode(U.TRIANGLES);else if(M.isLine){let Pe=te.linewidth;Pe===void 0&&(Pe=1),Ce.setLineWidth(Pe*he()),M.isLineSegments?Qe.setMode(U.LINES):M.isLineLoop?Qe.setMode(U.LINE_LOOP):Qe.setMode(U.LINE_STRIP)}else M.isPoints?Qe.setMode(U.POINTS):M.isSprite&&Qe.setMode(U.TRIANGLES);if(M.isBatchedMesh)if(M._multiDrawInstances!==null)Qe.renderMultiDrawInstances(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount,M._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Qe.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{const Pe=M._multiDrawStarts,gt=M._multiDrawCounts,je=M._multiDrawCount,Ot=ce?le.get(ce).bytesPerElement:1,Ut=$e.get(te).currentProgram.getUniforms();for(let Gt=0;Gt<je;Gt++)Ut.setValue(U,"_gl_DrawID",Gt),Qe.render(Pe[Gt]/Ot,gt[Gt])}else if(M.isInstancedMesh)Qe.renderInstances(He,qe,M.count);else if(ne.isInstancedBufferGeometry){const Pe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,gt=Math.min(ne.instanceCount,Pe);Qe.renderInstances(He,qe,gt)}else Qe.render(He,qe)};function We(E,X,ne){E.transparent===!0&&E.side===Lt&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,$t(E,X,ne),E.side=oi,E.needsUpdate=!0,$t(E,X,ne),E.side=Lt):$t(E,X,ne)}this.compile=function(E,X,ne=null){ne===null&&(ne=E),f=Je.get(ne),f.init(X),T.push(f),ne.traverseVisible(function(M){M.isLight&&M.layers.test(X.layers)&&(f.pushLight(M),M.castShadow&&f.pushShadow(M))}),E!==ne&&E.traverseVisible(function(M){M.isLight&&M.layers.test(X.layers)&&(f.pushLight(M),M.castShadow&&f.pushShadow(M))}),f.setupLights();const te=new Set;return E.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;const S=M.material;if(S)if(Array.isArray(S))for(let D=0;D<S.length;D++){const Q=S[D];We(Q,ne,M),te.add(Q)}else We(S,ne,M),te.add(S)}),T.pop(),f=null,te},this.compileAsync=function(E,X,ne=null){const te=this.compile(E,X,ne);return new Promise(M=>{function S(){if(te.forEach(function(D){$e.get(D).currentProgram.isReady()&&te.delete(D)}),te.size===0){M(E);return}setTimeout(S,10)}Ve.get("KHR_parallel_shader_compile")!==null?S():setTimeout(S,10)})};let pt=null;function Dt(E){pt&&pt(E)}function Bt(){xt.stop()}function ee(){xt.start()}const xt=new jc;xt.setAnimationLoop(Dt),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(E){pt=E,q.setAnimationLoop(E),E===null?xt.stop():xt.start()},q.addEventListener("sessionstart",Bt),q.addEventListener("sessionend",ee),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(X),X=q.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,X,I),f=Je.get(E,T.length),f.init(X),T.push(f),Ue.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),se.setFromProjectionMatrix(Ue),Te=this.localClippingEnabled,fe=me.init(this.clippingPlanes,Te),m=xe.get(E,b.length),m.init(),b.push(m),q.enabled===!0&&q.isPresenting===!0){const S=y.xr.getDepthSensingMesh();S!==null&&Tt(S,X,-1/0,y.sortObjects)}Tt(E,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,de),$=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$&&De.addToRenderList(m,E),this.info.render.frame++,fe===!0&&me.beginShadows();const ne=f.state.shadowsArray;pe.render(ne,E,X),fe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=m.opaque,M=m.transmissive;if(f.setupLights(),X.isArrayCamera){const S=X.cameras;if(M.length>0)for(let D=0,Q=S.length;D<Q;D++){const ce=S[D];Ft(te,M,E,ce)}$&&De.render(E);for(let D=0,Q=S.length;D<Q;D++){const ce=S[D];yt(m,E,ce,ce.viewport)}}else M.length>0&&Ft(te,M,E,X),$&&De.render(E),yt(m,E,X);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(y,E,X),Fe.resetDefaultState(),w=-1,_=null,T.pop(),T.length>0?(f=T[T.length-1],fe===!0&&me.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Tt(E,X,ne,te){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||se.intersectsSprite(E)){te&&J.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ue);const D=j.update(E),Q=E.material;Q.visible&&m.push(E,D,Q,ne,J.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||se.intersectsObject(E))){const D=j.update(E),Q=E.material;if(te&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),J.copy(E.boundingSphere.center)):(D.boundingSphere===null&&D.computeBoundingSphere(),J.copy(D.boundingSphere.center)),J.applyMatrix4(E.matrixWorld).applyMatrix4(Ue)),Array.isArray(Q)){const ce=D.groups;for(let ue=0,Me=ce.length;ue<Me;ue++){const ge=ce[ue],He=Q[ge.materialIndex];He&&He.visible&&m.push(E,D,He,ne,J.z,ge)}}else Q.visible&&m.push(E,D,Q,ne,J.z,null)}}const S=E.children;for(let D=0,Q=S.length;D<Q;D++)Tt(S[D],X,ne,te)}function yt(E,X,ne,te){const M=E.opaque,S=E.transmissive,D=E.transparent;f.setupLightsView(ne),fe===!0&&me.setGlobalState(y.clippingPlanes,ne),te&&Ce.viewport(C.copy(te)),M.length>0&&mt(M,X,ne),S.length>0&&mt(S,X,ne),D.length>0&&mt(D,X,ne),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Ft(E,X,ne,te){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[te.id]===void 0&&(f.state.transmissionRenderTarget[te.id]=new Ci(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?zs:$n,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const S=f.state.transmissionRenderTarget[te.id],D=te.viewport||C;S.setSize(D.z,D.w);const Q=y.getRenderTarget();y.setRenderTarget(S),y.getClearColor(W),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),$&&De.render(ne);const ce=y.toneMapping;y.toneMapping=ri;const ue=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),f.setupLightsView(te),fe===!0&&me.setGlobalState(y.clippingPlanes,te),mt(E,ne,te),P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let ge=0,He=X.length;ge<He;ge++){const Oe=X[ge],qe=Oe.object,it=Oe.geometry,Qe=Oe.material,Pe=Oe.group;if(Qe.side===Lt&&qe.layers.test(te.layers)){const gt=Qe.side;Qe.side=tn,Qe.needsUpdate=!0,Xe(qe,ne,te,it,Qe,Pe),Qe.side=gt,Qe.needsUpdate=!0,Me=!0}}Me===!0&&(P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S))}y.setRenderTarget(Q),y.setClearColor(W,G),ue!==void 0&&(te.viewport=ue),y.toneMapping=ce}function mt(E,X,ne){const te=X.isScene===!0?X.overrideMaterial:null;for(let M=0,S=E.length;M<S;M++){const D=E[M],Q=D.object,ce=D.geometry,ue=te===null?D.material:te,Me=D.group;Q.layers.test(ne.layers)&&Xe(Q,X,ne,ce,ue,Me)}}function Xe(E,X,ne,te,M,S){E.onBeforeRender(y,X,ne,te,M,S),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),M.onBeforeRender(y,X,ne,te,E,S),M.transparent===!0&&M.side===Lt&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,y.renderBufferDirect(ne,X,te,M,E,S),M.side=oi,M.needsUpdate=!0,y.renderBufferDirect(ne,X,te,M,E,S),M.side=Lt):y.renderBufferDirect(ne,X,te,M,E,S),E.onAfterRender(y,X,ne,te,M,S)}function $t(E,X,ne){X.isScene!==!0&&(X=Y);const te=$e.get(E),M=f.state.lights,S=f.state.shadowsArray,D=M.state.version,Q=Re.getParameters(E,M.state,S,X,ne),ce=Re.getProgramCacheKey(Q);let ue=te.programs;te.environment=E.isMeshStandardMaterial?X.environment:null,te.fog=X.fog,te.envMap=(E.isMeshStandardMaterial?V:v).get(E.envMap||te.environment),te.envMapRotation=te.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,ue===void 0&&(E.addEventListener("dispose",ke),ue=new Map,te.programs=ue);let Me=ue.get(ce);if(Me!==void 0){if(te.currentProgram===Me&&te.lightsStateVersion===D)return ui(E,Q),Me}else Q.uniforms=Re.getUniforms(E),E.onBeforeCompile(Q,y),Me=Re.acquireProgram(Q,ce),ue.set(ce,Me),te.uniforms=Q.uniforms;const ge=te.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ge.clippingPlanes=me.uniform),ui(E,Q),te.needsLights=Jn(E),te.lightsStateVersion=D,te.needsLights&&(ge.ambientLightColor.value=M.state.ambient,ge.lightProbe.value=M.state.probe,ge.directionalLights.value=M.state.directional,ge.directionalLightShadows.value=M.state.directionalShadow,ge.spotLights.value=M.state.spot,ge.spotLightShadows.value=M.state.spotShadow,ge.rectAreaLights.value=M.state.rectArea,ge.ltc_1.value=M.state.rectAreaLTC1,ge.ltc_2.value=M.state.rectAreaLTC2,ge.pointLights.value=M.state.point,ge.pointLightShadows.value=M.state.pointShadow,ge.hemisphereLights.value=M.state.hemi,ge.directionalShadowMap.value=M.state.directionalShadowMap,ge.directionalShadowMatrix.value=M.state.directionalShadowMatrix,ge.spotShadowMap.value=M.state.spotShadowMap,ge.spotLightMatrix.value=M.state.spotLightMatrix,ge.spotLightMap.value=M.state.spotLightMap,ge.pointShadowMap.value=M.state.pointShadowMap,ge.pointShadowMatrix.value=M.state.pointShadowMatrix),te.currentProgram=Me,te.uniformsList=null,Me}function _n(E){if(E.uniformsList===null){const X=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function ui(E,X){const ne=$e.get(E);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function Jt(E,X,ne,te,M){X.isScene!==!0&&(X=Y),P.resetTextureUnits();const S=X.fog,D=te.isMeshStandardMaterial?X.environment:null,Q=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:_s,ce=(te.isMeshStandardMaterial?V:v).get(te.envMap||D),ue=te.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Me=!!ne.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ge=!!ne.morphAttributes.position,He=!!ne.morphAttributes.normal,Oe=!!ne.morphAttributes.color;let qe=ri;te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(qe=y.toneMapping);const it=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Qe=it!==void 0?it.length:0,Pe=$e.get(te),gt=f.state.lights;if(fe===!0&&(Te===!0||E!==_)){const ct=E===_&&te.id===w;me.setState(te,E,ct)}let je=!1;te.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==gt.state.version||Pe.outputColorSpace!==Q||M.isBatchedMesh&&Pe.batching===!1||!M.isBatchedMesh&&Pe.batching===!0||M.isBatchedMesh&&Pe.batchingColor===!0&&M.colorTexture===null||M.isBatchedMesh&&Pe.batchingColor===!1&&M.colorTexture!==null||M.isInstancedMesh&&Pe.instancing===!1||!M.isInstancedMesh&&Pe.instancing===!0||M.isSkinnedMesh&&Pe.skinning===!1||!M.isSkinnedMesh&&Pe.skinning===!0||M.isInstancedMesh&&Pe.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&Pe.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&Pe.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&Pe.instancingMorph===!1&&M.morphTexture!==null||Pe.envMap!==ce||te.fog===!0&&Pe.fog!==S||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==me.numPlanes||Pe.numIntersection!==me.numIntersection)||Pe.vertexAlphas!==ue||Pe.vertexTangents!==Me||Pe.morphTargets!==ge||Pe.morphNormals!==He||Pe.morphColors!==Oe||Pe.toneMapping!==qe||Pe.morphTargetsCount!==Qe)&&(je=!0):(je=!0,Pe.__version=te.version);let Ot=Pe.currentProgram;je===!0&&(Ot=$t(te,X,M));let Ut=!1,Gt=!1,vn=!1;const Mt=Ot.getUniforms(),on=Pe.uniforms;if(Ce.useProgram(Ot.program)&&(Ut=!0,Gt=!0,vn=!0),te.id!==w&&(w=te.id,Gt=!0),Ut||_!==E){Ce.buffers.depth.getReversed()?(Se.copy(E.projectionMatrix),Ch(Se),Rh(Se),Mt.setValue(U,"projectionMatrix",Se)):Mt.setValue(U,"projectionMatrix",E.projectionMatrix),Mt.setValue(U,"viewMatrix",E.matrixWorldInverse);const Xt=Mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(U,F.setFromMatrixPosition(E.matrixWorld)),Ge.logarithmicDepthBuffer&&Mt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Mt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Gt=!0,vn=!0)}if(M.isSkinnedMesh){Mt.setOptional(U,M,"bindMatrix"),Mt.setOptional(U,M,"bindMatrixInverse");const ct=M.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),Mt.setValue(U,"boneTexture",ct.boneTexture,P))}M.isBatchedMesh&&(Mt.setOptional(U,M,"batchingTexture"),Mt.setValue(U,"batchingTexture",M._matricesTexture,P),Mt.setOptional(U,M,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",M._indirectTexture,P),Mt.setOptional(U,M,"batchingColorTexture"),M._colorsTexture!==null&&Mt.setValue(U,"batchingColorTexture",M._colorsTexture,P));const lt=ne.morphAttributes;if((lt.position!==void 0||lt.normal!==void 0||lt.color!==void 0)&&ze.update(M,ne,Ot),(Gt||Pe.receiveShadow!==M.receiveShadow)&&(Pe.receiveShadow=M.receiveShadow,Mt.setValue(U,"receiveShadow",M.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(on.envMap.value=ce,on.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&X.environment!==null&&(on.envMapIntensity.value=X.environmentIntensity),Gt&&(Mt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Pe.needsLights&&Ii(on,vn),S&&te.fog===!0&&_e.refreshFogUniforms(on,S),_e.refreshMaterialUniforms(on,te,H,Z,f.state.transmissionRenderTarget[E.id]),Er.upload(U,_n(Pe),on,P)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Er.upload(U,_n(Pe),on,P),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Mt.setValue(U,"center",M.center),Mt.setValue(U,"modelViewMatrix",M.modelViewMatrix),Mt.setValue(U,"normalMatrix",M.normalMatrix),Mt.setValue(U,"modelMatrix",M.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const ct=te.uniformsGroups;for(let Xt=0,Ct=ct.length;Xt<Ct;Xt++){const hi=ct[Xt];O.update(hi,Ot),O.bind(hi,Ot)}}return Ot}function Ii(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Jn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,X,ne){$e.get(E.texture).__webglTexture=X,$e.get(E.depthTexture).__webglTexture=ne;const te=$e.get(E);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ne===void 0,te.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){const ne=$e.get(E);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,ne=0){I=E,A=X,R=ne;let te=!0,M=null,S=!1,D=!1;if(E){const ce=$e.get(E);if(ce.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(U.FRAMEBUFFER,null),te=!1;else if(ce.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(ce.__hasExternalTextures)P.rebindTextures(E,$e.get(E.texture).__webglTexture,$e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ge=E.depthTexture;if(ce.__boundDepthTexture!==ge){if(ge!==null&&$e.has(ge)&&(E.width!==ge.image.width||E.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const ue=E.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(D=!0);const Me=$e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Me[X])?M=Me[X][ne]:M=Me[X],S=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?M=$e.get(E).__webglMultisampledFramebuffer:Array.isArray(Me)?M=Me[ne]:M=Me,C.copy(E.viewport),B.copy(E.scissor),z=E.scissorTest}else C.copy(be).multiplyScalar(H).floor(),B.copy(Le).multiplyScalar(H).floor(),z=Ze;if(Ce.bindFramebuffer(U.FRAMEBUFFER,M)&&te&&Ce.drawBuffers(E,M),Ce.viewport(C),Ce.scissor(B),Ce.setScissorTest(z),S){const ce=$e.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce.__webglTexture,ne)}else if(D){const ce=$e.get(E.texture),ue=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ce.__webglTexture,ne||0,ue)}w=-1},this.readRenderTargetPixels=function(E,X,ne,te,M,S,D){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Q=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&D!==void 0&&(Q=Q[D]),Q){Ce.bindFramebuffer(U.FRAMEBUFFER,Q);try{const ce=E.texture,ue=ce.format,Me=ce.type;if(!Ge.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-te&&ne>=0&&ne<=E.height-M&&U.readPixels(X,ne,te,M,Be.convert(ue),Be.convert(Me),S)}finally{const ce=I!==null?$e.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(E,X,ne,te,M,S,D){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Q=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&D!==void 0&&(Q=Q[D]),Q){const ce=E.texture,ue=ce.format,Me=ce.type;if(!Ge.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-te&&ne>=0&&ne<=E.height-M){Ce.bindFramebuffer(U.FRAMEBUFFER,Q);const ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.bufferData(U.PIXEL_PACK_BUFFER,S.byteLength,U.STREAM_READ),U.readPixels(X,ne,te,M,Be.convert(ue),Be.convert(Me),0);const He=I!==null?$e.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,He);const Oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ah(U,Oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,S),U.deleteBuffer(ge),U.deleteSync(Oe),S}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,ne=0){E.isTexture!==!0&&(Rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);const te=Math.pow(2,-ne),M=Math.floor(E.image.width*te),S=Math.floor(E.image.height*te),D=X!==null?X.x:0,Q=X!==null?X.y:0;P.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,D,Q,M,S),Ce.unbindTexture()},this.copyTextureToTexture=function(E,X,ne=null,te=null,M=0){E.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,E=arguments[1],X=arguments[2],M=arguments[3]||0,ne=null);let S,D,Q,ce,ue,Me,ge,He,Oe;const qe=E.isCompressedTexture?E.mipmaps[M]:E.image;ne!==null?(S=ne.max.x-ne.min.x,D=ne.max.y-ne.min.y,Q=ne.isBox3?ne.max.z-ne.min.z:1,ce=ne.min.x,ue=ne.min.y,Me=ne.isBox3?ne.min.z:0):(S=qe.width,D=qe.height,Q=qe.depth||1,ce=0,ue=0,Me=0),te!==null?(ge=te.x,He=te.y,Oe=te.z):(ge=0,He=0,Oe=0);const it=Be.convert(X.format),Qe=Be.convert(X.type);let Pe;X.isData3DTexture?(P.setTexture3D(X,0),Pe=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(P.setTexture2DArray(X,0),Pe=U.TEXTURE_2D_ARRAY):(P.setTexture2D(X,0),Pe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);const gt=U.getParameter(U.UNPACK_ROW_LENGTH),je=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ot=U.getParameter(U.UNPACK_SKIP_PIXELS),Ut=U.getParameter(U.UNPACK_SKIP_ROWS),Gt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,qe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ce),U.pixelStorei(U.UNPACK_SKIP_ROWS,ue),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Me);const vn=E.isDataArrayTexture||E.isData3DTexture,Mt=X.isDataArrayTexture||X.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const on=$e.get(E),lt=$e.get(X),ct=$e.get(on.__renderTarget),Xt=$e.get(lt.__renderTarget);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,ct.__webglFramebuffer),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ct=0;Ct<Q;Ct++)vn&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.get(E).__webglTexture,M,Me+Ct),E.isDepthTexture?(Mt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.get(X).__webglTexture,M,Oe+Ct),U.blitFramebuffer(ce,ue,S,D,ge,He,S,D,U.DEPTH_BUFFER_BIT,U.NEAREST)):Mt?U.copyTexSubImage3D(Pe,M,ge,He,Oe+Ct,ce,ue,S,D):U.copyTexSubImage2D(Pe,M,ge,He,Oe+Ct,ce,ue,S,D);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mt?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Pe,M,ge,He,Oe,S,D,Q,it,Qe,qe.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,M,ge,He,Oe,S,D,Q,it,qe.data):U.texSubImage3D(Pe,M,ge,He,Oe,S,D,Q,it,Qe,qe):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,M,ge,He,S,D,it,Qe,qe.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,M,ge,He,qe.width,qe.height,it,qe.data):U.texSubImage2D(U.TEXTURE_2D,M,ge,He,S,D,it,Qe,qe);U.pixelStorei(U.UNPACK_ROW_LENGTH,gt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Gt),M===0&&X.generateMipmaps&&U.generateMipmap(Pe),Ce.unbindTexture()},this.copyTextureToTexture3D=function(E,X,ne=null,te=null,M=0){return E.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,te=arguments[1]||null,E=arguments[2],X=arguments[3],M=arguments[4]||0),Rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,ne,te,M)},this.initRenderTarget=function(E){$e.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Ce.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}class Fa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(e),this.density=t}clone(){return new Fa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class k0 extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class G0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=da,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qt=new L;class Dr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Dr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ri extends Li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ki;const bs=new L,Zi=new L,ji=new L,Qi=new Ne,Ts=new Ne,ru=new At,dr=new L,Es=new L,pr=new L,$l=new Ne,_o=new Ne,Jl=new Ne;class hs extends Vt{constructor(e=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new G0(t,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new Dr(n,3,0,!1)),Ki.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=Ki,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),ru.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-ji.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;mr(dr.set(-.5,-.5,0),ji,o,Zi,s,r),mr(Es.set(.5,-.5,0),ji,o,Zi,s,r),mr(pr.set(.5,.5,0),ji,o,Zi,s,r),$l.set(0,0),_o.set(1,0),Jl.set(1,1);let a=e.ray.intersectTriangle(dr,Es,pr,!1,bs);if(a===null&&(mr(Es.set(-.5,.5,0),ji,o,Zi,s,r),_o.set(0,1),a=e.ray.intersectTriangle(dr,pr,Es,!1,bs),a===null))return;const l=e.ray.origin.distanceTo(bs);l<e.near||l>e.far||t.push({distance:l,point:bs.clone(),uv:dn.getInterpolation(bs,dr,Es,pr,$l,_o,Jl,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mr(i,e,t,n,s,r){Qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ts.x=r*Qi.x-s*Qi.y,Ts.y=s*Qi.x+r*Qi.y):Ts.copy(Qi),i.copy(e),i.x+=Ts.x,i.y+=Ts.y,i.applyMatrix4(ru)}class ma extends Li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kl=new At,ga=new Da,gr=new Br,_r=new L;class Zl extends Vt{constructor(e=new kt,t=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;Kl.copy(s).invert(),ga.copy(e.ray).applyMatrix4(Kl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){const m=c.getX(g);_r.fromBufferAttribute(u,m),jl(_r,m,l,s,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)_r.fromBufferAttribute(u,g),jl(_r,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function jl(i,e,t,n,s,r,o){const a=ga.distanceSqToPoint(i);if(a<t){const l=new L;ga.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class rn extends nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ne:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],r=[],o=[],a=new L,l=new At;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Yt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oa extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class V0 extends Oa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ba(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const vr=new L,vo=new Ba,xo=new Ba,yo=new Ba;class H0 extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vr.subVectors(s[0],s[1]).add(s[0]),c=vr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),vo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),xo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),yo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vo.calc(l),xo.calc(l),yo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ql(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function W0(i,e){const t=1-i;return t*t*e}function X0(i,e){return 2*(1-i)*i*e}function q0(i,e){return i*i*e}function Ns(i,e,t,n){return W0(i,e)+X0(i,t)+q0(i,n)}function Y0(i,e){const t=1-i;return t*t*t*e}function $0(i,e){const t=1-i;return 3*t*t*i*e}function J0(i,e){return 3*(1-i)*i*i*e}function K0(i,e){return i*i*i*e}function Fs(i,e,t,n,s){return Y0(i,e)+$0(i,t)+J0(i,n)+K0(i,s)}class ou extends Dn{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Z0 extends Dn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y),Fs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class au extends Dn{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class j0 extends Dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lu extends Dn{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(e,s.x,r.x,o.x),Ns(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class za extends Dn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(e,s.x,r.x,o.x),Ns(e,s.y,r.y,o.y),Ns(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ql(a,l.x,c.x,h.x,u.x),Ql(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}}var _a=Object.freeze({__proto__:null,ArcCurve:V0,CatmullRomCurve3:H0,CubicBezierCurve:ou,CubicBezierCurve3:Z0,EllipseCurve:Oa,LineCurve:au,LineCurve3:j0,QuadraticBezierCurve:lu,QuadraticBezierCurve3:za,SplineCurve:cu});class Q0 extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new _a[s.type]().fromJSON(s))}return this}}class eg extends Q0{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new au(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new lu(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new ou(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new cu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Oa(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ka extends kt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,d=new Ne,p=new L,g=new L,x=new L;let m=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let b=0;b<=t;b++){const T=n+b*h*s,y=Math.sin(T),N=Math.cos(T);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*N,o.push(u.x,u.y,u.z),d.x=b/t,d.y=A/(e.length-1),a.push(d.x,d.y);const R=l[3*A+0]*y,I=l[3*A+1],w=l[3*A+0]*N;c.push(R,I,w)}}for(let b=0;b<t;b++)for(let T=0;T<e.length-1;T++){const y=T+b*e.length,N=y,A=y+e.length,R=y+e.length+1,I=y+1;r.push(N,A,I),r.push(R,I,A)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.points,e.segments,e.phiStart,e.phiLength)}}class fs extends ka{constructor(e=1,t=1,n=4,s=8){const r=new eg;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new fs(e.radius,e.length,e.capSegments,e.radialSegments)}}class li extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new L,h=new Ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ht extends kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const x=[],m=n/2;let f=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(p,2));function b(){const y=new L,N=new L;let A=0;const R=(t-e)/n;for(let I=0;I<=r;I++){const w=[],_=I/r,C=_*(t-e)+e;for(let B=0;B<=s;B++){const z=B/s,W=z*l+a,G=Math.sin(W),k=Math.cos(W);N.x=C*G,N.y=-_*n+m,N.z=C*k,u.push(N.x,N.y,N.z),y.set(G,R,k).normalize(),d.push(y.x,y.y,y.z),p.push(z,1-_),w.push(g++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){const _=x[w][I],C=x[w+1][I],B=x[w+1][I+1],z=x[w][I+1];(e>0||w!==0)&&(h.push(_,C,z),A+=3),(t>0||w!==r-1)&&(h.push(C,B,z),A+=3)}c.addGroup(f,A,0),f+=A}function T(y){const N=g,A=new Ne,R=new L;let I=0;const w=y===!0?e:t,_=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;const C=g;for(let B=0;B<=s;B++){const W=B/s*l+a,G=Math.cos(W),k=Math.sin(W);R.x=w*k,R.y=m*_,R.z=w*G,u.push(R.x,R.y,R.z),d.push(0,_,0),A.x=G*.5+.5,A.y=k*.5*_+.5,p.push(A.x,A.y),g++}for(let B=0;B<s;B++){const z=N+B,W=C+B;y===!0?h.push(W,W+1,z):h.push(W+1,W,z),I+=3}c.addGroup(f,I,y===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class En extends ht{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new En(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ga extends kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const T=new L,y=new L,N=new L;for(let A=0;A<t.length;A+=3)p(t[A+0],T),p(t[A+1],y),p(t[A+2],N),l(T,y,N,b)}function l(b,T,y,N){const A=N+1,R=[];for(let I=0;I<=A;I++){R[I]=[];const w=b.clone().lerp(y,I/A),_=T.clone().lerp(y,I/A),C=A-I;for(let B=0;B<=C;B++)B===0&&I===A?R[I][B]=w:R[I][B]=w.clone().lerp(_,B/C)}for(let I=0;I<A;I++)for(let w=0;w<2*(A-I)-1;w++){const _=Math.floor(w/2);w%2===0?(d(R[I][_+1]),d(R[I+1][_]),d(R[I][_])):(d(R[I][_+1]),d(R[I+1][_+1]),d(R[I+1][_]))}}function c(b){const T=new L;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(b),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){const b=new L;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];const y=m(b)/2/Math.PI+.5,N=f(b)/Math.PI+.5;o.push(y,1-N)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const T=o[b+0],y=o[b+2],N=o[b+4],A=Math.max(T,y,N),R=Math.min(T,y,N);A>.9&&R<.1&&(T<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),N<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,T){const y=b*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function g(){const b=new L,T=new L,y=new L,N=new L,A=new Ne,R=new Ne,I=new Ne;for(let w=0,_=0;w<r.length;w+=9,_+=6){b.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),A.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),I.set(o[_+4],o[_+5]),N.copy(b).add(T).add(y).divideScalar(3);const C=m(N);x(A,_+0,b,C),x(R,_+2,T,C),x(I,_+4,y,C)}}function x(b,T,y,N){N<0&&b.x===1&&(o[T]=b.x-1),y.x===0&&y.z===0&&(o[T]=N/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.vertices,e.indices,e.radius,e.details)}}class Va extends Ga{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Va(e.radius,e.detail)}}class qn extends kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,p=new L,g=new Ne;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const b=f+m,T=b,y=b+n+1,N=b+n+2,A=b+1;a.push(T,y,A),a.push(y,N,A)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class It extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,d=new L,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const b=[],T=f/n;let y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let N=0;N<=t;N++){const A=N/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+y,1-T),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){const T=h[f][b+1],y=h[f][b],N=h[f+1][b],A=h[f+1][b+1];(f!==0||o>0)&&p.push(T,y,A),(f!==n-1||l<Math.PI)&&p.push(y,N,A)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tn extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(x,m,b),o.push(m,f,b)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ha extends kt{constructor(e=new za(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new Ne;let h=new L;const u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(p,2));function x(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),b(),f()}function m(T){h=e.getPointAt(T/t,h);const y=o.normals[T],N=o.binormals[T];for(let A=0;A<=s;A++){const R=A/s*Math.PI*2,I=Math.sin(R),w=-Math.cos(R);l.x=w*y.x+I*N.x,l.y=w*y.y+I*N.y,l.z=w*y.z+I*N.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let T=1;T<=t;T++)for(let y=1;y<=s;y++){const N=(s+1)*(T-1)+(y-1),A=(s+1)*T+(y-1),R=(s+1)*T+y,I=(s+1)*(T-1)+y;g.push(N,A,I),g.push(A,R,I)}}function b(){for(let T=0;T<=t;T++)for(let y=0;y<=s;y++)c.x=T/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ha(new _a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ds extends Li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wa extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class tg extends Wa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Mo=new At,ec=new L,tc=new L;class uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(ec),tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tc),t.updateMatrixWorld(),Mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nc=new At,As=new L,So=new L;class ng extends uu{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),n.position.copy(As),So.copy(n.position),So.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(So),n.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),nc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc)}}class va extends Wa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ng}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ig extends uu{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends Wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new ig}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const sc=new At;class sg{constructor(e,t,n=0,s=1/0){this.ray=new Da(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sc),this}intersectObject(e,t=!0,n=[]){return xa(e,this,n,t),n.sort(rc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xa(e[s],this,n,t);return n.sort(rc),n}}function rc(i,e){return i.distance-e.distance}function xa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)xa(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ba);function rg(i){const e=new z0({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});e.outputColorSpace=Pt,e.toneMapping=Rc,e.toneMappingExposure=1.06,e.shadowMap.enabled=!0,e.shadowMap.type=Ac;function t(n){const s=window.innerWidth,r=window.innerHeight,o=Math.min(window.devicePixelRatio||1,2);e.setPixelRatio(o),e.setSize(s,r,!1),n&&(n.aspect=s/Math.max(1,r),n.updateProjectionMatrix())}return t(null),{renderer:e,resize:t,dispose(){e.dispose()}}}const wo=new Map;function Di(i,e){return wo.has(i)||wo.set(i,e()),wo.get(i)}function Vs(i,e,t,n=10){const s=i.getImageData(0,0,e,t),r=s.data;let o=1337;for(let a=0;a<r.length;a+=4){o=o*16807%2147483647;const l=((o&255)-128)*(n/255);r[a]=Math.min(255,Math.max(0,r[a]+l)),r[a+1]=Math.min(255,Math.max(0,r[a+1]+l)),r[a+2]=Math.min(255,Math.max(0,r[a+2]+l))}i.putImageData(s,0,0)}const oc={cove:{apron:"#f2a679",apronAccent:"rgba(255, 245, 232, 0.22)",top:"#62bee9",mid:"#5bb8e8",bot:"#54b2e4",highlight:"rgba(255, 255, 255, 0.055)",grain:14,lines:"#fffdf7",netShadow:"rgba(35, 76, 102, 0.14)",stripes:!1,stripeColor:"rgba(255, 255, 255, 0.05)"},sunset:{apron:"#f3cfb3",apronAccent:"rgba(255, 240, 220, 0.20)",top:"#e08a68",mid:"#d97757",bot:"#cf6b4b",highlight:"rgba(255, 240, 220, 0.05)",grain:20,lines:"#fff6e8",netShadow:"rgba(120, 60, 40, 0.16)",stripes:!1,stripeColor:"rgba(255, 255, 255, 0.05)"},sakura:{apron:"#9bd99b",apronAccent:"rgba(240, 255, 240, 0.22)",top:"#66c47e",mid:"#5cb874",bot:"#52ac6a",highlight:"rgba(255, 255, 255, 0.045)",grain:12,lines:"#ffffff",netShadow:"rgba(40, 90, 60, 0.15)",stripes:!0,stripeColor:"rgba(255, 255, 255, 0.06)"},starlight:{apron:"#8d6e53",apronAccent:"rgba(255, 240, 210, 0.14)",top:"#3188aa",mid:"#2b7a9b",bot:"#246b8a",highlight:"rgba(255, 248, 214, 0.05)",grain:10,lines:"#fff8d6",netShadow:"rgba(10, 30, 50, 0.22)",stripes:!1,stripeColor:"rgba(255, 255, 255, 0.05)"}};function ya(i){const e=oc[i]||oc.cove;return Di(`courtColor:${i}`,()=>{const s=document.createElement("canvas");s.width=1024,s.height=1536;const r=s.getContext("2d");r.fillStyle=e.apron,r.fillRect(0,0,1024,1536),r.strokeStyle=e.apronAccent,r.lineWidth=18,r.strokeRect(24,24,976,1488);const o=10/16*1024,a=20/26*1536,l=(1024-o)*.5,c=(1536-a)*.5,h=r.createLinearGradient(l,c,l+o,c+a);if(h.addColorStop(0,e.top),h.addColorStop(.5,e.mid),h.addColorStop(1,e.bot),r.fillStyle=h,r.fillRect(l,c,o,a),e.stripes){const f=o/8;r.fillStyle=e.stripeColor;for(let b=0;b<8;b+=2)r.fillRect(l+b*f,c,f,a)}const u=a*.24;r.fillStyle=e.highlight,r.fillRect(l,c+u,o,a-u*2),Vs(r,1024,1536,e.grain),r.strokeStyle=e.lines,r.lineCap="square",r.lineWidth=11,r.strokeRect(l,c,o,a);const d=o*.11;r.lineWidth=7,r.beginPath(),r.moveTo(l+d,c),r.lineTo(l+d,c+a),r.moveTo(l+o-d,c),r.lineTo(l+o-d,c+a),r.stroke();const p=c+u,g=c+a-u;r.lineWidth=9,r.beginPath(),r.moveTo(l+d,p),r.lineTo(l+o-d,p),r.moveTo(l+d,g),r.lineTo(l+o-d,g),r.moveTo(1024*.5,p),r.lineTo(1024*.5,g),r.moveTo(1024*.5,c),r.lineTo(1024*.5,c+28),r.moveTo(1024*.5,c+a),r.lineTo(1024*.5,c+a-28),r.stroke(),r.fillStyle=e.netShadow,r.fillRect(l-24,1536*.5-6,o+48,12);const x=new rn(s);return x.colorSpace=Pt,x.anisotropy=8,x})}function og(){return ya("cove")}function ag(){return Di("courtBump",()=>{const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,512,512),Vs(t,512,512,42);const n=new rn(e);return n.wrapS=pn,n.wrapT=pn,n.repeat.set(1,1),n})}function lg(){return Di("grass",()=>{const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=8,s=512/n;for(let o=0;o<n;o++)t.fillStyle=o%2===0?"#74d680":"#8ce08a",t.fillRect(o*s,0,s,512);Vs(t,512,512,12);const r=new rn(e);return r.colorSpace=Pt,r.wrapS=gn,r.wrapT=gn,r.repeat.set(4,4),r.anisotropy=4,r})}function hu(){return Di("sand",()=>{const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#f6e3b4",t.fillRect(0,0,256,256),t.strokeStyle="rgba(235, 206, 152, 0.42)",t.lineWidth=4;for(let s=16;s<256;s+=32){t.beginPath();for(let r=0;r<=256;r+=16){const o=s+Math.sin(r/256*Math.PI*4)*3.5;r===0?t.moveTo(r,o):t.lineTo(r,o)}t.stroke()}Vs(t,256,256,16);const n=new rn(e);return n.colorSpace=Pt,n.wrapS=gn,n.wrapT=gn,n.repeat.set(3,3),n})}function Xa(){return Di("wood",()=>{const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#e2c290",t.fillRect(0,0,256,256);for(let s=0;s<256;s+=32)t.fillStyle=s%64===0?"rgba(210, 174, 120, 0.25)":"rgba(255, 240, 212, 0.2)",t.fillRect(0,s,256,30),t.fillStyle="rgba(168, 129, 80, 0.22)",t.fillRect(0,s+30,256,2);Vs(t,256,256,10);const n=new rn(e);return n.colorSpace=Pt,n.wrapS=gn,n.wrapT=gn,n})}function fu(){return Di("net",()=>{const t=document.createElement("canvas");t.width=512,t.height=128;const n=t.getContext("2d");n.clearRect(0,0,512,128),n.strokeStyle="rgba(255, 253, 248, 0.72)",n.lineWidth=2;const s=12;n.beginPath();for(let o=0;o<=512;o+=s)n.moveTo(o,14),n.lineTo(o,128);for(let o=16;o<=128;o+=s)n.moveTo(0,o),n.lineTo(512,o);n.stroke(),n.fillStyle="#fffdf7",n.fillRect(0,0,512,16),n.fillStyle="rgba(92, 130, 152, 0.22)",n.fillRect(0,14,512,2);const r=new rn(t);return r.colorSpace=Pt,r.wrapS=gn,r.wrapT=pn,r.repeat.set(3,1),r})}function ac(){return Di("shadowBlob",()=>{const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);return n.addColorStop(0,"rgba(28, 58, 78, 0.56)"),n.addColorStop(.55,"rgba(28, 58, 78, 0.22)"),n.addColorStop(1,"rgba(28, 58, 78, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new rn(e)})}function lc(i){const t=document.createElement("canvas");t.width=256,t.height=256;const n=t.getContext("2d");n.fillStyle=i.base,n.fillRect(0,0,256,256);const s=4;for(let o=0;o<s;o++){const a=(o+.5)*(256/s);n.strokeStyle=o%2===0?i.causticLight:i.causticDark,n.lineWidth=o%2===0?5:9,n.beginPath();for(let l=0;l<=256;l+=8){const c=a+Math.sin(l/256*Math.PI*2+o*1.57)*6.5;l===0?n.moveTo(l,c):n.lineTo(l,c)}n.stroke()}const r=new rn(t);return r.colorSpace=Pt,r.wrapS=gn,r.wrapT=gn,r.repeat.set(16,16),r}function cg(i){const e=new mn(340,340,48,48);e.rotateX(-Math.PI/2);const t=e.attributes.position,n=new Float32Array(t.count);for(let p=0;p<t.count;p++)n[p]=t.getY(p);let s=lc(ps("cove").water);const r=new Map([["cove",s]]),o=new ds({map:s,color:16777215,roughness:.42,metalness:.04,flatShading:!1});function a(p){const g=ps(p);let x=r.get(g.id);x||(x=lc(g.water),r.set(g.id,x)),o.map!==x&&(s=x,o.map=x,o.needsUpdate=!0),o.roughness=g.night?.34:.42;for(const m of c)m.baseOpacity=g.night?.2:.42,m.mesh.material.color.setHex(g.night?9157608:16056319)}const l=new re(e,o);l.position.y=-.85,l.receiveShadow=!0,i.add(l);const c=[];let h=0;function u(p,g=1,x=1,m=0,f=.42){c.push({mesh:p,baseScaleX:g,baseScaleZ:x,phase:m,baseOpacity:f})}function d(p){const g=t.array;for(let x=0;x<t.count;x++){const m=x*3,f=g[m],b=g[m+2];g[m+1]=n[x]+Math.sin(f*.095+p*1.15)*.16+Math.cos(b*.085+p*.9)*.14}t.needsUpdate=!0,h=(h+1)%2,h===0&&e.computeVertexNormals(),s.offset.x=p*.015,s.offset.y=p*.01;for(let x=0;x<c.length;x++){const m=c[x];if(!m.mesh.parent)continue;const f=1+Math.sin(p*2.1+m.phase)*.035;m.mesh.scale.set(m.baseScaleX*f,1,m.baseScaleZ*f),m.mesh.material.opacity=m.baseOpacity+Math.sin(p*2.1+m.phase)*.08}}return{mesh:l,registerFoamRing:u,applyTheme:a,update:d}}function ug(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);n.addColorStop(0,"rgba(255, 255, 255, 0)"),n.addColorStop(.7,"rgba(255, 255, 255, 0)"),n.addColorStop(.86,"rgba(255, 255, 255, 0.85)"),n.addColorStop(.926,"rgba(255, 255, 255, 1)"),n.addColorStop(.99,"rgba(255, 255, 255, 0.3)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new rn(e);return s.colorSpace=Pt,s}function hg(i,e,t=-.5){const n=new mn(2.12,2.12);n.rotateX(-Math.PI/2);const s=new Et({map:ug(),color:16056319,transparent:!0,opacity:.42,depthWrite:!1}),r=new re(n,s);return r.position.y=t,r.scale.set(i,1,e),r}function Ee(i,e=.85,t={}){return new ds({color:i,roughness:e,metalness:0,...t})}function qa(i,e=!0,t=!0){i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function du({jerseyColor:i=6079983,accentColor:e=16089711,onSwingSnap:t=null}={}){const n=new et,s=new et;n.add(s);const r=Ee(16768970,.86),o=Ee(i,.84),a=Ee(16775920,.88),l=Ee(e,.8),c=Ee(3089184,.78),h=Ee(16754599,.9),u=Ee(16777215,.84),d=Ee(e,.82),p=new fs(.14,.14,6,12),g=new re(p,u);g.rotation.x=Math.PI/2,g.position.set(-.22,.15,.04);const x=new re(p,u);x.rotation.x=Math.PI/2,x.position.set(.22,.15,.04),s.add(g,x);const m=new It(.11,10,8),f=new re(m,d);f.position.set(0,.1,.02),g.add(f);const b=new re(m,d);b.position.set(0,.1,.02),x.add(b);const T=new re(new ht(.36,.4,.3,18),a);T.position.y=.44,s.add(T);const y=new re(new fs(.35,.32,10,18),o);y.position.y=.82,s.add(y);const N=new re(new Tn(.25,.045,8,20),a);N.rotation.x=Math.PI/2,N.position.y=1.1,s.add(N);const A=new et;A.position.set(0,1.56,0),s.add(A);const R=new re(new It(.47,22,18),r);R.scale.set(1.04,.96,1),A.add(R);const I=Ee(7163969,.88),w=new re(new It(.44,18,14),I);w.position.set(0,.08,-.09),A.add(w);const _=new re(new It(.19,12,10),I);_.position.set(.08,.44,.1),_.scale.set(1.2,.8,1.1),A.add(_);const C=new re(new Tn(.45,.065,10,24),l);C.rotation.x=Math.PI/2,C.position.set(0,.18,0),A.add(C);const B=new ht(.54,.56,.06,20,1,!1,-Math.PI*.36,Math.PI*.72),z=new re(B,l);z.position.set(0,.16,.16),z.rotation.y=Math.PI,z.rotation.x=.08,A.add(z),z.position.set(0,.16,.16),z.rotation.y=0,z.rotation.x=.08,w.position.set(0,.08,-.1);const W=new It(.062,12,10),G=new re(W,c);G.position.set(-.16,.01,.43),G.scale.set(.85,1.15,.65);const k=new re(W,c);k.position.set(.16,.01,.43),k.scale.set(.85,1.15,.65);const Z=new Et({color:16777215}),H=new It(.022,8,8),K=new re(H,Z);K.position.set(-.018,.024,.048),G.add(K);const de=new re(H,Z);de.position.set(-.018,.024,.048),k.add(de),A.add(G,k);const be=new It(.075,10,8),Le=new re(be,h);Le.position.set(-.27,-.09,.37),Le.scale.set(1.1,.65,.5);const Ze=new re(be,h);Ze.position.set(.27,-.09,.37),Ze.scale.set(1.1,.65,.5),A.add(Le,Ze);const se=new It(.135,14,12),fe=new et;fe.position.set(-.56,.88,.14),s.add(fe);const Te=new re(se,r);fe.add(Te);const Se=new et;Se.position.set(.56,.9,.18),s.add(Se);const Ue=new re(se,r);Se.add(Ue);const F=new et;F.position.set(.02,.04,.14),Se.add(F);const J=new re(new ht(.042,.048,.36,12),Ee(16775660,.85));J.position.y=.14,F.add(J);const Y=new re(new ht(.036,.042,.18,10),Ee(e,.8));Y.position.y=.38,F.add(Y);const $=new re(new Tn(.32,.052,12,24),Ee(e,.78));$.scale.set(.88,1.16,1),$.position.y=.8,F.add($);const he=new re(new li(.29,20),new Et({color:16776952,transparent:!0,opacity:.45,side:Lt}));he.scale.set(.88,1.16,1),he.position.y=.8,F.add(he);const U=new re(new qn(.75,1.05,32),new Et({color:16765286,transparent:!0,opacity:0,side:Lt,depthWrite:!1}));U.rotation.x=-Math.PI/2,U.position.y=.05,n.add(U),qa(s,!0,!0);let Ye=0,Ve=2.4,Ge=0,Ce=0,nt=null;const $e={default:.62,lob:.66,slice:.6,drop:.56,smash:.78,fireSmash:.84,dive:.66};let P=null,v=0;const V=xe=>{const Je=Math.min(1,Math.max(0,xe));return Je*Je*(3-2*Je)},le=xe=>xe*xe;function ie(xe="forehand",Je={}){P={type:xe,side:Je.side>=0?1:-1,t:0,dur:$e[xe]||$e.default,snapped:!1}}function j(){v=.34}function Re(xe="wave"){nt=xe,Ce=.9}function _e(xe,{speed:Je=0,charge:me=0,dashing:pe=!1}={}){Ye+=xe,Ve-=xe,Ve<=0&&(Ge=.13,Ve=2.2+Math.random()*2.8),Ge>0?(Ge-=xe,G.scale.y=.18,k.scale.y=.18):(G.scale.y=1.15,k.scale.y=1.15);const De=Math.min(1,Je/7),ze=7.5+De*6.5,Ae=.035+De*.11;s.position.y=Math.abs(Math.sin(Ye*ze))*Ae;const Ke=Math.sin(Ye*ze)*.24*De;if(g.position.z=.04+Ke,x.position.z=.04-Ke,g.position.y=.15+Math.max(0,Math.cos(Ye*ze))*.1*De,x.position.y=.15+Math.max(0,-Math.cos(Ye*ze))*.1*De,s.rotation.x=pe?.24:De*.08,me>.04){U.material.opacity=.25+me*.65;const Fe=.9+me*.45+Math.sin(Ye*16)*.05;U.scale.setScalar(Fe),U.rotation.z=Ye*2.6,U.material.color.setHex(me>.85?16769126:16760405)}else U.material.opacity=0;let Be=!1;if(P){Be=!0,P.t+=xe;const Fe=Math.min(1,P.t/P.dur),O=P.side,ve=P.type,q=Fe<.22?V(Fe/.22):1,ae=Fe<.22?0:Fe<.52?(Fe-.22)/.3:1,ye=Fe<.52?0:(Fe-.52)/.48;!P.snapped&&Fe>=.22&&(P.snapped=!0,t&&t(ve,O));let we=1,ke=0,tt=0,ft=0,We=0,pt=.56,Dt=.9,Bt=.18,ee=.42,xt=.22,Tt=-.25,yt=-.56,Ft=.88,mt=.16;if(ve==="smash"||ve==="fireSmash")if(ft=Math.sin(Math.min(1,Math.max(0,(Fe-.06)/.86))*Math.PI)*1.15,Fe<.22)we=1-.1*q,ke=.55*q,pt=.5+.12*q,Dt=1.42+.34*q,Bt=.1-.22*q,ee=-2*q,xt=.3,Tt=-.45,yt=-.5,Ft=1.15+.2*q,mt=.22;else if(Fe<.52){const Xe=le(ae);we=1+.07*ae,ke=.55-1.05*ae,pt=.62-.2*Xe,Dt=1.76-1.2*Xe,Bt=-.12+.3*Xe,ee=-2+3.1*Xe,xt=.15,Tt=-.25,yt=-.42,Ft=1.05-.5*Xe,mt=.3}else{const Xe=V(ye);we=Fe>.88?.9:1+.03*(1-Xe),ke=-.5*(1-Xe),pt=.42+.14*Xe,Dt=.56+.34*Xe,Bt=.18+.06*Xe,ee=1.1-.7*Xe,xt=.15-.1*Xe,Tt=-.2,yt=-.5,Ft=.95,mt=.2}else if(ve==="dive"){const Xe=Fe<.22?q:Fe<.52?ae:1-V(ye);tt=1.05*O*Xe,we=1-.06*q*(Fe<.22?1:0),ke=-.3*O*Xe*.4,pt=.56+.72*O*Xe,Dt=.9+.32*Xe,Bt=.18+.42*Xe,ee=.5,xt=.9*O*Xe,Tt=-.3,yt=-.56-.3*O*Xe,Ft=.82,mt=.3,ft=Math.sin(Fe*Math.PI)*.18}else if(Fe<.22)we=ve==="lob"?1-.14*q:1-.08*q,ke=-.65*O*q,pt=.56+.3*O*q,Dt=.92+.14*q,Bt=.18-.3*q,ee=.3,xt=1.1*O*q,Tt=-.35,yt=-.56+.42*O*q,Ft=.95+.22*q,mt=.16+.3*q,ve==="slice"&&(tt=.16*O*q),ve==="drop"&&(We=-.12*q);else if(Fe<.52){const Xe=le(ae);we=1+.07*ae,ke=-.65*O+1.55*O*Xe,pt=O*(.86-1.42*Xe),Dt=ve==="lob"?1.06+.62*Xe:ve==="slice"?1.24-.72*Xe:1.06-.18*Xe,Bt=-.12+.34*Xe,ee=ve==="lob"?-.4+1.5*Xe:.3+.95*Xe,xt=O*(1.1-2.5*Xe),Tt=-.35+.55*Xe,yt=-.14*O,Ft=1.05,mt=.34,ve==="slice"&&(tt=.16*O*(1-.5*Xe)),ve==="drop"&&(We=-.3*Math.sin(ae*Math.PI*.5))}else{const Xe=V(ye);we=1+.02*(1-Xe),ke=.9*O*(1-Xe),pt=O*(-.56+1.12*Xe),Dt=ve==="lob"?1.68-.78*Xe:.88+.04*Xe,Bt=.22-.04*Xe,ee=(ve==="lob"?1.1:1.25)-.85*Xe,xt=O*(-1.4+1.62*Xe),Tt=.2-.45*Xe,yt=-.56,Ft=.9+.05*Math.sin(Xe*Math.PI),mt=.18,ve==="slice"&&(tt=.06*O*(1-Xe)),ve==="drop"&&(We=-.3*(1-Xe)*.4)}s.scale.y=we,s.rotation.y=ke,s.rotation.z=tt,s.position.y+=ft,s.position.z=We,Se.position.set(pt,Dt,Bt),F.rotation.set(ee,xt,Tt),fe.position.set(yt,Ft,mt),P.t>=P.dur&&(P=null)}else if(Ce>0){Ce=Math.max(0,Ce-xe);const Fe=Ye*14;nt==="spin"?(s.rotation.y=(1-Ce/.9)*Math.PI*2,Se.position.set(.55,1.35,.2),fe.position.set(-.55,1.35,.2)):(s.rotation.y=Math.sin(Fe*.5)*.12,fe.position.set(-.58,1.4+Math.sin(Fe)*.14,.22),Se.position.set(.58,1.35+Math.cos(Fe)*.1,.24),F.rotation.set(.2,0,-.35+Math.sin(Fe)*.25))}else if(me>.04)s.rotation.y=vt.lerp(s.rotation.y,.58*me,xe*10),Se.position.set(.76,.95+me*.2,-.18*me+.12),F.rotation.set(.25,.95*me,-.35),fe.position.set(-.54,.96,.24);else{s.rotation.y=vt.lerp(s.rotation.y,0,xe*8);const Fe=Math.sin(Ye*3.2)*.04;Se.position.set(.56,.9+Fe,.22),fe.position.set(-.56,.88-Fe,.16),F.rotation.set(.42,.22,-.25+Fe)}Be||(s.scale.y=De<.05?1+Math.sin(Ye*2.3)*.018:1,s.rotation.z=0,s.position.z=0),v>0&&(v=Math.max(0,v-xe),s.position.y+=Math.sin((1-v/.34)*Math.PI)*.32),A.rotation.z=Math.sin(Ye*2.5)*.04}return{group:n,triggerSwing:ie,triggerSplitStep:j,triggerEmote:Re,update:_e}}function pu(){const i=new et,e=new et;i.add(e);const t=Ee(16251644,.8),n=Ee(8054213,.82),s=Ee(16089711,.8),r=Ee(2900308,.78),o=new re(new Tn(.46,.075,10,24),Ee(6543048,.75,{emissive:3715756,emissiveIntensity:.25}));o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);const a=new re(new ht(.56,.44,.55,22),n);a.position.y=.62,e.add(a);const l=new re(new It(.58,22,18),t);l.position.y=1.02,l.scale.set(1,.95,.96),e.add(l);const c=new re(new Tn(.57,.045,10,24),n);c.rotation.x=Math.PI/2,c.position.y=.92,e.add(c);const h=document.createElement("canvas");h.width=256,h.height=128;const u=h.getContext("2d"),d=new rn(h);d.colorSpace=Pt;function p(K="happy"){u.fillStyle="#1f3344",u.fillRect(0,0,256,128),u.strokeStyle="rgba(122, 229, 197, 0.22)",u.lineWidth=6,u.strokeRect(8,8,240,112),u.strokeStyle="#7ef5d8",u.fillStyle="#7ef5d8",u.lineWidth=10,u.lineCap="round",u.lineJoin="round",K==="happy"?(u.beginPath(),u.moveTo(46,76),u.quadraticCurveTo(74,34,102,76),u.moveTo(154,76),u.quadraticCurveTo(182,34,210,76),u.stroke(),u.fillStyle="#ff9aa2",u.beginPath(),u.arc(46,94,9,0,Math.PI*2),u.arc(210,94,9,0,Math.PI*2),u.fill()):K==="surprised"?(u.strokeStyle="#ffd166",u.beginPath(),u.arc(78,64,20,0,Math.PI*2),u.stroke(),u.beginPath(),u.arc(178,64,20,0,Math.PI*2),u.stroke()):K==="star"?(u.fillStyle="#ffd166",u.font="bold 54px sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText("★",76,66),u.fillText("★",180,66)):K==="dizzy"?(u.strokeStyle="#ff9aa2",u.beginPath(),u.moveTo(54,46),u.lineTo(94,64),u.lineTo(54,82),u.moveTo(202,46),u.lineTo(162,64),u.lineTo(202,82),u.stroke()):(u.beginPath(),u.arc(76,64,14,0,Math.PI*2),u.arc(180,64,14,0,Math.PI*2),u.fill(),u.beginPath(),u.arc(128,84,14,.15*Math.PI,.85*Math.PI),u.stroke()),d.needsUpdate=!0}p("happy");const g=new re(new bt(.76,.4,.12),r);g.position.set(0,1.06,.51),e.add(g);const x=new re(new mn(.66,.32),new Et({map:d}));x.position.set(0,1.06,.576),e.add(x);const m=new et;m.position.set(0,1.52,-.02),e.add(m);const f=new re(new ht(.18,.22,.48,16),s);f.position.y=.22,m.add(f);const b=new re(new Tn(.185,.04,10,20),t);b.rotation.x=Math.PI/2,b.position.y=.46,m.add(b);const T=new bt(.12,.52,.36),y=new re(T,n);y.position.set(-.78,.96,.12);const N=new re(T,n);N.position.set(.78,.96,.12),e.add(y,N),qa(e,!0,!0);let A=0,R="happy",I=0,w=0,_=0;function C(K,de=1.2){K!==R&&(R=K,p(K)),I=de}function B(){w=1,C("happy",.9)}function z(){_=1,C("focused",.8)}function W(K=new L){return b.getWorldPosition(K),K}let G=0,k=0;function Z(K=1.5){G=K,C("dizzy",K)}function H(K,de=0){A+=K,I>0&&(I-=K,I<=0&&R!=="happy"&&(R="happy",p("happy"))),e.position.y=Math.sin(A*3.1)*.1;const be=vt.clamp(-de*.055,-.42,.42);k=vt.lerp(k,be,Math.min(1,K*6)),e.rotation.z=k,G>0?(G=Math.max(0,G-K),e.rotation.y+=K*9.5,e.position.x=Math.sin(A*22)*.09):(e.rotation.y=vt.lerp(e.rotation.y%(Math.PI*2),0,Math.min(1,K*5)),e.position.x=vt.lerp(e.position.x,0,Math.min(1,K*5))),w>0&&(w=Math.max(0,w-K*4)),m.rotation.x=.28-w*.42,m.scale.set(1+w*.15,1-w*.22,1+w*.15),_>0&&(_=Math.max(0,_-K*4.5));const Le=Math.sin(A*3.8)*.08;y.position.y=.96+Le,N.position.y=.96-Le,y.rotation.x=-_*.9,N.rotation.x=-_*.9}return{group:i,setMood:C,triggerLaunch:B,triggerPaddleHit:z,triggerDizzy:Z,getChuteWorldPosition:W,update:H}}function Pi({scale:i=1,lean:e=.16,seed:t=0}={}){const n=new et,s=Ee(14265724,.9),r=Ee(6540155,.86),o=Ee(9199164,.88),a=5;let l=n,c=0;for(let u=0;u<a;u++){const d=.24-u*.028,p=.21-u*.026,g=.78,x=new re(new ht(p,d,g,8),s);x.position.y=c+g*.5,x.position.x=u===0?0:e*.22,x.rotation.z=-e*.25,x.castShadow=!0,x.receiveShadow=!0,l.add(x),l=x,c=g*.46}const h=new et;h.position.y=.42,l.add(h);for(let u=0;u<6;u++){const d=u/6*Math.PI*2,p=new et;p.rotation.y=d;const g=new re(new En(.45,2.15,5),r);g.scale.set(1,1,.26),g.rotation.x=Math.PI*.37,g.position.set(0,.1,.98),g.castShadow=!0,p.add(g),h.add(p)}for(let u=0;u<3;u++){const d=u/3*Math.PI*2,p=new re(new It(.14,8,8),o);p.position.set(Math.cos(d)*.22,-.1,Math.sin(d)*.22),h.add(p)}return n.scale.setScalar(i),{group:n,update(u){h.rotation.z=Math.sin(u*1.45+t)*.075,h.rotation.x=Math.cos(u*1.15+t*1.3)*.055}}}function mu(i=1){const e=new et,t=Ee(16776955,.94),n=[[0,0,0,1.25],[-1.05,-.15,.15,.92],[1.1,-.18,-.1,.96],[.35,.45,.18,.84],[-.45,.38,-.2,.78]];for(const[s,r,o,a]of n){const l=new re(new It(a,14,12),t);l.position.set(s,r,o),l.scale.set(1.1,.86,.95),e.add(l)}return e.scale.setScalar(i),e}function Ar(i=16089711,e=16775920){const t=new et,n=new re(new ht(.055,.055,2.45,10),Ee(14860944,.88));n.position.y=1.22,n.castShadow=!0,t.add(n);const s=8;for(let o=0;o<s;o++){const a=new re(new En(1.5,.62,1,1,!1,o/s*Math.PI*2,Math.PI*2/s),Ee(o%2===0?i:e,.84,{side:Lt}));a.position.y=2.38,a.castShadow=!0,a.receiveShadow=!0,t.add(a)}const r=new re(new It(.1,10,8),Ee(16765286,.8));return r.position.y=2.7,t.add(r),t}function cc(){const i=new et,e=Ee(16777215,.88,{map:Xa()}),t=Ee(16117990,.84),n=new re(new bt(2.2,.14,.72),e);n.position.y=.56,i.add(n);const s=new re(new bt(2.2,.42,.12),e);s.position.set(0,.94,-.32),s.rotation.x=-.14,i.add(s);const r=new bt(.14,.56,.58),o=new re(r,t);o.position.set(-.85,.28,0);const a=new re(r,t);return a.position.set(.85,.28,0),i.add(o,a),qa(i,!0,!0),i}function kr({radiusX:i=14,radiusZ:e=18,height:t=1.6,ocean:n=null,phase:s=0}={}){const r=new et,o=Ee(16777215,.9,{map:hu()}),a=Ee(16777215,.88,{map:lg()}),l=Ee(15060904,.92),c=t+1.4,h=new re(new ht(.96,1.14,c,32),l);h.scale.set(i,1,e),h.position.y=-.58-c*.5,h.receiveShadow=!0,r.add(h);const u=.56,d=new re(new ht(.96,1.04,u,36),o);d.scale.set(i,1,e),d.position.y=-.22-u*.5,d.receiveShadow=!0,r.add(d);const p=.28,g=new re(new ht(.86,.91,p,36),a);g.scale.set(i,1,e),g.position.y=-.01-p*.5,g.receiveShadow=!0,r.add(g);const x=hg(i*1.07,e*1.07,-.5);return r.add(x),n&&n.registerFoamRing(x,i*1.07,e*1.07,s),r}const Ti=["cove","sunset","sakura","starlight"],Ma={cove:{id:"cove",name:"Sunny Cove",tagline:"Classic Morning",skyStops:[[0,"#6dc6f2"],[.22,"#89d4f5"],[.52,"#c8ecfb"],[.74,"#eef7eb"],[.86,"#fef6e4"],[1,"#fce9cd"]],backgroundColor:14677247,fogColor:14677247,fogDensity:.0085,sun:{color:16774364,intensity:1.55,position:[18,28,16]},hemi:{sky:12774655,ground:16574408,intensity:.95},rim:{color:16776171,intensity:.32},sunDisc:{color:16775390,visible:!0},moteColor:16775388,water:{base:"#44c7be",causticLight:"rgba(220, 255, 252, 0.20)",causticDark:"rgba(56, 178, 172, 0.22)"},night:!1},sunset:{id:"sunset",name:"Sunset Clay",tagline:"Golden Hour",skyStops:[[0,"#6b74b8"],[.42,"#a97aa8"],[.66,"#f4978e"],[.88,"#ffd6a5"],[1,"#ffe8c9"]],backgroundColor:16239016,fogColor:15905934,fogDensity:.0092,sun:{color:16761976,intensity:1.75,position:[26,15,14]},hemi:{sky:16238752,ground:14256746,intensity:.72},rim:{color:16769986,intensity:.4},sunDisc:{color:16769192,visible:!0},moteColor:16767400,water:{base:"#3c7fa6",causticLight:"rgba(255, 198, 150, 0.30)",causticDark:"rgba(30, 90, 130, 0.26)"},night:!1},sakura:{id:"sakura",name:"Sakura Garden",tagline:"Spring Blossom Lawn",skyStops:[[0,"#98c9f5"],[.55,"#fde2e4"],[1,"#fff8f0"]],backgroundColor:16640232,fogColor:16508132,fogDensity:.0088,sun:{color:16774636,intensity:1.45,position:[16,26,14]},hemi:{sky:14478076,ground:16640232,intensity:.88},rim:{color:16773874,intensity:.34},sunDisc:{color:16774378,visible:!0},moteColor:16770284,water:{base:"#65c9b8",causticLight:"rgba(235, 255, 248, 0.20)",causticDark:"rgba(74, 168, 152, 0.20)"},night:!1},starlight:{id:"starlight",name:"Starlight Pier",tagline:"Cozy Twilight Night",skyStops:[[0,"#162447"],[.55,"#283c6b"],[1,"#495e8a"]],backgroundColor:1846352,fogColor:2241628,fogDensity:.0105,sun:{color:16771512,intensity:1.12,position:[10,24,8]},hemi:{sky:6061764,ground:2767708,intensity:.78},rim:{color:12374783,intensity:.3},sunDisc:{color:16775390,visible:!1},moteColor:13623551,water:{base:"#1c4b75",causticLight:"rgba(214, 231, 255, 0.22)",causticDark:"rgba(12, 40, 70, 0.30)"},night:!0}};function ps(i){return Ma[i]||Ma.cove}function fg(i){return Object.prototype.hasOwnProperty.call(Ma,i)}function dg(i){const e=Ti.indexOf(i);return e<0?Ti[0]:Ti[(e+1)%Ti.length]}function gu(i,e=!0,t=!0){i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function pg(){const i=new et,e=Ee(10251077,.9),t=Ee(16756838,.7,{emissive:16751164,emissiveIntensity:.95}),n=new re(new ht(.09,.12,2.7,10),e);n.position.y=1.35,i.add(n);const s=new re(new bt(.72,.09,.09),e);s.position.set(.3,2.62,0),i.add(s);const r=new re(new bt(.36,.42,.36),t);r.position.set(.58,2.28,0),i.add(r);const o=new re(new En(.3,.18,4),e);o.position.set(.58,2.58,0),o.rotation.y=Math.PI*.25,i.add(o);const a=new va(16755550,.7,10,2);return a.position.set(.58,2.28,0),i.add(a),gu(i,!0,!1),{group:i,glowMat:t,light:a}}function mg({scale:i=1,seed:e=0}={}){const t=new et,n=Ee(9067076,.9),s=new et;let r=t,o=0;for(let u=0;u<3;u++){const d=new re(new ht(.16-u*.03,.2-u*.03,.85,8),n);d.position.y=o+.42,d.position.x=u*.1,d.rotation.z=-.06,d.castShadow=!0,d.receiveShadow=!0,r.add(d),r=d,o=.78}const a=[Ee(16758725,.9),Ee(16765404,.9)],l=[[0,.32,0,.82],[-.62,.05,.18,.58],[.6,-.02,-.14,.62],[.12,.1,.55,.52],[-.18,.02,-.55,.56]];for(let u=0;u<l.length;u++){const[d,p,g,x]=l[u],m=new re(new It(x,12,10),a[u%2]);m.position.set(d,p,g),m.scale.set(1.12,.88,1.05),m.castShadow=!0,m.receiveShadow=!0,s.add(m)}s.position.y=.62,r.add(s);const c=new ht(.032,.055,.6,6),h=[[.55,0,-.4],[-.5,0,.55],[.15,0,.1]];for(const[u,,d]of h){const p=new re(c,n);p.position.set(0,.42,0),p.rotation.set(u,0,d),p.castShadow=!0,r.add(p)}return t.scale.setScalar(i),{group:t,update(u){s.rotation.z=Math.sin(u*1.15+e)*.05,s.rotation.x=Math.cos(u*.95+e*1.3)*.04}}}function gg(){const i=new et,e=Ee(15985884,.9),t=Ee(16773836,.75,{emissive:16771496,emissiveIntensity:.75}),n=new re(new ht(.22,.3,.24,8),e);n.position.y=.12;const s=new re(new ht(.1,.12,.62,8),e);s.position.y=.55;const r=new re(new bt(.34,.3,.34),t);r.position.y=1;const o=new re(new En(.32,.22,4),e);return o.position.y=1.26,o.rotation.y=Math.PI*.25,i.add(n,s,r,o),gu(i,!0,!1),{group:i,glowMat:t}}function _g(){const i=new et,e=Ee(8018496,.9),t=new re(new ht(.07,.09,2.55,8),e);t.position.y=1.27,t.castShadow=!0,i.add(t);const n=new re(new It(.09,8,8),Ee(16769198,.8));return n.position.y=2.56,i.add(n),i}let Cs=null;function vg(){if(Cs)return Cs;const i=document.createElement("canvas");i.width=64,i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(255, 236, 170, 0.95)"),t.addColorStop(.45,"rgba(255, 200, 110, 0.42)"),t.addColorStop(1,"rgba(255, 170, 60, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64),Cs=new rn(i),Cs.colorSpace=Pt,Cs}function uc(i,e,t,n,s=7,r=.55){const o=new It(.085,8,8),a=Ee(3944998,.9),l=new L(...t),c=new L(...n),h=l.clone().lerp(c,.5);h.y-=r;const u=new za(l,h,c),d=new re(new Ha(u,12,.012,5),a);i.add(d);const p=vg();for(let g=1;g<=s;g++){const x=g/(s+1),m=u.getPoint(x),f=e[(g+(t[2]>0?1:0))%e.length],b=new re(o,f);b.position.copy(m),i.add(b);const T=new hs(new Ri({map:p,color:16767370,transparent:!0,opacity:.85,depthWrite:!1,blending:Gn}));T.position.copy(m),T.scale.set(.95,.95,1),i.add(T)}}function _u(){const i=new et,e=[],t=[[-11.2,-11.5,1.15,.18,.5],[11.4,-10.8,1.05,-.22,1.8],[-12.4,2.2,1.1,.16,3.1],[12.3,4.6,1,-.18,4.2],[-10.2,13.4,.95,.14,5.4],[10.6,13.1,.92,-.16,6.2]];for(const[o,a,l,c,h]of t){const u=Pi({scale:l,lean:c,seed:h});u.group.position.set(o,-.02,a),i.add(u.group),e.push(u.update)}const n=Ar(16089711,16775920);n.position.set(-10.2,0,-3.6);const s=Ar(6011112,16775920);s.position.set(10.4,0,-4.8);const r=Ar(16765286,16775920);return r.position.set(10.1,0,8.8),i.add(n,s,r),{group:i,update(o){for(const a of e)a(o)}}}function xg(){const i=new et,e=[],t=[[-9.3,-13.9],[9.3,-13.9],[-9.3,13.9],[9.3,13.9]];for(const[r,o]of t){const a=pg();a.group.position.set(r,-.02,o),a.group.rotation.y=Math.atan2(-r,-o),i.add(a.group),e.push(a)}const n=[[-12.6,-6.5,1.05,.2,2.2],[12.6,6.5,1,-.2,4.7]],s=[];for(const[r,o,a,l,c]of n){const h=Pi({scale:a,lean:l,seed:c});h.group.position.set(r,-.02,o),i.add(h.group),s.push(h.update)}return{group:i,update(r,o){const a=.85+Math.sin(r*6.3)*.08+Math.sin(r*11.7)*.05;for(const l of e)l.light.intensity=.7*a,l.glowMat.emissiveIntensity=.95*a;for(const l of s)l(r)}}}function yg(){const i=new et,e=[],t=[[-11.2,-11.5,1.05,.4],[11.4,-10.8,.98,1.7],[-12.2,2.4,1,3],[12.2,4.8,.95,4.4],[-10.4,13.2,.92,5.6],[10.6,13,.9,6.1]];for(const[c,h,u,d]of t){const p=mg({scale:u,seed:d});p.group.position.set(c,-.02,h),i.add(p.group),e.push(p.update)}const n=[[-8.9,7.4],[8.9,-7.4]],s=[];for(const[c,h]of n){const u=gg();u.group.position.set(c,-.02,h),i.add(u.group),s.push(u)}const r=46,o=new mn(.16,.11),a=[new ds({color:16758725,roughness:.9,side:Lt}),new ds({color:16765404,roughness:.9,side:Lt})],l=[];for(let c=0;c<r;c++){const h=new re(o,a[c%2]),u={mesh:h,fall:.45+Math.random()*.7,phase:Math.random()*Math.PI*2,spin:(Math.random()-.5)*4};h.position.set((Math.random()-.5)*24,.5+Math.random()*8,(Math.random()-.5)*28),h.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),i.add(h),l.push(u)}return{group:i,update(c,h){for(const d of e)d(c);const u=.7+Math.sin(c*2.2)*.12;for(const d of s)d.glowMat.emissiveIntensity=u;for(const d of l)d.mesh.position.y-=d.fall*h,d.mesh.position.x+=Math.sin(c*1.3+d.phase)*.006,d.mesh.position.z+=Math.cos(c*1.1+d.phase)*.004,d.mesh.rotation.x+=d.spin*h,d.mesh.rotation.z+=d.spin*.6*h,d.mesh.position.y<.06&&(d.mesh.position.y=7+Math.random()*2.5,d.mesh.position.x=(Math.random()-.5)*24,d.mesh.position.z=(Math.random()-.5)*28)}}}function Mg(){const i=new et,e=[Ee(16767392,.7,{emissive:16760938,emissiveIntensity:1.25}),Ee(16771524,.7,{emissive:16765578,emissiveIntensity:1.25})],t=[[-8.9,-9],[-8.9,0],[-8.9,9],[8.9,-9],[8.9,0],[8.9,9]],n=[];for(const[a,l]of t){const c=_g();c.position.set(a,-.02,l),i.add(c)}for(const a of[-8.9,8.9])uc(i,e,[a,2.5,-9],[a,2.5,0]),uc(i,e,[a,2.5,0],[a,2.5,9]);i.traverse(a=>{a.isMesh&&e.includes(a.material)&&n.push(a)});const s=new va(16765578,130,42,1.4);s.position.set(0,7.2,-5.2);const r=new va(16765578,130,42,1.4);r.position.set(0,7.2,5.2),i.add(s,r);const o=new re(new li(4.6,24),new Et({color:16772792,transparent:!0,opacity:.16,depthWrite:!1,blending:Gn}));return o.rotation.x=-Math.PI/2,o.scale.set(1,2.6,1),o.position.set(-15,-.52,-34),i.add(o),{group:i,update(a,l){const c=1.05+Math.sin(a*3.1)*.22;for(let h=0;h<n.length;h++){const u=n[h].material;u.emissiveIntensity!==void 0&&(u.emissiveIntensity=1.25*(c+Math.sin(a*2.4+h*.9)*.18))}}}}const Sg={cove:_u,sunset:xg,sakura:yg,starlight:Mg};function wg(i){return(Sg[i]||_u)()}function hc(i){const e=document.createElement("canvas");e.width=64,e.height=512;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,e.height);for(const[r,o]of i)n.addColorStop(r,o);t.fillStyle=n,t.fillRect(0,0,e.width,e.height);const s=new rn(e);return s.colorSpace=Pt,s.wrapS=pn,s.wrapT=pn,s}function bg(i){const e=ps("cove");i.background=new at(e.backgroundColor),i.fog=new Fa(e.fogColor,e.fogDensity);const t=new ic(e.sun.color,e.sun.intensity);t.position.set(...e.sun.position),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=2,t.shadow.camera.far=96,t.shadow.camera.left=-28,t.shadow.camera.right=28,t.shadow.camera.top=28,t.shadow.camera.bottom=-28,t.shadow.bias=-4e-4,t.shadow.normalBias=.03,i.add(t),i.add(t.target);const n=new tg(e.hemi.sky,e.hemi.ground,e.hemi.intensity);i.add(n);const s=new ic(e.rim.color,e.rim.intensity);s.position.set(-14,10,-18),i.add(s);const r=new It(210,32,24),o=new Et({map:hc(e.skyStops),side:tn,depthWrite:!1,fog:!1}),a=new re(r,o);i.add(a);const l=new li(14,32),c=new Et({color:e.sunDisc.color,transparent:!0,opacity:.82,fog:!1,depthWrite:!1}),h=new re(l,c);h.position.set(62,86,54),h.lookAt(0,0,0),i.add(h);const u=document.createElement("canvas");u.width=128,u.height=128;const d=u.getContext("2d"),p=d.createRadialGradient(64,64,6,64,64,64);p.addColorStop(0,"rgba(255, 248, 214, 0.72)"),p.addColorStop(.45,"rgba(255, 236, 179, 0.25)"),p.addColorStop(1,"rgba(255, 236, 179, 0)"),d.fillStyle=p,d.fillRect(0,0,128,128);const g=new rn(u);g.colorSpace=Pt;const x=new hs(new Ri({map:g,transparent:!0,fog:!1,depthWrite:!1}));x.position.copy(h.position),x.scale.set(62,62,1),i.add(x);const m=150,f=new Float32Array(m*3);for(let H=0;H<m;H++)f[H*3]=(Math.random()-.5)*120,f[H*3+1]=.5+Math.random()*13.5,f[H*3+2]=-65-Math.random()*30;const b=new kt;b.setAttribute("position",new sn(f,3));const T=new ma({color:16643800,size:2.1,sizeAttenuation:!1,transparent:!0,opacity:.9,fog:!1,depthWrite:!1}),y=new Zl(b,T);y.visible=!1,i.add(y);const N=new re(new li(3.6,32),new Et({color:16774870,fog:!1,depthWrite:!1}));N.position.set(-20,-.3,-84),N.lookAt(0,12.6,22.8),N.visible=!1,i.add(N);const A=new hs(new Ri({map:g,color:16773839,transparent:!0,opacity:.78,fog:!1,depthWrite:!1}));A.position.copy(N.position),A.scale.set(18,18,1),A.visible=!1,i.add(A);const R=44,I=new Float32Array(R*3),w=new Float32Array(R);for(let H=0;H<R;H++)I[H*3]=(Math.random()-.5)*42,I[H*3+1]=1.4+Math.random()*11.5,I[H*3+2]=(Math.random()-.5)*42,w[H]=Math.random()*Math.PI*2;const _=new kt;_.setAttribute("position",new sn(I,3));const C=new ma({map:g,color:e.moteColor,size:.52,transparent:!0,opacity:.55,depthWrite:!1}),B=new Zl(_,C);i.add(B);const z=new L(...e.sun.position);let W=!1;function G(H){const K=ps(H);K.id,W=K.night;const de=o.map;o.map=hc(K.skyStops),o.needsUpdate=!0,de&&de.dispose(),i.background.setHex(K.backgroundColor),i.fog.color.setHex(K.fogColor),i.fog.density=K.fogDensity,t.color.setHex(K.sun.color),t.intensity=K.sun.intensity,z.set(...K.sun.position),t.position.copy(z),n.color.setHex(K.hemi.sky),n.groundColor.setHex(K.hemi.ground),n.intensity=K.hemi.intensity,s.color.setHex(K.rim.color),s.intensity=K.rim.intensity,h.visible=K.sunDisc.visible,x.visible=K.sunDisc.visible,c.color.setHex(K.sunDisc.color),y.visible=W,N.visible=W,A.visible=W,C.color.setHex(K.moteColor),C.opacity=W?.4:.55}function k(H){const K=_.attributes.position.array;for(let de=0;de<R;de++){const be=de*3,Le=w[de];K[be]+=Math.sin(H*.35+Le)*.008,K[be+1]+=Math.cos(H*.55+Le*1.3)*.005,K[be]>22&&(K[be]=-22),K[be]<-22&&(K[be]=22)}_.attributes.position.needsUpdate=!0,y.visible&&(T.opacity=.72+Math.sin(H*2.3)*.18,A.material.opacity=.5+Math.sin(H*1.4)*.08)}function Z(H,K=26){t.target.position.copy(H),t.position.set(H.x+z.x,H.y+z.y,H.z+z.z),t.shadow.camera.left=-K,t.shadow.camera.right=K,t.shadow.camera.top=K,t.shadow.camera.bottom=-K,t.shadow.camera.updateProjectionMatrix()}return{sunLight:t,hemiLight:n,rimLight:s,skyDome:a,stars:y,moonDisc:N,applyTheme:G,setShadowBounds:Z,updateAtmosphere:k}}function Tg(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function Eg(i){const e=new cn(38,i,.5,420),t=new L(0,18,34),n=new L(0,1,0),s=t.clone(),r=n.clone(),o=new L,a=new L;let l=null,c=0,h=0;const u=[{name:"Classic Cozy",offset:new L(0,12.6,22.8),lookOffset:new L(0,1,-1.6),followX:.34,followZ:.14},{name:"Wide Diorama",offset:new L(0,15.8,27.6),lookOffset:new L(0,.8,-1.1),followX:.22,followZ:.08}];let d=0;function p(N,A){l=null,t.copy(N),n.copy(A),s.copy(N),r.copy(A),o.set(0,0,0),a.set(0,0,0),e.position.copy(t),e.lookAt(n)}function g(N,A){s.copy(N),r.copy(A)}function x(N,A,R=.85,I=null){l={startPos:t.clone(),startLook:n.clone(),endPos:N.clone(),endLook:A.clone(),elapsed:0,duration:R,onComplete:I},o.set(0,0,0),a.set(0,0,0)}function m(N=.24){c=Math.max(c,N),h=0}function f(N=1){return d=(d+N+u.length)%u.length,u[d]}function b(){return u[d]}function T(N,A,R,I,w){const _=I,C=N.clone().sub(A),B=R.clone().addScaledVector(C,_).multiplyScalar(w),z=Math.exp(-_*w);R.sub(B.clone().multiplyScalar(_)).multiplyScalar(z),N.copy(A).add(C.add(B).multiplyScalar(z))}function y(N){if(l){l.elapsed+=N;const A=Math.min(1,l.elapsed/l.duration),R=Tg(A);if(t.lerpVectors(l.startPos,l.endPos,R),t.y+=Math.sin(A*Math.PI)*2.2,n.lerpVectors(l.startLook,l.endLook,R),s.copy(l.endPos),r.copy(l.endLook),A>=1){const I=l.onComplete;l=null,I&&I()}}else T(t,s,o,6.2,N),T(n,r,a,7.5,N);if(e.position.copy(t),c>.002){h+=N*44;const A=Math.sin(h*1.7)*c*.42,R=Math.cos(h*2.3)*c*.35;e.position.x+=A,e.position.y+=R,c*=Math.exp(-15*N)}else c=0;e.lookAt(n)}return{camera:e,snapTo:p,setTarget:g,swoopTo:x,punch:m,cycleCourtPreset:f,getCourtPreset:b,isSwooping:()=>!!l,update:y}}const fc=[16765286,6011112,16089711,7657088,12822271,16777215];function Ag(i,e,t){const n=new et;i.add(n);const s=[],r=new bt(.14,.08,.04),o=new It(.09,8,8),a=new Va(.1,0);let l=0;const c=280,h=[];function u(B){return Math.max(0,Math.min(B,c-s.length))}const d=document.createElement("canvas");d.width=64,d.height=64;{const B=d.getContext("2d"),z=B.createRadialGradient(32,32,2,32,32,32);z.addColorStop(0,"rgba(255, 236, 170, 0.95)"),z.addColorStop(.4,"rgba(255, 150, 60, 0.5)"),z.addColorStop(1,"rgba(255, 80, 30, 0)"),B.fillStyle=z,B.fillRect(0,0,64,64)}const p=new rn(d);p.colorSpace=Pt;const g=[16739115,16726815,16767293];function x(B,z=1){const W=u(2+Math.round(z*2));for(let G=0;G<W;G++){const k=g[Math.random()*g.length|0],Z=new Ri({map:p,color:k,transparent:!0,opacity:.9,depthWrite:!1,blending:Gn}),H=new hs(Z);H.position.copy(B),H.position.x+=(Math.random()-.5)*.16,H.position.y+=(Math.random()-.5)*.16,H.position.z+=(Math.random()-.5)*.16;const K=(.3+Math.random()*.34)*(.7+z*.5);H.scale.setScalar(K),n.add(H),s.push({mesh:H,vel:new L((Math.random()-.5)*.9,1.1+Math.random()*1.6,(Math.random()-.5)*.9),rotVel:new L(0,0,0),gravity:1.6,drag:2.4,life:0,maxLife:.34+Math.random()*.3,baseScale:K,style:"flame"})}}function m(B){const z=u(9);for(let W=0;W<z;W++){const G=W%2===0?12121567:14208255,k=new ds({color:G,roughness:.9,metalness:0,transparent:!0,opacity:.85}),Z=new re(r,k);Z.position.copy(B);const H=Math.PI*2*W/Math.max(1,z)+Math.random()*.6,K=.7+Math.random()*1.1,de=.8+Math.random()*.8;Z.scale.setScalar(de),n.add(Z),s.push({mesh:Z,vel:new L(Math.cos(H)*K,.5+Math.random()*.9,Math.sin(H)*K),rotVel:new L((Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4),gravity:-.55,drag:2.2,life:0,maxLife:.8+Math.random()*.4,baseScale:de,style:"feather"})}}function f(B){const z=u(10);for(let W=0;W<z;W++){const G=new Ri({map:p,color:W%3===0?16777215:10217727,transparent:!0,opacity:.8,depthWrite:!1,blending:Gn}),k=new hs(G),Z=Math.PI*2*W/Math.max(1,z);k.position.copy(B),k.position.x+=Math.cos(Z)*.42,k.position.z+=Math.sin(Z)*.42;const H=.26+Math.random()*.2;k.scale.setScalar(H),n.add(k),s.push({mesh:k,vel:new L(Math.cos(Z)*1.7,.35,Math.sin(Z)*1.7),rotVel:new L(0,0,0),gravity:.2,drag:1.6,life:0,maxLife:.4+Math.random()*.22,baseScale:H,style:"wind"})}}function b(B,z=16771174,W=1.15){const G=new qn(W*.72,W,26,1,-.4,2.4),k=new Et({color:z,transparent:!0,opacity:.65,side:Lt,depthWrite:!1,blending:Gn}),Z=new re(G,k);Z.position.copy(B),Z.rotation.set(-.5,Math.random()*.4-.2,Math.PI*.25),i.add(Z),h.push({mesh:Z,life:0,maxLife:.18,kind:"arc"})}function T(B,z=16739115){const W=new qn(.3,.62,30);W.rotateX(-Math.PI/2);const G=new Et({color:z,transparent:!0,opacity:.8,side:Lt,depthWrite:!1,blending:Gn}),k=new re(W,G);k.position.set(B.x,B.y-.16,B.z),i.add(k),h.push({mesh:k,life:0,maxLife:.55,kind:"scorch"})}function y(B,z=16765286,W=14,G="sparkle"){const k=u(W);for(let Z=0;Z<k;Z++){const H=G==="confetti"?r:G==="dust"||G==="puff"?o:a,K=G==="confetti"?fc[Z%fc.length]:G==="dust"?16246984:G==="puff"?16055295:z,de=new ds({color:K,roughness:.72,metalness:0,transparent:!0,opacity:.95}),be=new re(H,de);be.position.copy(B);const Le=Math.PI*2*Z/W+(Math.random()-.5)*.5,Ze=G==="confetti"?2.8+Math.random()*4.2:G==="dust"?1.1+Math.random()*1.9:G==="puff"?1.4+Math.random()*2.2:2+Math.random()*3.4,se=G==="confetti"?4.2+Math.random()*3.4:G==="dust"?.6+Math.random()*1.1:G==="puff"?1.8+Math.random()*1.8:1.6+Math.random()*2.6,fe=G==="dust"||G==="puff"?1.1+Math.random()*1.1:.7+Math.random()*.85;be.scale.setScalar(fe),n.add(be),s.push({mesh:be,vel:new L(Math.cos(Le)*Ze,se,Math.sin(Le)*Ze),rotVel:new L((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),gravity:G==="puff"?-1.8:G==="dust"?-3.2:-9.8,drag:G==="confetti"?2.4:1.8,life:0,maxLife:G==="confetti"?.95+Math.random()*.5:G==="dust"?.42+Math.random()*.22:.55+Math.random()*.25,baseScale:fe,style:G})}}function N(B=22){const z=new Float32Array(B*2*3),W=new Float32Array(B*2*3),G=[];for(let Ue=0;Ue<B-1;Ue++){const F=Ue*2,J=F+1,Y=F+2,$=F+3;G.push(F,J,Y,J,$,Y)}const k=new kt;k.setAttribute("position",new sn(z,3)),k.setAttribute("color",new sn(W,3)),k.setIndex(G);const Z=new Et({vertexColors:!0,transparent:!0,opacity:.72,side:Lt,depthWrite:!1}),H=new re(k,Z);H.frustumCulled=!1,i.add(H);const K=[],de=new at(16773494),be=new L,Le=new L,Ze=new L(0,1,0);function se(Ue){if(K.length=0,Ue)for(let F=0;F<B;F++)K.push(Ue.clone());H.visible=!1}function fe(Ue){de.setHex(Ue)}function Te(Ue,F=.22){if(K.length===0)for(let $=0;$<B;$++)K.push(Ue.clone());else K.unshift(Ue.clone()),K.length>B&&K.pop();H.visible=!0;const J=k.attributes.position.array,Y=k.attributes.color.array;for(let $=0;$<B;$++){const he=K[$],U=K[Math.max(0,$-1)],Ye=K[Math.min(B-1,$+1)];be.subVectors(U,Ye),be.lengthSq()<1e-5?Le.set(1,0,0):(be.normalize(),Le.crossVectors(be,Ze),Le.lengthSq()<1e-4?Le.set(1,0,0):Le.normalize());const Ve=1-$/(B-1),Ge=F*.5*Ve,Ce=$*6;J[Ce]=he.x-Le.x*Ge,J[Ce+1]=he.y-Le.y*Ge,J[Ce+2]=he.z-Le.z*Ge,J[Ce+3]=he.x+Le.x*Ge,J[Ce+4]=he.y+Le.y*Ge,J[Ce+5]=he.z+Le.z*Ge;const nt=.65+.35*Ve;Y[Ce]=Math.min(1,de.r*nt),Y[Ce+1]=Math.min(1,de.g*nt),Y[Ce+2]=Math.min(1,de.b*nt),Y[Ce+3]=Math.min(1,de.r*nt),Y[Ce+4]=Math.min(1,de.g*nt),Y[Ce+5]=Math.min(1,de.b*nt)}k.attributes.position.needsUpdate=!0,k.attributes.color.needsUpdate=!0}function Se(){i.remove(H),k.dispose(),Z.dispose()}return{mesh:H,reset:se,setColor:fe,push:Te,dispose:Se}}const A=new L;function R(B,z,W="good"){if(!t)return;A.copy(B),A.project(e);const G=Math.min(window.innerWidth-90,Math.max(90,(A.x*.5+.5)*window.innerWidth)),k=Math.min(window.innerHeight-90,Math.max(84,(-A.y*.5+.5)*window.innerHeight)),Z=document.createElement("div");Z.className=`fx-callout tone-${W}`,Z.textContent=z,Z.style.left=`${G}px`,Z.style.top=`${k}px`,t.appendChild(Z),window.setTimeout(()=>{Z.remove()},980)}function I(B=.035){l=Math.max(l,B)}function w(B){return l>0?(l=Math.max(0,l-B),!0):!1}function _(B){var z;for(let W=s.length-1;W>=0;W--){const G=s[W];if(G.life+=B,G.life>=G.maxLife){n.remove(G.mesh),G.mesh.material.dispose(),s.splice(W,1);continue}const k=G.life/G.maxLife;G.vel.y+=G.gravity*B,G.vel.multiplyScalar(Math.exp(-G.drag*B)),G.mesh.position.addScaledVector(G.vel,B),G.mesh.rotation.x+=G.rotVel.x*B,G.mesh.rotation.y+=G.rotVel.y*B,G.mesh.rotation.z+=G.rotVel.z*B,G.style==="dust"||G.style==="puff"||G.style==="feather"||G.style==="wind"?G.mesh.scale.setScalar(G.baseScale*(1+k*.85)):G.mesh.scale.setScalar(G.baseScale*(1-k*.72)),G.mesh.material.opacity=Math.max(0,1-k*k)}for(let W=h.length-1;W>=0;W--){const G=h[W];G.life+=B;const k=Math.min(1,G.life/G.maxLife);G.mesh.material.opacity=(G.kind==="arc"?.65:.8)*(1-k),G.kind==="scorch"&&G.mesh.scale.setScalar(1+k*1.4),k>=1&&((z=G.mesh.parent)==null||z.remove(G.mesh),G.mesh.geometry.dispose(),G.mesh.material.dispose(),h.splice(W,1))}}function C(){var B;for(const z of s)n.remove(z.mesh),z.mesh.material.dispose();s.length=0;for(const z of h)(B=z.mesh.parent)==null||B.remove(z.mesh),z.mesh.geometry.dispose(),z.mesh.material.dispose();h.length=0,t&&t.replaceChildren()}return{spawnBurst:y,spawnFlameTrail:x,spawnFeatherPuff:m,spawnWindRing:f,spawnSwingArc:b,spawnScorchRing:T,createRibbonTrail:N,spawnCallout:R,triggerHitStop:I,consumeHitStop:w,update:_,clear:C}}const Cr={deadzone:.1,hairTriggerJumpThreshold:.78,hairTriggerRampSeconds:.45},dc="sunnyResort.abxyLayout",pc="sunnyResort.rumbleEnabled",mc=["BOTTOM","RIGHT","LEFT","TOP","LB","RB","DU","DD","DL","DR","START","SELECT"],Cg={BOTTOM:0,RIGHT:1,LEFT:2,TOP:3,LB:4,RB:5,SELECT:8,START:9,DU:12,DD:13,DL:14,DR:15},gc={xbox:{BOTTOM:"A",RIGHT:"B",LEFT:"X",TOP:"Y",LB:"LB",RB:"RB",LT:"LT",RT:"RT",LS:"LS",RS:"RS",DU:"D-Up",DD:"D-Down",DL:"D-Left",DR:"D-Right",START:"Menu",SELECT:"View"},switch:{BOTTOM:"B",RIGHT:"A",LEFT:"Y",TOP:"X",LB:"L",RB:"R",LT:"ZL",RT:"ZR",LS:"LS",RS:"RS",DU:"D-Up",DD:"D-Down",DL:"D-Left",DR:"D-Right",START:"+",SELECT:"-"}},Rg={BOTTOM:"Space/J",RIGHT:"K",LEFT:"L",TOP:"I",RT:"E/LClick",LT:"Q/RClick",LS:"WASD",RS:"Arrows",DU:"1",DD:"2",DL:"3",DR:"4"};function _c(i,e,t=Cr.deadzone){const n=Math.hypot(i,e);if(n<=t)return{x:0,y:0,mag:0};const r=(Math.min(1,n)-t)/(1-t);return{x:i/n*r,y:e/n*r,mag:r}}function Pg(i){let e="xbox",t=!0;try{const v=window.localStorage.getItem(dc);(v==="switch"||v==="xbox")&&(e=v),window.localStorage.getItem(pc)==="false"&&(t=!1)}catch{}const n=new Set;let s=!1,r=!1,o="keyboard",a=!1,l="",c=-1;const h={},u={},d={},p={};for(const v of mc)h[v]=!1,u[v]=!1,d[v]=!1,p[v]=!1;let g=0,x=0,m=0,f=!1,b=!1,T=!1,y=!1,N=!1,A=!1,R=0,I=0,w={x:0,y:0,mag:0},_={x:0,y:0,mag:0},C=!1,B=!1,z=!1,W=!1,G=!1,k=!1,Z=!1,H=!1,K=!1,de=!1,be=!1,Le=!1,Ze=!1,se=!1;const fe=new Set;function Te(v){const V=v.code;if(V==="Tab"){v.preventDefault(),v.repeat||(H=!0);return}if(V==="Escape"){v.repeat||(K=!0);return}V==="Enter"&&(v.repeat||(de=!0)),V==="ArrowLeft"&&!v.repeat&&(be=!0),V==="ArrowRight"&&!v.repeat&&(Le=!0),V==="ArrowUp"&&!v.repeat&&(Ze=!0),V==="ArrowDown"&&!v.repeat&&(se=!0),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(V)&&v.preventDefault(),n.add(V),o="keyboard"}function Se(v){n.delete(v.code)}function Ue(){n.clear(),s=!1,r=!1}function F(v){i&&v.target!==i||(v.button===0&&(s=!0),v.button===2&&(r=!0),o="keyboard")}function J(v){v.button===0&&(s=!1),v.button===2&&(r=!1)}function Y(v){i&&v.target===i&&v.preventDefault()}function $(v){c=v.gamepad.index,a=!0,l=v.gamepad.id||"GameSir Super Nova",o="gamepad"}function he(v){v.gamepad.index===c&&(c=-1,a=!1,l="")}window.addEventListener("keydown",Te),window.addEventListener("keyup",Se),window.addEventListener("blur",Ue),window.addEventListener("mousedown",F),window.addEventListener("mouseup",J),window.addEventListener("contextmenu",Y),window.addEventListener("gamepadconnected",$),window.addEventListener("gamepaddisconnected",he);function U(){if(!navigator.getGamepads)return null;const v=navigator.getGamepads();if(!v)return null;if(c>=0&&v[c])return v[c];for(let V=0;V<v.length;V++)if(v[V]&&v[V].connected)return c=V,v[V];return null}function Ye(v){if(!(v!=="xbox"&&v!=="switch")){e=v;try{window.localStorage.setItem(dc,e)}catch{}for(const V of fe)V(e)}}function Ve(){return Ye(e==="xbox"?"switch":"xbox"),e}function Ge(v){return gc[e]&&gc[e][v]||v}function Ce(v){return Rg[v]||""}function nt({strong:v=.25,weak:V=.2,duration:le=70}={}){var ie,j;if(t)try{const Re=U();if(!Re)return;const _e=Re.vibrationActuator||Re.hapticActuators&&Re.hapticActuators[0];if(!_e)return;typeof _e.playEffect=="function"?_e.playEffect("dual-rumble",{startDelay:0,duration:le,strongMagnitude:Math.min(1,Math.max(0,v)),weakMagnitude:Math.min(1,Math.max(0,V))}).catch(()=>{}):typeof _e.pulse=="function"&&((j=(ie=_e.pulse(Math.min(1,Math.max(v,V)),le)).catch)==null||j.call(ie,()=>{}))}catch{}}function $e(v){t=!!v;try{window.localStorage.setItem(pc,String(t))}catch{}return t}function P(v=.016){C=H,B=K,z=de,W=be,G=Le,k=Ze,Z=se,H=!1,K=!1,de=!1,be=!1,Le=!1,Ze=!1,se=!1;const V=U();a=!!V,l=V?V.id||"GameSir Super Nova":"";let le=(n.has("KeyD")?1:0)-(n.has("KeyA")?1:0),ie=(n.has("KeyS")?1:0)-(n.has("KeyW")?1:0);const j=Math.hypot(le,ie);j>1&&(le/=j,ie/=j);let Re=(n.has("ArrowRight")?1:0)-(n.has("ArrowLeft")?1:0),_e=(n.has("ArrowDown")?1:0)-(n.has("ArrowUp")?1:0);const xe=Math.hypot(Re,_e);xe>1&&(Re/=xe,_e/=xe);const Je={BOTTOM:n.has("KeyJ")||n.has("Space"),RIGHT:n.has("KeyK"),LEFT:n.has("KeyL"),TOP:n.has("KeyI"),LB:n.has("KeyU"),RB:n.has("KeyO"),DU:n.has("Digit1"),DD:n.has("Digit2"),DL:n.has("Digit3"),DR:n.has("Digit4"),START:n.has("Enter"),SELECT:!1},me=n.has("KeyQ")||r,pe=n.has("KeyE")||s;let De={x:0,y:0,mag:0},ze={x:0,y:0,mag:0},Ae=0,Ke=0,Be=!1;if(V){const q=V.axes||[];De=_c(q[0]||0,q[1]||0),ze=_c(q[2]||0,q[3]||0),(De.mag>.05||ze.mag>.05)&&(Be=!0);const ae=V.buttons[6],ye=V.buttons[7];Ae=ae?typeof ae.value=="number"?ae.value:ae.pressed?1:0:0,Ke=ye?typeof ye.value=="number"?ye.value:ye.pressed?1:0:0,(Ae>.08||Ke>.08)&&(Be=!0)}w=De.mag>=Math.hypot(le,ie)?De:{x:le,y:ie,mag:Math.min(1,j)},_=ze.mag>=Math.hypot(Re,_e)?ze:{x:Re,y:_e,mag:Math.min(1,xe)};for(const q of mc){let ae=!1;if(V){const we=Cg[q],ke=V.buttons[we];ae=!!(ke&&(ke.pressed||ke.value>.5)),ae&&(Be=!0)}const ye=!!(Je[q]||ae);d[q]=ye&&!u[q],p[q]=!ye&&u[q],h[q]=ye,u[q]=ye}Be&&(o="gamepad"),pe?I=Math.min(1,I+v/Cr.hairTriggerRampSeconds):I=0,V&&m<.08&&Ke>Cr.hairTriggerJumpThreshold?A=!0:V&&Ke>.14&&Ke<.72&&(A=!1);const Fe=V?Ke:0;m=Fe,g=Math.max(Ae,me?1:0),x=Math.max(Fe,I);const O=Fe>.14||pe,ve=g>.45;if(T=O&&!f,y=!O&&f,N=ve&&!b,f=O,b=ve,O){const q=pe||A?1:Math.max(.55,Fe);R=Math.min(1,R+v/Cr.hairTriggerRampSeconds*q)}else y||(R=0)}return{poll:P,rumble:nt,isRumbleEnabled:()=>t,setRumbleEnabled:$e,toggleRumble:()=>$e(!t),getLayout:()=>e,setLayout:Ye,toggleLayout:Ve,onLayoutChange(v){return fe.add(v),()=>fe.delete(v)},getLabel:Ge,getKbdHint:Ce,getState:()=>({connected:a,gamepadName:l,activeSource:o,layout:e,rumbleEnabled:t,ls:w,rs:_,lt:g,rt:x,rtCharge:R,hairTriggerDetected:A,rtActive:f,rtJustPressed:T,rtJustReleased:y,ltJustPressed:N,held:h,justPressed:d,justReleased:p,tabJustPressed:C,escJustPressed:B,enterJustPressed:z,arrowLeftJustPressed:W,arrowRightJustPressed:G,arrowUpJustPressed:k,arrowDownJustPressed:Z}),dispose(){window.removeEventListener("keydown",Te),window.removeEventListener("keyup",Se),window.removeEventListener("blur",Ue),window.removeEventListener("mousedown",F),window.removeEventListener("mouseup",J),window.removeEventListener("contextmenu",Y),window.removeEventListener("gamepadconnected",$),window.removeEventListener("gamepaddisconnected",he)}}}const vc="sunnyResort.audio";function An(i){return 440*Math.pow(2,(i-69)/12)}const xc={hub:{chords:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,64]],bass:[48,45,41,43],melody:[72,null,76,79,null,76,74,null,72,null,69,72,null,76,72,null,69,null,72,76,null,74,72,69,67,null,71,74,76,null,74,null]},court:{chords:[[53,57,60,64],[50,53,57,60],[58,62,65,69],[60,64,67,70]],bass:[41,38,46,48],melody:[77,null,81,84,null,81,79,null,77,74,null,77,81,null,77,null,74,null,77,81,82,null,81,77,79,null,76,79,84,null,81,null]}};function Lg(){let i=null,e=null,t=null,n=null,s=null,r=!1,o=!1,a=.28,l=.62;try{const F=JSON.parse(window.localStorage.getItem(vc)||"{}");typeof F.musicMuted=="boolean"&&(r=F.musicMuted),typeof F.sfxMuted=="boolean"&&(o=F.sfxMuted)}catch{}let c="hub",h=0,u=0,d=null,p=null,g=null;function x(){try{window.localStorage.setItem(vc,JSON.stringify({musicMuted:r,sfxMuted:o}))}catch{}}function m(){if(!i)return;const F=i.currentTime;t.gain.setTargetAtTime(r?0:a,F,.04),n.gain.setTargetAtTime(o?0:l,F,.02)}function f(){if(!i){const F=window.AudioContext||window.webkitAudioContext;if(!F)return null;i=new F,e=i.createGain(),e.gain.value=.9,e.connect(i.destination),t=i.createGain(),t.connect(e),n=i.createGain(),n.connect(e);const J=i.sampleRate;s=i.createBuffer(1,J*.5,J);const Y=s.getChannelData(0);for(let $=0;$<Y.length;$++)Y[$]=Math.random()*2-1;m(),u=i.currentTime+.08,d||(d=window.setInterval(A,45))}return i.state==="suspended"&&i.resume().catch(()=>{}),i}function b(F,J,Y=.22){const $=An(J),he=i.createOscillator(),U=i.createOscillator(),Ye=i.createGain();he.type="sine",he.frequency.setValueAtTime($,F),U.type="triangle",U.frequency.setValueAtTime($*4,F);const Ve=i.createGain();Ve.gain.setValueAtTime(.08,F),Ve.gain.exponentialRampToValueAtTime(.001,F+.06),Ye.gain.setValueAtTime(1e-4,F),Ye.gain.linearRampToValueAtTime(Y,F+.008),Ye.gain.exponentialRampToValueAtTime(8e-4,F+.28),he.connect(Ye),U.connect(Ve),Ve.connect(Ye),Ye.connect(t),he.start(F),U.start(F),he.stop(F+.3),U.stop(F+.08)}function T(F,J,Y=.95){const $=i.createBiquadFilter();$.type="lowpass",$.frequency.setValueAtTime(1650,F),$.frequency.exponentialRampToValueAtTime(900,F+Y),$.connect(t);for(const he of J){const U=i.createOscillator(),Ye=i.createGain();U.type="triangle",U.frequency.setValueAtTime(An(he),F),Ye.gain.setValueAtTime(1e-4,F),Ye.gain.linearRampToValueAtTime(.062,F+.02),Ye.gain.exponentialRampToValueAtTime(.001,F+Y),U.connect(Ye),Ye.connect($),U.start(F),U.stop(F+Y+.05)}}function y(F,J,Y=.34){const $=i.createOscillator(),he=i.createGain();$.type="sine",$.frequency.setValueAtTime(An(J),F),he.gain.setValueAtTime(1e-4,F),he.gain.linearRampToValueAtTime(.24,F+.015),he.gain.exponentialRampToValueAtTime(.001,F+Y),$.connect(he),he.connect(t),$.start(F),$.stop(F+Y+.04)}function N(F,J=!1){if(!s)return;const Y=i.createBufferSource();Y.buffer=s;const $=i.createBiquadFilter();$.type="bandpass",$.frequency.setValueAtTime(J?6800:5200,F),$.Q.value=2.4;const he=i.createGain();he.gain.setValueAtTime(J?.055:.028,F),he.gain.exponentialRampToValueAtTime(.001,F+.045),Y.connect($),$.connect(he),he.connect(t),Y.start(F),Y.stop(F+.06)}function A(){if(!i||i.state!=="running")return;const F=60/114/2,J=.14;for(;u<i.currentTime+J;){const Y=xc[c]||xc.hub,$=Math.floor(h/8)%4,he=h%8;he===0?(T(u,Y.chords[$],F*4.2),y(u,Y.bass[$],F*1.8)):he===3?y(u,Y.bass[$]+7,F*1.1):he===5&&(T(u,Y.chords[$],F*2.2),y(u,Y.bass[$],F*1.4));const U=Y.melody[h%Y.melody.length];U!==null&&b(u,U,c==="court"?.19:.15),N(u,he%2===1),u+=F,h=(h+1)%32}}function R(){f()}function I(F){(F==="hub"||F==="court")&&(c=F)}function w(){return f(),r=!r,m(),x(),r}function _(){return f(),o=!o,m(),x(),o}function C(F=.7,J=1){if(!f()||o)return;const Y=i.currentTime,$=i.createOscillator(),he=i.createGain();$.type="triangle";const U=(240+F*140)*J;if($.frequency.setValueAtTime(U*1.35,Y),$.frequency.exponentialRampToValueAtTime(U*.48,Y+.09),he.gain.setValueAtTime(.001,Y),he.gain.linearRampToValueAtTime(.32+F*.16,Y+.006),he.gain.exponentialRampToValueAtTime(.001,Y+.12),$.connect(he),he.connect(n),$.start(Y),$.stop(Y+.13),s){const Ye=i.createBufferSource();Ye.buffer=s;const Ve=i.createBiquadFilter();Ve.type="bandpass",Ve.frequency.value=1800*J;const Ge=i.createGain();Ge.gain.setValueAtTime(.18,Y),Ge.gain.exponentialRampToValueAtTime(.001,Y+.05),Ye.connect(Ve),Ve.connect(Ge),Ge.connect(n),Ye.start(Y),Ye.stop(Y+.06)}}function B(){if(!f()||o)return;C(.5,1.12);const F=i.currentTime,J=i.createOscillator(),Y=i.createGain();J.type="sine",J.frequency.setValueAtTime(520,F),J.frequency.exponentialRampToValueAtTime(1040,F+.24),Y.gain.setValueAtTime(.001,F),Y.gain.linearRampToValueAtTime(.16,F+.04),Y.gain.exponentialRampToValueAtTime(.001,F+.28),J.connect(Y),Y.connect(n),J.start(F),J.stop(F+.3)}function z(){if(!f()||o)return;C(.65,1.24);const F=i.currentTime;if(s){const J=i.createBufferSource();J.buffer=s;const Y=i.createBiquadFilter();Y.type="bandpass",Y.Q.value=3.2,Y.frequency.setValueAtTime(2800,F),Y.frequency.exponentialRampToValueAtTime(900,F+.2);const $=i.createGain();$.gain.setValueAtTime(.24,F),$.gain.exponentialRampToValueAtTime(.001,F+.22),J.connect(Y),Y.connect($),$.connect(n),J.start(F),J.stop(F+.24)}}function W(){if(!f()||o)return;C(1,.92);const F=i.currentTime;[76,81,88].forEach((J,Y)=>{const $=i.createOscillator(),he=i.createGain();$.type="sine",$.frequency.setValueAtTime(An(J),F+Y*.025),he.gain.setValueAtTime(.001,F+Y*.025),he.gain.linearRampToValueAtTime(.16,F+Y*.025+.01),he.gain.exponentialRampToValueAtTime(.001,F+Y*.025+.24),$.connect(he),he.connect(n),$.start(F+Y*.025),$.stop(F+Y*.025+.26)})}function G(F){if(!f()||o){k();return}const J=i.currentTime;F>.04?(p||(p=i.createOscillator(),g=i.createGain(),p.type="sine",g.gain.setValueAtTime(.001,J),p.connect(g),g.connect(n),p.start(J)),p.frequency.setTargetAtTime(320+F*460,J,.03),g.gain.setTargetAtTime(.05+F*.11,J,.04)):k()}function k(){if(p&&i)try{g.gain.setTargetAtTime(1e-4,i.currentTime,.02),p.stop(i.currentTime+.06)}catch{}p=null,g=null}function Z(F=.6){if(!f()||o)return;const J=i.currentTime,Y=i.createOscillator(),$=i.createGain();Y.type="sine",Y.frequency.setValueAtTime(210+F*60,J),Y.frequency.exponentialRampToValueAtTime(115,J+.08),$.gain.setValueAtTime(.001,J),$.gain.linearRampToValueAtTime(.18*Math.min(1,F+.2),J+.006),$.gain.exponentialRampToValueAtTime(.001,J+.1),Y.connect($),$.connect(n),Y.start(J),Y.stop(J+.11)}function H(){if(!f()||o)return;const F=i.currentTime;if(!s)return;const J=i.createBufferSource();J.buffer=s;const Y=i.createBiquadFilter();Y.type="bandpass",Y.frequency.setValueAtTime(900,F),Y.frequency.exponentialRampToValueAtTime(2400,F+.14);const $=i.createGain();$.gain.setValueAtTime(.18,F),$.gain.exponentialRampToValueAtTime(.001,F+.16),J.connect(Y),Y.connect($),$.connect(n),J.start(F),J.stop(F+.18)}function K(F="launch"){if(!f()||o)return;const J=i.currentTime;(F==="launch"?[74,81]:F==="wow"?[79,84,88]:[72,76]).forEach(($,he)=>{const U=i.createOscillator(),Ye=i.createGain();U.type="sine",U.frequency.setValueAtTime(An($),J+he*.055),Ye.gain.setValueAtTime(.001,J+he*.055),Ye.gain.linearRampToValueAtTime(.14,J+he*.055+.01),Ye.gain.exponentialRampToValueAtTime(.001,J+he*.055+.1),U.connect(Ye),Ye.connect(n),U.start(J+he*.055),U.stop(J+he*.055+.12)})}function de(F=1){if(!f()||o)return;const J=i.currentTime,Y=i.createOscillator(),$=i.createGain();Y.type="sine",Y.frequency.setValueAtTime(640*F,J),Y.frequency.exponentialRampToValueAtTime(840*F,J+.05),$.gain.setValueAtTime(.12,J),$.gain.exponentialRampToValueAtTime(.001,J+.065),Y.connect($),$.connect(n),Y.start(J),Y.stop(J+.07)}function be(){if(!f()||o)return;const F=i.currentTime;[72,76,79,84].forEach((J,Y)=>{const $=F+Y*.085,he=i.createOscillator(),U=i.createGain();he.type="triangle",he.frequency.setValueAtTime(An(J),$),U.gain.setValueAtTime(.001,$),U.gain.linearRampToValueAtTime(.22,$+.012),U.gain.exponentialRampToValueAtTime(.001,$+.34),he.connect(U),U.connect(n),he.start($),he.stop($+.36)})}function Le(){if(!f()||o)return;const F=i.currentTime;[69,65].forEach((J,Y)=>{const $=F+Y*.11,he=i.createOscillator(),U=i.createGain();he.type="sine",he.frequency.setValueAtTime(An(J),$),U.gain.setValueAtTime(.001,$),U.gain.linearRampToValueAtTime(.13,$+.015),U.gain.exponentialRampToValueAtTime(.001,$+.22),he.connect(U),U.connect(n),he.start($),he.stop($+.24)})}function Ze(){if(!f()||o)return;const F=i.currentTime;if(s){const $=i.createBufferSource();$.buffer=s;const he=i.createBiquadFilter();he.type="lowpass",he.frequency.setValueAtTime(2600,F),he.frequency.exponentialRampToValueAtTime(320,F+.22);const U=i.createGain();U.gain.setValueAtTime(.24,F),U.gain.exponentialRampToValueAtTime(.001,F+.24),$.connect(he),he.connect(U),U.connect(n),$.start(F),$.stop(F+.26)}const J=i.createOscillator(),Y=i.createGain();J.type="sawtooth",J.frequency.setValueAtTime(190,F),J.frequency.exponentialRampToValueAtTime(58,F+.2),Y.gain.setValueAtTime(.2,F),Y.gain.exponentialRampToValueAtTime(.001,F+.22),J.connect(Y),Y.connect(n),J.start(F),J.stop(F+.24)}function se(){if(!f()||o)return;const F=i.currentTime;Ze(),[48,55,60,67].forEach((J,Y)=>{const $=F+.05+Y*.07,he=i.createOscillator(),U=i.createGain();he.type="square",he.frequency.setValueAtTime(An(J),$),U.gain.setValueAtTime(.001,$),U.gain.linearRampToValueAtTime(.16,$+.015),U.gain.exponentialRampToValueAtTime(.001,$+.3),he.connect(U),U.connect(n),he.start($),he.stop($+.32)})}function fe(){if(!f()||o)return;const F=i.currentTime;[84,88,91].forEach((J,Y)=>{const $=F+Y*.06,he=i.createOscillator(),U=i.createGain();he.type="sine",he.frequency.setValueAtTime(An(J),$),U.gain.setValueAtTime(.001,$),U.gain.linearRampToValueAtTime(.11,$+.01),U.gain.exponentialRampToValueAtTime(.001,$+.5),he.connect(U),U.connect(n),he.start($),he.stop($+.52)})}function Te(){if(!f()||o||!s)return;const F=i.currentTime,J=i.createBufferSource();J.buffer=s;const Y=i.createBiquadFilter();Y.type="bandpass",Y.Q.value=2.5,Y.frequency.setValueAtTime(500,F),Y.frequency.exponentialRampToValueAtTime(3200,F+.3),Y.frequency.exponentialRampToValueAtTime(700,F+.55);const $=i.createGain();$.gain.setValueAtTime(.001,F),$.gain.linearRampToValueAtTime(.2,F+.08),$.gain.exponentialRampToValueAtTime(.001,F+.55),J.connect(Y),Y.connect($),$.connect(n),J.start(F),J.stop(F+.58)}function Se(){if(!f()||o)return;const F=i.currentTime;[72,76,79,84,88].forEach((J,Y)=>{const $=F+Y*.1,he=i.createOscillator(),U=i.createGain();he.type="triangle",he.frequency.setValueAtTime(An(J),$),U.gain.setValueAtTime(.001,$),U.gain.linearRampToValueAtTime(.2,$+.015),U.gain.exponentialRampToValueAtTime(.001,$+.42),he.connect(U),U.connect(n),he.start($),he.stop($+.44)})}function Ue(){if(!f()||o)return;const F=i.currentTime,J=i.createOscillator(),Y=i.createGain();J.type="sine",J.frequency.setValueAtTime(660,F),J.frequency.exponentialRampToValueAtTime(1760,F+.18),Y.gain.setValueAtTime(.13,F),Y.gain.exponentialRampToValueAtTime(.001,F+.24),J.connect(Y),Y.connect(n),J.start(F),J.stop(F+.26)}return{unlock:R,setTheme:I,toggleMusicMute:w,toggleSfxMute:_,isMusicMuted:()=>r,isSfxMuted:()=>o,playThwack:C,playLob:B,playSlice:z,playSmash:W,playFireCrackle:Ze,playFireBoom:se,playFeatherChime:fe,playTornadoWhoosh:Te,playTierFanfare:Se,playDiveSparkle:Ue,updateChargeSwell:G,stopChargeSwell:k,playBounce:Z,playDash:H,playBotChirp:K,playUiClick:de,playStageClear:be,playPointMiss:Le,dispose(){k(),d&&window.clearInterval(d),i&&i.close().catch(()=>{})}}}const Dg="http://www.w3.org/2000/svg";function ot(i,e={},t=null){const n=document.createElementNS(Dg,i);for(const[s,r]of Object.entries(e))n.setAttribute(s,String(r));return t!==null&&(n.textContent=t),n}function Ig(i){let e=!0,t=new Set;const n=document.createElement("div");n.className="controller-shell-card";const s=ot("svg",{viewBox:"0 0 280 182",width:"100%",height:"auto",role:"img","aria-label":"GameSir Super Nova controller live overlay"}),r=ot("defs"),o=ot("linearGradient",{id:"rgbCyan",x1:"0",y1:"0",x2:"0",y2:"1"});o.append(ot("stop",{offset:"0%","stop-color":"#38bdf8"}),ot("stop",{offset:"100%","stop-color":"#34d399"}));const a=ot("linearGradient",{id:"rgbCoral",x1:"0",y1:"0",x2:"0",y2:"1"});a.append(ot("stop",{offset:"0%","stop-color":"#fb7185"}),ot("stop",{offset:"100%","stop-color":"#fbbf24"})),r.append(o,a),s.append(r);const l=ot("rect",{x:44,y:8,width:58,height:12,rx:6,fill:"#dde7f0",stroke:"#ffffff","stroke-width":1.5}),c=ot("rect",{x:44,y:8,width:0,height:12,rx:6,fill:"#38bdf8"}),h=ot("text",{x:73,y:17.5,"text-anchor":"middle","font-size":8.5,"font-weight":800,fill:"#334e68"},"LT"),u=ot("rect",{x:178,y:8,width:58,height:12,rx:6,fill:"#dde7f0",stroke:"#ffffff","stroke-width":1.5}),d=ot("rect",{x:178,y:8,width:0,height:12,rx:6,fill:"#f59e0b"}),p=ot("text",{x:207,y:17.5,"text-anchor":"middle","font-size":8.5,"font-weight":800,fill:"#334e68"},"RT"),g=ot("rect",{x:48,y:24,width:52,height:11,rx:5.5,fill:"#e8eff5",stroke:"#cbd8e4","stroke-width":1.2}),x=ot("rect",{x:180,y:24,width:52,height:11,rx:5.5,fill:"#e8eff5",stroke:"#cbd8e4","stroke-width":1.2}),m=ot("path",{d:"M 72 34 L 208 34 C 232 34 248 52 254 84 L 262 134 C 266 158 249 172 230 166 C 214 161 203 140 192 126 C 184 118 176 116 140 116 C 104 116 96 118 88 126 C 77 140 66 161 50 166 C 31 172 14 158 18 134 L 26 84 C 32 52 48 34 72 34 Z",fill:"#f8fafc",stroke:"#d6e3ee","stroke-width":2.5}),f=ot("path",{d:"M 33 98 Q 25 124 31 148",fill:"none",stroke:"url(#rgbCyan)","stroke-width":5,"stroke-linecap":"round"}),b=ot("path",{d:"M 247 98 Q 255 124 249 148",fill:"none",stroke:"url(#rgbCoral)","stroke-width":5,"stroke-linecap":"round"}),T=ot("circle",{cx:140,cy:62,r:8.5,fill:"#eef5fa",stroke:"#cbd8e4","stroke-width":1.4}),y=ot("circle",{cx:140,cy:62,r:3.5,fill:"#4cb7e8"}),N=ot("rect",{x:112,y:58,width:12,height:7,rx:3.5,fill:"#dce6ef"}),A=ot("rect",{x:156,y:58,width:12,height:7,rx:3.5,fill:"#dce6ef"}),R=ot("circle",{cx:74,cy:70,r:21,fill:"#e5eef5",stroke:"#cddbe7","stroke-width":1.6}),I=ot("circle",{cx:74,cy:70,r:12.5,fill:"#ffffff",stroke:"#4cb7e8","stroke-width":2.6}),w=ot("g"),_=ot("circle",{cx:103,cy:102,r:16.5,fill:"#eaf1f7"}),C=ot("rect",{x:99,y:88,width:8,height:11,rx:2.5,fill:"#cfdce7"}),B=ot("rect",{x:99,y:105,width:8,height:11,rx:2.5,fill:"#cfdce7"}),z=ot("rect",{x:89,y:98,width:11,height:8,rx:2.5,fill:"#cfdce7"}),W=ot("rect",{x:106,y:98,width:11,height:8,rx:2.5,fill:"#cfdce7"});w.append(_,C,B,z,W);const G=ot("circle",{cx:174,cy:102,r:19,fill:"#e5eef5",stroke:"#cddbe7","stroke-width":1.6}),k=ot("circle",{cx:174,cy:102,r:11.5,fill:"#ffffff",stroke:"#f5826f","stroke-width":2.4}),Z={TOP:{cx:206,cy:52,color:"#e8a72b"},LEFT:{cx:189,cy:69,color:"#4da6e8"},RIGHT:{cx:223,cy:69,color:"#ed6f5d"},BOTTOM:{cx:206,cy:86,color:"#3bb98d"}},H={},K=ot("g");for(const[F,J]of Object.entries(Z)){const Y=ot("circle",{cx:J.cx,cy:J.cy,r:10.5,fill:"#ffffff",stroke:J.color,"stroke-width":2.2}),$=ot("text",{x:J.cx,y:J.cy+3.6,"text-anchor":"middle","font-size":10,"font-weight":900,fill:J.color},"");H[F]={circle:Y,label:$,color:J.color},K.append(Y,$)}const de=ot("g"),be={LS:{type:"circle",cx:74,cy:70,r:25},RS:{type:"circle",cx:174,cy:102,r:23},BOTTOM:{type:"circle",cx:206,cy:86,r:14.5},RIGHT:{type:"circle",cx:223,cy:69,r:14.5},LEFT:{type:"circle",cx:189,cy:69,r:14.5},TOP:{type:"circle",cx:206,cy:52,r:14.5},LT:{type:"rect",x:40,y:4,width:66,height:20,rx:10},RT:{type:"rect",x:174,y:4,width:66,height:20,rx:10},DPAD:{type:"circle",cx:103,cy:102,r:20}},Le={};for(const[F,J]of Object.entries(be)){const Y=ot(J.type,{...J,fill:"none",stroke:"#f5b82e","stroke-width":3.4,class:"ctrl-pulse-halo",visibility:"hidden"});Y.removeAttribute("type"),Le[F]=Y,de.append(Y)}s.append(l,c,h,u,d,p,g,x,m,f,b,T,y,N,A,R,I,w,G,k,K,de);const Ze=document.createElement("div");Ze.className="controller-shell-footer";const se=document.createElement("span");se.textContent="Super Nova • Xbox";const fe=document.createElement("span");fe.textContent="Tab: Hide",Ze.append(se,fe),n.append(s,Ze),i.append(n);function Te(F){e=!!F,i.classList.toggle("hidden",!e)}function Se(F=[]){t=new Set(F);for(const[J,Y]of Object.entries(Le))Y.setAttribute("visibility",t.has(J)?"visible":"hidden")}function Ue(F,J){if(!F)return;for(const Ye of["BOTTOM","RIGHT","LEFT","TOP"]){const Ve=H[Ye];Ve.label.textContent=J.getLabel(Ye);const Ge=!!F.held[Ye];Ve.circle.setAttribute("fill",Ge?Ve.color:"#ffffff"),Ve.label.setAttribute("fill",Ge?"#ffffff":Ve.color)}h.textContent=J.getLabel("LT"),p.textContent=J.getLabel("RT"),I.setAttribute("cx",(74+F.ls.x*11).toFixed(1)),I.setAttribute("cy",(70+F.ls.y*11).toFixed(1)),I.setAttribute("fill",F.ls.mag>.08?"#e3f6ff":"#ffffff"),k.setAttribute("cx",(174+F.rs.x*10).toFixed(1)),k.setAttribute("cy",(102+F.rs.y*10).toFixed(1)),k.setAttribute("fill",F.rs.mag>.08?"#ffede8":"#ffffff");const Y=Math.min(1,Math.max(0,F.lt)),$=Math.min(1,Math.max(F.rt,F.rtCharge));c.setAttribute("width",(58*Y).toFixed(1)),d.setAttribute("width",(58*$).toFixed(1)),g.setAttribute("fill",F.held.LB?"#4cb7e8":"#e8eff5"),x.setAttribute("fill",F.held.RB?"#f5826f":"#e8eff5"),C.setAttribute("fill",F.held.DU?"#4cb7e8":"#cfdce7"),B.setAttribute("fill",F.held.DD?"#4cb7e8":"#cfdce7"),z.setAttribute("fill",F.held.DL?"#4cb7e8":"#cfdce7"),W.setAttribute("fill",F.held.DR?"#4cb7e8":"#cfdce7"),A.setAttribute("fill",F.held.START?"#4ecfa5":"#dce6ef"),N.setAttribute("fill",F.held.SELECT?"#4ecfa5":"#dce6ef");const he=F.layout==="switch"?"Switch":"Xbox",U=F.connected?"Gamepad":"Keyboard";se.textContent=`${U} • ${he}`}return{setVisible:Te,isVisible:()=>e,setHighlighted:Se,update:Ue}}const Sa=[{id:1,key:"footwork",label:"Island Footwork",moves:["move","drive"],blurb:"LS Movement + A Topspin Drive"},{id:2,key:"shotArtist",label:"Shot Artist",moves:["lob","slice","smash"],blurb:"B Lob · X Slice · Y Blazing Smash"},{id:3,key:"triggerControl",label:"Trigger Control",moves:["dash","charge"],blurb:"LT Quick-Step Dash · RT Super Charge"},{id:4,key:"comboFinesse",label:"Combo Finesse",moves:["dropShot","diveLunge"],blurb:"LT+B Feather Drop · LT+A Diving Lunge"},{id:5,key:"grandmaster",label:"Resort Grandmaster",moves:["fireSmash","tornadoSlice"],blurb:"RT+Y Meteor Fire Smash · RT+X Tornado Slice"}];function Ug(i){for(const e of Sa)if(e.moves.includes(i))return e.id;return 1}function vu(i){return Sa.find(e=>e.id===i)||Sa[0]}function Ng(i){let e=1;const t=i.tutorialStageReached||0;return(t>=2||(i.bestRally||0)>=5)&&(e=2),(t>=3||(i.specialtyShots||0)>=3)&&(e=3),(i.tutorialCompleted||(i.matchWins||0)>=1||(i.bestRally||0)>=8)&&(e=4),((i.dropSmashShots||0)>=3||(i.proChampionWins||0)>=1)&&(e=5),e}function yc(i){const e=Ng(i),t=i.masteryTier||1,n=Math.max(t,e),s=n>t;return{tier:n,newlyUnlocked:s,tierInfo:vu(n)}}function xr(i,e,t=!1){return t?!0:e>=Ug(i)}function Mc(i){const e=vu(i);return`Tier ${e.id}/5 • ${e.label}`}function oe(i,e="",t=null){const n=document.createElement(i);return e&&(n.className=e),t!==null&&(n.textContent=t),n}function bo(i=0,e=3){const t=oe("span","star-row");for(let n=0;n<e;n++)t.append(oe("span",n<i?"star-on":"star-off","★"));return t}function xu(i,e="c-bottom"){return oe("span",`btn-badge ${e}`,i)}function Fg(i,e){i.replaceChildren();for(const t of e)typeof t=="string"?i.append(document.createTextNode(t)):t&&t.badge&&i.append(xu(t.badge,t.tone||"c-bottom"))}function Og(i,e){const t=oe("div","hud-top-row"),n=oe("div","hud-group"),s=oe("div","hud-group");t.append(n,s);const r=oe("div","coach-wrap"),o=oe("div","coach-card");o.style.display="none";const a=oe("div","venue-banner");a.style.display="none",r.append(a,o),i.append(r);let l=null;function c(S,D=2400){l&&clearTimeout(l),a.textContent=S,a.style.display="block",l=setTimeout(()=>{a.style.display="none",l=null},D)}const h=oe("div","hud-bottom-area"),u=oe("div","modal-backdrop");u.style.display="none",i.append(t,h,u);const d=oe("button","glass-pill","ABXY: Xbox");d.title="Swap magnetic GameSir ABXY layout (Xbox <-> Switch)",d.addEventListener("click",()=>e.onToggleLayout());const p=oe("button","glass-pill","Chill 0.78x");p.title="Toggle relaxed 0.78x ball speed",p.addEventListener("click",()=>e.onToggleChillSpeed());const g=oe("button","glass-pill","Music: On");g.addEventListener("click",()=>e.onToggleMusic());const x=oe("button","glass-pill","SFX: On");x.addEventListener("click",()=>e.onToggleSfx());const m=oe("button","glass-pill active","Pad HUD");m.title="Show/Hide floating controller overlay (Tab)",m.addEventListener("click",()=>e.onToggleOverlay()),s.append(d,p,g,x,m);const f=oe("div","glass-pill"),b=oe("span","brand-dot kbd"),T=oe("span","","Sunny Resort 3D");f.append(b,T);const y=oe("div","glass-pill","Keyboard Ready"),N=oe("div","glass-pill"),A=oe("button","glass-pill","← Hub");A.addEventListener("click",()=>e.onReturnHub());const R=oe("button","glass-pill","Menu");R.addEventListener("click",()=>e.onTogglePause());const I=oe("div","glass-pill score-pill"),w=oe("div","hub-bottom-dock"),_=oe("div","tester-drawer");_.style.display="none";let C=!1;const B=oe("div","tester-header"),z=oe("div","tester-title","GameSir Super Nova • Live Controller Check"),W=oe("div","hud-group"),G=oe("button","glass-pill active","Rumble: On");G.style.padding="5px 12px",G.style.fontSize="0.78rem",G.addEventListener("click",()=>e.onToggleRumble&&e.onToggleRumble());const k=oe("button","glass-pill accent-sky","Test Rumble");k.style.padding="5px 12px",k.style.fontSize="0.78rem",k.addEventListener("click",()=>e.onTestRumble());const Z=oe("button","mini-link-btn","Close");Z.addEventListener("click",()=>Fe(!1)),W.append(G,k,Z),B.append(z,W);const H=oe("div","tester-grid");function K(S){const D=oe("div","stick-box"),Q=oe("div","stick-radar");Q.append(oe("div","stick-deadzone"));const ce=oe("div","stick-dot");Q.append(ce);const ue=oe("div","stick-caption",S);return D.append(Q,ue),{box:D,dot:ce,cap:ue}}const de=K("LS (0.00, 0.00)"),be=K("RS (0.00, 0.00)"),Le=oe("div","tester-right"),Ze=oe("div","trigger-bars"),se=oe("div","trig-meter"),fe=oe("div","trig-label"),Te=oe("span","","LT"),Se=oe("span","","0%");fe.append(Te,Se);const Ue=oe("div","trig-track"),F=oe("div","trig-fill");Ue.append(F),se.append(fe,Ue);const J=oe("div","trig-meter"),Y=oe("div","trig-label"),$=oe("span","","RT"),he=oe("span","","0%");Y.append($,he);const U=oe("div","trig-track"),Ye=oe("div","trig-fill rt");U.append(Ye),J.append(Y,U),Ze.append(se,J);const Ve=oe("div","btn-chips-row"),Ge=["BOTTOM","RIGHT","LEFT","TOP","LB","RB","DU","DD","DL","DR"],Ce={};for(const S of Ge){const D=oe("span","tester-chip",S);Ce[S]=D,Ve.append(D)}const nt=oe("div","stick-caption","Tip: Flip Xbox/Switch above to match magnetic ABXY caps. Hair-trigger locks auto-ramp!");Le.append(Ze,Ve,nt),H.append(de.box,be.box,Le),_.append(B,H);const $e=oe("div","island-card"),P=oe("button","island-nav-btn","‹");P.setAttribute("aria-label","Previous island"),P.addEventListener("click",()=>e.onCycleIsland(-1));const v=oe("button","island-nav-btn","›");v.setAttribute("aria-label","Next island"),v.addEventListener("click",()=>e.onCycleIsland(1));const V=oe("div","island-info"),le=oe("div","island-title-row"),ie=oe("span","island-title","Sunny Court 3D"),j=oe("span","phase-badge playable","Playable Now");le.append(ie,j);const Re=oe("div","island-desc",""),_e=oe("div","island-meta-row");V.append(le,Re,_e);const xe=oe("div","island-cta-col"),Je=oe("button","glass-pill accent-sky","Play Island ▸");Je.addEventListener("click",()=>e.onSelectIsland()),xe.append(Je),$e.append(P,V,xe,v);const me=oe("div","hub-sub-row"),pe=oe("button","glass-pill","Test Controller");pe.addEventListener("click",()=>Fe(!C));const De=oe("button","glass-pill","Match Setup");De.addEventListener("click",()=>e.onOpenMatchSetup());const ze=oe("div","glass-pill hub-hint-pill","Move LS / Click Island • Press A or Space to Play"),Ae=oe("div","glass-pill hub-mastery-pill","🌟 Tier 1/5 • Island Footwork");me.append(pe,De,ze,Ae),w.append(_,$e,me);const Ke=oe("div","court-bottom-bar"),Be=oe("div","court-quick-legend");Ke.append(Be);function Fe(S){C=!!S,_.style.display=C?"flex":"none",pe.classList.toggle("active",C)}let O="hub";function ve(S){O=S,n.replaceChildren(),h.replaceChildren(),ne(),S==="hub"?(n.append(f,y,N),h.append(w),p.style.display="none",o.style.display="none",l&&clearTimeout(l),a.style.display="none"):(n.append(A,R,I),h.append(Ke),p.style.display="inline-flex",Fe(!1))}function q({layout:S,chillSpeed:D,musicMuted:Q,sfxMuted:ce,overlayVisible:ue,rumbleEnabled:Me=!0,connected:ge,gamepadName:He,totalStars:Oe,masteryTier:qe=1}){Ae.textContent=`🌟 ${Mc(qe)}`,d.textContent=`ABXY: ${S==="switch"?"Switch":"Xbox"}`,p.classList.toggle("active",D),p.textContent=D?"Chill 0.78x: On":"Chill 0.78x",g.textContent=Q?"Music: Off":"Music: On",g.classList.toggle("active",!Q),x.textContent=ce?"SFX: Off":"SFX: On",x.classList.toggle("active",!ce),m.classList.toggle("active",ue),G.textContent=Me?"Rumble: On":"Rumble: Off",G.classList.toggle("active",Me),b.className=ge?"brand-dot":"brand-dot kbd";const it=ge?He.includes("Super Nova")?"GameSir Super Nova":"Gamepad Connected":"Keyboard + Mouse";y.textContent=it,N.replaceChildren(oe("span","","Stars "),bo(Oe,3))}function ae(S,D){if(ie.textContent=S.title,Re.textContent=S.description,j.textContent=S.playable?"Playable Now":S.badge,j.className=S.playable?"phase-badge playable":"phase-badge",_e.replaceChildren(),S.playable){const ce=oe("span","","Mastery:"),ue=oe("span","",`Best Rally: ${S.bestRally||0}`);_e.append(ce,bo(S.stars||0,3),ue),Je.textContent="Play Sunny Court ▸",Je.className="glass-pill accent-sky",Je.disabled=!1}else _e.append(oe("span","",S.previewNote||"Miniature 3D diorama preview")),Je.textContent=S.badge,Je.className="glass-pill",Je.disabled=!1;const Q=D.getLabel("BOTTOM");ze.textContent=`Browse: LS / Arrows / Click • Enter: ${Q} or Space`}function ye(S,D){if(!C||O!=="hub")return;de.dot.style.left=`${50+S.ls.x*36}%`,de.dot.style.top=`${50+S.ls.y*36}%`,de.cap.textContent=`LS (${S.ls.x.toFixed(2)}, ${S.ls.y.toFixed(2)})`,be.dot.style.left=`${50+S.rs.x*36}%`,be.dot.style.top=`${50+S.rs.y*36}%`,be.cap.textContent=`RS (${S.rs.x.toFixed(2)}, ${S.rs.y.toFixed(2)})`;const Q=Math.round(S.lt*100),ce=Math.max(S.rt,S.rtCharge),ue=Math.round(ce*100);Te.textContent=D.getLabel("LT"),Se.textContent=`${Q}%`,F.style.width=`${Q}%`,$.textContent=D.getLabel("RT")+(S.hairTriggerDetected?" (Ramp)":""),he.textContent=`${ue}%`,Ye.style.width=`${ue}%`;for(const Me of Ge)Ce[Me].textContent=D.getLabel(Me),Ce[Me].classList.toggle("lit",!!S.held[Me])}function we({modeLabel:S,rally:D,bestRally:Q,matchMode:ce,playerScore:ue,botScore:Me,stars:ge,badgeText:He=null,youLabel:Oe=null,botLabel:qe=null,gamesText:it=null,trophy:Qe=!1}){I.replaceChildren();const Pe=oe("div","score-block");if(Pe.append(oe("span","score-label","Mode"),oe("span","score-val",S)),I.append(Pe,oe("div","score-sep")),ce){He&&I.append(oe("span","venue-badge",He),oe("div","score-sep"));const je=oe("div","score-block");je.append(oe("span","score-label","You"),oe("span","score-val",Oe??String(ue)));const Ot=oe("div","score-block");if(Ot.append(oe("span","score-label","Lob-Bot"),oe("span","score-val",qe??String(Me))),I.append(je,oe("span","","–"),Ot),it){const Ut=oe("div","score-block");Ut.append(oe("span","score-label","Games"),oe("span","score-val",it)),I.append(Ut)}I.append(oe("div","score-sep"))}const gt=oe("div","score-block");if(gt.append(oe("span","score-label","Rally"),oe("span","score-val",String(D))),I.append(gt),!ce){const je=oe("div","score-block");je.append(oe("span","score-label","Best"),oe("span","score-val",String(Q))),I.append(oe("div","score-sep"),je)}Qe&&I.append(oe("span","trophy-badge","🏆"),oe("div","score-sep")),I.append(bo(ge,3))}function ke(S,D=null){Be.replaceChildren();const Q=(D==null?void 0:D.tier)||1,ce=!!(D!=null&&D.unlockAll),ue=Oe=>S.getLabel(Oe),Me=oe("div","glass-pill legend-pill mastery-pill");Me.append(oe("span","",`🌟 ${Mc(Q)}`)),Be.append(Me);const ge=[[ue("BOTTOM"),"c-bottom","Topspin Drive",1],[ue("RIGHT"),"c-right","Lob",2],[ue("LEFT"),"c-left","Slice",2],[ue("TOP"),"c-top","Blazing Smash",2],[ue("LT"),"c-stick","Quick-Step Dash",3],[ue("RT"),"c-trigger","Super Charge",3],[`${ue("LT")}+${ue("RIGHT")}`,"c-right","Feather Drop",4],[`${ue("LT")}+${ue("BOTTOM")}`,"c-bottom","Diving Lunge",4],[`${ue("RT")}+${ue("TOP")}`,"c-top","Meteor Fire Smash",5],[`${ue("RT")}+${ue("LEFT")}`,"c-left","Tornado Slice",5],["D-Pad","c-stick","Cam / Wave",1]];let He=null;for(const[Oe,qe,it,Qe]of ge)if(ce||Q>=Qe){const Pe=oe("div","glass-pill legend-pill");Pe.append(xu(Oe,qe),oe("span","",it)),Be.append(Pe)}else He===null&&(He=Qe);if(He!==null&&!ce){const Oe=oe("div","glass-pill legend-pill locked-hint");Oe.append(oe("span","",`🔒 Tier ${He} unlocks more!`)),Be.append(Oe)}}let tt=[],ft=0,We=null,pt=0,Dt=!1,Bt=[],ee=[],xt=0,Tt=0,yt=null,Ft=[],mt=0,Xe=!1,$t=0;function _n(){for(let S=0;S<tt.length;S++)tt[S].el.classList.toggle("gamepad-focus",S===ft)}function ui(){for(let S=0;S<Ft.length;S++)Ft[S].el.classList.toggle("gamepad-focus",Xe&&S===mt)}function Jt(S){if(Ft=[],mt=0,Xe=!1,!S||!S.visible){o.style.display="none";return}o.style.display="flex",o.replaceChildren();const D=oe("div","coach-header");if(D.append(oe("span","coach-stage-tag",S.stageTag||"Guided Lesson")),S.totalStages){const ue=oe("div","coach-dots");for(let Me=1;Me<=S.totalStages;Me++){const ge=Me<S.stageIndex?"coach-dot done":Me===S.stageIndex?"coach-dot current":"coach-dot";ue.append(oe("span",ge))}D.append(ue)}const Q=oe("div","coach-title",S.title),ce=oe("div","coach-body");if(Fg(ce,S.segments||[]),o.append(D,Q,ce),S.checklist&&S.checklist.length>0){const ue=oe("div","coach-checklist");for(const Me of S.checklist){const ge=oe("span",`check-chip ${Me.done?"done":""}`);ge.textContent=`${Me.done?"✓ ":""}${Me.label}`,ue.append(ge)}o.append(ue)}if(S.actions&&S.actions.length>0){const ue=oe("div","coach-actions");for(const Me of S.actions){const ge=oe("button",Me.primary?"glass-pill accent-sky":"mini-link-btn",Me.label);Me.primary&&(ge.style.padding="6px 14px",ge.style.fontSize="0.82rem"),ge.addEventListener("click",Me.onClick),ue.append(ge),Me.primary&&Ft.push({el:ge,onClick:Me.onClick})}o.append(ue),S.enableGamepadSelect&&Ft.length>0&&(Xe=!0,ui())}}function Ii({title:S,subtitle:D,buttons:Q=[],onDismiss:ce=null,confirmLabel:ue="A",backLabel:Me="B"}){u.replaceChildren(),tt=[],ft=0,We=ce,pt=.18;const ge=oe("div","modal-card");ge.append(oe("div","modal-title",S)),D&&ge.append(oe("div","modal-sub",D));const He=oe("div","modal-btn-col");for(let Oe=0;Oe<Q.length;Oe++){const qe=Q[Oe],it=oe("button",`glass-pill ${qe.accent||""}`,qe.label);it.addEventListener("mouseenter",()=>{ft=Oe,_n()}),it.addEventListener("click",()=>{qe.onClick()}),He.append(it),tt.push({el:it,onClick:qe.onClick})}if(ge.append(He),tt.length>0){const Oe=oe("div","modal-gamepad-hint",ce?`LS / D-Pad: Choose • ${ue} / Space: Select • ${Me} / Esc: Back`:`LS / D-Pad: Choose • ${ue} / Space: Select`);ge.append(Oe),_n()}u.append(ge),u.style.display="flex"}function Jn({title:S,subtitle:D,rows:Q=[],onCycle:ce=null,onConfirm:ue=null,onCancel:Me=null,confirmLabel:ge="A",backLabel:He="B"}){Dt=!0,Bt=Q,ee=[],xt=0,Tt=.18,yt={onCycle:ce,onConfirm:ue,onCancel:Me},tt=[],We=Me,u.replaceChildren();const Oe=oe("div","modal-card setup-card");Oe.append(oe("div","modal-title",S)),D&&Oe.append(oe("div","modal-sub",D));const qe=oe("div","setup-row-col");Q.forEach((it,Qe)=>{const Pe=oe("div","setup-row");Pe.append(oe("span","setup-label",it.label));const gt=oe("div","setup-ctrl"),je=oe("button","setup-arrow","‹");je.addEventListener("click",()=>{xt=Qe,X(),ce&&ce(it.key,-1),E()});const Ot=oe("span","setup-value",it.options[it.index]??""),Ut=oe("button","setup-arrow","›");Ut.addEventListener("click",()=>{xt=Qe,X(),ce&&ce(it.key,1),E()}),gt.append(je,Ot,Ut),Pe.append(gt),Pe.addEventListener("mouseenter",()=>{xt=Qe,X()}),Pe.addEventListener("click",Gt=>{Gt.target.closest(".setup-arrow")||(xt=Qe,X(),ue&&ue())}),qe.append(Pe),ee.push({rowEl:Pe,valEl:Ot})}),Oe.append(qe),Oe.append(oe("div","modal-gamepad-hint",`D-Pad / LS: Move • Left/Right: Change • ${ge} / Space: Start Match • ${He} / Esc: Back`)),u.append(Oe),u.style.display="flex",E(),X()}function E(){ee.forEach((S,D)=>{const Q=Bt[D];Q&&(S.valEl.textContent=Q.options[Q.index]??"")})}function X(){ee.forEach((S,D)=>{S.rowEl.classList.toggle("gamepad-focus",D===xt)})}function ne(){u.style.display="none",u.replaceChildren(),tt=[],ft=0,We=null,Dt=!1,Bt=[],ee=[],yt=null}function te(S,D=.016,Q=null){if(u.style.display==="none")return!1;if(Dt){if(Tt=Math.max(0,Tt-D),Bt.length===0)return!0;const ue=S.justPressed.DD||S.arrowDownJustPressed||Tt<=0&&S.ls.y>.55?1:S.justPressed.DU||S.arrowUpJustPressed||Tt<=0&&S.ls.y<-.55?-1:0;ue!==0&&(xt=(xt+ue+Bt.length)%Bt.length,Tt=.22,X(),Q&&Q());const Me=S.justPressed.DR||S.arrowRightJustPressed||Tt<=0&&S.ls.x>.55?1:S.justPressed.DL||S.arrowLeftJustPressed||Tt<=0&&S.ls.x<-.55?-1:0;return Me!==0&&(yt!=null&&yt.onCycle)&&(yt.onCycle(Bt[xt].key,Me),Tt=.22,E(),Q&&Q()),S.justPressed.BOTTOM||S.enterJustPressed?(yt!=null&&yt.onConfirm&&yt.onConfirm(),!0):(S.justPressed.RIGHT&&(yt!=null&&yt.onCancel)&&yt.onCancel(),!0)}if(tt.length===0)return!1;pt=Math.max(0,pt-D);const ce=S.justPressed.DD||S.arrowDownJustPressed||pt<=0&&S.ls.y>.55?1:S.justPressed.DU||S.arrowUpJustPressed||pt<=0&&S.ls.y<-.55?-1:0;if(ce!==0&&(ft=(ft+ce+tt.length)%tt.length,pt=.22,_n(),Q&&Q()),S.justPressed.BOTTOM||S.enterJustPressed){const ue=tt[ft];return ue&&ue.onClick(),!0}return S.justPressed.RIGHT&&We&&We(),!0}function M(S,D=.016,Q=null){if(!Xe||Ft.length===0||u.style.display!=="none")return!1;$t=Math.max(0,$t-D);const ce=S.justPressed.DR||S.arrowRightJustPressed||$t<=0&&S.ls.x>.55?1:S.justPressed.DL||S.arrowLeftJustPressed||$t<=0&&S.ls.x<-.55?-1:0;if(ce!==0&&(mt=(mt+ce+Ft.length)%Ft.length,$t=.24,ui(),Q&&Q()),S.justPressed.BOTTOM||S.enterJustPressed){const ue=Ft[mt];return ue&&ue.onClick(),!0}return!1}return{setScreen:ve,updateGlobalPills:q,updateHubIsland:ae,updateTester:ye,updateCourtScore:we,updateCourtLegend:ke,updateCoach:Jt,showModal:Ii,showSetupModal:Jn,showBanner:c,hideModal:ne,updateModalNav:te,updateCoachNav:M,isModalOpen:()=>u.style.display!=="none"}}function yu(i){return{...i,id:i.id||"mode",title:i.title||"Island",subtitle:i.subtitle||"",phase:i.phase||1,playable:!!i.playable,musicTheme:i.musicTheme||"hub",enter:i.enter||(()=>{}),exit:i.exit||(()=>{}),update:i.update||(()=>{}),getHighlightedControls:i.getHighlightedControls||(()=>[]),onPointerClick:i.onPointerClick||(()=>{}),onLayoutChanged:i.onLayoutChanged||(()=>{})}}function Bg(i){const e=new et,t=kr({radiusX:5.8,radiusZ:5.4,height:1.5,ocean:i,phase:1.4});e.add(t);const n=new re(new ht(1.75,2.55,1.35,18),Ee(8969869,.88));n.position.set(-1.3,.55,-.7),n.castShadow=!0,n.receiveShadow=!0,e.add(n);const s=new et;s.position.set(-1.3,1.2,-.7),e.add(s);const r=[[0,.62,.54,.72,16089711],[.7,.54,.47,.7,16775920],[1.38,.47,.4,.68,16089711],[2.04,.4,.35,.65,16775920]];for(const[C,B,z,W,G]of r){const k=new re(new ht(z,B,W,16),Ee(G,.82));k.position.y=C+W*.5,k.castShadow=!0,s.add(k)}const o=new re(new ht(.46,.42,.14,16),Ee(6059404,.8));o.position.y=2.74,s.add(o);const a=new re(new ht(.32,.32,.46,14),Ee(16773542,.35,{emissive:16765286,emissiveIntensity:.65}));a.position.y=3.04,s.add(a);const l=new re(new En(.46,.5,14),Ee(16089711,.82));l.position.y=3.5,l.castShadow=!0,s.add(l);const c=new et;c.position.y=3.04,s.add(c);const h=new re(new En(.75,4.4,16,1,!0),new Et({color:16774850,transparent:!0,opacity:.24,side:Lt,depthWrite:!1}));h.rotation.z=Math.PI/2,h.position.x=2.2,c.add(h);const u=new re(new bt(1.1,.16,2.3),Ee(16777215,.88,{map:Xa()}));u.position.set(2.4,.05,2.8),u.rotation.y=-.35,u.castShadow=!0,e.add(u);const d=Pi({scale:.56,lean:.2,seed:2.1});d.group.position.set(2.2,0,-1.6);const p=Pi({scale:.45,lean:-.18,seed:4.5});p.group.position.set(.8,0,2.1),e.add(d.group,p.group);const g=[],x=Ee(16765286,.6,{emissive:16034082,emissiveIntensity:.22});for(let C=0;C<3;C++){const B=C/3*Math.PI*2+.4,z=new re(new Tn(.72,.1,10,22),x);z.position.set(Math.cos(B)*4.5,4.1+C%2*.5,Math.sin(B)*4.5),z.rotation.y=-B,z.castShadow=!0,e.add(z),g.push({mesh:z,baseY:z.position.y,phase:C*1.9})}const m=new et;m.position.y=4.35,e.add(m);const f=new et,b=new re(new fs(.22,.72,8,12),Ee(16775920,.8));b.rotation.x=Math.PI/2,f.add(b);const T=new re(new bt(1.75,.07,.36),Ee(6011112,.8));T.position.set(0,.18,.05),f.add(T);const y=new re(new bt(.65,.06,.22),Ee(16089711,.8));y.position.set(0,.14,-.5),f.add(y);const N=new re(new bt(.06,.32,.24),Ee(16089711,.8));N.position.set(0,.24,-.48),f.add(N);const A=new fs(.07,.56,6,8),R=new re(A,Ee(16765286,.82));R.rotation.x=Math.PI/2,R.position.set(-.32,-.25,.06);const I=R.clone();I.position.x=.32,f.add(R,I);const w=new re(new bt(.56,.06,.04),Ee(4938859,.75));w.position.set(0,0,.54),f.add(w),f.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),m.add(f);function _(C){d.update(C),p.update(C),c.rotation.y=C*1.1;const B=C*.72;f.position.set(Math.cos(B)*4.5,Math.sin(B*2)*.35,Math.sin(B)*4.5),f.rotation.y=-B,f.rotation.z=.28,w.rotation.z=C*26;for(const z of g)z.mesh.position.y=z.baseY+Math.sin(C*2+z.phase)*.16}return{group:e,update:_}}function zg(i){const e=new et,t=kr({radiusX:5.8,radiusZ:5.4,height:1.5,ocean:i,phase:3.1});e.add(t);const n=new re(new ht(3.8,4.1,.36,28),Ee(8118410,.88));n.position.set(.2,.16,.3),n.receiveShadow=!0,n.castShadow=!0,e.add(n);const s=new re(new ht(2.1,2.4,.42,24),Ee(9824918,.88));s.position.set(1.3,.52,-.5),s.receiveShadow=!0,s.castShadow=!0,e.add(s);const r=new re(new ht(.95,1.05,.08,18),Ee(16777215,.9,{map:hu()}));r.scale.set(1.25,1,.8),r.position.set(-.9,.36,2),r.receiveShadow=!0,e.add(r);const o=new re(new ht(.18,.18,.04,14),Ee(2900308,.9));o.position.set(1.5,.74,-.45),e.add(o);const a=new re(new ht(.035,.035,1.9,8),Ee(16775920,.8));a.position.set(1.5,1.68,-.45),a.castShadow=!0,e.add(a);const l=new re(new En(.32,.65,3),Ee(16089711,.84));l.rotation.z=-Math.PI/2,l.position.set(1.82,2.42,-.45),l.castShadow=!0,e.add(l);const c=new et;c.position.set(-1.55,.34,-.95),c.rotation.y=.45,e.add(c);const h=Ee(16777215,.86,{map:Xa()}),u=new re(new ht(.62,.96,2.55,8),h);u.position.y=1.28,u.castShadow=!0,u.receiveShadow=!0,c.add(u);const d=new re(new En(.78,.82,8),Ee(6011112,.82));d.position.y=2.94,d.castShadow=!0,c.add(d);const p=new re(new bt(.42,.56,.2),Ee(4938859,.85));p.position.set(0,.28,.88),c.add(p);const g=new et;g.position.set(0,2.28,.72),c.add(g);const x=new re(new It(.16,10,10),Ee(16765286,.8));g.add(x);for(let T=0;T<4;T++){const y=new et;y.rotation.z=T*Math.PI/2;const N=new re(new bt(.08,1.55,.06),h);N.position.y=.78,N.castShadow=!0,y.add(N);const A=new re(new bt(.36,1.18,.03),Ee(16775920,.86));A.position.set(.18,.9,.02),A.castShadow=!0,y.add(A),g.add(y)}const m=new re(new It(.13,12,10),Ee(16777215,.75));m.castShadow=!0,e.add(m);const f=Pi({scale:.52,lean:-.15,seed:5.7});f.group.position.set(-2.6,0,1.6),e.add(f.group);function b(T){g.rotation.z=-T*1.35,l.rotation.y=Math.sin(T*4.2)*.22,f.update(T);const y=T*.55%1,N=vt.lerp(-.2,1.45,Math.sin(y*Math.PI)),A=vt.lerp(1.2,-.42,Math.sin(y*Math.PI));m.position.set(N,.86+Math.abs(Math.sin(y*Math.PI*3))*.06,A)}return{group:e,update:b}}function kg(i){const e=new et,t=kr({radiusX:6.4,radiusZ:5.8,height:1.5,ocean:i,phase:0});e.add(t);const n=new re(new bt(5.6,.16,7.6),Ee(16777215,.86,{map:og()}));n.position.y=.08,n.receiveShadow=!0,n.castShadow=!0,e.add(n);const s=new re(new mn(3.8,.56),new Et({map:fu(),transparent:!0,side:Lt}));s.position.set(0,.44,0),e.add(s);const r=new ht(.06,.06,.65,8),o=Ee(16776695,.8),a=new re(r,o);a.position.set(-1.95,.42,0);const l=a.clone();l.position.x=1.95,e.add(a,l);const c=du();c.group.scale.setScalar(.54),c.group.position.set(.35,.16,2.35),c.group.rotation.y=Math.PI,e.add(c.group);const h=pu();h.group.scale.setScalar(.54),h.group.position.set(-.25,.16,-2.35),e.add(h.group);const u=new re(new It(.14,12,10),Ee(15071570,.5,{emissive:12769320,emissiveIntensity:.25}));u.castShadow=!0,e.add(u);const d=Pi({scale:.58,lean:.2,seed:.8});d.group.position.set(-3.8,0,-2.1);const p=Pi({scale:.52,lean:-.22,seed:2.3});p.group.position.set(3.9,0,1.4);const g=Ar(16089711,16775920);g.scale.setScalar(.62),g.position.set(3.6,0,-1.9),e.add(d.group,p.group,g);let x=0;function m(f,b){d.update(f),p.update(f),c.update(b,{speed:1.5}),h.update(b);const T=f*.72%2,y=T<1,N=y?T:T-1,A=y?0:1;A!==x&&(x=A,y?c.triggerSwing("forehand"):h.triggerLaunch());const R=y?vt.lerp(2,-2,N):vt.lerp(-2,2,N),I=y?vt.lerp(.35,-.25,N):vt.lerp(-.25,.35,N),w=.75+Math.sin(N*Math.PI)*1.45;u.position.set(I,w,R)}return{group:e,update:m}}function Gg(){const i=new et,e=new re(new bt(.75,.3,1.55),Ee(16775920,.84));e.position.y=.08;const t=new re(new bt(.78,.08,1.58),Ee(6011112,.8));t.position.y=.22;const n=new re(new ht(.035,.035,1.55,8),Ee(14860944,.85));n.position.y=.9;const s=new re(new En(.62,1.25,3),Ee(16089711,.84));return s.position.set(0,1,.14),s.scale.set(.2,1,1),i.add(e,t,n,s),i.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),i}function Vg({ocean:i,onEnterSunnyCourt:e,getProgress:t}){const n=new et,s=[{id:"sunny-court",title:"Sunny Court 3D",description:"Friendly island tennis with Lob-Bot! Master sticks, shots & triggers at your own pace.",playable:!0,badge:"Playable Now",pos:new L(0,0,5.2),camOffset:new L(0,9.2,28.5),lookOffset:new L(0,2.2,-3.5)},{id:"breezy-bay",title:"Breezy Bay Glide",description:"Soar a pastel seaplane through golden lighthouse sky rings over turquoise coves.",playable:!1,badge:"Coming in Phase 2",previewNote:"Preview Diorama • Dual-Stick Flight & Analog Throttle",pos:new L(-15.5,0,-6.5),camOffset:new L(-2,9.2,23),lookOffset:new L(0,2.5,-1)},{id:"pebble-putt",title:"Pebble Putt Resort",description:"Cozy terraced mini-golf around spinning wooden windmills and breezy sand traps.",playable:!1,badge:"Coming in Phase 3",previewNote:"Preview Diorama • Precision Aim & Trigger Swing",pos:new L(15.5,0,-6.5),camOffset:new L(2,9.2,23),lookOffset:new L(0,2.2,-1)}],r=kg(i);r.group.position.copy(s[0].pos),r.group.userData.islandIndex=0;const o=Bg(i);o.group.position.copy(s[1].pos),o.group.userData.islandIndex=1;const a=zg(i);a.group.position.copy(s[2].pos),a.group.userData.islandIndex=2,n.add(r.group,o.group,a.group);const l=[r.group,o.group,a.group],c=new re(new qn(6.7,7.35,48),new Et({color:16765286,transparent:!0,opacity:.78,side:Lt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(0,-.58,5.2),n.add(c);const h=[],u=[[-22,14,-22,1.8],[4,17,-28,2.2],[24,15,-18,1.6],[-10,15,12,1.3],[18,16,8,1.4]];for(let w=0;w<u.length;w++){const[_,C,B,z]=u[w],W=mu(z);W.position.set(_,C,B),n.add(W),h.push({mesh:W,baseX:_,baseY:C,speed:.4+w*.12,phase:w*1.3})}const d=[],p=[{cx:-10.8,cz:5.2,r:2,speed:.35,phase:.4},{cx:11.2,cz:4.8,r:2.2,speed:-.28,phase:2.1}];for(const w of p){const _=Gg();n.add(_),d.push({mesh:_,...w})}const g=new sg,x=new Ne;let m=0,f=0,b=0,T=0,y=[0,0,0];function N(w){const _=s[m],C=t();w.hud.updateHubIsland({..._,stars:_.playable?C.sunnyStars:0,bestRally:_.playable?C.bestRally:0},w.input)}function A(w,_,C=!0){const B=(w+s.length)%s.length;B!==m&&(m=B,y[m]=1,C&&(_.audio.playUiClick(1+m*.08),_.input.rumble({strong:.08,weak:.16,duration:40}))),N(_)}function R(w){const _=s[m];_.playable?(w.audio.playStageClear(),w.input.rumble({strong:.25,weak:.3,duration:90}),e()):(y[m]=1,w.audio.playUiClick(.85),w.fx.spawnCallout(_.pos.clone().add(new L(0,4.6,0)),_.badge,"info"))}return{...yu({id:"hub",title:"Sunny Resort 3D",musicTheme:"hub",playable:!0,enter(w){w.scene.add(n),w.lighting.setShadowBounds(new L(0,0,0),30),w.hud.setScreen("hub"),w.controllerOverlay.setHighlighted(["LS","BOTTOM"]),N(w);const _=s[m],C=_.pos.clone().add(_.camOffset),B=_.pos.clone().add(_.lookOffset);b===0?w.cameraRig.snapTo(C,B):w.cameraRig.swoopTo(C,B,.85)},exit(w){w.scene.remove(n)},update(w,_){b+=w,f=Math.max(0,f-w);const C=_.input.getState();r.update(b,w),o.update(b),a.update(b);for(let k=0;k<l.length;k++){y[k]>0&&(y[k]=Math.max(0,y[k]-w*3.4));const Z=Math.sin(y[k]*Math.PI)*.45,H=Math.sin(b*1.4+k*1.9)*.08;l[k].position.y=Z+H}for(const k of h)k.mesh.position.x=k.baseX+Math.sin(b*.08*k.speed+k.phase)*4.5,k.mesh.position.y=k.baseY+Math.sin(b*.6+k.phase)*.35;for(const k of d){const Z=b*k.speed+k.phase;k.mesh.position.set(k.cx+Math.cos(Z)*k.r,-.78+Math.sin(b*2.3+k.phase)*.05,k.cz+Math.sin(Z)*k.r),k.mesh.rotation.y=-Z+(k.speed>0?0:Math.PI),k.mesh.rotation.z=Math.sin(b*2.1+k.phase)*.06}const B=Math.abs(C.ls.x)>.55?Math.sign(C.ls.x):C.justPressed.DR||C.arrowRightJustPressed?1:C.justPressed.DL||C.arrowLeftJustPressed?-1:0;B!==0&&f<=0&&(A(m+B,_,!0),f=.28);const z=C.connected?C.rs.x*4.2:0;T=vt.lerp(T,z,w*4.5),(C.justPressed.BOTTOM||C.justPressed.START)&&!_.hud.isModalOpen()&&R(_);const W=s[m];c.position.x=vt.lerp(c.position.x,W.pos.x,w*7),c.position.z=vt.lerp(c.position.z,W.pos.z,w*7);const G=1+Math.sin(b*3.4)*.035;if(c.scale.setScalar(G),!_.cameraRig.isSwooping()){const k=Math.sin(b*.38)*1.15+T,Z=Math.cos(b*.45)*.35,H=W.pos.clone().add(W.camOffset).add(new L(k,Z,0)),K=W.pos.clone().add(W.lookOffset);_.cameraRig.setTarget(H,K)}_.hud.updateTester(C,_.input)},onPointerClick(w,_,C){x.x=w/window.innerWidth*2-1,x.y=-(_/window.innerHeight)*2+1,g.setFromCamera(x,C.cameraRig.camera);const B=g.intersectObjects(l,!0);if(B.length>0){let z=B[0].object;for(;z&&z.userData.islandIndex===void 0;)z=z.parent;if(z&&z.userData.islandIndex!==void 0){const W=z.userData.islandIndex;W===m?R(C):A(W,C,!0)}}}}),cycleIsland:(w,_)=>A(m+w,_,!0),activateSelected:R,refreshHubCard:N}}const Nt={netHeight:1.05,gravity:-16.5,chillSpeedMultiplier:.78,playerBaseSpeed:8.6,playerDashSpeed:18.8,playerDashDuration:.22,playerDashCooldown:.55,hitReachXZ:2.35,hitReachY:3.15,inputBufferSeconds:.17,matchPointsToWin:5,hitStopSeconds:.035},Bn={normal:16771174,lob:6084351,slice:16745880,smash:16754237,charge:16773242,bot:10416338,fireSmash:16731438,drop:13154544,tornadoSlice:10217727},yr={rookie:{id:"rookie",label:"Rookie",blurb:"Chill & Friendly",speed:4.5,pace:1,errorRate:.3,reach:1.55,cornerBias:.3,lobs:.08,slices:.12,smashChance:0},pro:{id:"pro",label:"Pro",blurb:"Wii Sports Rally",speed:6.4,pace:1.14,errorRate:.14,reach:1.95,cornerBias:.6,lobs:.24,slices:.3,smashChance:.08},champion:{id:"champion",label:"Champion",blurb:"Island Champion",speed:8.1,pace:1.26,errorRate:.05,reach:2.35,cornerBias:.85,lobs:.3,slices:.35,smashChance:.3}},Rr=["rookie","pro","champion"],Ls=["tennis","quick5"],Sc={tennis:"Tennis Set",quick5:"Quick 5-Pt"},Ds=["auto",...Ti],Hg={auto:"Auto-Rotate",cove:"Sunny Cove",sunset:"Sunset Clay",sakura:"Sakura Garden",starlight:"Starlight Pier"},Mu="***",To=["0","15","30","40"],Eo=2;function Wg(){const i={difficulty:"pro",format:"tennis",venue:"auto"};try{const e=localStorage.getItem(Mu);if(!e)return i;const t=JSON.parse(e);return{difficulty:Rr.includes(t.difficulty)?t.difficulty:i.difficulty,format:Ls.includes(t.format)?t.format:i.format,venue:Ds.includes(t.venue)?t.venue:i.venue}}catch{return i}}function wc(i){try{localStorage.setItem(Mu,JSON.stringify(i))}catch{}}function Xg({ocean:i,onReturnHub:e,progressApi:t}){const n=new et,s=kr({radiusX:16.5,radiusZ:21.5,height:1.8,ocean:i,phase:.4});n.add(s);const r=new bt(16,.24,26),o=Ee(16777215,.88,{map:ya("cove"),bumpMap:ag(),bumpScale:.012}),a=new re(r,o);a.position.y=-.08,a.receiveShadow=!0,n.add(a);const l=Ee(16774628,.86),c=new re(new bt(16.4,.26,.28),l);c.position.set(0,-.02,-13.1);const h=c.clone();h.position.z=13.1;const u=new re(new bt(.28,.26,26.4),l);u.position.set(-8.1,-.04,0);const d=u.clone();d.position.x=8.1,n.add(c,h,u,d);const p=new re(new mn(11,Nt.netHeight),new Et({map:fu(),transparent:!0,side:Lt,depthWrite:!1}));p.position.set(0,Nt.netHeight*.5+.02,0),n.add(p);const g=Ee(16776695,.8),x=Ee(16089711,.78);for(const M of[-1,1]){const S=new re(new ht(.11,.13,1.24,14),g);S.position.set(M*5.65,.62,0),S.castShadow=!0;const D=new re(new It(.14,12,10),x);D.position.set(M*5.65,1.26,0),n.add(S,D)}let m="cove";const f={};for(const M of Ti){const S=wg(M);S.group.visible=M===m,n.add(S.group),f[M]=S}let b=f.cove;const T=cc();T.position.set(-9.5,0,1.2),T.rotation.y=Math.PI*.5;const y=cc();y.position.set(9.5,0,1.2),y.rotation.y=-Math.PI*.5,n.add(T,y);const N=[];for(let M=0;M<4;M++){const S=mu(1.5+M%2*.5);S.position.set(-22+M*15,15+M%2*3,-24-M%2*6),n.add(S),N.push({mesh:S,baseX:S.position.x,phase:M*1.7})}const A=.04;let R=Wg();function I(){return yr[R.difficulty]||yr.pro}function w(M,S){const D=fg(M)?M:"cove";m=D;for(const Q of Ti)f[Q].group.visible=Q===D;b=f[D];for(const Q of N)Q.mesh.visible=D!=="starlight";o.map=ya(D),D==="starlight"?(o.emissive.set(1461088),o.emissiveIntensity=.22):(o.emissive.set(0),o.emissiveIntensity=1),o.needsUpdate=!0,S&&(S.lighting.applyTheme(D),i.applyTheme(D))}const _=du({jerseyColor:6079983,accentColor:16089711});_.group.position.set(0,A,7.6),_.group.rotation.y=Math.PI,n.add(_.group);const C=pu();C.group.position.set(0,A,-7.2),n.add(C.group);const B=new mn(1.65,1.65),z=new Et({map:ac(),transparent:!0,opacity:.48,depthWrite:!1}),W=new re(B,z);W.rotation.x=-Math.PI/2,W.position.set(0,A+.015,7.6);const G=new re(B,z.clone());G.rotation.x=-Math.PI/2,G.position.set(0,A+.015,-7.2),n.add(W,G);const k=new re(new qn(.28,.44,28),new Et({color:16775388,transparent:!0,opacity:0,side:Lt,depthWrite:!1}));k.rotation.x=-Math.PI/2,k.position.y=A+.022,n.add(k);let Z=0,H=0;const K=.22,de=new et,be=new re(new It(K,18,14),Ee(15072076,.55,{emissive:12441632,emissiveIntensity:.22}));be.castShadow=!0;const Le=new re(new Tn(K*.99,.018,6,20),new Et({color:16777215}));de.add(be,Le),de.visible=!1,n.add(de);const Ze=new Et({color:16747069,transparent:!0,opacity:.55,depthWrite:!1,blending:Gn}),se=new re(new It(K*1.8,16,12),Ze);se.visible=!1,de.add(se);const fe=new re(new mn(1.1,1.1),new Et({map:ac(),transparent:!0,opacity:.72,depthWrite:!1}));fe.rotation.x=-Math.PI/2,fe.position.y=A+.018,fe.visible=!1,n.add(fe);const Te=new et;Te.position.y=A+.025,Te.visible=!1;const Se=new re(new qn(.68,.88,36),new Et({color:16777215,transparent:!0,opacity:.85,side:Lt,depthWrite:!1}));Se.rotation.x=-Math.PI/2;const Ue=new re(new li(.68,32),new Et({color:8320472,transparent:!0,opacity:.22,side:Lt,depthWrite:!1}));Ue.rotation.x=-Math.PI/2;const F=new re(new qn(.84,.98,36),new Et({color:16765286,transparent:!0,opacity:.92,side:Lt,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.y=.01,Te.add(Se,Ue,F);const J=document.createElement("canvas");J.width=160,J.height=160;const Y=J.getContext("2d"),$=new rn(J);$.colorSpace=Pt;const he=new hs(new Ri({map:$,transparent:!0,depthTest:!1}));he.scale.set(1.18,1.18,1),he.position.set(0,1.15,0),he.visible=!1,Te.add(he);let U="";const Ye={BOTTOM:"#3bb98d",RIGHT:"#ed6f5d",LEFT:"#4da6e8",TOP:"#e8a72b",RT:"#f59e0b",LT:"#38bdf8"};function Ve(M){if(ie!=="tutorial"||j<2||j>4){he.visible=!1;return}let S="BOTTOM";j===2?S="BOTTOM":j===3?_e.lob?_e.slice?_e.smash||(S="TOP"):S="LEFT":S="RIGHT":j===4&&(S=Je<2?"RT":"LT");const D=M.getLabel(S),Q=Ye[S]||"#3bb98d",ce=`${S}:${D}`;he.visible=!0,ce!==U&&(U=ce,Y.clearRect(0,0,160,160),Y.save(),Y.shadowColor="rgba(30, 58, 78, 0.28)",Y.shadowBlur=14,Y.shadowOffsetY=6,Y.fillStyle="#fffdf8",Y.beginPath(),Y.arc(80,76,56,0,Math.PI*2),Y.fill(),Y.restore(),Y.fillStyle=Q,Y.beginPath(),Y.arc(80,76,46,0,Math.PI*2),Y.fill(),Y.fillStyle="#ffffff",Y.font=`900 ${D.length>1?38:52}px "Fredoka", "Nunito", "Trebuchet MS", sans-serif`,Y.textAlign="center",Y.textBaseline="middle",Y.fillText(D,80,78),$.needsUpdate=!0)}n.add(Te);const Ge=new et;n.add(Ge);const Ce=[[-2.8,6.4],[2.8,6.4],[2.6,3.6],[-2.6,3.6]],nt=[];function $e(){Ge.clear(),nt.length=0;for(let M=0;M<Ce.length;M++){const[S,D]=Ce[M],Q=new et;Q.position.set(S,.05,D);const ce=new re(new Tn(.95,.09,10,28),Ee(16765286,.45,{emissive:16036412,emissiveIntensity:.35}));ce.rotation.x=Math.PI/2;const ue=new re(new li(.88,24),new Et({color:16774064,transparent:!0,opacity:.26,side:Lt,depthWrite:!1}));ue.rotation.x=-Math.PI/2,Q.add(ce,ue),Ge.add(Q),nt.push({holder:Q,x:S,z:D,collected:!1,phase:M*1.4})}}let P=null,v=0,V=0,le=!1,ie="tutorial",j=1,Re=0,_e={lob:!1,slice:!1,smash:!1},xe=0,Je=0,me=0;const pe=new L(0,0,7.6),De=new L;let ze=0,Ae=0;const Ke=new L;let Be=0,Fe=0,O=null,ve=0;const q=new L(0,0,-7.2);let ae=.9,ye=0,we=0,ke=0,tt=!1,ft=!1,We={p:0,b:0,pGames:0,bGames:0};function pt(M){const{p:S,b:D}=We;return S>=3&&D>=3?S===D?"40":M==="p"?S>D?"AD":"40":D>S?"AD":"40":To[Math.min(M==="p"?S:D,3)]}function Dt(M){const{p:S,b:D}=We,Q=M==="p"?S:D,ce=M==="p"?D:S;return Q>=3&&Q-ce>=1}function Bt(M){return(M==="p"?We.pGames:We.bGames)+1>=Eo&&Dt(M)}const ee={active:!1,pos:new L,vel:new L,spinAccelX:0,owner:"bot",bounces:0,shotType:"bot",landPos:new L,totalFlightTime:1.2,elapsedFlight:0,restitution:.72,smashDizzy:!1};function xt(){pe.set(0,0,7.6),De.set(0,0,0),_.group.position.copy(pe),q.set(0,0,-7.2),C.group.position.copy(q),ze=0,Ae=0,Be=0,O=null,ve=0,ee.active=!1,de.visible=!1,se.visible=!1,fe.visible=!1,Te.visible=!1,P&&P.reset()}function Tt({startPos:M,targetX:S,targetZ:D,flightTime:Q,spinAccelX:ce=0,owner:ue,shotType:Me,extraApex:ge=0,restitution:He=.72}){const Oe=Nt.gravity,qe=Math.max(.45,Q),it=S-M.x,Qe=D-M.z,Pe=(it-.5*ce*qe*qe)/qe,gt=Qe/qe;let je=(K-M.y-.5*Oe*qe*qe)/qe+ge;if(M.z>0&&D<0||M.z<0&&D>0){const Ut=-M.z/gt;if(Ut>0&&Ut<qe){const Gt=M.y+je*Ut+.5*Oe*Ut*Ut,vn=Nt.netHeight+.42;Gt<vn&&(je+=(vn-Gt)/Ut)}}ee.active=!0,ee.pos.copy(M),ee.vel.set(Pe,je,gt),ee.spinAccelX=ce,ee.owner=ue,ee.bounces=0,ee.shotType=Me,ee.landPos.set(S,0,D),ee.totalFlightTime=qe,ee.elapsedFlight=0,ee.restitution=He,ee.smashDizzy=!1,v=0;const Ot=Me==="smash"||Me==="fireSmash";se.visible=Ot,Ot&&(Ze.color.setHex(Me==="fireSmash"?16726815:16747069),se.scale.setScalar(1)),de.visible=!0,de.position.copy(ee.pos),fe.visible=!0,P&&(P.reset(ee.pos),P.setColor(Bn[Me]||Bn.normal)),Te.visible=ue==="bot",ue==="bot"&&(Te.position.set(S,A+.025,D),F.scale.setScalar(2.4))}function yt(M,S=!1){var ge;const D=C.getChuteWorldPosition(new L);C.triggerLaunch(),(ge=_.triggerSplitStep)==null||ge.call(_),M.audio.playBotChirp("launch"),M.fx.spawnBurst(D,16055295,8,"puff");const Q=I();let ce=(Math.random()-.5)*(S?4.4:7.4),ue=S?5.6+Math.random()*2:4.2+Math.random()*4.4;ie==="tutorial"&&(ce=vt.clamp(pe.x*.35+(Math.random()-.5)*3.8,-3.4,3.4),ue=5.4+Math.random()*1.9),ie==="match"&&Math.random()<Q.cornerBias&&(ce=(Math.random()<.5?-1:1)*(3+Math.random()*1.3));const Me=S?1.55:ie==="match"?Math.max(.95,(1.38-ye*.025)/Q.pace):1.38;Tt({startPos:D,targetX:ce,targetZ:ue,flightTime:Me,spinAccelX:0,owner:"bot",shotType:"bot"})}function Ft(){if(ie!=="tutorial")return[];if(j===1)return["LS"];if(j===2)return["BOTTOM"];if(j===3){const M=[];return _e.lob||M.push("RIGHT"),_e.slice||M.push("LEFT"),_e.smash||M.push("TOP"),M}if(j===4){const M=[];return xe<2&&M.push("LT"),Je<2&&M.push("RT"),M}return[]}function mt(M){const S=t.get(),D=ie==="tutorial"?`Lesson ${j}/5`:ie==="rally"?"Chill Rally":Sc[R.format]||"Tennis Set",Q=ie==="match"&&R.format==="tennis";M.hud.updateCourtScore({modeLabel:D,rally:ye,bestRally:S.bestRally,matchMode:ie==="match",playerScore:we,botScore:ke,stars:S.sunnyStars,badgeText:ie==="match"?`${I().label} • ${ps(m).name}`:null,youLabel:Q?pt("p"):String(we),botLabel:Q?pt("b"):String(ke),gamesText:Q?`${We.pGames}–${We.bGames}`:null,trophy:!!S.championTrophy})}function Xe(M){if(M.controllerOverlay.setHighlighted(Ft()),ie!=="tutorial"){M.hud.updateCoach({visible:!1});return}const S=M.input.getLabel("BOTTOM"),D=M.input.getLabel("RIGHT"),Q=M.input.getLabel("LEFT"),ce=M.input.getLabel("TOP"),ue=M.input.getLabel("RT"),Me=M.input.getLabel("LT"),ge={label:"Skip to Free Play",onClick:()=>Jt("rally",M)};if(j===1){const He=nt.filter(Oe=>Oe.collected).length;M.hud.updateCoach({visible:!0,stageTag:"Stage 1 of 5 • Footwork",stageIndex:1,totalStages:5,title:"Glide Around the Sunny Court!",segments:["Use ",{badge:"LS",tone:"c-stick"}," (or WASD) to jog through all 4 glowing golden rings."],checklist:[{label:`Rings: ${He} / 4`,done:He>=4}],actions:[ge]})}else j===2?M.hud.updateCoach({visible:!0,stageTag:"Stage 2 of 5 • First Swings",stageIndex:2,totalStages:5,title:"Return Lob-Bot’s Friendly Feeds!",segments:["Step near the glowing landing ring and tap ",{badge:S,tone:"c-bottom"}," (or Space/J) to swing back!"],checklist:[{label:`Rallies: ${Re} / 4`,done:Re>=4}],actions:[ge]}):j===3?M.hud.updateCoach({visible:!0,stageTag:"Stage 3 of 5 • Shot Variety",stageIndex:3,totalStages:5,title:"Try All 3 Specialty Shots!",segments:["Press ",{badge:D,tone:"c-right"}," High Lob, ",{badge:Q,tone:"c-left"}," Curving Slice, and ",{badge:ce,tone:"c-top"}," Snappy Smash."],checklist:[{label:`${D} Lob`,done:_e.lob},{label:`${Q} Slice`,done:_e.slice},{label:`${ce} Smash`,done:_e.smash}],actions:[ge]}):j===4?M.hud.updateCoach({visible:!0,stageTag:"Stage 4 of 5 • Triggers",stageIndex:4,totalStages:5,title:"Super Charge & Quick-Step Dash!",segments:["Tap ",{badge:Me,tone:"c-stick"}," (Q/RClick) to Dash, and hold + release ",{badge:ue,tone:"c-trigger"}," (E/LClick) for a Super Charge shot!"],checklist:[{label:`${Me} Dash: ${xe}/2`,done:xe>=2},{label:`${ue} Charge Shot: ${Je}/2`,done:Je>=2}],actions:[ge]}):M.hud.updateCoach({visible:!0,enableGamepadSelect:!0,stageTag:"Stage 5 of 5 • Certified Islander!",stageIndex:5,totalStages:5,title:"You’ve Mastered Sunny Court!",segments:["Use ",{badge:"LS",tone:"c-stick"}," + ",{badge:S,tone:"c-bottom"}," to pick Chill Rally, Tennis Set Match, or open Match Setup!"],actions:[{label:"Chill Endless Rally",primary:!0,onClick:()=>Jt("rally",M)},{label:"Tennis Set Match",primary:!0,onClick:()=>Jt("match",M)},{label:"Match Setup",primary:!0,onClick:()=>Jn(M)}]});Ve(M.input)}function $t(M){const S=t.get();M.hud.updateCourtLegend(M.input,{tier:S.masteryTier||1,unlockAll:!!S.unlockAllMoves})}function _n(M,S){if(!M||!M.newlyUnlocked||!M.tierInfo)return;const D=M.tierInfo;S.hud.showBanner(`🌟 TIER ${D.id} UNLOCKED: ${D.label} — ${D.blurb}`,3200),S.fx.spawnBurst(pe.clone().add(new L(0,2.2,0)),16765286,40,"confetti"),S.audio.playTierFanfare(),S.input.rumble({strong:.5,weak:.6,duration:240}),$t(S)}function ui(M,S){j=M,S.audio.playStageClear(),S.fx.spawnBurst(pe.clone().add(new L(0,1.8,0)),16765286,26,"confetti"),S.fx.spawnCallout(pe.clone().add(new L(0,2.3,0)),"STAGE CLEAR!","perfect"),S.input.rumble({strong:.35,weak:.45,duration:150}),t.recordTutorialStage&&_n(t.recordTutorialStage(j),S),j===5&&t.recordTutorialComplete(),(j===2||j===3||j===4)&&(ae=.85),mt(S),Xe(S)}function Jt(M,S){ie=M,le=!1,tt=!1,ye=0,we=0,ke=0,j=1,Re=0,_e={lob:!1,slice:!1,smash:!1},xe=0,Je=0,me=0,ft=!1,M==="match"&&(We={p:0,b:0,pGames:0,bGames:0},R.venue==="auto"?w(dg(m),S):w(R.venue,S),S.hud.showBanner(`Now Playing: ${ps(m).name} • ${I().label}`,2600)),S.hud.hideModal(),xt(),ie==="tutorial"?($e(),Ge.visible=!0,ae=999):(Ge.visible=!1,ae=.9),mt(S),Xe(S)}function Ii(M){le=!0,M.audio.stopChargeSwell();const S=()=>{le=!1,M.hud.hideModal()};M.hud.showModal({title:"Sunny Court 3D",subtitle:"Take a sunny breather or pick another way to play.",onDismiss:S,confirmLabel:M.input.getLabel("BOTTOM"),backLabel:M.input.getLabel("RIGHT"),buttons:[{label:"Resume",accent:"accent-sky",onClick:S},{label:"Chill Endless Rally",onClick:()=>Jt("rally",M)},{label:"Tennis Set Match vs. Lob-Bot",onClick:()=>Jt("match",M)},{label:"Match Setup (Difficulty / Format / Venue)",onClick:()=>Jn(M)},{label:`Unlock All Moves: ${t.get().unlockAllMoves?"On":"Off"}`,onClick:()=>{const D=t.toggleUnlockAllMoves?t.toggleUnlockAllMoves():!t.get().unlockAllMoves;$t(M),M.audio.playUiClick(1.1),M.hud.showBanner(`Unlock All Moves: ${D?"On":"Off"}`,1800)}},{label:"Replay 5-Stage Guided Tutorial",onClick:()=>Jt("tutorial",M)},{label:"Return to Archipelago Hub",accent:"accent-coral",onClick:()=>{le=!1,M.hud.hideModal(),e()}}]})}function Jn(M,S=null){le=!0,M.audio.stopChargeSwell();const D=[{key:"difficulty",label:"Difficulty",options:Rr.map(Q=>yr[Q].label),index:Math.max(0,Rr.indexOf(R.difficulty))},{key:"format",label:"Format",options:Ls.map(Q=>Sc[Q]),index:Math.max(0,Ls.indexOf(R.format))},{key:"venue",label:"Court Venue",options:Ds.map(Q=>Hg[Q]),index:Math.max(0,Ds.indexOf(R.venue))},{key:"unlockAll",label:"Unlock All Moves",options:["Off","On"],index:t.get().unlockAllMoves?1:0}];M.hud.showSetupModal({title:"Match Setup",subtitle:"Pick difficulty, format and venue for your next match!",rows:D,confirmLabel:M.input.getLabel("BOTTOM"),backLabel:M.input.getLabel("RIGHT"),onCycle:(Q,ce)=>{const ue=D.find(Me=>Me.key===Q);ue&&(ue.index=(ue.index+ce+ue.options.length)%ue.options.length,Q==="difficulty"?R.difficulty=Rr[ue.index]:Q==="format"?R.format=Ls[ue.index]:Q==="venue"?(R.venue=Ds[ue.index],R.venue!=="auto"&&w(R.venue,M)):Q==="unlockAll"&&(t.setUnlockAllMoves&&t.setUnlockAllMoves(ue.index===1),$t(M)),wc(R),mt(M),M.audio.playUiClick(1.15))},onConfirm:()=>Jt("match",M),onCancel:()=>{S?S():(le=!1,M.hud.hideModal())}})}function E(M,S,D){if(!ee.active||ee.owner!=="bot")return!1;const Q=ee.pos.x-pe.x,ce=ee.pos.z-pe.z,ue=Math.hypot(Q,ce),Me=M==="dive"?Nt.hitReachXZ+1.65:Nt.hitReachXZ;if(ue>Me||ee.pos.y>Nt.hitReachY)return!1;const ge=D.input.getState();M==="smash"||M==="fireSmash"?_.triggerSwing(M):M==="lob"?_.triggerSwing("lob"):M==="drop"?_.triggerSwing("drop"):M==="slice"||M==="tornadoSlice"?_.triggerSwing("slice"):M==="dive"?_.triggerSwing("dive"):_.triggerSwing(ee.pos.x>=pe.x?"forehand":"backhand");const He=vt.clamp(ge.ls.x*4.2+(Math.random()-.5)*.7,-4.3,4.3);let Oe=-6.8,qe=1.05,it=0,Qe=0,Pe=.72;const gt=ee.bounces===1&&ee.pos.y>.4&&ee.pos.y<2.2||ee.bounces===0&&ue<1.35&&ee.pos.y<1.8;if(M==="lob")Oe=-8.6,qe=1.62,Qe=1.8,D.audio.playLob(),D.fx.spawnBurst(ee.pos,Bn.lob,12,"sparkle"),D.fx.spawnCallout(ee.pos,"LOB!","great"),D.input.rumble({strong:.15,weak:.25,duration:75});else if(M==="slice")Oe=-6.4,qe=.96,it=(He>=0?-1:1)*5.8,D.audio.playSlice(),D.fx.spawnBurst(ee.pos,Bn.slice,14,"sparkle"),D.fx.spawnCallout(ee.pos,"SLICE!","great"),D.input.rumble({strong:.22,weak:.35,duration:85});else if(M==="tornadoSlice")Oe=-6.6,qe=.94,it=(He>=0?-1:1)*5.8*2.2,D.audio.playTornadoWhoosh(),D.fx.spawnBurst(ee.pos,Bn.tornadoSlice,18,"sparkle"),D.fx.spawnCallout(ee.pos,"TORNADO SLICE! 🌀","smash"),D.input.rumble({strong:.35,weak:.45,duration:95});else if(M==="smash")Oe=-7.4,qe=(gt?.68:.78)*.77,D.audio.playSmash(),D.audio.playFireCrackle(),D.fx.spawnBurst(ee.pos,Bn.smash,20,"confetti"),D.fx.spawnCallout(ee.pos,gt?"PERFECT SMASH!":"SMASH!","smash"),D.fx.triggerHitStop(.042),D.cameraRig.punch(.34),D.input.rumble({strong:.8,weak:.55,duration:150});else if(M==="fireSmash")Oe=-7.8,qe=(gt?.68:.78)*.66,D.audio.playFireBoom(),D.audio.playFireCrackle(),D.fx.spawnBurst(ee.pos,Bn.fireSmash,26,"confetti"),D.fx.spawnCallout(ee.pos,"METEOR SMASH! 🔥","smash"),D.fx.triggerHitStop(.055),D.cameraRig.punch(.48),D.input.rumble({strong:.95,weak:.6,duration:180});else if(M==="drop")Oe=-(2.4+Math.random()*1.2),qe=.72,Pe=.42,D.audio.playFeatherChime(),D.fx.spawnFeatherPuff(ee.pos),D.fx.spawnCallout(ee.pos,"FEATHER DROP!","great"),D.input.rumble({strong:.1,weak:.18,duration:60});else if(M==="dive")Ke.set(ee.pos.x-pe.x,0,ee.pos.z-pe.z),Ke.lengthSq()>.04?Ke.normalize():Ke.set(0,0,-1),ze=.2,D.audio.playDiveSparkle(),D.audio.playThwack(.8,1.05),D.fx.spawnBurst(pe.clone().add(new L(0,.2,0)),16246984,12,"dust"),D.fx.spawnCallout(ee.pos,"SUPER SAVE! ✨","perfect"),D.input.rumble({strong:.3,weak:.4,duration:100}),Oe=-6.8,qe=1;else if(M==="charge"){const je=Math.max(.45,S);Oe=-7.8-je*1.1,qe=.88-je*.22,D.audio.playSmash(),D.fx.spawnBurst(ee.pos,Bn.charge,24,"confetti"),D.fx.spawnCallout(ee.pos,je>.8?"SUPER CHARGE!":"CHARGED!","perfect"),D.fx.triggerHitStop(Nt.hitStopSeconds),D.cameraRig.punch(.32),D.input.rumble({strong:.75,weak:.55,duration:135})}else Oe=-6.9-Math.random()*1.2,qe=gt?.96:1.06,D.audio.playThwack(gt?.9:.65,1+Math.min(.28,ye*.015)),D.fx.spawnBurst(ee.pos,Bn.normal,gt?14:9,"sparkle"),D.fx.spawnCallout(ee.pos,gt?"PERFECT!":"Great!",gt?"perfect":"good"),D.input.rumble({strong:gt?.3:.18,weak:.28,duration:75});if(Tt({startPos:ee.pos.clone(),targetX:He,targetZ:Oe,flightTime:qe,spinAccelX:it,owner:"player",shotType:M,extraApex:Qe,restitution:Pe}),ye+=1,t.recordRally(ye),t.recordSpecialtyShot&&["lob","slice","smash","fireSmash","tornadoSlice"].includes(M)&&_n(t.recordSpecialtyShot(),D),t.recordDropSmashShot&&["drop","smash","fireSmash"].includes(M)&&_n(t.recordDropSmashShot(),D),ie==="tutorial")if(j===2)Re+=1,Xe(D),Re>=4&&(me=.65);else if(j===3){if(M==="lob"&&(_e.lob=!0),M==="slice"&&(_e.slice=!0),M==="smash"&&(_e.smash=!0),M==="normal"){const je=_e.lob?_e.slice?`${D.input.getLabel("TOP")} Smash`:`${D.input.getLabel("LEFT")} Slice`:`${D.input.getLabel("RIGHT")} Lob`;D.fx.spawnCallout(pe.clone().add(new L(0,2.25,0)),`Try ${je}!`,"info")}Xe(D),_e.lob&&_e.slice&&_e.smash&&(me=.7)}else j===4&&(M==="charge"||S>=.35)&&(Je+=1,Xe(D),xe>=2&&Je>=2&&(me=.7));return mt(D),!0}function X(M,S,D){tt=!0;const Q=S&&R.difficulty==="champion";ft||(ft=!0,S&&(t.recordMatchWin(We.pGames||we,We.bGames||ke),Q&&t.recordChampionWin&&t.recordChampionWin(),(R.difficulty==="pro"||Q)&&t.recordProChampionWin&&_n(t.recordProChampionWin(),M)),M.fx.spawnBurst(pe.clone().add(new L(0,2.2,0)),16765286,40,"confetti")),mt(M),M.hud.showModal({title:S?Q?"🏆 Island Champion!":"Game, Set & Match!":"Great Friendly Match!",subtitle:S?`You won ${D}${Q?" — Champion Trophy earned!":"!"} What a sunny rally!`:`Lob-Bot took it ${D}. Ready for a sunny rematch?`,confirmLabel:M.input.getLabel("BOTTOM"),backLabel:M.input.getLabel("RIGHT"),buttons:[{label:"Play Next Match",accent:"accent-sky",onClick:()=>Jt("match",M)},{label:"Match Setup",onClick:()=>Jn(M,()=>X(M,S,D))},{label:"Switch to Chill Endless Rally",onClick:()=>Jt("rally",M)},{label:"Return to Hub",accent:"accent-coral",onClick:()=>{M.hud.hideModal(),e()}}]})}function ne(M,S){const D=M==="player";D?We.p+=1:We.b+=1;const{p:Q,b:ce}=We;ye=0;const ue=new L(0,2.4,4.5),Me=new L(0,2.4,-2);let ge=null;if(Q>=4&&Q-ce>=2?ge="player":ce>=4&&ce-Q>=2&&(ge="bot"),ge)ge==="player"?We.pGames+=1:We.bGames+=1,We.p=0,We.b=0,C.setMood(ge==="player"?"surprised":"happy",1.5),S.audio.playStageClear(),S.fx.spawnBurst((ge==="player"?pe:q).clone().add(new L(0,2,0)),16765286,26,"confetti"),S.fx.spawnCallout(ge==="player"?ue:Me,ge==="player"?"GAME, YOU!":"GAME, LOB-BOT!","perfect");else{if(Q>=3&&ce>=3&&Q===ce)S.fx.spawnCallout(ue,"DEUCE!","great");else if(Q>=3&&ce>=3){const Oe=Q>ce;S.fx.spawnCallout(Oe?ue:Me,Oe?"ADVANTAGE YOU!":"ADVANTAGE LOB-BOT!","great")}else S.fx.spawnCallout(ue,`${To[Math.min(Q,3)]} - ${To[Math.min(ce,3)]}!`,D?"good":"info");D?(C.setMood("star",1.3),S.audio.playBotChirp("wow"),S.fx.spawnBurst(pe.clone().add(new L(0,2,0)),16771174,14,"confetti")):S.audio.playPointMiss();const He=D?"p":"b";Bt(He)?S.fx.spawnCallout(ue,"MATCH POINT!","smash"):Dt(He)&&S.fx.spawnCallout(ue,"GAME POINT!","great")}if(mt(S),We.pGames>=Eo||We.bGames>=Eo){X(S,We.pGames>We.bGames,`${We.pGames}–${We.bGames} (games)`);return}ae=1.25}function te(M,S){if(ee.active=!1,de.visible=!1,fe.visible=!1,Te.visible=!1,P&&P.reset(),ie==="match"){if(R.format==="tennis"){ne(M,S);return}if(M==="player"?(we+=1,C.setMood("star",1.5),S.audio.playStageClear(),S.fx.spawnBurst(pe.clone().add(new L(0,2,0)),16765286,22,"confetti"),S.fx.spawnCallout(new L(0,2.4,-2),"YOUR POINT!","perfect")):(ke+=1,C.setMood("happy",1.4),S.audio.playPointMiss(),S.fx.spawnCallout(new L(0,2.2,2),"Lob-Bot Point!","info")),ye=0,mt(S),we>=Nt.matchPointsToWin||ke>=Nt.matchPointsToWin){X(S,we>ke,`${Math.max(we,ke)}–${Math.min(we,ke)} pts`);return}ae=1.25}else ie==="rally"?(M==="bot"?(ye>=3&&S.fx.spawnCallout(pe.clone().add(new L(0,2.2,0)),`Nice ${ye} Rally!`,"great"),ye=0,S.audio.playPointMiss()):(C.setMood("star",1.2),S.fx.spawnCallout(q.clone().add(new L(0,2.2,0)),"Lob-Bot Stunned!","perfect"),S.audio.playBotChirp("wow")),mt(S),ae=1.05):(S.audio.playPointMiss(),M==="bot"&&S.fx.spawnCallout(pe.clone().add(new L(0,2.1,0)),"No worries! Next feed!","info"),ae=.9)}return yu({id:"sunny-court",title:"Sunny Court 3D",musicTheme:"court",playable:!0,enter(M){M.scene.add(n),M.lighting.setShadowBounds(new L(0,0,0),22),M.hud.setScreen("court"),$t(M),w(m,M),P||(P=M.fx.createRibbonTrail(22));const S=t.get();Jt(S.tutorialCompleted?"rally":"tutorial",M);const D=M.cameraRig.getCourtPreset();M.cameraRig.swoopTo(D.offset.clone(),D.lookOffset.clone(),.85)},exit(M){M.scene.remove(n),M.audio.stopChargeSwell(),P&&(P.dispose(),P=null),le=!1,M.lighting.applyTheme("cove"),i.applyTheme("cove")},update(M,S){var vn,Mt,on;V+=M;const D=S.input.getState();if((D.justPressed.START||D.escJustPressed)&&!tt){le?(le=!1,S.hud.hideModal()):Ii(S);return}b&&b.update(V,M);for(const lt of N)lt.mesh.position.x=lt.baseX+Math.sin(V*.14+lt.phase)*3;if(le||tt||ie==="tutorial"&&j===5&&S.hud.updateCoachNav(D,M,()=>S.audio.playUiClick(1.08)))return;const Q=S.isChillSpeed()?Nt.chillSpeedMultiplier:1,ce=M*Q;if(D.justPressed.DU||D.justPressed.DD){const lt=S.cameraRig.cycleCourtPreset(D.justPressed.DU?1:-1);S.audio.playUiClick(1.1),S.fx.spawnCallout(pe.clone().add(new L(0,2.3,0)),`Cam: ${lt.name}`,"info")}if((D.justPressed.DL||D.justPressed.DR)&&(_.triggerEmote(D.justPressed.DR?"spin":"wave"),S.audio.playBotChirp("happy"),S.fx.spawnBurst(pe.clone().add(new L(0,1.9,0)),16765286,12,"confetti"),S.fx.spawnCallout(pe.clone().add(new L(0,2.3,0)),D.justPressed.DR?"Woohoo!":"Hey Lob-Bot!","good")),Ae=Math.max(0,Ae-M),D.ltJustPressed&&Ae<=0&&(ze=Nt.playerDashDuration,Ae=Nt.playerDashCooldown,D.ls.mag>.12?Ke.set(D.ls.x,0,D.ls.y).normalize():ee.active&&ee.owner==="bot"?(Ke.set(ee.landPos.x-pe.x,0,ee.landPos.z-pe.z),Ke.lengthSq()>.04?Ke.normalize():Ke.set(0,0,-1)):Ke.set(0,0,-1),S.audio.playDash(),S.fx.spawnBurst(pe.clone().add(new L(0,.25,0)),16246984,10,"dust"),S.fx.spawnCallout(pe.clone().add(new L(0,2.1,0)),"DASH!","great"),S.input.rumble({strong:.12,weak:.28,duration:60}),ie==="tutorial"&&j===4&&(xe+=1,Xe(S),xe>=2&&Je>=2&&(me=.7))),ze>0)ze=Math.max(0,ze-M),De.copy(Ke).multiplyScalar(Nt.playerDashSpeed);else{const lt=D.rtActive?.72:1,ct=D.ls.x*Nt.playerBaseSpeed*lt,Xt=D.ls.y*Nt.playerBaseSpeed*lt;De.x=vt.lerp(De.x,ct,Math.min(1,M*14)),De.z=vt.lerp(De.z,Xt,Math.min(1,M*14))}pe.x=vt.clamp(pe.x+De.x*M,-6.6,6.6),pe.z=vt.clamp(pe.z+De.z*M,1.35,11.2),_.group.position.set(pe.x,A,pe.z),W.position.set(pe.x,A+.015,pe.z);const ue=Math.PI-vt.clamp(De.x*.045,-.45,.45);_.group.rotation.y=vt.lerp(_.group.rotation.y,ue,M*10),D.rtActive?(Be=Math.max(Be,D.rtCharge),Fe=.25,S.audio.updateChargeSwell(D.rtCharge)):(S.audio.stopChargeSwell(),D.rtJustReleased&&Be>.15&&(O={type:"charge",charge:Be},ve=Nt.inputBufferSeconds+.08),Fe>0?Fe-=M:Be=0);const Me=t.get(),ge=Me.masteryTier||1,He=!!Me.unlockAllMoves,Oe=D.lt>.35,qe=D.rtActive||Be>.22;function it(lt){S.fx.spawnCallout(pe.clone().add(new L(0,2.25,0)),lt,"info"),S.audio.playUiClick(.82)}if(D.justPressed.BOTTOM?(Oe?xr("diveLunge",ge,He)?O={type:"dive",charge:0}:(O={type:"normal",charge:0},it("Unlock Diving Lunge at Tier 4!")):O={type:"normal",charge:0},ve=Nt.inputBufferSeconds):D.justPressed.RIGHT?(Oe?xr("dropShot",ge,He)?O={type:"drop",charge:0}:(O={type:"lob",charge:0},it("Unlock Drop Shot at Tier 4!")):O={type:"lob",charge:0},ve=Nt.inputBufferSeconds):D.justPressed.LEFT?(qe?xr("tornadoSlice",ge,He)?(O={type:"tornadoSlice",charge:Be},Be=0,Fe=0):(O={type:"slice",charge:0},it("Unlock Tornado Slice at Tier 5!")):O={type:"slice",charge:0},ve=Nt.inputBufferSeconds):D.justPressed.TOP&&(qe?xr("fireSmash",ge,He)?(O={type:"fireSmash",charge:Be},Be=0,Fe=0):(O={type:"smash",charge:0},it("Unlock Meteor Smash at Tier 5!")):O={type:"smash",charge:0},ve=Nt.inputBufferSeconds),ve>0&&(ve-=M,O)){if(E(O.type,O.charge,S))O=null,ve=0,Be=0;else if(ve<=0){const ct=O.type==="smash"||O.type==="fireSmash"?O.type:O.type==="dive"?"dive":O.type==="drop"?"drop":"forehand";_.triggerSwing(ct),S.audio.playDash(),O=null}}if(_.update(M,{speed:Math.hypot(De.x,De.z),charge:D.rtActive?D.rtCharge:0,dashing:ze>0}),ie==="tutorial"&&j===1){let lt=0;for(const ct of nt)ct.collected||(lt+=1,ct.holder.position.y=.08+Math.sin(V*3.4+ct.phase)*.06,ct.holder.rotation.y=V*1.1,Math.hypot(pe.x-ct.x,pe.z-ct.z)<1.25&&(ct.collected=!0,ct.holder.visible=!1,lt-=1,S.audio.playUiClick(1.2+(4-lt)*.14),S.fx.spawnBurst(new L(ct.x,.7,ct.z),16765286,16,"sparkle"),S.fx.spawnCallout(new L(ct.x,1.4,ct.z),"Nice!","good"),S.input.rumble({strong:.12,weak:.22,duration:55}),Xe(S)));lt===0&&me<=0&&(Ge.visible=!1,me=.55)}me>0&&(me-=M,me<=0&&ie==="tutorial"&&j<5&&ui(j+1,S));let Qe=0,Pe=-7.2;ee.active&&ee.owner==="player"?(Qe=vt.clamp(ee.landPos.x,-4.6,4.6),Pe=vt.clamp(ee.landPos.z,-8.8,-4.5)):Qe=Math.sin(V*.9)*1.6;const gt=ie==="match"?I().speed:8.5,je=Qe-q.x,Ot=Pe-q.z,Ut=Math.hypot(je,Ot);if(Ut>.05){const lt=Math.min(Ut,gt*ce);q.x+=je/Ut*lt,q.z+=Ot/Ut*lt}if(C.group.position.set(q.x,A,q.z),G.position.set(q.x,A+.015,q.z),C.update(M),Z>0){Z=Math.max(0,Z-M*2.6);const lt=1-Z;k.scale.setScalar(1+lt*2.6),k.material.opacity=Z*.7}if(H>0?(H=Math.max(0,H-M*5),p.position.z=Math.sin(H*Math.PI*3)*.14*H):p.position.z=0,he.visible&&(he.position.y=1.15+Math.sin(V*4.5)*.14),(ie==="tutorial"&&j>=2&&j<=4||ie==="rally"||ie==="match")&&!ee.active&&me<=0&&(ae-=M,ae<=0&&yt(S,ie==="tutorial")),ee.active){ee.elapsedFlight+=ce,ee.vel.x+=ee.spinAccelX*ce,ee.vel.y+=Nt.gravity*ce,ee.pos.addScaledVector(ee.vel,ce),de.rotation.x+=ce*8,de.rotation.z+=ce*(ee.spinAccelX!==0?18:5),de.position.copy(ee.pos),fe.position.set(ee.pos.x,A+.018,ee.pos.z);const lt=Math.min(1,Math.max(0,ee.pos.y/6.5)),ct=1.15-lt*.55;if(fe.scale.setScalar(ct),fe.material.opacity=.74-lt*.48,ee.owner==="bot"&&Te.visible){const Ct=Math.max(0,1-ee.elapsedFlight/Math.max(.2,ee.totalFlightTime)),hi=.85+Ct*1.65;F.scale.setScalar(hi);const Ws=Ct<.28||ee.bounces===1;F.material.color.setHex(Ws?16769095:8320472),Se.material.color.setHex(Ws?16765286:16777215)}if(P){const Ct=ee.shotType==="charge"||ee.shotType==="smash"||ee.shotType==="fireSmash"?.32:.22;P.push(ee.pos,Ct)}ee.shotType==="smash"?S.fx.spawnFlameTrail(ee.pos,.7):ee.shotType==="fireSmash"?S.fx.spawnFlameTrail(ee.pos,1.35):ee.shotType==="tornadoSlice"&&(v-=ce,v<=0&&(S.fx.spawnWindRing(ee.pos),v=.09)),se.visible&&(se.scale.setScalar(1+Math.sin(V*24)*.14),Ze.opacity=(ee.shotType==="fireSmash"?.72:.5)+Math.sin(V*18)*.14);const Xt=A+K;if(ee.pos.y<=Xt&&ee.vel.y<0&&(ee.pos.y=Xt,ee.vel.y=Math.abs(ee.vel.y)*ee.restitution,ee.vel.x*=.92,ee.vel.z*=.92,ee.spinAccelX*=.3,ee.bounces+=1,S.audio.playBounce(Math.min(1,ee.vel.y/8)),S.fx.spawnBurst(new L(ee.pos.x,A+.08,ee.pos.z),16777215,5,"dust"),ee.shotType==="fireSmash"&&(S.fx.spawnScorchRing(new L(ee.pos.x,.2,ee.pos.z),16739115),S.audio.playFireCrackle()),k.position.set(ee.pos.x,A+.022,ee.pos.z),k.scale.setScalar(1),Z=1,ee.bounces>=2&&(ee.owner==="bot"?te("bot",S):te("player",S))),Math.abs(ee.pos.z)<.35&&ee.pos.y<Nt.netHeight+.55&&(H=Math.max(H,.65)),ee.active&&ee.owner==="player"&&ee.pos.z<-2.2){const Ct=I(),hi=Math.hypot(ee.pos.x-q.x,ee.pos.z-q.z),Ws=ie==="match"?Ct.reach:3.2,wu=ee.pos.y<2.8;if(!ee.smashDizzy&&(ee.shotType==="smash"||ee.shotType==="fireSmash")&&ee.pos.z<-8.4&&hi<5&&(ee.smashDizzy=!0,(vn=C.triggerDizzy)==null||vn.call(C,1.6),S.fx.spawnCallout(q.clone().add(new L(0,2.3,0)),"LOB-BOT DIZZY! 💫","great")),hi<Ws&&wu&&(ee.bounces>=1||ee.pos.z<-6.2)){C.triggerPaddleHit(),(Mt=_.triggerSplitStep)==null||Mt.call(_),S.audio.playThwack(.6,.92),S.audio.playBotChirp("happy"),S.fx.spawnBurst(ee.pos,8054213,10,"sparkle");const bu=ie==="tutorial",Ui=ie==="match";let Kn,fi,di,Ja=0,Ka=0,Ni="bot",Xs=null;bu?(Kn=vt.clamp((Math.random()-.5)*4.6,-3.5,3.5),fi=5.6+Math.random()*1.8,di=1.48):Ui&&Math.random()<Ct.errorRate?(Kn=vt.clamp(pe.x*.4+(Math.random()-.5)*3,-3.2,3.2),fi=2.4+Math.random()*1.8,di=1.75/Ct.pace,Xs="Lob-Bot Mishit!"):Ui&&Ct.smashChance>0&&ee.bounces>=1&&ee.pos.y>.85&&Math.random()<Ct.smashChance?(Kn=(Math.random()<.5?-1:1)*(2.6+Math.random()*1.6),fi=5.8+Math.random()*3.2,di=Math.max(.5,.66/Ct.pace),Ni="smash",Xs="LOB-BOT SMASH!"):Ui&&Math.random()<Ct.lobs?(Kn=(Math.random()-.5)*5.6,fi=6.8+Math.random()*2.2,di=1.62/Ct.pace,Ka=1.6,Ni="lob"):Ui&&Math.random()<Ct.slices?(Kn=(Math.random()<.5?-1:1)*(1.8+Math.random()*2.2),fi=4.8+Math.random()*3,di=.98/Ct.pace,Ja=(Kn>=0?-1:1)*4.8,Ni="slice"):(Kn=Ui&&Math.random()<Ct.cornerBias?(Math.random()<.5?-1:1)*(3.2+Math.random()*1.2):vt.clamp((Math.random()-.5)*7.6,-4.1,4.1),fi=4.4+Math.random()*4.2,di=Ui?Math.max(.92,(1.36-ye*.02)/Ct.pace):Math.max(1.02,1.36-ye*.02)),Xs&&(S.fx.spawnCallout(ee.pos,Xs,Ni==="smash"?"smash":"info"),Ni==="smash"&&(S.fx.triggerHitStop(Nt.hitStopSeconds),S.cameraRig.punch(.2))),Tt({startPos:ee.pos.clone(),targetX:Kn,targetZ:fi,flightTime:di,spinAccelX:Ja,owner:"bot",shotType:Ni,extraApex:Ka})}else ee.pos.z<-11.5&&(C.setMood("surprised",1.4),(on=C.triggerDizzy)==null||on.call(C,1.8),te("player",S))}ee.active&&ee.pos.z>13.5&&te("bot",S)}if(!S.cameraRig.isSwooping()){const lt=S.cameraRig.getCourtPreset(),ct=lt.offset.clone();ct.x+=pe.x*lt.followX,ct.z+=(pe.z-7.5)*lt.followZ;const Xt=lt.lookOffset.clone();Xt.x+=pe.x*.25,ee.active&&(Xt.x+=ee.pos.x*.1,Xt.z+=vt.clamp(ee.pos.z*.08,-.9,.9)),S.cameraRig.setTarget(ct,Xt)}},togglePause(M){tt||(le?(le=!1,M.hud.hideModal()):Ii(M))},onLayoutChanged(M){$t(M),Xe(M)},applyEnvironment(M,S){w(M,S),mt(S)},openMatchSetup(M,S=null){Jn(M,S)},startMatch(M,S={}){S.difficulty&&yr[S.difficulty]&&(R.difficulty=S.difficulty),S.format&&Ls.includes(S.format)&&(R.format=S.format),S.venue&&Ds.includes(S.venue)&&(R.venue=S.venue),wc(R),Jt("match",M)},getMatchConfig(){return{...R}},startDemoSmash(M){var D;Jt("match",M);const S=new L(pe.x*.4,2.15,pe.z-1.4);_.triggerSwing("fireSmash"),(D=_.triggerSplitStep)==null||D.call(_),Be=0,Fe=0,Tt({startPos:S,targetX:.9,targetZ:-7.6,flightTime:.62,owner:"player",shotType:"fireSmash",extraApex:.35}),M.audio.playFireBoom(),M.audio.playFireCrackle(),M.fx.spawnFlameTrail(ee.pos,1.35),M.fx.spawnCallout(ee.pos,"METEOR SMASH! 🔥","smash"),M.fx.triggerHitStop(.055),M.cameraRig.punch(.48),M.input.rumble({strong:.9,weak:.55,duration:170}),mt(M)}})}const bc="sunnyResort.progress.v1";function qg(){let i={tutorialCompleted:!1,bestRally:0,matchWins:0,sunnyStars:0,chillSpeed:!1,championTrophy:!1,tutorialStageReached:0,specialtyShots:0,dropSmashShots:0,proChampionWins:0,masteryTier:1,unlockAllMoves:!1};try{const o=JSON.parse(window.localStorage.getItem(bc)||"{}");i={...i,...o}}catch{}let e=!1;i.masteryTier=yc(i).tier;function t(){return!!i.unlockAllMoves||e}function n(){let o=0;(i.tutorialCompleted||i.bestRally>=5)&&(o=1),(i.bestRally>=10||i.matchWins>=1)&&(o=2),i.matchWins>=1&&i.bestRally>=12&&(o=3),i.sunnyStars=Math.max(i.sunnyStars,o)}function s(){n();try{window.localStorage.setItem(bc,JSON.stringify(i))}catch{}}function r(){const o=yc(i);return i.masteryTier=o.tier,s(),o}return{get:()=>({...i,unlockAllMoves:t()}),isUnlockAll:t,setSessionUnlockAll(o){e=!!o},recordTutorialComplete(){i.tutorialCompleted=!0,s()},recordRally(o){o>i.bestRally&&(i.bestRally=o,s())},recordMatchWin(){i.matchWins+=1,s()},recordChampionWin(){i.championTrophy=!0,s()},setChillSpeed(o){i.chillSpeed=!!o,s()},recordTutorialStage(o){const a=Math.max(0,Math.round(o)||0);return a>(i.tutorialStageReached||0)&&(i.tutorialStageReached=a),r()},recordSpecialtyShot(){return i.specialtyShots=(i.specialtyShots||0)+1,r()},recordDropSmashShot(){return i.dropSmashShots=(i.dropSmashShots||0)+1,r()},recordProChampionWin(){return i.proChampionWins=(i.proChampionWins||0)+1,r()},setUnlockAllMoves(o){return i.unlockAllMoves=!!o,s(),t()},toggleUnlockAllMoves(){return i.unlockAllMoves=!i.unlockAllMoves,s(),t()}}}const Ya=document.getElementById("game-canvas"),Yg=document.getElementById("hud-root"),$g=document.getElementById("fx-callouts"),Jg=document.getElementById("controller-overlay-root"),Hs=new k0,$a=rg(Ya),ms=Eg(window.innerWidth/Math.max(1,window.innerHeight)),wa=bg(Hs),Gr=cg(Hs),Ir=Ag(Hs,ms.camera,$g),Yn=Pg(Ya),Rt=Lg(),Ei=Ig(Jg),ci=qg();$a.resize(ms.camera);window.addEventListener("resize",()=>$a.resize(ms.camera));const Ur=()=>{Rt.unlock(),window.removeEventListener("pointerdown",Ur),window.removeEventListener("keydown",Ur)};window.addEventListener("pointerdown",Ur);window.addEventListener("keydown",Ur);let jt=null;const Nr=Og(Yg,{onToggleLayout(){Rt.unlock(),Rt.playUiClick(1.1),Yn.toggleLayout(),Rn()},onToggleChillSpeed(){Rt.unlock(),Rt.playUiClick(1);const i=!ci.get().chillSpeed;ci.setChillSpeed(i),Rn()},onToggleMusic(){Rt.toggleMusicMute(),Rn()},onToggleSfx(){Rt.toggleSfxMute(),Rn()},onToggleOverlay(){Rt.unlock(),Rt.playUiClick(.95),Ei.setVisible(!Ei.isVisible()),Rn()},onReturnHub(){Rt.unlock(),Rt.playUiClick(.9),gs(kn)},onOpenMatchSetup(){Rt.unlock(),Rt.playUiClick(1.05),gs(un),un.openMatchSetup(hn)},onTogglePause(){jt===un&&un.togglePause&&un.togglePause(hn)},onCycleIsland(i){Rt.unlock(),jt===kn&&kn.cycleIsland(i,hn)},onSelectIsland(){Rt.unlock(),jt===kn&&kn.activateSelected(hn)},onToggleRumble(){Rt.unlock(),Rt.playUiClick(1.05),Yn.toggleRumble(),Rn()},onTestRumble(){Rt.unlock(),Rt.playUiClick(1.2),Yn.rumble({strong:.55,weak:.65,duration:220})}}),hn={scene:Hs,lighting:wa,ocean:Gr,cameraRig:ms,fx:Ir,input:Yn,audio:Rt,hud:Nr,controllerOverlay:Ei,isChillSpeed:()=>ci.get().chillSpeed},un=Xg({ocean:Gr,onReturnHub:()=>gs(kn),progressApi:ci}),kn=Vg({ocean:Gr,onEnterSunnyCourt:()=>gs(un),getProgress:()=>ci.get()});function gs(i){jt!==i&&(jt&&jt.exit(hn),Ir.clear(),jt=i,Rt.setTheme(jt.musicTheme),jt.enter(hn),Rn())}function Rn(){const i=Yn.getState(),e=ci.get();Nr.updateGlobalPills({layout:i.layout,chillSpeed:e.chillSpeed,musicMuted:Rt.isMusicMuted(),sfxMuted:Rt.isSfxMuted(),overlayVisible:Ei.isVisible(),rumbleEnabled:i.rumbleEnabled,connected:i.connected,gamepadName:i.gamepadName,totalStars:e.sunnyStars,masteryTier:e.masteryTier||1,unlockAllMoves:e.unlockAllMoves})}Yn.onLayoutChange(()=>{jt===kn&&kn.refreshHubCard(hn),jt===un&&un.onLayoutChanged&&un.onLayoutChanged(hn),Rn()});Ya.addEventListener("click",i=>{Rt.unlock(),jt&&jt.onPointerClick&&jt.onPointerClick(i.clientX,i.clientY,hn)});const es=new URLSearchParams(window.location.search);es.get("unlockAll")==="1"&&ci.setSessionUnlockAll(!0);if(es.get("screen")==="court"){gs(un);const i=es.get("env");i&&un.applyEnvironment(i,hn),es.get("mode")==="match"&&un.startMatch(hn,{difficulty:es.get("diff")||void 0,venue:i||void 0}),es.get("demoSmash")==="1"&&(ci.setSessionUnlockAll(!0),un.startDemoSmash(hn))}else gs(kn);let Tc=performance.now(),Ao=0,Co=0;function Su(i){window.requestAnimationFrame(Su);const e=Math.min(.05,Math.max(.001,(i-Tc)/1e3));Tc=i,Ao+=e,Yn.poll(e);const t=Yn.getState();t.connected&&(t.justPressed.BOTTOM||t.justPressed.START||t.ls.mag>.4)&&Rt.unlock(),(t.tabJustPressed||t.justPressed.SELECT)&&(Ei.setVisible(!Ei.isVisible()),Rn()),Nr.isModalOpen()&&Nr.updateModalNav(t,e,()=>Rt.playUiClick(1.06)),Ir.consumeHitStop(e)||(Gr.update(Ao),wa.updateAtmosphere&&wa.updateAtmosphere(Ao),jt&&jt.update(e,hn),Ir.update(e)),ms.update(e),Ei.update(t,Yn),Co+=e,Co>=.35&&(Co=0,Rn()),$a.renderer.render(Hs,ms.camera)}window.requestAnimationFrame(Su);
